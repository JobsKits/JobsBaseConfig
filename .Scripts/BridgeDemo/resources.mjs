// 每个子仓独立携带页面。默认检查，显式指定 --write 才将模板同步到已登记的资源。
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../../', import.meta.url))
const page = readFileSync(new URL('./Bridge.html', import.meta.url), 'utf8')
const targets = []
function register(names, path) {
  for (const name of names) {
    const project = 'Jobs' + name + 'BaseConfigDemo'
    targets.push(['JobsBaseConfig@' + project, path.replace('{project}', project)])
  }
}
register(['OC','MacOSOC','MacOSSwift','MacOSSwiftUI'], '{project}/其他/Resources/JobsBridgeDemo.html')
targets.push(['../JobsOCBaseConfigDemo@ByPods', 'JobsOCBaseConfigDemo/其他/Resources/JobsBridgeDemo.html'])
// 五个 Apple 站点直用同一份资源，其他站点由各自构建器打包并应用离线策略。
register(['MacOSOC','MacOSSwift','MacOSSwiftUI'], '.官网/Bridge.html')
register(['OC'], '.官网/Phone/Bridge.html')
targets.push(['../JobsOCBaseConfigDemo@ByPods', '.官网/Phone/Bridge.html'])
register(['AndroidJava','AndroidKotlin'], 'demos/src/main/assets/jobs_bridge.html')
register(['HarmonyOSArkTS','HarmonyOSCangjie'], 'entry/src/main/resources/rawfile/jobs_bridge.html')
register(['JavaScript','Vue3'], 'public/jobs-bridge.html')
register(['UniApp'], 'src/static/jobs-bridge.html')
register(['RN'], 'JobsByRNPackages/JobsRNContainers/src/Sections/micro-apps/bridgeHtml.ts')

for (const [project, file] of targets) {
  const dest = resolve(root, project, file)
  if (!existsSync(resolve(root, project, 'AGENTS.md'))) {
    console.warn('未检出', project)
    continue
  }
  const content = file.endsWith('.ts') ? 'export default ' + JSON.stringify(page) + ';\n' : page
  const current = existsSync(dest) ? readFileSync(dest,'utf8') : null
  if (current === content) continue
  if (process.argv.includes('--write')) {
    mkdirSync(dirname(dest), {recursive:true})
    writeFileSync(dest, content)
    console.log('同步', project)
  } else {
    console.error('页面差异', project, file)
    process.exitCode = 1
  }
}
