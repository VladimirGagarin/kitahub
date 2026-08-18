"use client";

import { useState } from "react";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";
import Button from "@/components/ui/Button";

export default function AlgorithmVisualizer({ algorithm, steps = [] }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const step = steps[currentStep];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white">Visualization</h3>
      </div>

      <div className="p-6 min-h-[300px] flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        {step ? (
          <div className="w-full">
            <div className="flex items-end justify-center gap-1 h-48">
              {step.data?.map((value, index) => (
                <div
                  key={index}
                  className={`w-8 transition-all duration-300 ${
                    step.highlighted?.includes(index)
                      ? "bg-kitahub-gold"
                      : step.sorted?.includes(index)
                      ? "bg-green-500"
                      : "bg-kitahub-navy"
                  }`}
                  style={{ height: `${(value / Math.max(...step.data)) * 100}%` }}
                />
              ))}
            </div>
            <p className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
              {step.description}
            </p>
          </div>
        ) : (
          <p className="text-gray-400">Press play to start the visualization</p>
        )}
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Step {currentStep + 1} of {steps.length}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={handleNext}>
            <SkipForward className="w-4 h-4" />
          </Button>
          <Button variant="primary" size="sm" onClick={handlePlay}>
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
