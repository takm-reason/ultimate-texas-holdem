import React, { useRef, useEffect } from 'react';
import { GamePhase } from '../hooks/useGamePhase';

const phaseLabels = ['ベット', 'プリフロップ', 'フロップ', 'ターン&リバー', 'ショーダウン'];

interface PhaseBarProps {
    gamePhase: GamePhase;
}

export default function PhaseBar({ gamePhase }: PhaseBarProps) {
    const phaseRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const idx = (() => {
            switch (gamePhase) {
                case 'bet': return 0;
                case 'preflop': return 1;
                case 'flop': return 2;
                case 'turn':
                case 'river': return 3;
                case 'showdown': return 4;
                default: return 0;
            }
        })();
        phaseRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'center' });
    }, [gamePhase]);

    return (
        <div className="flex items-center gap-4 bg-gray-800 rounded-lg px-4 py-2 md:py-3 overflow-x-auto flex-nowrap scroll-snap-x mandatory">
            {phaseLabels.map((phase, index) => {
                const isActive = (index === 0 && gamePhase === 'bet') ||
                    (index === 1 && gamePhase === 'preflop') ||
                    (index === 2 && gamePhase === 'flop') ||
                    (index === 3 && (gamePhase === 'turn' || gamePhase === 'river')) ||
                    (index === 4 && gamePhase === 'showdown');
                return (
                    <div
                        key={phase}
                        ref={el => { phaseRefs.current[index] = el; }}
                        className="flex-1 flex items-center flex-shrink-0 snap-center"
                    >
                        <div className={`px-3 py-1 rounded-md text-sm font-medium transition-colors overflow-hidden whitespace-nowrap text-ellipsis ${isActive
                            ? 'bg-yellow-500 text-black'
                            : 'bg-gray-600 text-gray-300'
                            }`}>
                            {phase}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
