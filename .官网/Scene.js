import * as T from 'three'
import { RoundedBoxGeometry } from './Vendor/RoundedBoxGeometry.js'

const canvas = document.querySelector('.viewer canvas')
const holder = canvas.parentElement
const context = canvas.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: true })
if (context) mountScene()

function mountScene() {
  const renderer = new T.WebGLRenderer({ canvas, context })
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-5, 5, 4, -4, .1, 60)
  camera.position.z = 16
  const model = new T.Group()
  scene.add(model, new T.HemisphereLight(0xfffaff, 0xb0c4de, 1.65))
  for (const [x,y,z,power] of [[-5,7,4,2.05], [6,2,4,.83], [2,4,-5,3]]) {
    const key = new T.DirectionalLight(0xffffff, power)
    key.position.set(x,y,z)
    scene.add(key)
  }
  const ink = 0x172135, silver = 0xb4c3d6
  function group(x,y,z,parent = model) {
    const g = new T.Group()
    g.position.set(x,y,z)
    parent.add(g)
    return g
  }
  const materials = new Map()
  function mesh(parent, geo, color, x,y,z) {
    if (!materials.has(color)) {
      materials.set(color, color.isMaterial ? color : new T.MeshStandardMaterial({
        color, roughness: .34, metalness: color === silver ? .53 : .16
      }))
    }
    const part = new T.Mesh(geo, materials.get(color))
    part.position.set(x,y,z)
    parent.add(part)
    return part
  }
  function box(parent, color, x,y,z, w,h,d, radius = .035) {
    return mesh(parent, radius ? new RoundedBoxGeometry(w,h,d,2,radius) : new T.BoxGeometry(w,h,d), color,x,y,z)
  }
  function texture(width, height, paint) {
    const image = document.createElement('canvas')
    image.width = width
    image.height = height
    const paintTitle = paint(image.getContext('2d'), width, height)
    const map = new T.CanvasTexture(image)
    if (paintTitle) titles.push(() => {
      paintTitle()
      map.needsUpdate = true
    })
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    return new T.MeshBasicMaterial({ map, transparent:true, alphaTest:.1 })
  }
  function panel(parent, material, x,y,z,w,h) {
    return mesh(parent, new T.PlaneGeometry(w,h), material, x,y,z)
  }
  const pitch = .24, view = 3.97, span = 4.84
  const rose = 0xfc649c
  const devices = []
  const titles = []
  const tablets = {
    'zh-Hans':'平板', 'zh-Hant':'平板', bo:'ལེབ་གློག', en:'Tablet', ja:'タブレット',
    fr:'Tablette', es:'Tableta', de:'Tablet', ru:'Планшет', ko:'태블릿'
  }
  const themes = [
    { accent:'#f34f86', metal:rose, paper:'#fff8fb', bar:'#ffe2ee', muted:'#e8dfed', fg:'#20243b' },
    { accent:'#9274ff', metal:0x786de2, paper:'#16233a', bar:'#253451', muted:'#374867', fg:'#f4f6ff' },
    { accent:'#008979', metal:0x52beaf, paper:'#f5fffc', bar:'#d1f6ee', muted:'#d4e8ec', fg:'#102c3c' }
  ]
  function device(platform, kind, x,y,z, tilt,yaw,roll) {
    const body = group(x,y,z)
    body.rotation.set(tilt,yaw,roll)
    const entry = {platform, kind, body, home:body.position.clone()}
    devices.push(entry)
    return entry
  }

  // 分屏、平板双栏和手机单栏共享一条图文消息。
  function interfaceMap(entry, delivered) {
    const {kind,platform} = entry
    const desktop = kind === 'pc', tablet = kind === 'tablet'
    const {accent, paper, bar, muted, fg} = themes[platform]
    const [width,height] = desktop ? [880,482] : tablet ? [630,428] : [310,630]
    return texture(width, height, (ctx,w,h) => {
      function tile(x,y,a,b,r,c) {
        ctx.fillStyle = c
        ctx.beginPath()
        ctx.roundRect(x,y,a,b,r)
        ctx.fill()
      }
      function text(str,x,y,color,size,maxWidth,font='system-ui, sans-serif') {
        ctx.fillStyle = color
        ctx.font = 'bold '+size+'px '+font
        ctx.fillText(str,x,y,maxWidth)
      }
      function landscape(x,y,width,height) {
        ctx.save()
        ctx.translate(x,y)
        ctx.scale(width/240,height/160)
        const sky = ctx.createLinearGradient(0,0,0,150)
        sky.addColorStop(0,'#ffae87')
        sky.addColorStop(1,'#ffe0a7')
        tile(0,0,240,160,18,sky)
        ctx.clip()
        tile(151,17,54,54,27,'#fff8bd')
        for (const [x,y,color] of [[59,42,'#d15a90'],[161,72,'#8158cc'],[94,94,'#353974']]) {
          ctx.fillStyle = color
          ctx.beginPath()
          ctx.moveTo(x-130,164)
          ctx.lineTo(x,y)
          ctx.lineTo(x+126,164)
          ctx.fill()
        }
        ctx.restore()
      }
      function bubble(x,y,width,color,line) {
        tile(x,y,width,64,30,color)
        tile(x+22,y+16,width-44,10,5,line)
        tile(x+22,y+37,(width-44)*.64,9,5,line)
      }
      function receipt(x,y) {
        tile(x,y,101,55,27,accent)
        if (!delivered) {
          for (let i=0;i<3;i++) tile(x+22+i*23,y+22,11,11,6,'white')
          return
        }
        ctx.strokeStyle = 'white'
        ctx.lineWidth = 7
        ctx.lineCap = 'round'
        for (const start of [x+23,x+42]) {
          ctx.beginPath()
          ctx.moveTo(start,y+28)
          ctx.lineTo(start+10,y+38)
          ctx.lineTo(start+34,y+15)
          ctx.stroke()
        }
      }
      function mobileTitle() {
        const lang = document.documentElement.lang
        const harmony = lang === 'zh-Hans' ? '鸿蒙' : lang === 'zh-Hant' ? '鴻蒙' : 'HarmonyOS'
        const name = [tablet ? 'iPad' : 'iOS', 'Android', harmony][platform]
        if (tablet) {
          tile(0,0,w,107,0,bar)
          text((tablets[lang] || tablets.en)+'/'+name,34,78,fg,67,486)
          for (let i=0;i<3;i++) tile(540+i*22,48,13,13,7,fg)
        } else {
          tile(0,0,w,137,0,bar)
          const aperture = [92,23,55][platform]
          tile((w-aperture)/2,13,aperture,23,12,'#060b14')
          text(name,22,111,fg,58,266)
        }
      }
      tile(0,0,w,h,desktop ? 15 : 32,paper)
      ctx.clip()
      if (desktop) {
        tile(0,0,w,114,0,bar)
        if (platform) {
          for (const x of [38,69]) for (const y of [30,61]) tile(x,y,26,26,1,'#62b8ff')
          for (const x of [734,782,830]) tile(x,50,22,14,6,fg)
        } else {
          for (let i=0;i<3;i++) tile(34+i*44,44,28,28,14,['#ff6577','#ffbe33','#23cb88'][i])
        }
        text(platform ? 'PC/WindowsOS' : 'PC/MacOS',platform ? 129 : 188,82,fg,70,575)
        tile(0,114,467,h-114,0,'#131b2d')
        text('JobsBaseConfig',28,180,'#ff8fb2',46,415,'Menlo, monospace')
        const code = platform
          ? ['<ChatView>', '  <Message', '    media={photo}', '  />', '</ChatView>']
          : ['ChatView {', '  Message(', '    media: photo', '  )', '}']
        code.forEach((line,i) => {
          text(String(i+1),28,239+49*i,'#71809a',27,34,'Menlo, monospace')
          text(line,74,239+49*i,['#73dcff','#ffd69c','#ff95c2','#98e8ce'][i%4],37,378,'Menlo, monospace')
        })
        text('Web',498,183,fg,48,163)
        bubble(658,135,197,accent,'white')
        landscape(497,217,242,155)
        receipt(751,382)
        return
      }
      mobileTitle()
      if (tablet) {
        tile(0,107,222,321,0,muted)
        for (let i=0;i<3;i++) {
          const y = 144+i*88
          tile(22,y,53,53,27,['#8164ea','#ec749a','#39beab'][i])
          tile(91,y+6,104,13,7,fg)
          tile(91,y+31,71,11,6,fg)
        }
        bubble(250,135,176,muted,fg)
        bubble(429,207,174,accent,'white')
        landscape(249,228,158,120)
        receipt(499,302)
        tile(242,399,149,8,4,fg)
      } else {
        bubble(18,163,175,muted,fg)
        bubble(111,246,180,accent,'white')
        landscape(18,327,206,138)
        receipt(190,481)
        tile(22,557,266,37,19,muted)
        tile(248,561,29,29,15,accent)
        tile(109,609,92,7,4,fg)
      }
      return mobileTitle
    })
  }
  function display(entry, parent, z,w,h) {
    entry.face = panel(parent, interfaceMap(entry,true), 0,0,z,w,h)
    if (entry.kind === 'phone') entry.pending = interfaceMap(entry,false)
    entry.delivered = entry.face.material
  }

  // 后排电脑，一侧为带支架的显示器，另一侧为带键盘的笔记本。
  function desktop(platform,x) {
    const pc = device(platform,'pc',x,2.17,-2.12,-.07,platform ? .23 : -.23,platform ? .025 : -.025)
    const body = pc.body
    const frame = platform ? 0x526787 : silver
    box(body,frame,0,0,0,4.16,2.38,.18,.09)
    box(body,ink,0,0,.075,4.12,2.34,.085,.041)
    display(pc,body,.12,3.99,2.19)
    if (platform) {
      box(body,frame,0,-1.4,-.04,.55,.77,.23)
      box(body,silver,0,-1.78,.08,1.8,.12,.85,.06)
    } else {
      const base = group(0,-1.21,1.04,body)
      base.rotation.x = .17
      box(base,silver,0,0,0,4.33,.17,2.25,.08)
      box(base,ink,0,.091,-.23,3.9,.025,1.16,.012)
      const keycap = new RoundedBoxGeometry(.251,.039,.185,1,.018)
      for (let row=0; row<5; row++) {
        for (let col=0; col<14; col++) {
          if (row===4 && col>=4 && col<=9) continue
          mesh(base,keycap,row===3 && col===13 ? rose : 0x354159,(col-6.5)*.274,.117,-.68+row*.22)
        }
      }
      box(base,0x354159,0,.117,.2,1.62,.039,.185,.016)
      box(base,0x97a6bb,0,.093,.73,1.55,.012,.61)
      box(base,ink,0,0,1.12,.65,.052,.033)
    }
  }
  desktop(1,-2.16)
  desktop(0,2.16)

  function mobile(platform,kind) {
    const tablet = kind === 'tablet'
    const side = platform-1
    const entry = tablet
      ? device(platform,kind,side*3.18,-.09,side ? .82 : 1.17,-.16,-side*.27,-side*.095)
      : device(platform,kind,side*2.26,side ? -1.47 : -1.72,side ? 2.29 : 2.82,-.14,-side*.31,-side*.12)
    const {body} = entry
    const {metal} = themes[platform]
    const [width,height,depth] = tablet ? [3.07,2.16,.19] : [1.43,2.86,.25]
    box(body,metal,0,0,0,width,height,depth,depth/2)
    box(body,ink,0,0,.044,width-.026,height-.032,depth-.026,(depth-.026)/2)
    display(entry,body,depth/2+.035,width-.14,height-.145)
    box(body,silver,-width/2,height*.19,0,.029,.34,.09)
    box(body,silver,width/2,height*.15,0,.027,.38,.085)
    box(body,ink,0,-height/2,0,.23,.018,.077)
    const lensX = -width/2+.34, lensY = height/2-.34
    box(body,metal,lensX,lensY,-depth/2,.57,.58,.14,.069)
    for (const [x,y] of [[-.12,.14],[-.12,-.14],[.13,0]]) {
      mesh(body,new T.CylinderGeometry(.114,.114,.063,24),ink,lensX+x,lensY+y,-depth/2-.078).rotation.x = Math.PI/2
      mesh(body,new T.SphereGeometry(.067,16,10),0x314168,lensX+x,lensY+y,-depth/2-.085)
    }
  }
  for (const kind of ['tablet','phone']) {
    for (let platform=0; platform<3; platform++) mobile(platform,kind)
  }
  const period = 6, sentAt = 3.3, receivedAt = [4,4.25,4.5]
  const changes = [sentAt,...receivedAt,period+sentAt]
  function animate(phase, active, blend) {
    let moving = false
    for (const {body,home,platform,kind,face,pending,delivered} of devices) {
      const selected = (active===0 && platform===0)
        || (active===1 && kind!=='pc' && platform!==0)
        || (active===2 && kind==='pc')
      const y = home.y+(selected ? .21 : 0)
      const light = active < 0 || selected ? 1 : .61
      body.position.y = T.MathUtils.lerp(body.position.y,y,blend)
      body.position.z = T.MathUtils.lerp(body.position.z,home.z+(selected ? .27 : 0),blend)
      const brightness = T.MathUtils.lerp(face.material.color.r,light,blend)
      if (pending) {
        face.material = phase < sentAt || phase >= receivedAt[platform] ? delivered : pending
      }
      face.material.color.setScalar(brightness)
      if (Math.abs(body.position.y-y) > .001 || Math.abs(brightness-light) > .001) moving = true
    }
    return moving
  }
  // 旋转时按实体边界调节取景，避免外侧设备被裁掉。
  const bounds = new T.Box3()
  const part = new T.Box3()
  const bodies = []
  model.traverse(object => {
    if (!object.isMesh || object.material.transparent) return
    object.geometry.computeBoundingBox()
    bodies.push(object)
  })
  function fitCamera() {
    model.updateMatrixWorld()
    bounds.makeEmpty()
    for (const body of bodies) {
      bounds.union(part.copy(body.geometry.boundingBox).applyMatrix4(body.matrixWorld))
    }
    const { min, max } = bounds
    const padding = .24
    const zoom = Math.min(1, 2*camera.right/(max.x-min.x+2*padding),
                             2*camera.top/(max.y-min.y+2*padding))
    const dx = camera.right/zoom-padding
    const dy = camera.top/zoom-padding
    camera.position.x = T.MathUtils.clamp(0,max.x-dx,min.x+dx)
    camera.position.y = T.MathUtils.clamp(0,max.y-dy,min.y+dy)
    if (zoom !== camera.zoom) {
      camera.zoom=zoom
      camera.updateProjectionMatrix()
    }
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let rx=0, ry=0, drag, active=-1, visible=true, available=true
  let frame=0, previous=0, elapsed=0, timer
  function draw() {
    frame=0
    clearTimeout(timer)
    if (!visible || document.hidden || !available) return
    const now = performance.now()
    const dt = previous ? (now-previous)/1000 : 0
    previous = now
    if (!motion.matches) elapsed += dt
    model.rotation.set(pitch+rx,ry,0)
    const phase = motion.matches ? 0 : elapsed % period
    const moving = animate(phase,active,motion.matches ? 1 : 1-Math.exp(-12*Math.min(dt,.05)))
    fitCamera()
    renderer.render(scene,camera)
    if (motion.matches) return
    if (moving) schedule()
    else {
      // 静止时仅在回执变化时绘制，避免八台设备持续占用 GPU。
      const next = changes.find(at => at > phase)
      timer = setTimeout(schedule,Math.ceil((next-phase)*1000))
    }
  }
  function schedule() {
    if (!frame && visible && available && !document.hidden) frame=requestAnimationFrame(draw)
  }
  function layout() {
    const {width,height}=canvas.getBoundingClientRect()
    if (!width || !height) return
    const aspect=width/height
    const size=Math.max(view,span/aspect)
    Object.assign(camera,{left:-size*aspect,right:size*aspect,top:size,bottom:-size})
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    renderer.setSize(width,height,false)
    schedule()
  }
  new ResizeObserver(layout).observe(canvas)
  new MutationObserver(() => {
    for (const repaint of titles) repaint()
    schedule()
  }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    schedule()
  }).observe(holder)
  motion.addEventListener('change',schedule)
  document.addEventListener('visibilitychange',schedule)
  document.addEventListener('select-group',event=>{
    active=event.detail
    schedule()
  })
  canvas.onpointerdown=event=>{
    if (event.button || !event.isPrimary) return
    canvas.setPointerCapture(event.pointerId)
    drag={x:event.clientX,y:event.clientY,rx,ry,id:event.pointerId}
  }
  canvas.onpointermove=event=>{
    if (event.pointerId!==drag?.id) return
    ry=drag.ry+(event.clientX-drag.x)*.012
    rx=T.MathUtils.clamp(drag.rx+(event.clientY-drag.y)*.01,-.65,.77)
    schedule()
  }
  canvas.onlostpointercapture=()=>{drag=null}
  function restore() {
    rx=ry=0
    schedule()
  }
  canvas.onkeydown=event=>{
    if (event.key==='Home') restore()
    else if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
      ry+=event.key==='ArrowLeft' ? -.3 : .3
      schedule()
    } else return
    event.preventDefault()
  }
  holder.querySelector('.restore').onclick=restore
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault()
    available=false
    holder.classList.remove('live')
  })
  canvas.addEventListener('webglcontextrestored',()=>{
    available=true
    holder.classList.add('live')
    layout()
  })
  holder.classList.add('live')
  layout()
}
