import React, { useState, useEffect } from 'react';
import { condenseInformation } from './services/geminiService';
import { PipelineVisualizer } from './components/PipelineVisualizer';
import { MetricCard } from './components/MetricCard';
import { DatabaseIcon, ZapIcon, LayersIcon, ArrowRightIcon, BrainCircuitIcon } from './components/Icons';
import { RefinedKnowledge } from './types';

const SAMPLE_TEXT = `In the rapidly evolving landscape of artificial intelligence, specifically within the domain of Agentic AI, we are witnessing a fundamental paradigm shift regarding how data systems operate. Traditionally, data systems have functioned primarily as passive repositories—warehouses, if you will—where vast amounts of raw information are stored, indexed, and retrieved upon specific user requests. However, as autonomous agents begin to demonstrate capabilities for independent action and reasoning, this passive model is becoming a significant bottleneck. 
The system must no longer simply store data; it must actively interpret the semantics, structure, and inherent relationships within that data. It needs to transform from a "passive response" mechanism into an active "knowledge provider." This is critical because when a large language model performs reasoning tasks, feeding it an entire mountain of raw, unrefined data leads to massive inefficiencies. We see redundancy in the data source itself, redundancy in the context window (context redundancy), redundancy in the Key-Value (KV) cache which suffers from dynamic eviction issues, and even redundancy in the chain-of-thought processes. 
Therefore, the second direction of AI evolution focuses intensely on "Semantic Information Condensation." The goal is to distill multi-modal data into high-quality, actionable knowledge units. We must ask: How do we compress redundant content without losing key semantic information? How do we ensure the model receives "just enough" information for precise reasoning, rather than an overwhelming flood of noise? This requires techniques like sparse attention, floating-point compression, and knowledge distillation to refine the raw inputs into a format that is natively understandable and immediately usable by the agent.`;

const App: React.FC = () => {
  const [input, setInput] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [result, setResult] = useState<RefinedKnowledge | null>(null);
  const [pipelineStage, setPipelineStage] = useState<number>(0);

  // Animation loop for the pipeline when processing
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isProcessing) {
      setPipelineStage(1);
      interval = setInterval(() => {
        setPipelineStage(prev => {
          if (prev < 4) return prev + 1;
          return prev;
        });
      }, 800);
    } else if (result) {
      setPipelineStage(4);
    } else {
      setPipelineStage(0);
    }
    return () => clearInterval(interval);
  }, [isProcessing, result]);

  const handleProcess = async () => {
    if (!input.trim()) return;
    
    setIsProcessing(true);
    setResult(null); // Clear previous

    try {
      // Simulate slight network delay for better visual pacing if response is too fast
      const [data] = await Promise.all([
        condenseInformation(input),
        new Promise(resolve => setTimeout(resolve, 3000)) // Ensure animation plays
      ]);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const loadSample = () => {
    setInput(SAMPLE_TEXT);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-primary-500/30">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-600/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 bg-slate-950/50 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <ZapIcon className="text-white w-5 h-5" />
            </div>
            <h1 className="font-bold text-xl tracking-tight">Synapse <span className="font-mono text-xs text-primary-400 font-normal ml-2">CORE // 2.5</span></h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> System Online</span>
            <span>Latency: 12ms</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        
        {/* Hero Section */}
        <section className="mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            From Data Mountain to <br />
            <span className="gradient-text">Agentic Knowledge</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Solve <strong>Challenge 5: Semantic Information Condensation</strong>. 
            Transform passive, redundant data streams into active knowledge units optimized for LLM inference.
          </p>
        </section>

        {/* Pipeline Visualization */}
        <section className="mb-12">
          <div className="glass-panel p-8 rounded-2xl border border-white/5">
            <PipelineVisualizer activeStage={pipelineStage} />
          </div>
        </section>

        {/* Main Interface: Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT: Raw Input (The Data Mountain) */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <DatabaseIcon className="w-4 h-4" /> Raw Input Source
              </h3>
              <button 
                onClick={loadSample}
                className="text-xs text-primary-400 hover:text-primary-300 transition-colors underline decoration-dotted"
              >
                Load Challenge Context
              </button>
            </div>
            
            <div className="relative group flex-grow">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-slate-700 to-slate-800 rounded-xl opacity-50 blur group-hover:opacity-75 transition duration-200"></div>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste raw, redundant text here to simulate a data stream..."
                className="relative w-full h-[400px] md:h-auto bg-slate-900 rounded-xl p-6 text-slate-300 font-mono text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary-500/50 resize-none placeholder:text-slate-700"
              />
            </div>

            <button
              onClick={handleProcess}
              disabled={isProcessing || !input}
              className={`
                mt-2 w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wide transition-all duration-300
                flex items-center justify-center gap-2
                ${isProcessing 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40'
                }
              `}
            >
              {isProcessing ? (
                <>Processing Semantic Graph...</>
              ) : (
                <>Condense & Refine <ArrowRightIcon className="w-4 h-4" /></>
              )}
            </button>
          </div>

          {/* RIGHT: Refined Output (The Knowledge Gem) */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <LayersIcon className="w-4 h-4" /> Refined Knowledge Unit
            </h3>

            {result ? (
              <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                
                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-4">
                  <MetricCard 
                    label="Compression" 
                    value={`${Math.round((1 - (result.metrics.refinedTokenCount / result.metrics.originalTokenCount)) * 100)}%`} 
                    color="primary" 
                  />
                  <MetricCard 
                    label="Density Score" 
                    value={result.metrics.densityScore} 
                    color="accent" 
                  />
                  <MetricCard 
                    label="Tokens Saved" 
                    value={result.metrics.originalTokenCount - result.metrics.refinedTokenCount} 
                    color="emerald" 
                  />
                </div>

                {/* Main Content Card */}
                <div className="glass-panel rounded-xl p-6 border-l-4 border-primary-500">
                  <h4 className="text-primary-400 text-xs font-bold uppercase mb-3">Semantic Summary</h4>
                  <p className="text-slate-200 leading-relaxed">
                    {result.summary}
                  </p>
                </div>

                {/* Concepts & Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="glass-panel rounded-xl p-5">
                    <h4 className="text-accent-400 text-xs font-bold uppercase mb-3">Core Concepts</h4>
                    <ul className="space-y-2">
                      {result.keyConcepts.map((concept, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-500"></span>
                          {concept}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="glass-panel rounded-xl p-5">
                    <h4 className="text-emerald-400 text-xs font-bold uppercase mb-3">Agentic Insights</h4>
                    <ul className="space-y-2">
                      {result.actionableInsights.map((insight, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                          <span className="text-emerald-500 mt-0.5">→</span>
                          {insight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Redundancy Analysis (The "Why") */}
                <div className="glass-panel rounded-xl p-5">
                  <h4 className="text-slate-400 text-xs font-bold uppercase mb-3">Redundancy Elimination Log</h4>
                  <div className="space-y-3">
                    {result.redundancyAnalysis.map((item, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-900/50 border border-white/5">
                        <div className="mt-1">
                          <div className="w-2 h-2 rounded-full bg-red-400/80 shadow-[0_0_8px_rgba(248,113,113,0.4)]"></div>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-300">{item.type}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{item.description}</p>
                        </div>
                        <div className="ml-auto text-xs font-mono text-slate-600 whitespace-nowrap">
                          -{item.savedTokens} toks
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ) : (
              // Empty State
              <div className="h-[400px] md:h-[500px] rounded-xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center text-slate-600 bg-slate-900/20">
                <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mb-4">
                  <BrainCircuitIcon className="w-8 h-8 text-slate-700" />
                </div>
                <p className="text-sm font-medium">Waiting for Input Stream</p>
                <p className="text-xs mt-2 max-w-[200px] text-center opacity-70">
                  Provide raw data to initiate the condensation process.
                </p>
              </div>
            )}
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;