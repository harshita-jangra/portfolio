import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { BufferAttribute, BufferGeometry, Color, Object3D, Vector3 } from 'three'

function createSeededRandom(seed) {
  let state = seed >>> 0
  return () => {
    state += 0x6d2b79f5
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildGraphData(nodeCount) {
  const rand = createSeededRandom(20290418)
  const nodes = []

  for (let i = 0; i < nodeCount; i += 1) {
    // Golden-angle spiral on a sphere with small radial jitter for an organic network.
    const y = 1 - (i / Math.max(1, nodeCount - 1)) * 2
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = i * 2.399963229728653 + (rand() - 0.5) * 0.45
    const r = 1.45 + rand() * 0.72
    const position = new Vector3(
      Math.cos(theta) * radiusAtY * r,
      y * r * 0.92 + (rand() - 0.5) * 0.25,
      Math.sin(theta) * radiusAtY * r,
    )
    const isAccent = i % 5 === 1
    nodes.push({ position, isAccent })
  }

  const edgePositions = []
  const maxDistSq = nodeCount <= 16 ? 2.6 * 2.6 : 1.75 * 1.75

  for (let i = 0; i < nodes.length; i += 1) {
    let connections = 0
    for (let j = i + 1; j < nodes.length; j += 1) {
      if (nodes[i].position.distanceToSquared(nodes[j].position) <= maxDistSq) {
        edgePositions.push(
          nodes[i].position.x,
          nodes[i].position.y,
          nodes[i].position.z,
          nodes[j].position.x,
          nodes[j].position.y,
          nodes[j].position.z,
        )
        connections += 1
      }
    }

    // Ensure every node connects to at least its nearest neighbor.
    if (connections === 0 && nodes.length > 1) {
      let nearestIdx = i === 0 ? 1 : 0
      let nearestDist = Infinity
      for (let j = 0; j < nodes.length; j += 1) {
        if (i === j) continue
        const d = nodes[i].position.distanceToSquared(nodes[j].position)
        if (d < nearestDist) {
          nearestDist = d
          nearestIdx = j
        }
      }
      edgePositions.push(
        nodes[i].position.x,
        nodes[i].position.y,
        nodes[i].position.z,
        nodes[nearestIdx].position.x,
        nodes[nearestIdx].position.y,
        nodes[nearestIdx].position.z,
      )
    }
  }

  const silverNodes = nodes.filter((n) => !n.isAccent).map((n) => n.position)
  const accentNodes = nodes.filter((n) => n.isAccent).map((n) => n.position)

  return {
    silverNodes,
    accentNodes,
    edgePositions: new Float32Array(edgePositions),
  }
}

function readThemePalette() {
  if (typeof document === 'undefined') {
    return { nodeColor: '', lineColor: '', accentColor: '' }
  }
  const styles = getComputedStyle(document.documentElement)
  return {
    nodeColor: styles.getPropertyValue('--text').trim(),
    lineColor: styles.getPropertyValue('--muted').trim(),
    accentColor: styles.getPropertyValue('--accent').trim(),
  }
}

function NodeGraphMesh({ nodeCount, palette, allowPointerTilt }) {
  const groupRef = useRef(null)
  const silverRef = useRef(null)
  const accentRef = useRef(null)
  const pointerTarget = useRef({ x: 0, y: 0 })

  const { silverNodes, accentNodes, edgePositions } = useMemo(
    () => buildGraphData(nodeCount),
    [nodeCount],
  )

  const lineGeometry = useMemo(() => {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(edgePositions, 3))
    return geometry
  }, [edgePositions])

  useEffect(() => {
    return () => lineGeometry.dispose()
  }, [lineGeometry])

  useEffect(() => {
    const dummy = new Object3D()

    if (silverRef.current) {
      silverNodes.forEach((pos, index) => {
        dummy.position.copy(pos)
        dummy.updateMatrix()
        silverRef.current.setMatrixAt(index, dummy.matrix)
      })
      silverRef.current.instanceMatrix.needsUpdate = true
    }

    if (accentRef.current) {
      accentNodes.forEach((pos, index) => {
        dummy.position.copy(pos)
        dummy.updateMatrix()
        accentRef.current.setMatrixAt(index, dummy.matrix)
      })
      accentRef.current.instanceMatrix.needsUpdate = true
    }
  }, [silverNodes, accentNodes])

  useEffect(() => {
    if (!allowPointerTilt || typeof window === 'undefined') {
      pointerTarget.current = { x: 0, y: 0 }
      return undefined
    }

    const handlePointerMove = (event) => {
      const nx = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1
      const ny = (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1
      pointerTarget.current = { x: nx, y: ny }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [allowPointerTilt])

  const nodeColor = useMemo(() => new Color(palette.nodeColor || undefined), [palette.nodeColor])
  const lineColor = useMemo(() => new Color(palette.lineColor || undefined), [palette.lineColor])
  const accentColor = useMemo(
    () => new Color(palette.accentColor || undefined),
    [palette.accentColor],
  )

  useFrame((_, rawDelta) => {
    const group = groupRef.current
    if (!group) return

    const delta = Math.min(rawDelta, 0.05)
    group.rotation.y += delta * 0.14

    if (allowPointerTilt) {
      const targetX = pointerTarget.current.y * 0.18
      const targetZ = -pointerTarget.current.x * 0.14
      group.rotation.x += (targetX - group.rotation.x) * 0.05
      group.rotation.z += (targetZ - group.rotation.z) * 0.05
    } else {
      group.rotation.x += delta * 0.04
    }
  })

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color={lineColor} transparent opacity={0.35} />
      </lineSegments>

      <instancedMesh ref={silverRef} args={[undefined, undefined, silverNodes.length]}>
        <sphereGeometry args={[0.042, 8, 8]} />
        <meshBasicMaterial color={nodeColor} transparent opacity={0.78} />
      </instancedMesh>

      <instancedMesh ref={accentRef} args={[undefined, undefined, accentNodes.length]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color={accentColor} />
      </instancedMesh>
    </group>
  )
}

/**
 * Interactive R3F wireframe node-graph scene reading theme colours from CSS custom properties.
 */
export default function NodeGraphScene({
  isSmallScreen,
  isActive,
  allowPointerTilt,
  onContextLost,
}) {
  const [palette, setPalette] = useState(readThemePalette)
  const canvasCleanupRef = useRef(null)

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setPalette(readThemePalette())
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    return () => {
      if (canvasCleanupRef.current) {
        canvasCleanupRef.current()
        canvasCleanupRef.current = null
      }
    }
  }, [])

  const nodeCount = isSmallScreen ? 14 : 30

  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      dpr={[1, 1.5]}
      frameloop={isActive ? 'always' : 'never'}
      gl={{
        alpha: true,
        antialias: false,
        powerPreference: isSmallScreen ? 'low-power' : 'default',
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        const canvas = gl.domElement
        const handleContextLost = (event) => {
          event.preventDefault()
          onContextLost?.()
        }
        canvas.addEventListener('webglcontextlost', handleContextLost)
        canvasCleanupRef.current = () => {
          canvas.removeEventListener('webglcontextlost', handleContextLost)
        }
      }}
      className="h-full w-full"
    >
      <NodeGraphMesh
        nodeCount={nodeCount}
        palette={palette}
        allowPointerTilt={allowPointerTilt}
      />
    </Canvas>
  )
}
