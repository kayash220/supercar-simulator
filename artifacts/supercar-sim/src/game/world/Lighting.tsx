import * as THREE from "three";

/**
 * Cinematic sunset + neon lighting rig.
 * - Directional "sun" low on the horizon (warm sunset tone), casts shadows
 * - Ambient fill so shadows aren't pure black
 * - Hemisphere light to fake environment bounce (warm sky / dark ground)
 * - Colored point lights for neon city glow
 */
export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.5} color={"#4a3a5a"} />

      <hemisphereLight
        intensity={0.8}
        color={"#ff9a6c"}
        groundColor={"#0a0a14"}
      />

      <directionalLight
        position={[-40, 30, 25]}
        intensity={2.6}
        color={"#ff7a4d"}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={200}
        shadow-camera-left={-90}
        shadow-camera-right={90}
        shadow-camera-top={90}
        shadow-camera-bottom={-90}
        shadow-bias={-0.0005}
      />

      {/* Neon accent fills along the road */}
      <pointLight position={[14, 8, -10]} intensity={50} color={"#00e5ff"} distance={70} decay={2} />
      <pointLight position={[-14, 8, -40]} intensity={50} color={"#a855f7"} distance={70} decay={2} />
      <pointLight position={[0, 6, 12]} intensity={35} color={"#ff2d55"} distance={50} decay={2} />
    </>
  );
}

/** Exponential fog tuned to the sunset horizon color for depth + mood. */
export function SceneFog() {
  return <fogExp2 attach="fog" args={[new THREE.Color("#23123d").getHex(), 0.009]} />;
}
