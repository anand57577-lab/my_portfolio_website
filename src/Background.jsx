import { useEffect, useState } from "react";
import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import Particles from "@tsparticles/react";

export default function Background() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadSlim(tsParticles).then(() => {
      if (mounted) setReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!ready) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1,
        },
        fpsLimit: 60,
        detectRetina: true,
        particles: {
          shape: { type: "circle" },
          number: {
            value: 45,
            density: { enable: true, width: 1200, height: 800 },
          },
          size: { value: { min: 1, max: 2.5 } },
          opacity: { value: 0.28 },
          move: {
            enable: true,
            speed: 0.45,
            outModes: { default: "out" },
          },
          links: {
            enable: true,
            distance: 140,
            opacity: 0.12,
            color: "#38bdf8",
          },
          color: { value: ["#38bdf8", "#818cf8", "#cbd5e1"] },
        },
        background: {
          color: "transparent",
        },
      }}
    />
  );
}
