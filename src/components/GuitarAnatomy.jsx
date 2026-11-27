import { useEffect, useRef, useState } from 'react'
import { Rotate3d } from 'lucide-react'
import * as THREE from 'three'
import { FINISHES, PICKUP_COLORS, WOODS } from '../data/configurator'

function woodTexture(color) {
  const canvas = document.createElement('canvas')
  canvas.width = 512; canvas.height = 512
  const ctx = canvas.getContext('2d')
  const base = new THREE.Color(color)
  ctx.fillStyle = `#${base.getHexString()}`; ctx.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 180; i += 1) {
    const y = Math.random() * 512
    ctx.beginPath(); ctx.moveTo(0, y)
    ctx.bezierCurveTo(150, y + Math.random() * 10, 360, y - Math.random() * 12, 512, y + Math.random() * 8)
    ctx.strokeStyle = `rgba(${i % 3 ? '255,230,190' : '58,30,16'},${Math.random() * 0.11 + 0.02})`
    ctx.lineWidth = Math.random() * 2 + .3; ctx.stroke()
  }
  const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace
  return map
}

export default function GuitarAnatomy({ config }) {
  const stageRef = useRef(null)
  const configRef = useRef(config)
  const syncOptionsRef = useRef(null)
  configRef.current = config

  useEffect(() => {
    const stage = stageRef.current
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { return }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
    stage.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 60)
    camera.position.set(0, .2, 11.2)
    scene.add(new THREE.HemisphereLight(0xffead0, 0x17100b, 2.1))
    const light = new THREE.DirectionalLight(0xffe2bd, 3.1); light.position.set(-3, 5, 7); scene.add(light)
    const fill = new THREE.DirectionalLight(0xd9e1ef, 1.4); fill.position.set(5, 1, 4); scene.add(fill)
    const rim = new THREE.DirectionalLight(0xc9954d, 2.4); rim.position.set(1, 4, -4); scene.add(rim)

    const guitar = new THREE.Group(); scene.add(guitar)
    const material = (color, roughness = .3, metalness = 0) => new THREE.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat: .55, clearcoatRoughness: .2 })
    const place = (group, geometry, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
      const mesh = new THREE.Mesh(geometry, mat); mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz); group.add(mesh); return mesh
    }
    const bodyMat = material(0xffffff, .22)
    const body = new THREE.Group(); guitar.add(body)
    const outline = new THREE.Shape()
    outline.moveTo(-.06, .72)
    outline.bezierCurveTo(-.48, .93, -1.03, .84, -1.18, .36)
    outline.bezierCurveTo(-1.35, -.08, -.94, -.38, -.98, -.78)
    outline.bezierCurveTo(-1.17, -1.26, -1.25, -1.83, -.88, -2.23)
    outline.bezierCurveTo(-.56, -2.58, -.22, -2.62, 0, -2.5)
    outline.bezierCurveTo(.22, -2.62, .56, -2.58, .88, -2.23)
    outline.bezierCurveTo(1.25, -1.83, 1.17, -1.26, .98, -.78)
    outline.bezierCurveTo(.94, -.38, 1.35, -.08, 1.18, .36)
    outline.bezierCurveTo(1.03, .84, .48, .93, .06, .72)
    outline.lineTo(-.06, .72)
    const bodyGeo = new THREE.ExtrudeGeometry(outline, { depth: .38, bevelEnabled: true, bevelSegments: 8, bevelSize: .09, bevelThickness: .08, curveSegments: 32 })
    bodyGeo.translate(0, 0, -.19)
    place(body, bodyGeo, bodyMat, 0, -1.35, 0)
    const binding = material(0xd2b87d, .24, .18)
    const neckGroup = new THREE.Group(); guitar.add(neckGroup)
    place(neckGroup, new THREE.BoxGeometry(.34, 4.05, .2), material(0x815334, .38), 0, 1.14, -.015)
    const fretboard = place(neckGroup, new THREE.BoxGeometry(.37, 4, .07), material(0x211913, .3), 0, 1.15, .11)
    // Fine binding along the fretboard edges
    ;[-.2, .2].forEach(x => place(neckGroup, new THREE.BoxGeometry(.018, 4, .018), binding, x, 1.15, .15))
    const fretMaterials = []
    for (let i = 0; i < 22; i += 1) {
      const y = 3.08 - i * .176
      const fretMaterial = material(0xd5d3ca, .2, .88); fretMaterials.push(fretMaterial)
      place(neckGroup, new THREE.BoxGeometry(.36, .018, .035), fretMaterial, 0, y, .16)
    }
    ;[2.43, 1.72, 1.01, .3, -.28].forEach(y => place(neckGroup, new THREE.SphereGeometry(.035, 16, 12), material(0xe8e3d6, .3), 0, y, .157))
    const headShape = new THREE.Shape(); headShape.moveTo(-.18, 0); headShape.lineTo(-.23, .72); headShape.quadraticCurveTo(0, .94, .24, .68); headShape.lineTo(.17, 0); headShape.closePath()
    const headGeo = new THREE.ExtrudeGeometry(headShape, { depth: .16, bevelEnabled: true, bevelSegments: 4, bevelSize: .035, bevelThickness: .035 })
    place(guitar, headGeo, material(0x161616, .2), 0, 3.05, 0)
    const pickupMat = material(0x141414, .24, .1)
    const pickups = []
    ;[-.78, -1.34].forEach(y => {
      const cover = place(guitar, new THREE.BoxGeometry(.78, .24, .12), pickupMat, 0, y, .24); pickups.push(cover)
      for (let i = 0; i < 6; i += 1) place(guitar, new THREE.CylinderGeometry(.022, .022, .028, 16), material(0xc5c0b5, .17, .85), -.3 + i * .12, y, .31, Math.PI / 2)
    })
    // Bridge, saddles, knobs, switch, tuning machines and strings
    place(guitar, new THREE.BoxGeometry(.82, .26, .12), material(0x9d9b95, .2, .9), 0, -1.94, .23)
    for (let i = 0; i < 6; i += 1) place(guitar, new THREE.BoxGeometry(.105, .11, .13), material(0xd1c9b9, .18, .88), -.31 + i * .124, -1.94, .3)
    ;[[.57, -2.23], [.78, -2.02]].forEach(([x, y]) => place(guitar, new THREE.CylinderGeometry(.105, .105, .12, 32), material(0x171717, .22), x, y, .24, Math.PI / 2))
    place(guitar, new THREE.BoxGeometry(.08, .22, .07), material(0xc3c0b8, .2, .8), -.6, -1.42, .22)
    ;[3.28, 3.52, 3.76].forEach(y => [-1, 1].forEach(side => {
      place(guitar, new THREE.CylinderGeometry(.035, .035, .21, 20), material(0xc2c1bd, .17, .9), side * .25, y, .02, 0, 0, Math.PI / 2)
      place(guitar, new THREE.SphereGeometry(.07, 20, 16), material(0xd3d0c8, .2, .75), side * .38, y, .02)
    }))
    for (let i = 0; i < 6; i += 1) place(guitar, new THREE.CylinderGeometry(.006 + i * .001, .006 + i * .001, 6.35, 8), material(0xd7d5cf, .14, .95), (i - 2.5) * .052, .55, .28)

    let rotation = 0, drag = 0, down = null
    const onDown = e => { down = { x: e.clientX, rotation: drag }; stage.setPointerCapture(e.pointerId) }
    const onMove = e => { if (down) drag = down.rotation + (e.clientX - down.x) * .008 }
    const onUp = () => { down = null }
    stage.addEventListener('pointerdown', onDown); stage.addEventListener('pointermove', onMove); stage.addEventListener('pointerup', onUp)
    const resize = new ResizeObserver(() => {
      const width = stage.clientWidth, height = stage.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix()
    })
    resize.observe(stage)
    const syncOptions = () => {
      const current = configRef.current
      const wood = WOODS.find(item => item.id === current.wood) ?? WOODS[0]
      const finish = FINISHES.find(item => item.id === current.finish) ?? FINISHES[0]
      const pickupColor = PICKUP_COLORS.find(item => item.id === current.pickupColor) ?? PICKUP_COLORS[0]
      bodyMat.map?.dispose(); bodyMat.map = woodTexture(wood.color); bodyMat.color.set(0xffffff)
      bodyMat.roughness = finish.roughness
      bodyMat.clearcoat = current.finish === 'gloss' ? 1 : current.finish === 'satin' ? .42 : .08
      bodyMat.needsUpdate = true
      pickups.forEach(mesh => { mesh.material.color.setHex(pickupColor.color); mesh.material.needsUpdate = true })
      const fretHeight = current.fretType === 'jumbo' ? .034 : .018
      fretMaterials.forEach((_, index) => {
        const fret = neckGroup.children.find(child => child.material === fretMaterials[index])
        if (fret) fret.scale.y = fretHeight / .018
      })
      fretboard.material.color.setHex(current.fretType === 'scalloped' ? 0x302017 : 0x211913)
    }
    syncOptionsRef.current = syncOptions
    syncOptions()
    let frame
    const render = time => { frame = requestAnimationFrame(render); guitar.rotation.y += (drag + Math.sin(time * .0003) * .1 - guitar.rotation.y) * .05; renderer.render(scene, camera) }
    frame = requestAnimationFrame(render)
    return () => {
      syncOptionsRef.current = null
      cancelAnimationFrame(frame); resize.disconnect()
      stage.removeEventListener('pointerdown', onDown); stage.removeEventListener('pointermove', onMove); stage.removeEventListener('pointerup', onUp)
      scene.traverse(object => { object.geometry?.dispose(); if (Array.isArray(object.material)) object.material.forEach(m => m.dispose()); else object.material?.dispose() })
      bodyMat.map?.dispose()
      renderer.dispose(); renderer.domElement.remove()
    }
  }, [])

  useEffect(() => {
    syncOptionsRef.current?.()
  }, [config])

  return (
    <div className="guitar-preview">
      <div className="guitar-preview-meta"><div><span className="preview-live-dot" /><span>Configuración en vivo</span></div><span>MODELO 3D · 360°</span></div>
      <div ref={stageRef} className="guitar-photo-stage guitar-model-stage" role="img" aria-label="Guitarra eléctrica 3D interactiva">
        <div className="preview-light preview-light-one" /><div className="preview-light preview-light-two" />
        <span className="photo-caption"><Rotate3d size={14} aria-hidden /> Arrastra para girar <span>·</span> materiales actualizados al elegir</span>
      </div>
      <div className="guitar-preview-footer"><div><span className="eyebrow">Tu instrumento</span><h3>Vista 3D personalizable</h3></div><span className="preview-reset">Gira 360° <span>↗</span></span></div>
    </div>
  )
}
