import { useState, useEffect, useCallback } from 'react';
import { CardType } from '../types/card';
import { getRandomHand } from '../utils/poker';

export type GamePhase = 'bet' | 'preflop' | 'flop' | 'turn' | 'river' | 'showdown';

export function useGamePhase() {
    const [gamePhase, setGamePhase] = useState<GamePhase>('bet');
    const [playerHand, setPlayerHand] = useState<CardType[]>([]);
    const [dealerHand, setDealerHand] = useState<CardType[]>([]);
    const [communityCards, setCommunityCards] = useState<CardType[]>([]);

    useEffect(() => {
        if (playerHand.length === 0 && dealerHand.length === 0 && communityCards.length === 0) {
            const newPlayerHand = getRandomHand(2);
            const newDealerHand = getRandomHand(2, newPlayerHand);
            const newCommunityCards = getRandomHand(5, [...newPlayerHand, ...newDealerHand]);
            setPlayerHand([
                { suit: newPlayerHand[0].suit, value: newPlayerHand[0].value, revealed: false },
                { suit: newPlayerHand[1].suit, value: newPlayerHand[1].value, revealed: false }
            ]);
            setDealerHand([
                { suit: newDealerHand[0].suit, value: newDealerHand[0].value, revealed: false },
                { suit: newDealerHand[1].suit, value: newDealerHand[1].value, revealed: false }
            ]);
            setCommunityCards(newCommunityCards.map(card => ({ suit: card.suit, value: card.value, revealed: false })));
        }
    }, [playerHand.length, dealerHand.length, communityCards.length]);

    useEffect(() => {
        setPlayerHand(prev => prev.map(card => ({ ...card, revealed: gamePhase !== 'bet' })));
        setDealerHand(prev => prev.map(card => ({ ...card, revealed: gamePhase === 'showdown' })));
        setCommunityCards(prev => prev.map((card, idx) => {
            if (gamePhase === 'bet' || gamePhase === 'preflop') return { ...card, revealed: false };
            if (gamePhase === 'flop' && idx < 3) return { ...card, revealed: true };
            if ((gamePhase === 'turn' || gamePhase === 'river' || gamePhase === 'showdown') && idx < 5) return { ...card, revealed: true };
            return { ...card, revealed: false };
        }));
    }, [gamePhase]);

    const nextPhase = useCallback(() => {
        const phases: GamePhase[] = ['bet', 'preflop', 'flop', 'turn', 'river', 'showdown'];
        const currentIndex = phases.indexOf(gamePhase);
        if (currentIndex < phases.length - 1) {
            setGamePhase(phases[currentIndex + 1]);
        }
    }, [gamePhase]);

    const resetGame = useCallback(() => {
        const newPlayerHand = getRandomHand(2);
        const newDealerHand = getRandomHand(2, newPlayerHand);
        const newCommunityCards = getRandomHand(5, [...newPlayerHand, ...newDealerHand]);
        setPlayerHand([
            { suit: newPlayerHand[0].suit, value: newPlayerHand[0].value, revealed: false },
            { suit: newPlayerHand[1].suit, value: newPlayerHand[1].value, revealed: false }
        ]);
        setDealerHand([
            { suit: newDealerHand[0].suit, value: newDealerHand[0].value, revealed: false },
            { suit: newDealerHand[1].suit, value: newDealerHand[1].value, revealed: false }
        ]);
        setCommunityCards(newCommunityCards.map(card => ({ suit: card.suit, value: card.value, revealed: false })));
        setGamePhase('bet');
    }, []);

    return {
        gamePhase,
        setGamePhase,
        playerHand,
        dealerHand,
        communityCards,
        nextPhase,
        resetGame,
    };
}
