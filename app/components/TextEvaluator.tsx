"use client";
import React, { useState } from "react";

interface EvaluatorProps {
  onEvaluated: (value: string) => void;
  onClear: () => void;
  placeholder?: string;
  buttonText?: string;
}

export const TextEvaluator: React.FC<EvaluatorProps> = ({
  onEvaluated,
  onClear,
}) => {
  const [inputValue, setInputValue] = useState<string>("");

  const buttonStyle =
    "bg-button-bg hover:bg-button-bg-hover rounded-md px-4 py-1 text-fg transition duration-500";

  return (
    <div className="w-full flex flex-col gap-3 p-4 bg-white rounded-lg shadow-md">
      <textarea
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className="h-48 resize-none px-4 py-2 border border-gray-300 text-gray-800 font-mono rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
      />
      <div className="flex flex-row gap-3">
        <button onClick={() => onEvaluated(inputValue)} className={buttonStyle}>
          Add words
        </button>

        <button onClick={() => onClear()} className={buttonStyle}>
          Clear database
        </button>
      </div>
    </div>
  );
};
