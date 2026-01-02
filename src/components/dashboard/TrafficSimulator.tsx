'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RefreshCw, Activity } from 'lucide-react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    type: 'normal' | 'attack';
    life: number;
}

interface TrafficSimulatorProps {
    attackProb: number;
}

export default function TrafficSimulator({ attackProb }: TrafficSimulatorProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isRunning, setIsRunning] = useState(true);
    const particles = useRef<Particle[]>([]);
    const requestRef = useRef<number>();

    const createParticle = (canvas: HTMLCanvasElement): Particle => {
        const isAttack = Math.random() < attackProb;
        return {
            x: 0,
            y: Math.random() * canvas.height,
            vx: (isAttack ? 4 : 2) + Math.random() * 2,
            vy: (Math.random() - 0.5) * 1,
            type: isAttack ? 'attack' : 'normal',
            life: 1.0
        };
    };

    const animate = (time: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Background grid
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += 40) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
        }
        for (let i = 0; i < canvas.height; i += 40) {
            ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
        }

        // Update and draw particles
        if (isRunning) {
            if (particles.current.length < 500) {
                particles.current.push(createParticle(canvas));
            }
        }

        particles.current.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.type === 'attack') {
                ctx.fillStyle = `rgba(255, 0, 128, ${p.life})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                ctx.fill();
                // Glow effect for attack particles
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#ff0080';
            } else {
                ctx.fillStyle = `rgba(0, 255, 136, ${p.life})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            if (p.x > canvas.width) {
                particles.current.splice(i, 1);
            }
        });

        // Cleanup shadows for next draw
        ctx.shadowBlur = 0;

        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            canvas.width = canvas.parentElement?.clientWidth || 800;
            canvas.height = canvas.parentElement?.clientHeight || 400;
        }
        requestRef.current = requestAnimationFrame(animate);
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [isRunning, attackProb]);

    return (
        <div className="glass-card flex flex-col h-full relative overflow-hidden group">
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/20">
                <div className="flex items-center gap-2">
                    <Activity className="text-cyber-blue w-5 h-5 animate-pulse" />
                    <h2 className="text-sm font-bold uppercase tracking-widest">IoT Traffic Stream</h2>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setIsRunning(!isRunning)} className="p-1 hover:text-cyber-blue transition-colors">
                        {isRunning ? <Pause size={18} /> : <Play size={18} />}
                    </button>
                    <button onClick={() => { particles.current = []; }} className="p-1 hover:text-cyber-blue transition-colors">
                        <RefreshCw size={18} />
                    </button>
                </div>
            </div>

            <div className="flex-1 min-h-[300px] relative">
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

                {/* Overlay Labels */}
                <div className="absolute top-4 left-4 p-2 bg-black/60 backdrop-blur-sm rounded border border-white/10 text-[10px] uppercase font-mono space-y-1 pointer-events-none">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-success-green" /> Normal Traffic: {(100 - attackProb * 100).toFixed(0)}%
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-attack-red animate-pulse" /> DDoS Activity: {(attackProb * 100).toFixed(0)}%
                    </div>
                </div>

                {/* Network Nodes Mockup */}
                <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-12 pointer-events-none opacity-20">
                    <div className="w-16 h-16 border border-cyber-blue rounded-full flex items-center justify-center">IOT</div>
                    <div className="w-24 h-24 border border-cyber-blue rounded-full flex items-center justify-center animate-pulse">GATEWAY</div>
                    <div className="w-16 h-16 border border-cyber-blue rounded-full flex items-center justify-center">CLOUD</div>
                </div>
            </div>
        </div>
    );
}
