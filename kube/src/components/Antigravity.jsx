import React, { useRef, useEffect } from 'react';

const Antigravity = ({
    count = 300,
    magnetRadius = 6,
    ringRadius = 7,
    waveSpeed = 0.4,
    waveAmplitude = 1,
    particleSize = 1.5,
    lerpSpeed = 0.05,
    color = "#5227FF",
    autoAnimate = true,
    particleVariance = 1,
    rotationSpeed = 0,
    depthFactor = 1,
    pulseSpeed = 3,
    particleShape = "capsule",
    fieldStrength = 10,
}) => {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: -9999, y: -9999, active: false });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        window.addEventListener('resize', resize);
        resize();

        // Track mouse globally so it works even over text/overlay layers
        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                active: true,
            };
        };
        const handleMouseLeave = () => {
            mouseRef.current.active = false;
        };

        // Attach to window so motion above content still registers
        window.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('mouseleave', handleMouseLeave);

        class Particle {
            constructor(width, height) {
                this.reset(width, height);
            }

            reset(width, height) {
                this.baseX = Math.random() * width;
                this.baseY = Math.random() * height;
                this.x = this.baseX;
                this.y = this.baseY;
                this.size = particleSize * (0.5 + Math.random() * particleVariance);
                this.angle = Math.random() * Math.PI * 2;
                this.pulse = Math.random() * Math.PI * 2;
                this.speed = 0.3 + Math.random() * waveSpeed;
            }

            update(width, height, mouse) {
                if (autoAnimate) {
                    const time = Date.now() * 0.001;
                    this.baseX += Math.cos(time * this.speed + this.angle) * waveAmplitude * 0.5;
                    this.baseY += Math.sin(time * this.speed + this.angle) * waveAmplitude * 0.5;

                    // Wrap around edges
                    if (this.baseX < -50) this.baseX = width + 50;
                    if (this.baseX > width + 50) this.baseX = -50;
                    if (this.baseY < -50) this.baseY = height + 50;
                    if (this.baseY > height + 50) this.baseY = -50;
                }

                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                const mRadius = magnetRadius * 20;

                if (distance < mRadius && mouse.active) {
                    const force = (mRadius - distance) / mRadius;
                    // Repel from cursor
                    this.x -= dx * force * fieldStrength * lerpSpeed * 0.5;
                    this.y -= dy * force * fieldStrength * lerpSpeed * 0.5;
                } else {
                    // Return to base (lazy lerp)
                    this.x += (this.baseX - this.x) * lerpSpeed;
                    this.y += (this.baseY - this.y) * lerpSpeed;
                }

                // Pulse
                this.pulse += pulseSpeed * 0.01;
                this.currentSize = this.size * (1 + Math.sin(this.pulse) * 0.25);
            }

            draw(ctx) {
                ctx.fillStyle = color;
                ctx.globalAlpha = 0.7 + Math.sin(this.pulse) * 0.3;
                ctx.beginPath();
                if (particleShape === "capsule") {
                    const w = this.currentSize * 2.5;
                    const h = this.currentSize;
                    const r = h / 2;
                    ctx.roundRect(this.x - w / 2, this.y - r, w, h, r);
                } else {
                    ctx.arc(this.x, this.y, this.currentSize, 0, Math.PI * 2);
                }
                ctx.fill();
                ctx.globalAlpha = 1;
            }
        }

        const particles = Array.from({ length: count }, () => new Particle(canvas.width, canvas.height));

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update(canvas.width, canvas.height, mouseRef.current);
                p.draw(ctx);
            });
            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            canvas.removeEventListener('mouseleave', handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, [count, magnetRadius, ringRadius, waveSpeed, waveAmplitude, particleSize, lerpSpeed, color, autoAnimate, particleVariance, rotationSpeed, depthFactor, pulseSpeed, particleShape, fieldStrength]);

    return (
        <canvas
            ref={canvasRef}
            style={{
                width: '100%',
                height: '100%',
                display: 'block',
                position: 'absolute',
                top: 0,
                left: 0,
                pointerEvents: 'none',
                zIndex: 2,
            }}
        />
    );
};

export default Antigravity;
