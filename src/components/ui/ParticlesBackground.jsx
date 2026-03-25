import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; 
import { useDarkMode } from "../../hooks/useDarkMode";

const ParticlesBackground = () => {
  const [init, setInit] = useState(false);
  const [isDark] = useDarkMode(); // Make particles color depend on theme

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const options = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 60, // Reduced from 120 so it doesn't drain battery or cause lag
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push",
          },
          onHover: {
            enable: true,
            mode: "repulse",
          },
        },
        modes: {
          push: {
            quantity: 3, // Reduced from 4
          },
          repulse: {
            distance: 100,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value: isDark ? "#2dd4bf" : "#0d9488", 
        },
        links: {
          color: isDark ? "#2dd4bf" : "#0d9488",
          distance: 150,
          enable: true,
          opacity: 0.3,
          width: 1,
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "bounce",
          },
          random: false,
          speed: 1, // Reduced from 1.5
          straight: false,
        },
        number: {
          density: {
            enable: true,
          },
          value: 40, // Reduced from 80 for desktop, it was too heavy
        },
        opacity: {
          value: 0.3, // Subtle
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 2 },
        },
      },
      detectRetina: false, // Disabled retina detection. It quadruples particles count/size which kills mobile devices.
      fullScreen: {
        enable: false,
        zIndex: 0
      },
      responsive: [
        {
          maxWidth: 768,
          options: {
            particles: {
              number: {
                value: 15, // Ultra low for mobile
              },
              links: {
                enable: false, // Disable links on mobile for massive performance boost
              },
              size: {
                value: { min: 1, max: 2 },
              }
            },
            fpsLimit: 30, // Limit to 30 FPS on mobile to avoid heating and lagging
          }
        }
      ]
    }),
    [isDark],
  );

  if (init) {
    return (
      <Particles
        id="tsparticles"
        className="absolute inset-0 w-full h-full -z-10"
        options={options}
      />
    );
  }

  return <></>;
};

export default ParticlesBackground;
