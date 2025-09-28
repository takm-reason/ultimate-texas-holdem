import React from 'react';
import { GamePhase } from '../hooks/useGamePhase';

interface GameControlsProps {
    gamePhase: GamePhase;
    handleBet: () => void;
    handleCheck: () => void;
    handlePlay: (multiplier: string) => void;
    handleFold: () => void;
    resetGame: () => void;
}

export default function GameControls({ gamePhase, handleBet, handleCheck, handlePlay, handleFold, resetGame }: GameControlsProps) {
    const getPhaseButtons = () => {
        switch (gamePhase) {
            case 'bet':
                return [null, null,
                    <button
                        key="bet"
                        onClick={handleBet}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors text-base w-full min-w-[120px] max-[400px]:min-w-[100px] max-[400px]:text-sm max-[400px]:px-3 max-[400px]:py-2"
                    >
                        ベット
                    </button>
                ];
            case 'preflop':
                return [
                    <button
                        key="3x"
                        onClick={() => handlePlay('3x')}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors text-base w-full min-w-[120px] max-[400px]:min-w-[100px] max-[400px]:text-sm max-[400px]:px-3 max-[400px]:py-2"
                    >
                        3xプレイ
                    </button>,
                    <button
                        key="4x"
                        onClick={() => handlePlay('4x')}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors text-base w-full min-w-[120px] max-[400px]:min-w-[100px] max-[400px]:text-sm max-[400px]:px-3 max-[400px]:py-2"
                    >
                        4xプレイ
                    </button>,
                    <button
                        key="check"
                        onClick={handleCheck}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-base w-full min-w-[120px] max-[400px]:min-w-[100px] max-[400px]:text-sm max-[400px]:px-3 max-[400px]:py-2"
                    >
                        チェック
                    </button>
                ];
            case 'flop':
                return [null,
                    <button
                        key="2x"
                        onClick={() => handlePlay('2x')}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors text-base w-full min-w-[120px] max-[400px]:min-w-[100px] max-[400px]:text-sm max-[400px]:px-3 max-[400px]:py-2"
                    >
                        2xプレイ
                    </button>,
                    <button
                        key="check"
                        onClick={handleCheck}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors text-base w-full min-w-[120px] max-[400px]:min-w-[100px] max-[400px]:text-sm max-[400px]:px-3 max-[400px]:py-2"
                    >
                        チェック
                    </button>
                ];
            case 'turn':
            case 'river':
                return [null,
                    <button
                        key="1x"
                        onClick={() => handlePlay('1x')}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors text-base w-full min-w-[120px] max-[400px]:min-w-[100px] max-[400px]:text-sm max-[400px]:px-3 max-[400px]:py-2"
                    >
                        1xプレイ
                    </button>,
                    <button
                        key="fold"
                        onClick={handleFold}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-3 rounded-lg font-semibold transition-colors text-base w-full min-w-[120px] max-[400px]:min-w-[100px] max-[400px]:text-sm max-[400px]:px-3 max-[400px]:py-2"
                    >
                        フォールド
                    </button>
                ];
            case 'showdown':
                return [null, null,
                    <button
                        key="next"
                        onClick={resetGame}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors text-base w-full min-w-[120px] max-[400px]:min-w-[100px] max-[400px]:text-sm max-[400px]:px-3 max-[400px]:py-2"
                    >
                        次のゲーム
                    </button>
                ];
            default:
                return [null, null, null];
        }
    };

    const btns = getPhaseButtons();
    const cells: Array<React.ReactNode> = [null, null, null];
    const actualBtns = btns.filter(Boolean);
    if (actualBtns.length === 1) {
        cells[2] = actualBtns[0];
    } else if (actualBtns.length === 2) {
        cells[1] = actualBtns[0];
        cells[2] = actualBtns[1];
    } else if (actualBtns.length === 3) {
        cells[0] = actualBtns[0];
        cells[1] = actualBtns[1];
        cells[2] = actualBtns[2];
    }

    return (
        <div className="grid grid-cols-3 gap-3 w-fit mx-auto">
            {cells.map((btn, idx) => (
                <div key={idx} className="flex justify-center w-full min-w-[96px]">
                    {btn}
                </div>
            ))}
        </div>
    );
}
