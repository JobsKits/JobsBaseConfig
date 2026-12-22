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
  const ink = 0x172135, silver = 0xb4c3d6, snow = 0xf9fbff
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
    paint(image.getContext('2d'), width, height)
    const map = new T.CanvasTexture(image)
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    return new T.MeshBasicMaterial({ map, transparent:true, alphaTest:.1 })
  }
  function panel(parent, material, x,y,z,w,h) {
    return mesh(parent, new T.PlaneGeometry(w,h), material, x,y,z)
  }
  // The same conversation is rendered in three host layouts.
  const pitch = .24, yaw = -.14, roll = -.035, view = 3.86, span = 4.64
  const rose = 0xfc649c
  function interfaceMap(type, delivered) {
    const web = type === 2, dark = type === 1
    return texture(web ? 1240 : 440, web ? 744 : 896, (ctx,w,h) => {
      function tile(x,y,a,b,r,c) {
        ctx.fillStyle = c
        ctx.beginPath()
        ctx.roundRect(x,y,a,b,r)
        ctx.fill()
      }
      const text = (str,x,y,c,size) => {
        ctx.fillStyle = c
        ctx.font = 'bold '+size+'px Menlo, monospace'
        ctx.fillText(str,x,y)
      }
      const bg = dark ? '#152033' : '#fff8fc'
      const fg = dark ? '#e6eeff' : '#172135'
      const muted = dark ? '#394961' : '#e2ddea'
      const pink = '#fa5089'
      tile(0,0,w,h,web?26:56,bg)
      ctx.clip()
      if (web) {
        tile(0,0,w,69,0,'#273248')
        for (let i=0;i<3;i++) tile(29+i*36,25,19,19,10,['#ff798d','#ffcc59','#55deaa'][i])
        tile(176,14,336,42,20,'#3b4861')
        text('localhost',205,45,'#d6e1ef',27)
        tile(0,69,550,700,0,'#131b2d')
        text('JobsBaseConfig',46,149,'#ff8fb2',42)
        const code = ['<ChatView>', '  <Message', '    id={42}', '    media={photo}', '  />', '  <Receipt />', '</ChatView>']
        code.forEach((line,i) => {
          text(String(i+1),43,235+59*i,'#71809a',27)
          text(line,93,235+59*i,['#73dcff','#ffd69c','#ff95c2','#98e8ce'][i%4],37)
        })
        tile(45,664,28,28,14,'#61e4a4')
        text('Web',95,692,'#d5e2f7',38)
        ctx.translate(658,79)
        ctx.scale(1.08,.84)
      } else {
        tile(0,0,w,140,0,dark?'#223149':'#ffe5ef')
        if (!dark) tile(153,16,134,36,18,'#111523')
        else tile(203,17,30,30,15,'#050810')
        tile(162,861,116,9,6,fg)
      }
      text(['iOS','Android','Web'][type],30,113,fg,43)
      for (let i=0;i<3;i++) tile(341+i*21,87,12,12,6,fg)
      tile(23,170,63,63,32,'#7a6afa')
      tile(101,165,220,80,34,muted)
      tile(127,185,145,13,7,fg)
      tile(127,211,94,12,6,fg)
      tile(171,278,241,80,34,pink)
      tile(197,299,177,13,7,'white')
      tile(197,325,110,12,6,'white')
      tile(23,394,63,63,32,'#7a6afa')
      tile(101,391,266,192,24,'#ffbf90')
      ctx.save()
      ctx.clip()
      tile(251,414,64,64,32,'#fffab7')
      for (const [x,y,color] of [[167,440,'#cf639e'],[268,469,'#7357c4'],[186,505,'#363c78']]) {
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.moveTo(x-170,620)
        ctx.lineTo(x,y)
        ctx.lineTo(x+180,620)
        ctx.fill()
      }
      ctx.restore()
      if (delivered) {
        tile(253,620,159,89,40,pink)
        ctx.strokeStyle = 'white'
        ctx.lineWidth = 11
        ctx.lineCap = 'round'
        for (const x of [289,320]) {
          ctx.beginPath()
          ctx.moveTo(x,662)
          ctx.lineTo(x+17,680)
          ctx.lineTo(x+53,643)
          ctx.stroke()
        }
      } else {
        for (let i=0;i<3;i++) tile(291+i*29,657,17,17,9,pink)
      }
      tile(22,746,396,76,37,muted)
      tile(333,753,61,61,30,pink)
      text('+',44,799,fg,46)
      text('↑',350,801,'white',45)
    })
  }
  const screens = []
  function display(parent, type, z,w,h) {
    const states = [interfaceMap(type, false), interfaceMap(type, true)]
    screens[type] = { states, face:panel(parent, states[1], 0,0,z,w,h) }
  }
  const web = group(0,1.12,-.82)
  const lid = group(0,0,0,web)
  lid.rotation.x = -.13
  box(lid,silver,0,0,0,5.97,3.68,.25,.12)
  box(lid,ink,0,0,.09,5.91,3.61,.13,.064)
  display(lid,2,.16,5.72,3.42)
  box(web,silver,0,-1.88,1.54,6.07,.21,3.25,.1)
  box(web,ink,0,-1.782,1.04,5.55,.03,1.64,.014)
  const keycap = new RoundedBoxGeometry(.361,.048,.265,1,.024)
  for (let row=0; row<5; row++) {
    for (let col=0; col<14; col++) {
      if (row===4 && col>=4 && col<=9) continue
      mesh(web,keycap,row===3 && col===13 ? rose : 0x354159,(col-6.5)*.393,-1.747,.407+row*.315)
    }
  }
  box(web,0x354159,0,-1.747,1.67,2.32,.048,.265)
  box(web,0x97a6bb,0,-1.773,2.49,2.2,.014,1.02)
  box(web,0xcbd4e4,0,-1.765,2.49,2.15,.01,.97)
  box(web,ink,0,-1.87,3.164,.9,.073,.04)
  function handset(type, x,y,z) {
    const phone = group(x,y,z)
    phone.rotation.set(-.09, type ? -.11 : .73, type ? -.12 : .115)
    const paint = type ? 0x5952bb : rose
    box(phone,paint,0,0,0,1.9,3.75,.39,.19)
    box(phone,ink,0,0,.072,1.876,3.71,.292,.146)
    display(phone,type,.22,1.76,3.58)
    box(phone,silver,-.95,.6,0,.037,.46,.118)
    box(phone,silver,.949,.36,0,.03,.52,.12)
    box(phone,ink,0,-1.873,0,.32,.022,.104)
    box(phone,paint,-.37,1.29,-.206,.88,.89,.16,.078)
    for (const [x,y] of [[-.56,1.51],[-.56,1.1],[-.167,1.28]]) {
      mesh(phone,new T.CylinderGeometry(.169,.169,.09,28),ink,x,y,-.307).rotation.x = Math.PI/2
      mesh(phone,new T.SphereGeometry(.098,16,10),0x314168,x,y,-.311)
    }
    return phone
  }
  const receipt = group(.35,-1.56,3.54)
  receipt.rotation.z = .07
  box(receipt,rose,0,0,0,2.16,1,.64,.31)
  const tail = mesh(receipt,new T.ConeGeometry(.31,.69,32),rose,-.61,-.43,0)
  tail.rotation.z = Math.PI-.49
  const dots = [-.48,0,.48].map(x=>mesh(receipt,new T.SphereGeometry(.139,24,18),snow,x,0,.32))
  const devices = [handset(0,-2.74,-.13,3.55),handset(1,3.66,-.08,3.56),web]
  const poses = devices.map(d=>d.position.clone())
  function animate(seconds, active, blend) {
    dots.forEach((dot,index)=>{
      const phase = (seconds % 6 - 3.3) * 5 - index
      dot.position.y = phase > 0 && phase < Math.PI ? Math.sin(phase)*.16 : 0
    })
    devices.forEach((device,i) => {
      const selected = active===i
      const goal = poses[i].clone()
      if (selected) {
        goal.y += .38
        goal.z += i===2 ? .24 : .62
        if (i!==2) goal.x *= .81
      } else if (active===2) goal.x *= 1.04
      device.position.lerp(goal,blend)
      const {face,states} = screens[i]
      const phase = seconds % 6
      face.material = states[Number(phase < 3.3 || phase > 4 + [0,.5,.25][i])]
    })
  }
  // Fit the physical parts as they turn. Transparent artwork can extend past a disc's rim.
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
  let frame=0, previous=0, elapsed=0
  function draw() {
    frame=0
    if (!visible || document.hidden || !available) return
    const now = performance.now()
    const dt = Math.min(.05,(now-previous)/1000)
    previous = now
    if (!motion.matches) elapsed += dt
    model.rotation.set(pitch+rx,yaw+ry,roll)
    animate(motion.matches ? 0 : elapsed,active,motion.matches ? 1 : 1-Math.exp(-12*dt))
    fitCamera()
    renderer.render(scene,camera)
    if (!motion.matches) schedule()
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
