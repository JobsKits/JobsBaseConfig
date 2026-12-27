// Build only from indexed blobs, never from an untracked local directory.
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const repo = fileURLToPath(new URL('../../', import.meta.url))
const source = '.官网/'
const assets = ['index.html', 'style.css', 'app.js', 'Scene.runtime.js', 'Preview.png', 'Vendor/LICENSE']
const git = (args,input) => execFileSync('git',args,{cwd:repo,input,maxBuffer:8*1024*1024})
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
for (const [card] of html.matchAll(/<article class="item"[^>]*>[\s\S]*?<\/article>/g)) {
  const name = card.match(/<p>(\w+)<\/p>/)?.[1]
  assert(projects.includes(name), 'Unknown project: '+name)
  listed.push(name)
  const sources = [...card.matchAll(/<a class="repo" href="([^"]+)"/g)]
  assert.deepEqual(sources.map(match => match[1]), ['https://github.com/JobsKits/'+name], name+' source')
  const base = 'https://jobskits.github.io/'+name+'/'
  const branches = name === 'JobsOCBaseConfigDemo' ? ['main','byPods'] : ['']
  const links = [...card.matchAll(/<a class="site" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
  assert.equal(links.length, branches.length, name+' websites')
  for (const [i, branch] of branches.entries()) {
    const [, url, label] = links[i]
    assert.equal(url, base+(branch ? branch+'/' : ''), name+' websites')
    if (branch) assert(label.includes(' · '+branch+'<'), 'Wrong branch label: '+url)
    sites.add(url)
  }
}
assert.deepEqual(listed.sort(), projects.sort(), 'Each submodule needs exactly one card')
for(const ref of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  const url=ref[1]
  if(url.startsWith('#')||url.startsWith('https://github.com/JobsKits/')||sites.has(url)) continue
  assert(url.startsWith('./') && blobs.has(url.slice(2)),url)
}
assert(process.argv[2], 'Pass a new output directory')
const dest = resolve(process.argv[2])
mkdirSync(dest)
for(const [file,data] of blobs){
  const output = join(dest,file)
  mkdirSync(dirname(output),{recursive:true})
  writeFileSync(output,data,{flag:'wx'})
}
console.log('GitHub Pages:',source,blobs.size,'static files')
