// Build only from indexed blobs, never from an untracked local directory.
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const repo = fileURLToPath(new URL('../../', import.meta.url))
const source = '.官网/'
const assets = ['index.html', 'style.css', 'app.js', 'Scene.runtime.js', 'Preview.png', 'Vendor/LICENSE']
assert(process.argv[2], 'Pass a new output directory')
const gitExe = process.platform === 'win32'
  ? (await import('../../.Scripts/GitHealth.mjs')).ensureWindowsGit()
  : 'git'
const git = (args,input) => execFileSync(gitExe,args,{cwd:repo,input,maxBuffer:8*1024*1024})
const list = git(['ls-files','--stage','-z','--',source]).toString().split('\0').filter(Boolean)
const index = new Map(list.map(row=>{
  const [mode,sha,stage] = row.slice(0,row.indexOf('\t')).split(' ')
  const path = row.slice(row.indexOf('\t')+1)
  assert.equal(stage,'0',path)
  return [path,{mode,sha}]
}))
const attr = git(['check-attr','--cached','-z','--stdin','jobs-pages'],[...index.keys()].join('\0')+'\0').toString().split('\0')
const publish = []
for(let i=0;i<attr.length-1;i+=3) if(attr[i+2]==='set') publish.push(attr[i])
assert.deepEqual(publish.sort(),assets.map(file=>source+file).sort(),'Git attributes must match the complete public file list')
const blobs = new Map()
for(const file of assets){
  const {mode,sha} = index.get(source+file)
  assert.equal(mode,'100644','Expected a regular file: '+file)
  const blob = git(['cat-file','blob',sha])
  assert(blob.length > 0 && !blob.toString('utf8',0,80).includes('git-lfs.github.com/spec'),file)
  blobs.set(file,blob)
}
const html = blobs.get('index.html').toString()
assert(html.includes('<h1') && html.includes('class="item"'),'Missing directory')
assert(html.includes('src="./Scene.runtime.js"') && !html.includes('type="importmap"'))
for (const [tag] of html.matchAll(/<a\b[^>]*\shref="(?:https?:)?\/\/[^"]+"[^>]*>/gi)) {
  assert(tag.includes('target="_blank"') && /\srel="[^"]*\bnoopener\b/.test(tag), 'External link must open separately: '+tag)
}
// 用同一个索引的子模块清单核对官网，无需检出子仓或读取工作区。
const modules = git(['config','--blob',':.gitmodules','--get-regexp','^submodule\\..*\\.path$'])
  .toString().trim().split('\n')
const projects = modules.map(row => {
  const match = row.match(/ JobsBaseConfig@(\w+)$/)
  assert(match, 'Unexpected project path: '+row)
  return match[1]
})
const sites = new Set()
const listed = []
// 对照各子仓导出路径。uni-app 的线上目录省去包名，OC 两个分支、Swift UIKit 与 SwiftUI 使用 JobsModules。
const catalogs = {
  JobsOCBaseConfigDemo: 'JobsModules',
  JobsSwiftBaseConfigDemo: 'JobsModules',
  JobsSwiftUIBaseConfigDemo: 'JobsModules',
  JobsMacOSSwiftBaseConfigDemo: 'JobsModules',
  JobsMacOSSwiftUIBaseConfigDemo: 'JobsModules',
  JobsMacOSOCBaseConfigDemo: 'JobsModules',
  JobsFlutterBaseConfigDemo: 'JobsByPubs',
  JobsAndroidJavaBaseConfigDemo: 'JobsByGradle',
  JobsAndroidKotlinBaseConfigDemo: 'JobsByGradle',
  JobsHarmonyOSArkTSBaseConfigDemo: 'JobsByHarmonyPackages',
  JobsHarmonyOSCangjieBaseConfigDemo: 'JobsByHarmonyPackages',
  JobsJavaScriptBaseConfigDemo: 'JobsByWebPackages',
  JobsRNBaseConfigDemo: 'JobsByRNPackages',
  JobsUniAppBaseConfigDemo: 'JobsByUniPackages',
  JobsVue3BaseConfigDemo: 'JobsByVuePackages'
}
for (const [card] of html.matchAll(/<article class="item(?: desktop)?"[^>]*>[\s\S]*?<\/article>/g)) {
  const name = card.match(/<p>(\w+)<\/p>/)?.[1]
  assert(projects.includes(name), 'Unknown project: '+name)
  listed.push(name)
  if (name.startsWith("JobsMacOS")) {
    const scheme = card.match(/data-scheme="(\w+)"/)?.[1]
    assert(scheme && scheme + "BaseConfigDemo" === name && card.includes('aria-controls="desktop-lab"'), name)
  }
  const sources = [...card.matchAll(/<a class="repo" href="([^"]+)"/g)]
  assert.deepEqual(sources.map(match => match[1]), ['https://github.com/JobsKits/'+name], name+' source')
  const base = 'https://jobskits.github.io/'+name+'/'
  const branches = name === 'JobsOCBaseConfigDemo' ? ['main','byPods'] : ['']
  const folder = catalogs[name]
  assert(folder && card.includes('data-package="'+folder+'"'), name+' local catalog')
  const path = folder === 'JobsByUniPackages' ? '官网/' : folder + (folder.endsWith('Packages') ? '/官网/' : '/')
  const rows = [...card.matchAll(/<div class="sites">([\s\S]*?)<\/div>/g)]
  assert.equal(rows.length, branches.length, name+' website rows')
  assert.equal([...card.matchAll(/<a\b/g)].length, 1 + branches.length * 2, name+' links')
  for (const [i, branch] of branches.entries()) {
    const row = rows[i][1]
    const home = base + (branch ? branch+'/' : '')
    assert.equal(row.match(/<span class="branch">([^<]+)<\/span>/)?.[1] || '', branch, home+' branch')
    const links = [...row.matchAll(/<a class="([^"]+)" href="([^"]+)"/g)]
    assert.deepEqual(links.map(match => match.slice(1)), [['site',home],['catalog',home+path]], home+' links')
    sites.add(home)
    sites.add(home+path)
  }
}
assert.deepEqual(listed.sort(), projects.sort(), 'Each submodule needs exactly one card')
assert(html.includes('<dialog id="desktop-lab"'), 'Missing desktop guide')
for(const ref of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  const url=ref[1]
  if(url.startsWith('#')||url.startsWith('https://github.com/JobsKits/')||sites.has(url)) continue
  assert(url.startsWith('./') && blobs.has(url.slice(2)),url)
}
const dest = resolve(process.argv[2])
mkdirSync(dest)
for(const [file,data] of blobs){
  const output = join(dest,file)
  mkdirSync(dirname(output),{recursive:true})
  writeFileSync(output,data,{flag:'wx'})
}
console.log('GitHub Pages:',source,blobs.size,'static files')
