import { OrbitControls, Environment } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { useMediaQuery } from "react-responsive";

import { ArPunk } from "./Ar-punk";

const ContactExperience = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  return (
    <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={1.5} color="#1a1a40" />
      <directionalLight position={[10, 10, 5]} intensity={2} />
      <pointLight position={[-10, -10, -10]} intensity={1} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />

      <Environment preset="city" />

      <OrbitControls
        enableZoom={true}
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
      />

      <Suspense fallback={null}>
        <group
          scale={isMobile ? 4.125 : 6.875}
          position={[0, -1, 0]}
          rotation={[0, 0, 0]}
        >
          <ArPunk />
        </group>
      </Suspense>
    </Canvas>
  );
};

export default ContactExperience;
