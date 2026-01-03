import React from 'react';
import { LayersIcon, DatabaseIcon, BrainCircuitIcon, CpuIcon } from './Icons';

interface PipelineVisualizerProps {
  activeStage: number; // 0 = idle, 1 = data, 2 = context, 3 = compute, 4 = finished
}

export const PipelineVisualizer: React.FC<PipelineVisualizerProps> = ({ activeStage }) => {
  const steps = [
    { id: 1, label: "Data Source", icon: <DatabaseIcon className="w-5 h-5" />, desc: "Filtering Raw Noise" },
    { id: 2, label: "Context Window", icon: <LayersIcon className="w-5 h-5" />, desc: "Compressing Context" },
    { id: 3, label: "Inference Engine", icon: <CpuIcon className="w-5 h-5" />, desc: "Optimizing KV Cache" },
    { id: 4, label: "Agentic Knowledge", icon: <BrainCircuitIcon className="w-5 h-5" />, desc: "Synthesized Output" },
  ];

  return (
    <div className="w-full py-8">
      <div className="flex flex-col md:flex-row justify-between items-center relative gap-6">
        
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -z-10 transform -translate-y-1/2"></div>
        {/* Progress Line */}
        <div 
          className="hidden md:block absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 -z-10 transform -translate-y-1/2 transition-all duration-1000 ease-out"
          style={{ width: `${(activeStage / 4) * 100}%` }}
        ></div>

        {steps.map((step, index) => {
          const isActive = activeStage >= step.id;
          const isCurrent = activeStage === step.id;

          return (
            <div key={step.id} className="flex flex-col items-center relative group">
              <div 
                className={`
                  w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 z-10
                  ${isActive 
                    ? 'bg-slate-900 border-primary-500 shadow-[0_0_20px_rgba(14,165,233,0.3)]' 
                    : 'bg-slate-950 border-slate-800 text-slate-600'
                  }
                  ${isCurrent ? 'scale-110 animate-pulse' : ''}
                `}
              >
                <div className={`${isActive ? 'text-primary-400' : 'text-slate-600'}`}>
                  {step.icon}
                </div>
              </div>
              
              <div className="mt-4 text-center">
                <p className={`text-sm font-semibold transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-500'}`}>
                  {step.label}
                </p>
                <p className="text-xs text-slate-500 mt-1 max-w-[100px]">
                  {step.desc}
                </p>
              </div>

              {/* Mobile Connector */}
              {index !== steps.length - 1 && (
                <div className={`md:hidden absolute h-8 w-0.5 bg-slate-800 -bottom-8 left-1/2 transform -translate-x-1/2`}></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};