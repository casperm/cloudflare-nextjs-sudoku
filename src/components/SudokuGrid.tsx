"use client";

import React from 'react';
import { SudokuBoard } from '@/lib/sudoku-logic';

interface SudokuGridProps {
    board: SudokuBoard;
    initialBoard: SudokuBoard;
    selectedCell: [number, number] | null;
    onCellSelect: (row: number, col: number) => void;
    errors: boolean[][];
}

export default function SudokuGrid({ board, initialBoard, selectedCell, onCellSelect, errors }: SudokuGridProps) {
    const isSelected = (r: number, c: number) => selectedCell?.[0] === r && selectedCell?.[1] === c;

    const isHighlighted = (r: number, c: number) => {
        if (!selectedCell) return false;
        const [sr, sc] = selectedCell;
        // Same row, column or 3x3 box
        if (r === sr || c === sc) return true;
        if (Math.floor(r / 3) === Math.floor(sr / 3) && Math.floor(c / 3) === Math.floor(sc / 3)) return true;
        return false;
    };

    const isSameValue = (r: number, c: number) => {
        if (!selectedCell || board[r][c] === null) return false;
        return board[r][c] === board[selectedCell[0]][selectedCell[1]];
    };

    return (
        <div className="grid grid-rows-9 grid-cols-9 border-2 border-white/20 rounded-xl overflow-hidden shadow-2xl backdrop-blur-md bg-white/5">
            {board.map((row, rIndex) => (
                row.map((cell, cIndex) => {
                    const isInitial = initialBoard[rIndex][cIndex] !== null;
                    const selected = isSelected(rIndex, cIndex);
                    const highlighted = isHighlighted(rIndex, cIndex);
                    const sameValue = isSameValue(rIndex, cIndex);
                    const hasError = errors[rIndex][cIndex];

                    return (
                        <div
                            key={`${rIndex}-${cIndex}`}
                            onClick={() => onCellSelect(rIndex, cIndex)}
                            className={`
                relative flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 
                text-xl sm:text-2xl font-medium cursor-pointer transition-all duration-200
                border-[0.5px] border-white/10
                ${rIndex % 3 === 2 && rIndex !== 8 ? 'border-b-2 border-b-white/30' : ''}
                ${cIndex % 3 === 2 && cIndex !== 8 ? 'border-r-2 border-r-white/30' : ''}
                ${highlighted ? 'bg-white/10' : ''}
                ${selected ? 'bg-blue-500/40 scale-105 z-10 shadow-lg' : ''}
                ${sameValue && !selected ? 'bg-blue-400/20' : ''}
                ${isInitial ? 'text-white' : 'text-blue-300'}
                ${hasError ? 'text-red-400 bg-red-500/20' : ''}
                hover:bg-white/20
              `}
                        >
                            {cell || ""}
                        </div>
                    );
                })
            ))}
        </div>
    );
}
