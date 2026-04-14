import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

// Build a simple human-like figure from primitives
function createHuman(): THREE.Group {
  const human = new THREE.Group()

  const skin = new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.6, metalness: 0.1 })
  const dark = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.7, metalness: 0.1 })
  const face = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.5 })

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.75, 0.28), skin)
  torso.position.y = 1.05
  torso.castShadow = true
  human.add(torso)

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), face)
  head.position.y = 1.65
  head.castShadow = true
  human.add(head)

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 12), face)
  neck.position.y = 1.47
  human.add(neck)

  // Left arm
  const lArm = new THREE.Group()
  const lUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.38, 10), dark)
  lUpperArm.position.y = -0.19
  lArm.add(lUpperArm)
  const lForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.35, 10), face)
  lForearm.position.y = -0.56
  lArm.add(lForearm)
  lArm.position.set(-0.35, 1.38, 0)
  lArm.rotation.z = 0.15
  human.add(lArm)

  // Right arm
  const rArm = new THREE.Group()
  const rUpperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.38, 10), dark)
  rUpperArm.position.y = -0.19
  rArm.add(rUpperArm)
  const rForearm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.35, 10), face)
  rForearm.position.y = -0.56
  rArm.add(rForearm)
  rArm.position.set(0.35, 1.38, 0)
  rArm.rotation.z = -0.15
  human.add(rArm)

  // Hips
  const hips = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.26), dark)
  hips.position.y = 0.64
  hips.castShadow = true
  human.add(hips)

  // Left leg
  const lLeg = new THREE.Group()
  const lThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.42, 10), dark)
  lThigh.position.y = -0.21
  lLeg.add(lThigh)
  const lShin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.4, 10), skin)
  lShin.position.y = -0.62
  lLeg.add(lShin)
  const lFoot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.22), dark)
  lFoot.position.set(0, -0.86, 0.05)
  lLeg.add(lFoot)
  lLeg.position.set(-0.14, 0.53, 0)
  human.add(lLeg)

  // Right leg
  const rLeg = new THREE.Group()
  const rThigh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.42, 10), dark)
  rThigh.position.y = -0.21
  rLeg.add(rThigh)
  const rShin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.4, 10), skin)
  rShin.position.y = -0.62
  rLeg.add(rShin)
  const rFoot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.22), dark)
  rFoot.position.set(0, -0.86, 0.05)
  rLeg.add(rFoot)
  rLeg.position.set(0.14, 0.53, 0)
  human.add(rLeg)

  // Store refs for animation
  ;(human as any).parts = { lArm, rArm, lLeg, rLeg, torso, head }

  human.scale.set(1.1, 1.1, 1.1)
  return human
}

export default function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current!
    const W = mount.clientWidth
    const H = mount.clientHeight

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mount.appendChild(renderer.domElement)

    // Scene
    const scene = new THREE.Scene()

    // Camera
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100)
    camera.position.set(0, 1.4, 5)
    camera.lookAt(0, 1.2, 0)

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambient)

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.8)
    dirLight.position.set(4, 8, 5)
    dirLight.castShadow = true
    dirLight.shadow.mapSize.set(1024, 1024)
    dirLight.shadow.camera.near = 0.5
    dirLight.shadow.camera.far = 30
    dirLight.shadow.camera.left = -5
    dirLight.shadow.camera.right = 5
    dirLight.shadow.camera.top = 5
    dirLight.shadow.camera.bottom = -5
    scene.add(dirLight)

    const fillLight = new THREE.DirectionalLight(0x6366f1, 0.6)
    fillLight.position.set(-4, 3, -2)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xa78bfa, 0.4)
    rimLight.position.set(0, 5, -5)
    scene.add(rimLight)

    // Ground plane (receives shadow)
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.ShadowMaterial({ opacity: 0.25 })
    )
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -0.02
    ground.receiveShadow = true
    scene.add(ground)

    // Human
    const human = createHuman()
    human.position.set(-4, 0, 0)
    human.rotation.y = 0.4
    scene.add(human)

    const { lArm, rArm, lLeg, rLeg } = (human as any).parts as {
      lArm: THREE.Group; rArm: THREE.Group
      lLeg: THREE.Group; rLeg: THREE.Group
    }

    // GSAP timeline — walk-in from left
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })

    // Walk across screen
    tl.to(human.position, { x: 1.2, duration: 3.2, ease: 'power1.inOut' }, 0)
    tl.to(human.rotation, { y: -0.25, duration: 3.2, ease: 'power1.inOut' }, 0)

    // Camera follow
    tl.to(camera.position, { x: 0.6, duration: 3.2, ease: 'power1.inOut' }, 0)

    // Arm swing (walking motion)
    tl.to(lArm.rotation, { x: 0.6, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 7 }, 0)
    tl.to(rArm.rotation, { x: -0.6, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 7 }, 0)

    // Leg swing
    tl.to(lLeg.rotation, { x: 0.5, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 7 }, 0)
    tl.to(rLeg.rotation, { x: -0.5, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 7 }, 0)

    // Body bob (up-down while walking)
    tl.to(human.position, {
      y: 0.06,
      duration: 0.22,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: 14,
    }, 0)

    // After walk — idle breathing
    tl.to(human.scale, { y: 1.13, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }, '+=0.2')

    // Idle arm sway
    tl.to(lArm.rotation, { z: 0.22, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }, '-=1.8')
    tl.to(rArm.rotation, { z: -0.22, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 }, '-=1.8')

    // Render loop
    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      camera.lookAt(human.position.x, 1.2, 0)
      renderer.render(scene, camera)
    }
    animate()

    // Resize
    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(animId)
      tl.kill()
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="w-full h-full" />
}
