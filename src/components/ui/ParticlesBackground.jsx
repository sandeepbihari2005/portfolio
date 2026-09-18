import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; 
import { useDarkMode } from "../../hooks/useDarkMode";

const ParticlesBackground = () => {
  const [init, setInit] = useState(false);
  const [isDark] = useDarkMode();

  useEffect(() => {
    let mounted = true;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      if (mounted) {
        setInit(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const options = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 60,
      interactivity: {
        events: {
          onClick: {
            enable: false,
          },
          onHover: {
            enable: true,
            mode: "grab",
          },
          resize: true,
        },
        modes: {
          grab: {
            distance: 120,
            links: {
              opacity: 0.5,
            },
          },
        },
      },
      particles: {
        color: {
          value: isDark ? "#2dd4bf" : "#0d9488", 
        },
        links: {
          color: isDark ? "#2dd4bf" : "#0d9488",
          distance: 140,
          enable: true,
          opacity: 0.25,
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "out",
          },
          random: false,
          speed: 0.8,
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 900,
          },
          value: 30,
        },
        opacity: {
          value: 0.35,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 2 },
        },
      },
      detectRetina: false,
      fullScreen: {
        enable: false,
        zIndex: -10,
      },
      responsive: [
        {
          maxWidth: 768,
          options: {
            particles: {
              number: {
                value: 12,
              },
              links: {
                enable: false,
              },
            },
            fpsLimit: 30,
          },
        },
      ],
    }),
    [isDark],
  );

  if (init) {
    return (
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <Particles
          id="tsparticles"
          className="w-full h-full"
          options={options}
        />
      </div>
    );
  }

  return null;
};

export default ParticlesBackground;
