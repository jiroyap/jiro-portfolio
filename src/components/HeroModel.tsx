import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroModel() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // ── Renderer ──────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // ── Scene & Camera ────────────────────────────────────────
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.set(0, 0.3, 4.5)

    // ── Lighting ──────────────────────────────────────────────
    // Warm orange rim light from the right — matches the reference image
    const rimLight = new THREE.PointLight(0xff4400, 3, 8)
    rimLight.position.set(2.5, -0.5, 1)
    scene.add(rimLight)

    // Cool fill from left
    const fillLight = new THREE.PointLight(0x2244ff, 0.6, 10)
    fillLight.position.set(-3, 1, 2)
    scene.add(fillLight)

    // Ambient
    scene.add(new THREE.AmbientLight(0xffffff, 0.05))

    // ── Build the head geometry ───────────────────────────────
    // Use a SphereGeometry deformed to look like a head
    const headGeo = new THREE.SphereGeometry(1, 64, 64)

    // Deform vertices to create a head-like silhouette
    const pos = headGeo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = pos.getZ(i)

      // Elongate vertically (head taller than sphere)
      const ny = y * 1.25

      // Flatten the back of the head
      const nz = z < 0 ? z * 0.75 : z * 1.0

      // Narrow the chin area
      const chinFactor = y < -0.4 ? 1.0 - (Math.abs(y + 0.4) * 0.3) : 1.0
      const nx = x * chinFactor

      // Add neck — extend bottom
      const neckFactor = y < -0.85 ? 0.45 : 1.0
      const finalX = nx * neckFactor
      const finalZ = nz * (y < -0.85 ? 0.5 : 1.0)
      const finalY = y < -0.85 ? (ny - (Math.abs(y + 0.85) * 0.8)) : ny

      pos.setXYZ(i, finalX, finalY, finalZ)
    }
    headGeo.computeVertexNormals()

    // ── Dark base mesh (the black body) ───────────────────────
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      roughness: 0.3,
      metalness: 0.7,
    })
    const baseMesh = new THREE.Mesh(headGeo, baseMat)
    baseMesh.position.y = -0.2
    scene.add(baseMesh)

    // ── Contour lines (the topographic white lines) ───────────
    // Create multiple slightly scaled wireframe rings
    const lineGroup = new THREE.Group()
    const numLines = 32

    for (let li = 0; li < numLines; li++) {
      // Each ring is a horizontal cross-section at a different Y height
      const t = li / (numLines - 1)
      const yLevel = -1.1 + t * 2.5 // from bottom to top of head

      // Create a ring curve by sampling the head surface at this Y level
      const points: THREE.Vector3[] = []
      const segments = 128

      for (let si = 0; si <= segments; si++) {
        const angle = (si / segments) * Math.PI * 2

        // Sample the head geometry at this Y level
        // Use the same deformation logic
        const rawY = yLevel
        const normalizedY = rawY / 1.25 // inverse of elongation

        // Radius at this height on a sphere: r = sqrt(1 - y²)
        const r2 = 1 - normalizedY * normalizedY
        if (r2 <= 0) continue
        const r = Math.sqrt(r2)

        const rawX = Math.cos(angle) * r
        const rawZ = Math.sin(angle) * r

        // Apply head deformation
        const chinFactor = rawY < -0.4 ? 1.0 - (Math.abs(rawY + 0.4) * 0.3) : 1.0
        const nx = rawX * chinFactor
        const nz = rawZ < 0 ? rawZ * 0.75 : rawZ
        const ny = rawY * 1.25

        // Add slight undulation for organic look
        const wave = Math.sin(si * 0.08 + li * 0.4) * 0.015 +
                     Math.cos(si * 0.13 + li * 0.7) * 0.01

        points.push(new THREE.Vector3(nx + wave, ny, nz + wave * 0.5))
      }

      if (points.length < 3) continue

      const curve = new THREE.CatmullRomCurve3(points, true)
      const linePoints = curve.getPoints(200)
      const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints)

      // Vary brightness — lines near face are brighter
      const faceFacing = Math.abs(Math.cos(0)) // simplified
      const brightness = 0.5 + faceFacing * 0.5
      const lineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(brightness, brightness, brightness),
        transparent: true,
        opacity: 0.7 + (t > 0.3 && t < 0.85 ? 0.3 : 0), // brighter on face area
      })

      const line = new THREE.Line(lineGeo, lineMat)
      lineGroup.add(line)
    }

    lineGroup.position.y = -0.2
    scene.add(lineGroup)

    // ── Neck / body stub ─────────────────────────────────────
    const neckGeo = new THREE.CylinderGeometry(0.38, 0.52, 0.8, 32)
    const neckMesh = new THREE.Mesh(neckGeo, baseMat)
    neckMesh.position.y = -1.65
    scene.add(neckMesh)

    // Shoulder stub
    const shoulderGeo = new THREE.CylinderGeometry(0.72, 0.9, 0.5, 32)
    const shoulderMesh = new THREE.Mesh(shoulderGeo, baseMat)
    shoulderMesh.position.y = -2.2
    scene.add(shoulderMesh)

    // ── Mouse parallax ───────────────────────────────────────
    let mouseX = 0
    let mouseY = 0
    let targetRotX = 0
    let targetRotY = 0

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // ── Resize ───────────────────────────────────────────────
    const onResize = () => {
      if (!mount) return
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }
    window.addEventListener('resize', onResize)

    // ── Animation loop ────────────────────────────────────────
    let animId: number
    let time = 0

    const animate = () => {
      animId = requestAnimationFrame(animate)
      time += 0.008

      // Slow auto rotation
      targetRotY += 0.004

      // Mouse influence
      const targetX = mouseY * 0.15
      const targetY = targetRotY + mouseX * 0.2

      baseMesh.rotation.x += (targetX - baseMesh.rotation.x) * 0.05
      baseMesh.rotation.y += (targetY - baseMesh.rotation.y) * 0.05
      lineGroup.rotation.x = baseMesh.rotation.x
      lineGroup.rotation.y = baseMesh.rotation.y
      neckMesh.rotation.y = baseMesh.rotation.y
      shoulderMesh.rotation.y = baseMesh.rotation.y

      // Pulsing rim light
      rimLight.intensity = 2.5 + Math.sin(time * 1.5) * 0.8

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0"
      style={{ zIndex: 1 }}
    />
  )
}
