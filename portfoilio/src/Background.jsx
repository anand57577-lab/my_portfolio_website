import { useEffect } from "react";
import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import Particles from "@tsparticles/react";

export default function Background() {
  useEffect(() => {
    loadSlim(tsParticles);
  }, []);

  return (
    <Particles
      id="tsparticles"
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1,
        },
        particles: {
          shape: {
            type: "circle",   // 🔵 shape of particles
          },
          number: { value: 100 },
          size: { value: 5 },
          opacity: { value: 0.4 },
          move: {
            enable: true,
            speed: 0.7,
          },
          links: {
            enable: true,
            distance: 150,
            opacity: 0.3,
          },
          color: { value: "#ffffff" },
        },
        background: {
          color: "#00000072",
        },
      }}
    />
  );
}
