import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment, MeshWobbleMaterial } from '@react-three/drei'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ── Particles ── */
function Particles({ count = 300 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14
    }
    return arr
  }, [count])

  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.y = s.clock.elapsedTime * 0.03
      ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.02) * 0.1
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#c9f31d" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

/* ── Central sphere ── */
function CoreSphere() {
  const ref = useRef()
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.x = s.clock.elapsedTime * 0.15
      ref.current.rotation.z = s.clock.elapsedTime * 0.1
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={ref} scale={2.2}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshDistortMaterial color="#c9f31d" roughness={0.15} metalness={0.9} distort={0.35} speed={1.8} transparent opacity={0.9} />
      </mesh>
    </Float>
  )
}

/* ── Orbit rings ── */
function Ring({ radius = 3, speed = 0.3, color = '#c9f31d', opacity = 0.3 }) {
  const ref = useRef()
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.z = s.clock.elapsedTime * speed
      ref.current.rotation.x = 0.5 + Math.sin(s.clock.elapsedTime * 0.3) * 0.2
    }
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.012, 16, 120]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  )
}

/* ── Floating wireframe shapes ── */
function FloatingShapes() {
  const group = useRef()
  const shapes = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => ({
      pos: [(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 5],
      scale: Math.random() * 0.25 + 0.08,
      speed: Math.random() * 1.5 + 0.5,
    })),
  [])

  useFrame((s) => {
    if (group.current) group.current.rotation.y = s.clock.elapsedTime * 0.02
  })

  return (
    <group ref={group}>
      {shapes.map((s, i) => (
        <Float key={i} speed={s.speed} rotationIntensity={2} floatIntensity={1.2}>
          <mesh position={s.pos} scale={s.scale}>
            {i % 3 === 0 ? <octahedronGeometry args={[1]} /> : i % 3 === 1 ? <boxGeometry args={[1, 1, 1]} /> : <tetrahedronGeometry args={[1]} />}
            <MeshWobbleMaterial color={i % 2 === 0 ? '#c9f31d' : '#ffffff'} factor={0.3} speed={0.8} transparent opacity={0.35} wireframe />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

/* ── Main Reel Section ── */
export default function Reel() {
  const wrapperRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(wrapperRef.current, { y: 60, opacity: 0 }, {
        y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: wrapperRef.current, start: 'top 90%' },
      })
    }, wrapperRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={wrapperRef} className="relative w-full px-6 md:px-10 lg:px-16 -mt-10 mb-0 opacity-0">
      <div className="relative w-full aspect-[16/8] md:aspect-[16/7] rounded-2xl overflow-hidden bg-bg-secondary border border-border">
        {/* 3D Canvas */}
        <Canvas camera={{ position: [0, 0, 8], fov: 42 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <pointLight position={[-4, -3, -4]} intensity={0.4} color="#c9f31d" />
          <CoreSphere />
          <Particles />
          <FloatingShapes />
          <Ring radius={3.5} speed={0.25} />
          <Ring radius={4} speed={-0.15} color="#ffffff" opacity={0.15} />
          <Ring radius={4.5} speed={0.1} opacity={0.2} />
          <Environment preset="night" />
        </Canvas>

        {/* Play button overlay (like griflan video) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative">
            <div className="play-pulse" />
            <div className="play-pulse" style={{ animationDelay: '0.8s' }} />
            <button
              className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border border-accent/60 bg-bg/40 backdrop-blur-md flex items-center justify-center pointer-events-auto hover:bg-accent/20 transition-all duration-400 group"
              data-hover
              onClick={() => {}}
            >
              <svg width="20" height="24" viewBox="0 0 20 24" fill="none" className="ml-1 text-accent group-hover:scale-110 transition-transform">
                <path d="M0 0L20 12L0 24V0Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom-left label */}
        <div className="absolute bottom-5 left-6 flex items-center gap-3">
          <span className="text-[11px] uppercase tracking-[0.2em] text-text-muted">Interactive 3D</span>
        </div>

        {/* Bottom-right branding */}
        <div className="absolute bottom-5 right-6 flex items-center gap-2">
          <span className="font-display text-sm font-bold text-accent">OSHI</span>
          <span className="text-text-dim text-[11px] uppercase tracking-[0.15em]">Portfolio</span>
        </div>
      </div>
    </section>
  )
}
