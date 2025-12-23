"use client";

import React from 'react';

interface ControlsProps {
    onNumberInput: (num: number) => void;
    onClear: () => void;
    onHint: () => void;
    onNewGame: (difficulty: 'easy' | 'medium' | 'hard') => void;
}

export default function Controls({ onNumberInput, onClear, onHint, onNewGame }: ControlsProps) {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

    return (
        <div className="flex flex-col gap-6 w-full max-w-md">
            {/* Difficulty Select */}
            <div className="flex justify-around gap-2">
                {(['easy', 'medium', 'hard'] as const).map((diff) => (
                    <button
                        key={diff}
                        onClick={() => onNewGame(diff)}
                        className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/20 transition-all capitalize text-sm font-medium text-white/80 hover:text-white"
                    >
                        {diff}
                    </button>
                ))}
            </div>

            {/* Number Pad */}
            <div className="grid grid-cols-3 gap-3">
                {numbers.map((num) => (
                    <button
                        key={num}
                        onClick={() => onNumberInput(num)}
                        className="h-14 rounded-xl bg-white/10 border border-white/10 text-2xl font-semibold hover:bg-blue-500/40 hover:border-blue-400/50 transition-all active:scale-95 text-white"
                    >
                        {num}
                    </button>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
                <button
                    onClick={onClear}
                    className="flex-1 h-12 rounded-xl bg-red-500/20 border border-red-500/30 text-red-200 font-medium hover:bg-red-500/30 transition-all active:scale-95"
                >
                    Erase
                </button>
                <button
                    onClick={onHint}
                    className="flex-1 h-12 rounded-xl bg-green-500/20 border border-green-500/30 text-green-200 font-medium hover:bg-green-500/30 transition-all active:scale-95"
                >
                    Hint
                </button>
            </div>
        </div>
    );
}
