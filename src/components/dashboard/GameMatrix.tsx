'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Target, Cpu } from 'lucide-react';

interface GameMatrixProps {
    onCompute: (matrix: number[][]) => void;
}

export default function GameMatrix({ onCompute }: GameMatrixProps) {
    const [matrix, setMatrix] = useState<number[][]>([
        [0.8, 0.3, 0.2], // LowVol
        [0.4, 0.9, 0.6], // HighVol
        [0.7, 0.1, 0.95] // Distributed
    ]);

    const rows = ["LowVol", "HighVol", "Distributed"];
    const cols = ["Filter", "Block", "MLDetect"];

    const handleInputChange = (r: number, c: number, value: string) => {
        const newVal = parseFloat(value);
        if (isNaN(newVal) || newVal < 0 || newVal > 1) return;

        const newMatrix = [...matrix];
        newMatrix[r] = [...newMatrix[r]];
        newMatrix[r][c] = newVal;
        setMatrix(newMatrix);
    };

    return (
        <div className="glass-card p-6 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-6">
                <Target className="text-cyber-blue w-6 h-6" />
                <h2 className="text-xl font-bold uppercase tracking-widest text-cyber-blue">Payoff Matrix Editor</h2>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-separate border-spacing-2">
                    <thead>
                        <tr>
                            <th className="p-2"></th>
                            {cols.map((col, i) => (
                                <th key={col} className="p-2 text-sm font-mono text-slate-400 text-center uppercase">
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, r) => (
                            <tr key={row}>
                                <td className="p-2 text-sm font-mono text-slate-400 uppercase">{row}</td>
                                {matrix[r].map((val, c) => (
                                    <td key={`${r}-${c}`} className="p-1">
                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            className="relative group"
                                        >
                                            <input
                                                type="number"
                                                step="0.05"
                                                min="0"
                                                max="1"
                                                value={val}
                                                onChange={(e) => handleInputChange(r, c, e.target.value)}
                                                className="w-full bg-black/40 border border-white/5 rounded p-2 text-center font-mono text-cyber-blue focus:outline-none focus:border-cyber-blue/50 transition-colors"
                                            />
                                            <div className="absolute inset-0 rounded border border-cyber-blue/0 group-hover:border-cyber-blue/30 pointer-events-none transition-all duration-300" />
                                        </motion.div>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-auto pt-6">
                <button
                    onClick={() => onCompute(matrix)}
                    className="cyber-button w-full border-cyber-blue text-cyber-blue hover:bg-cyber-blue hover:text-black shadow-[0_0_15px_rgba(0,212,255,0.3)]"
                >
                    Compute Nash Equilibrium
                </button>

                <div className="flex gap-4 mt-4">
                    <button
                        onClick={() => setMatrix([[0.8, 0.3, 0.2], [0.4, 0.9, 0.6], [0.7, 0.1, 0.95]])}
                        className="text-[10px] uppercase tracking-tighter text-slate-500 hover:text-white transition-colors"
                    >
                        [Preset: Paper]
                    </button>
                    <button
                        onClick={() => setMatrix([[0.2, 0.8, 0.5], [0.9, 0.1, 0.4], [0.3, 0.6, 0.9]])}
                        className="text-[10px] uppercase tracking-tighter text-slate-500 hover:text-white transition-colors"
                    >
                        [Preset: Volumetric]
                    </button>
                </div>
            </div>
        </div>
    );
}
