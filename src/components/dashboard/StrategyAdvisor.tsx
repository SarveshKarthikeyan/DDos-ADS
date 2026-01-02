'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, CheckCircle2, AlertTriangle, BarChart3 } from 'lucide-react';
import { NashResult } from '@/lib/nash-solver';

interface StrategyAdvisorProps {
    result: NashResult | null;
}

export default function StrategyAdvisor({ result }: StrategyAdvisorProps) {
    if (!result) return (
        <div className="glass-card p-6 h-full flex items-center justify-center text-slate-500 opacity-50">
            <Brain className="w-12 h-12" />
        </div>
    );

    const bestDefense = result.defenderStrategy.map((p, i) => ({
        label: ["Traffic Filtering", "Port Blocking", "ML Detection"][i],
        prob: p,
        impact: ["Low Latency", "Resource Intensive", "High Accuracy"][i]
    })).sort((a, b) => b.prob - a.prob);

    return (
        <div className="glass-card p-6 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-6">
                <Brain className="text-success-green w-6 h-6" />
                <h2 className="text-xl font-bold uppercase tracking-widest text-success-green">Defense Advisor</h2>
            </div>

            <div className="bg-success-green/10 border border-success-green/20 rounded-lg p-4 mb-6">
                <p className="text-xs text-success-green font-mono uppercase mb-2 flex items-center gap-2">
                    <CheckCircle2 size={14} /> Recommended Configuration
                </p>
                <p className="text-sm">
                    Deploy a hybrid strategy of <span className="font-bold">{(bestDefense[0].prob * 100).toFixed(0)}% {bestDefense[0].label}</span> and
                    {' '}<span className="font-bold">{(bestDefense[1].prob * 100).toFixed(0)}% {bestDefense[1].label}</span> to achieve optimal cost-efficiency.
                </p>
            </div>

            <div className="space-y-4 flex-1">
                <h3 className="text-[10px] uppercase text-slate-500 font-mono tracking-widest">Cost-Benefit Matrix</h3>
                <div className="grid grid-cols-3 gap-2 text-[10px] uppercase font-mono text-slate-400 pb-2 border-b border-white/5">
                    <span>Strategy</span>
                    <span className="text-center">Utility</span>
                    <span className="text-right">Overhead</span>
                </div>

                {bestDefense.map((item, i) => (
                    <div key={item.label} className="grid grid-cols-3 gap-2 items-center text-xs">
                        <span className="text-white truncate">{item.label}</span>
                        <div className="flex justify-center">
                            <div className={`px-2 py-0.5 rounded ${i === 0 ? 'bg-success-green/20 text-success-green' : 'bg-white/5'}`}>
                                {(item.prob * 100).toFixed(1)}%
                            </div>
                        </div>
                        <span className="text-right text-slate-500">{item.impact}</span>
                    </div>
                ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] text-slate-400 uppercase">Detection Confidence</span>
                    <span className="text-xs font-mono text-cyber-blue">98.4%</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full">
                    <div className="h-full bg-cyber-blue w-[98.4%] shadow-[0_0_8px_rgba(0,212,255,0.5)]" />
                </div>

                <button className="cyber-button w-full border-success-green text-success-green hover:bg-success-green hover:text-black mt-2 text-xs">
                    Apply Strategy to IoT Mesh
                </button>
            </div>
        </div>
    );
}
