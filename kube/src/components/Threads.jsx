import { useEffect, useRef } from "react";

/**
 * Threads — React Bits inspired cursor-reactive animation.
 * Flowing threads that elegantly follow the mouse cursor.
 */
const Threads = ({
    color = [139, 16, 16],
    amplitude = 1,
    distance = 0,
    enableMouseInteraction = true,
}) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        let animationFrameId;
        let time = 0;

        const mouse = { x: -9999, y: -9999 };

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        const onMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        if (enableMouseInteraction) {
            window.addEventListener("mousemove", onMouseMove);
        }

        function easeInOutSine(t) {
            return -(Math.cos(Math.PI * t) - 1) / 2;
        }

        function getThreadY(x, threadIndex, t, w, h) {
            // Base wave
            const normalizedX = x / w;
            const baseY = h / 2;
            const wave =
                Math.sin(normalizedX * Math.PI * 2 + t * 0.8 + threadIndex * 0.5) *
                amplitude *
                60 +
                Math.sin(normalizedX * Math.PI * 4 - t * 0.5 + threadIndex * 0.8) *
                amplitude *
                30;

            // Mouse influence — threads bow away from cursor
            let mouseInfluence = 0;
            if (enableMouseInteraction && mouse.x >= 0) {
                const mxNorm = mouse.x / w;
                const dist = Math.abs(normalizedX - mxNorm);
                const falloff = Math.max(0, 1 - dist * 3);
                const threadBaseY =
                    baseY + ((threadIndex - 7) / 7) * (h * 0.35);
                const mouseYEffect = (mouse.y - threadBaseY) * 0.35;
                mouseInfluence = mouseYEffect * falloff * easeInOutSine(falloff);
            }

            const threadOffset = ((threadIndex - 7) / 7) * (h * 0.35);
            return baseY + threadOffset + wave + mouseInfluence;
        }

        const draw = () => {
            time += 0.016;
            const w = canvas.width;
            const h = canvas.height;

            ctx.clearRect(0, 0, w, h);

            const threadCount = 16;

            for (let i = 0; i < threadCount; i++) {
                const t = i / (threadCount - 1);
                const alpha = 0.06 + easeInOutSine(1 - Math.abs(t - 0.5) * 2) * 0.25;

                // Color variation: core threads brighter
                const brightness = 0.5 + easeInOutSine(1 - Math.abs(t - 0.5) * 2) * 0.7;
                const r = Math.min(255, Math.floor(color[0] * brightness + 60));
                const g = Math.min(255, Math.floor(color[1] * brightness));
                const b = Math.min(255, Math.floor(color[2] * brightness));

                ctx.beginPath();
                ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
                ctx.lineWidth = 1 + brightness * 1.5;
                ctx.shadowColor = `rgba(255,80,40,${alpha * 0.8})`;
                ctx.shadowBlur = 8;

                const steps = 120;
                for (let s = 0; s <= steps; s++) {
                    const x = (s / steps) * w;
                    const y = getThreadY(x, i, time, w, h);

                    if (s === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }
                ctx.stroke();
            }

            ctx.shadowBlur = 0;
            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMouseMove);
        };
    }, [color, amplitude, distance, enableMouseInteraction]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
            }}
        />
    );
};

export default Threads;
