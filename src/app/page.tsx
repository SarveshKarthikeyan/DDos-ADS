'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, ExternalLink, RefreshCw, Cpu, Share2 } from 'lucide-react';
import GameMatrix from '@/components/dashboard/GameMatrix';
import NashResults from '@/components/dashboard/NashResults';
import TrafficSimulator from '@/components/dashboard/TrafficSimulator';
import StrategyAdvisor from '@/components/dashboard/StrategyAdvisor';
import MetricsDashboard from '@/components/dashboard/MetricsDashboard';
import { solveNash, NashResult } from '@/lib/nash-solver';
import confetti from 'canvas-confetti';

export default function Home() {
  const [nashResult, setNashResult] = useState<NashResult | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleCompute = (matrix: number[][]) => {
    const result = solveNash(matrix, 100);
    setNashResult(result);

    if (result.converged) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00d4ff', '#00ff88', '#ff0080']
      });
    }
  };

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(nashResult, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", "ddos_nash_report.json");
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
      setIsExporting(false);
    }, 1000);
  };

  return (
    <main className="relative min-h-screen p-4 md:p-8 space-y-8 max-w-[1600px] mx-auto">
      <div className="scanline" />

      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 glass-card p-6 bg-cyber-blue/5 border-cyber-blue/20 sticky top-0 z-40">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyber-blue/10 rounded-lg border border-cyber-blue/30">
              <Shield className="text-cyber-blue w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white cyber-glow">
                DDoS Game Theory<span className="text-cyber-blue"> Detector</span>
              </h1>
              <p className="text-[10px] md:text-xs font-mono text-slate-400 flex items-center gap-2">
                <Cpu size={12} className="text-cyber-blue animate-pulse" />
                IEEE-Inspired IoT Defense Strategic Analysis
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <a
            href="https://ieeexplore.ieee.org/abstract/document/11082421"
            target="_blank"
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors text-xs font-mono uppercase"
          >
            IEEE Paper <ExternalLink size={14} />
          </a>
          <button
            onClick={() => window.location.reload()}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors"
          >
            <RefreshCw size={18} />
          </button>
          <button
            onClick={handleExport}
            disabled={!nashResult || isExporting}
            className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold uppercase transition-all duration-300 ${nashResult
                ? 'bg-cyber-blue text-black hover:bg-cyber-blue/80'
                : 'bg-white/5 text-slate-500 cursor-not-allowed'
              }`}
          >
            {isExporting ? 'Exporting...' : 'Export JSON'} <Share2 size={16} />
          </button>
        </div>
      </header>

      {/* Top Grid: Matrix & Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 h-full">
          <GameMatrix onCompute={handleCompute} />
        </div>
        <div className="lg:col-span-4 h-full">
          <NashResults result={nashResult} />
        </div>
        <div className="lg:col-span-4 h-full">
          <StrategyAdvisor result={nashResult} />
        </div>
      </div>

      {/* Simulator Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">Real-time Simulation Node</h2>
          <div className="flex items-center gap-4 text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-success-green animate-pulse" /> SYSTEM READY</span>
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-cyber-blue" /> ENCRYPTED</span>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <div className="xl:col-span-3">
            <TrafficSimulator attackProb={nashResult ? (nashResult.attackerStrategy.reduce((a, b) => a + b, 0) / 3) * 0.5 : 0.05} />
          </div>
          <div className="xl:col-span-1 flex flex-col gap-6">
            <div className="glass-card p-6 flex-1 bg-attack-red/5 border-attack-red/20">
              <h3 className="text-xs font-mono uppercase text-attack-red mb-4">Attack Log</h3>
              <div className="space-y-4 font-mono text-[10px]">
                <div className="flex gap-2 text-slate-400">
                  <span className="text-attack-red">[11:03:05]</span>
                  <span>Botnet activity detected from Node 0x4F2</span>
                </div>
                <div className="flex gap-2 text-slate-400">
                  <span className="text-cyber-blue">[11:03:02]</span>
                  <span>ML Model updated: Confidence 98%</span>
                </div>
                <div className="flex gap-2 text-slate-400">
                  <span className="text-attack-red">[11:02:58]</span>
                  <span>Volumetric spike: 1.2M PPS intercepted</span>
                </div>
              </div>
            </div>
            <MetricsDashboard />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 font-mono text-[10px] uppercase">
        <p>© 2025 DDoS IoT Defense Laboratory | Advanced Agentic Coding Project</p>
        <div className="flex gap-6">
          <span className="hover:text-cyber-blue cursor-help transition-colors">Documentation</span>
          <span className="hover:text-cyber-blue cursor-help transition-colors">Technical Specs</span>
          <span className="hover:text-cyber-blue cursor-help transition-colors">Security Audit</span>
        </div>
      </footer>
    </main>
  );
}
