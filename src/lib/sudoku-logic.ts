/**
 * Sudoku Logic Utilities
 */

export type SudokuBoard = (number | null)[][];

/**
 * Checks if a number can be placed in a given cell.
 */
export function isValid(board: SudokuBoard, row: number, col: number, num: number): boolean {
    // Check row
    for (let x = 0; x < 9; x++) {
        if (board[row][x] === num) return false;
    }

    // Check column
    for (let x = 0; x < 9; x++) {
        if (board[x][col] === num) return false;
    }

    // Check 3x3 box
    const startRow = row - (row % 3);
    const startCol = col - (col % 3);
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[i + startRow][j + startCol] === num) return false;
        }
    }

    return true;
}

/**
 * Solves the Sudoku board using backtracking.
 */
export function solveSudoku(board: SudokuBoard): boolean {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (board[row][col] === null) {
                for (let num = 1; num <= 9; num++) {
                    if (isValid(board, row, col, num)) {
                        board[row][col] = num;
                        if (solveSudoku(board)) return true;
                        board[row][col] = null;
                    }
                }
                return false;
            }
        }
    }
    return true;
}

/**
 * Generates a full solved Sudoku board.
 */
function generateFullBoard(): SudokuBoard {
    const board: SudokuBoard = Array.from({ length: 9 }, () => Array(9).fill(null));

    // Randomly fill the first row to add variety
    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
    for (let i = 0; i < 9; i++) {
        board[0][i] = nums[i];
    }

    solveSudoku(board);
    return board;
}

/**
 * Generates a new Sudoku puzzle by removing numbers from a full board.
 */
export function generateSudoku(difficulty: 'easy' | 'medium' | 'hard' = 'medium'): { puzzle: SudokuBoard, solution: SudokuBoard } {
    const fullBoard = generateFullBoard();
    const solution = fullBoard.map(row => [...row]);
    const puzzle = fullBoard.map(row => [...row]);

    let attempts = 0;
    const cellsToRemove = difficulty === 'easy' ? 30 : difficulty === 'medium' ? 45 : 55;

    while (attempts < cellsToRemove) {
        const row = Math.floor(Math.random() * 9);
        const col = Math.floor(Math.random() * 9);

        if (puzzle[row][col] !== null) {
            puzzle[row][col] = null;
            attempts++;
        }
    }

    return { puzzle, solution };
}
