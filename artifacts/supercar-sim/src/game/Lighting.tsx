import * as THREE from "three";

/**
 * Cinematic sunset + neon lighting rig.
 * - Directional "sun" low on the horizon (warm sunset tone)
 * - Ambient fill so shadows aren't pure black
 * - Hemisphere light to fake environment bounce (sky / ground)
 * - A couple of colored point lights for neon city glow
 */
export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.35} color={"#3a2a4a"} />

      <hemisphereLight
        intensity={0.6}
        color={"#ff8a5c"}
        groundColor={"#0a0a14"}
      />

      <directionalLight
        position={[-40, 28, -30]}
        intensity={2.2}
        color={"#ff7a4d"}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={160}
        shadow-camera-left={-80}
        shadow-camera-right={80}
        shadow-camera-top={80}
        shadow-camera-bottom={-80}
        shadow-bias={-0.0005}
      />

      {/* Neon accent fills */}
      <pointLight position={[18, 8, 10]} intensity={40} color={"#00e5ff"} distance={60} decay={2} />
      <pointLight position={[-18, 8, -20]} intensity={40} color={"#a855f7"} distance={60} decay={2} />
      <pointLight position={[0, 6, 40]} intensity={30} color={"#ff2d55"} distance={50} decay={2} />
    </>
  );
}

/** Linear fog tuned to the sunset horizon color for depth + mood. */
export function SceneFog() {
  return <fogExp2 attach="fog" args={[new THREE.Color("#1a0f2e").getHex(), 0.012]} />;
}
