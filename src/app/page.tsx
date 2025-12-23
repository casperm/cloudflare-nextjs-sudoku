"use client";

import React, { useState, useEffect, useCallback } from 'react';
import SudokuGrid from '@/components/SudokuGrid';
import Controls from '@/components/Controls';
import { generateSudoku, SudokuBoard } from '@/lib/sudoku-logic';

export default function Home() {
	const [board, setBoard] = useState<SudokuBoard>([]);
	const [initialBoard, setInitialBoard] = useState<SudokuBoard>([]);
	const [solution, setSolution] = useState<SudokuBoard>([]);
	const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
	const [errors, setErrors] = useState<boolean[][]>(Array.from({ length: 9 }, () => Array(9).fill(false)));
	const [isWon, setIsWon] = useState(false);
	const [seconds, setSeconds] = useState(0);

	const startNewGame = useCallback((difficulty: 'easy' | 'medium' | 'hard' = 'medium') => {
		const { puzzle, solution } = generateSudoku(difficulty);
		setBoard(puzzle);
		setInitialBoard(puzzle.map(row => [...row]));
		setSolution(solution);
		setSelectedCell(null);
		setErrors(Array.from({ length: 9 }, () => Array(9).fill(false)));
		setIsWon(false);
		setSeconds(0);
	}, []);

	useEffect(() => {
		startNewGame();
	}, [startNewGame]);

	// Timer to track elapsed time for the current game
	useEffect(() => {
		if (board.length === 0 || isWon) return;
		const interval = setInterval(() => {
			setSeconds(prev => prev + 1);
		}, 1000);
		return () => clearInterval(interval);
	}, [board, isWon]);

	const handleCellSelect = (row: number, col: number) => {
		setSelectedCell([row, col]);
	};

	const handleNumberInput = (num: number) => {
		if (!selectedCell) return;
		const [row, col] = selectedCell;
		if (initialBoard[row][col] !== null) return;

		const newBoard = board.map(r => [...r]);
		newBoard[row][col] = num;
		setBoard(newBoard);

		// Check for errors
		const newErrors = errors.map(r => [...r]);
		newErrors[row][col] = num !== solution[row][col];
		setErrors(newErrors);

		// Check win condition
		const solved = newBoard.every((r, ri) => r.every((c, ci) => c === solution[ri][ci]));
		if (solved) setIsWon(true);
	};

	const handleClear = () => {
		if (!selectedCell) return;
		const [row, col] = selectedCell;
		if (initialBoard[row][col] !== null) return;

		const newBoard = board.map(r => [...r]);
		newBoard[row][col] = null;
		setBoard(newBoard);

		const newErrors = errors.map(r => [...r]);
		newErrors[row][col] = false;
		setErrors(newErrors);
	};

	const handleHint = () => {
		if (!selectedCell) return;
		const [row, col] = selectedCell;
		if (board[row][col] !== null) return;

		const newBoard = board.map(r => [...r]);
		newBoard[row][col] = solution[row][col];
		setBoard(newBoard);

		const newErrors = errors.map(r => [...r]);
		newErrors[row][col] = false;
		setErrors(newErrors);

		// Check win condition after hint
		const solved = newBoard.every((r, ri) => r.every((c, ci) => c === solution[ri][ci]));
		if (solved) setIsWon(true);
	};

	if (board.length === 0) return null;

	return (
		<main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 gap-8 animate-in">
			<div className="text-center space-y-2">
				<h1 className="text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-blue-600 drop-shadow-sm">
					Sudoku
				</h1>
				<p className="text-blue-200/60 font-medium">A Premium Puzzle Experience</p>
				<p className="text-white">⏰ Time: {seconds}s</p>
			</div>

			<div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-12 w-full max-w-6xl">
				<div className="relative group">
					<div className="absolute -inset-4 bg-blue-500/20 rounded-[2rem] blur-2xl group-hover:bg-blue-500/30 transition-all duration-500 opacity-0 group-hover:opacity-100" />
					<SudokuGrid
						board={board}
						initialBoard={initialBoard}
						selectedCell={selectedCell}
						onCellSelect={handleCellSelect}
						errors={errors}
					/>
				</div>

				<div className="flex flex-col gap-8 w-full max-w-sm">
					<Controls
						onNumberInput={handleNumberInput}
						onClear={handleClear}
						onHint={handleHint}
						onNewGame={startNewGame}
					/>

					{isWon && (
						<div className="p-6 rounded-2xl bg-green-500/20 border border-green-500/30 text-center animate-bounce">
							<h2 className="text-2xl font-bold text-green-300">🎉 Masterpiece!</h2>
							<p className="text-green-200/70">You solved the puzzle flawlessly.</p>
						</div>
					)}
				</div>
			</div>

			<footer className="mt-8 text-white/20 text-sm font-medium">
				Built with Next.js
			</footer>
		</main>
	);
}
