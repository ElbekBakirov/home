import { useEffect, useRef } from "react";

/**
 * Silk background — React Bits inspired
 * Flowing, silk-like WebGL animation adapted for canvas 2D.
 * Perfectly suits AQVO brand's dark-red premium aesthetic.
 */
const Silk = ({
    speed = 5,
    scale = 1,
    color = "#7B0D0D",
    noiseIntensity = 1.5,
    rotation = 0,
}) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let raf;
        let time = 0;

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        // Parse hex to rgb
        const hexToRgb = (hex) => {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            return { r, g, b };
        };
        const baseColor = hexToRgb(color);

        function noise(x, y, t) {
            return (
                Math.sin(x * 0.3 + t) * Math.cos(y * 0.3 - t * 0.7) +
                Math.sin(x * 0.7 - t * 0.5) * Math.cos(y * 0.5 + t * 0.3) +
                Math.sin((x + y) * 0.2 + t * 0.6) * 0.5
            );
        }

        const draw = () => {
            time += 0.004 * speed;

            const w = canvas.width;
            const h = canvas.height;
            const cols = Math.ceil(w / 4);
            const rows = Math.ceil(h / 4);

            // Draw vertical silk strands
            const gradient = ctx.createLinearGradient(0, 0, w, h);
            gradient.addColorStop(0, `rgb(${baseColor.r},${baseColor.g},${baseColor.b})`);
            gradient.addColorStop(0.4, `rgb(${Math.min(baseColor.r + 40, 255)},${baseColor.g + 5},${baseColor.b + 5})`);
            gradient.addColorStop(0.7, `rgb(${baseColor.r},${baseColor.g},${baseColor.b})`);
            gradient.addColorStop(1, `rgb(${Math.max(baseColor.r - 30, 0)},${baseColor.g},${baseColor.b})`);

            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, w, h);

            // Silk strand count
            const strandCount = Math.ceil(w / (8 * scale));

            for (let i = 0; i < strandCount; i++) {
                const x = (i / strandCount) * w;
                const noiseVal = noise(i * noiseIntensity, 0, time + rotation * 0.01);
                const offsetX = noiseVal * 60 * scale;
                const brightness = 0.5 + (noise(i * 0.5, 0, time * 1.2) + 1) * 0.4;

                const r = Math.min(255, Math.floor(baseColor.r * (0.6 + brightness * 0.8)));
                const g = Math.min(255, Math.floor(baseColor.g * (0.6 + brightness * 0.4)));
                const b = Math.min(255, Math.floor(baseColor.b * (0.6 + brightness * 0.4)));
                const alpha = 0.03 + brightness * 0.12;

                const strandGrad = ctx.createLinearGradient(
                    x + offsetX, 0,
                    x + offsetX + 6 * scale, h
                );
                strandGrad.addColorStop(0, `rgba(${r},${g},${b},0)`);
                strandGrad.addColorStop(0.2, `rgba(${r},${g},${b},${alpha})`);
                strandGrad.addColorStop(0.5, `rgba(255,${Math.floor(g * 0.6)},${Math.floor(b * 0.4)},${alpha * 1.5})`);
                strandGrad.addColorStop(0.8, `rgba(${r},${g},${b},${alpha})`);
                strandGrad.addColorStop(1, `rgba(${r},${g},${b},0)`);

                ctx.fillStyle = strandGrad;

                // Draw a wavy path for each strand
                ctx.beginPath();
                ctx.moveTo(x + offsetX, 0);

                const steps = 20;
                for (let s = 0; s <= steps; s++) {
                    const y = (s / steps) * h;
                    const waveX = x + noise(i * noiseIntensity, s * 0.3, time) * 40 * scale;
                    ctx.lineTo(waveX, y);
                }

                // Complete the strand shape
                for (let s = steps; s >= 0; s--) {
                    const y = (s / steps) * h;
                    const waveX = x + 8 * scale + noise(i * noiseIntensity + 0.5, s * 0.3, time) * 40 * scale;
                    ctx.lineTo(waveX, y);
                }

                ctx.closePath();
                ctx.fill();
            }

            // Shimmer highlights
            for (let i = 0; i < 8; i++) {
                const shimX = ((Math.sin(time * 0.7 + i * 1.3) + 1) / 2) * w;
                const shimY = ((Math.cos(time * 0.5 + i * 0.9) + 1) / 2) * h;
                const shimR = 80 + Math.sin(time + i) * 40;

                const shimGrad = ctx.createRadialGradient(shimX, shimY, 0, shimX, shimY, shimR * scale);
                shimGrad.addColorStop(0, `rgba(255,180,120,0.08)`);
                shimGrad.addColorStop(1, `rgba(255,100,60,0)`);

                ctx.fillStyle = shimGrad;
                ctx.beginPath();
                ctx.arc(shimX, shimY, shimR * scale, 0, Math.PI * 2);
                ctx.fill();
            }

            raf = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
        };
    }, [speed, scale, color, noiseIntensity, rotation]);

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

export default Silk;
