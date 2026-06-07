"use client";

import React from "react";
import { CheckIcon } from "@heroicons/react/24/outline";
import { Tooltip } from "@heroui/react";

export interface Step {
  id: number;
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: Step[];
  currentStep: number;
  showFinalStep?: boolean;
}

export default function Stepper({ steps, currentStep, showFinalStep = true }: StepperProps) {
  const allCompleted = currentStep > steps.length;

  return (
    <div className="flex items-center w-full">
      {steps.map((step) => {
        const isCompleted = step.id < currentStep;
        const isCurrent = step.id === currentStep;

        return (
          <div key={step.id} className="flex items-center flex-1">
            {/* Circle and Label */}
            <div className="flex items-center gap-3">
              {/* Circle with number or checkmark */}
              <div
                className={`
                  relative w-8 h-8 rounded-full flex items-center justify-center text-base font-bold flex-shrink-0
                  transition-all duration-300 ease-in-out
                  ${
                    isCompleted
                      ? "bg-primary text-white scale-100"
                      : isCurrent
                      ? "bg-transparent border-2 border-primary text-primary scale-100"
                      : "bg-transparent border-2 border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500 scale-95"
                  }
                `}
              >
                {/* Animated content container */}
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Checkmark - shows when completed */}
                  <div
                    className={`
                      absolute inset-0 flex items-center justify-center
                      transition-all duration-300 ease-in-out
                      ${isCompleted ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-90"}
                    `}
                  >
                    <CheckIcon className="w-5 h-5 stroke-[3]" />
                  </div>
                  {/* Number - shows when not completed */}
                  <div
                    className={`
                      absolute inset-0 flex items-center justify-center
                      transition-all duration-300 ease-in-out
                      ${isCompleted ? "opacity-0 scale-50 rotate-90" : "opacity-100 scale-100 rotate-0"}
                    `}
                  >
                    {step.id}
                  </div>
                </div>
              </div>
              {/* Label */}
              <span
                className={`
                  text-sm whitespace-nowrap
                  transition-colors duration-300
                  ${
                    isCompleted
                      ? "text-primary font-medium"
                      : isCurrent
                      ? "text-primary font-semibold"
                      : "text-gray-400 dark:text-gray-500"
                  }
                `}
              >
                {step.label.replace("\n", " ")}
              </span>
            </div>
            {/* Connector line */}
            <div className="flex-1 mx-4">
              <div
                className={`
                  h-0.5 w-full transition-colors duration-500 ease-in-out
                  ${isCompleted ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"}
                `}
              />
            </div>
          </div>
        );
      })}
      {/* Final Done step */}
      {showFinalStep && (
        <Tooltip content="Done">
          <div
            className={`
              relative w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
              transition-all duration-300 ease-in-out cursor-default
              ${
                allCompleted
                  ? "bg-primary text-white"
                  : "bg-transparent border-2 border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500"
              }
            `}
          >
            <CheckIcon
              className={`w-5 h-5 stroke-[3] transition-all duration-300 ${
                allCompleted ? "opacity-100" : "opacity-50"
              }`}
            />
          </div>
        </Tooltip>
      )}
    </div>
  );
}
