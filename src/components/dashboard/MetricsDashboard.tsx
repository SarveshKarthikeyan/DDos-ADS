'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Gauge, ShieldAlert, Wifi, Server } from 'lucide-react';

export default function MetricsDashboard() {
    const metrics = [
        { label: "Attack Rate", value: "48.2", unit: "req/s", color: "text-attack-red", icon: ShieldAlert },
        { label: "Throughput", value: "1.2", unit: "Gbps", color: "text-cyber-blue", icon: Wifi },
        { label: "Detection Acc", value: "99.1", unit: "%", color: "text-success-green", icon: Server },
        { label: "Latency", value: "14", unit: "ms", color: "text-yellow-400", icon: Gauge }
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {metrics.map((m, i) => (
                <motion.div
                    key={m.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-4 flex flex-col items-center justify-center text-center relative overflow-hidden group"
                >
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-current to-transparent opacity-20 group-hover:opacity-100 transition-opacity" style={{ color: `var(--${m.color.split('-')[1]})` }} />

                    <m.icon className={`${m.color} w-5 h-5 mb-2 opacity-80`} />
                    <div className="text-[10px] uppercase text-slate-500 font-mono tracking-tighter mb-1">{m.label}</div>
                    <div className={`text-2xl font-mono ${m.color}`}>
                        {m.value}<span className="text-[10px] ml-1 opacity-50">{m.unit}</span>
                    </div>

                    {/* Mock Sparkline */}
                    <div className="flex gap-0.5 mt-3 items-end h-6">
                        {[...Array(12)].map((_, j) => (
                            <div
                                key={j}
                                className={`w-1 rounded-t-sm transition-all duration-1000 ${m.color.replace('text', 'bg')} opacity-20`}
                                style={{ height: `${20 + Math.random() * 80}%` }}
                            />
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
