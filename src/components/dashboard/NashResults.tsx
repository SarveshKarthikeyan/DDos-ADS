'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap, TrendingUp } from 'lucide-react';
import { NashResult } from '@/lib/nash-solver';

interface NashResultsProps {
    result: NashResult | null;
}

export default function NashResults({ result }: NashResultsProps) {
    if (!result) {
        return (
            <div className="glass-card p-6 h-full flex flex-col items-center justify-center text-slate-500">
                <Activity className="w-12 h-12 mb-4 opacity-20" />
                <p className="font-mono text-sm uppercase tracking-widest">Awaiting Computation...</p>
            </div>
        );
    }

    const attackerLabels = ["LowVol", "HighVol", "Distributed"];
    const defenderLabels = ["Filter", "Block", "MLDetect"];

    return (
        <div className="glass-card p-6 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-6">
                <Zap className="text-yellow-400 w-6 h-6" />
                <h2 className="text-xl font-bold uppercase tracking-widest text-yellow-400">Analysis Results</h2>
            </div>

            <div className="space-y-6">
                {/* Game Value */}
                <div className="bg-black/40 rounded-lg p-4 border border-white/5">
                    <div className="text-[10px] uppercase text-slate-500 mb-1">Estimated Game Value (Disruption)</div>
                    <div className="text-3xl font-mono text-cyber-blue">
                        {(result.gameValue * 100).toFixed(2)}%
                    </div>
                </div>

                {/* Attacker Strategy */}
                <div>
                    <h3 className="text-xs uppercase text-slate-400 mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-attack-red" />
                        Attacker Strategy (Mixed)
                    </h3>
                    <div className="space-y-3">
                        {result.attackerStrategy.map((prob, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-[10px] mb-1 font-mono">
                                    <span>{attackerLabels[i]}</span>
                                    <span>{(prob * 100).toFixed(1)}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${prob * 100}%` }}
                                        className="h-full bg-attack-red"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Defender Strategy */}
                <div>
                    <h3 className="text-xs uppercase text-slate-400 mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-success-green" />
                        Defender Strategy (Mixed)
                    </h3>
                    <div className="space-y-3">
                        {result.defenderStrategy.map((prob, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-[10px] mb-1 font-mono">
                                    <span>{defenderLabels[i]}</span>
                                    <span>{(prob * 100).toFixed(1)}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${prob * 100}%` }}
                                        className="h-full bg-success-green"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Convergence State */}
                <div className="mt-auto flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-white/5 pt-4">
                    <span className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        CONVERGED: {result.converged ? 'YES' : 'NO'}
                    </span>
                    <span>ITERATIONS: {result.iterations}</span>
                </div>
            </div>
        </div>
    );
}
