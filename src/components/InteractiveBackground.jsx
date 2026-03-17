import React, { useCallback } from 'react';
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const InteractiveBackground = () => {
    const particlesInit = useCallback(async (engine) => {
        await loadFull(engine);
    }, []);

    return (
        <Particles
            id="tsparticles"
            init={particlesInit}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 0,
            }}
            options={{
                fullScreen: { enable: false, zIndex: 0 },
                background: {
                    color: { value: "transparent" },
                },
                fpsLimit: 120,
                interactivity: {
                    detectsOn: "window",
                    events: {
                        onHover: {
                            enable: true,
                            mode: "grab",
                        },
                        onClick: {
                            enable: true,
                            mode: "push",
                        },
                        resize: true,
                    },
                    modes: {
                        grab: {
                            distance: 200,
                            links: {
                                opacity: 0.9,
                                color: "#00F0FF",
                            }
                        },
                        push: {
                            quantity: 3,
                        },
                    },
                },
                particles: {
                    color: {
                        value: ["#00F0FF", "#FF003C", "#FCEE09", "#00FF41"],
                    },
                    links: {
                        color: "#00F0FF",
                        distance: 160,
                        enable: true,
                        opacity: 0.2,
                        width: 1,
                        triangles: {
                            enable: false,
                        },
                    },
                    move: {
                        direction: "none",
                        enable: true,
                        outModes: {
                            default: "bounce",
                        },
                        random: false,
                        speed: 0.8,
                        straight: false,
                        attract: {
                            enable: false,
                        },
                    },
                    number: {
                        density: {
                            enable: true,
                            area: 1000,
                        },
                        value: 70,
                    },
                    opacity: {
                        value: { min: 0.2, max: 0.7 },
                        animation: {
                            enable: true,
                            speed: 0.8,
                            minimumValue: 0.1,
                            sync: false,
                        }
                    },
                    shape: {
                        type: ["square", "triangle", "circle"],
                    },
                    size: {
                        value: { min: 1, max: 3 },
                        animation: {
                            enable: true,
                            speed: 1.5,
                            minimumValue: 0.5,
                            sync: false,
                        }
                    },
                    rotate: {
                        value: { min: 0, max: 360 },
                        direction: "random",
                        animation: {
                            enable: true,
                            speed: 3,
                            sync: false,
                        }
                    },
                },
                detectRetina: true,
            }}
        />
    );
};

export default InteractiveBackground;
