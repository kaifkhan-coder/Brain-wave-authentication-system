import React, { useState, useEffect } from 'react';

const scanSteps = [
  "Establishing Neuro-Link...",
  "Calibrating Biometric Sensors...",
  "Accessing Primary Cortex...",
  "Mapping Neural Pathways...",
  "Analyzing Cognitive Patterns...",
  "Cross-Referencing Identity Matrix...",
  "Finalizing Verification...",
];

interface StatusIndicatorProps {
  isScanning: boolean;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ isScanning }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // FIX: Replaced NodeJS.Timeout with ReturnType<typeof setInterval> for browser compatibility.
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isScanning) {
      interval = setInterval(() => {
        setCurrentStep(step => {
          if (step < scanSteps.length - 1) {
            return step + 1;
          }
          clearInterval(interval);
          return step;
        });
      }, 950);
    } else {
        setCurrentStep(0);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  return (
    <div className="w-full text-left p-4 rounded-lg bg-black/30 border border-cyan-500/20 font-orbitron text-cyan-200 text-sm md:text-base">
        <div className="flex items-center space-x-3">
             <div className="w-4 h-4">
                {isScanning && currentStep < scanSteps.length - 1 && (
                    <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                )}
             </div>
             <span>{scanSteps[currentStep]}</span>
        </div>
    </div>
  );
};

export default StatusIndicator;