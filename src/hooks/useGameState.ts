import { useState } from 'react';

export function useGameState(initialChips: number = 5000) {
    const [chips, setChips] = useState(initialChips);
    const [ante, setAnte] = useState(0);
    const [blind, setBlind] = useState(0);
    const [play, setPlay] = useState(0);
    const [antePayout, setAntePayout] = useState(0);
    const [blindPayout, setBlindPayout] = useState(0);
    const [playPayout, setPlayPayout] = useState(0);

    const resetBets = () => {
        setAnte(0);
        setBlind(0);
        setPlay(0);
        setAntePayout(0);
        setBlindPayout(0);
        setPlayPayout(0);
    };

    return {
        chips, setChips,
        ante, setAnte,
        blind, setBlind,
        play, setPlay,
        antePayout, setAntePayout,
        blindPayout, setBlindPayout,
        playPayout, setPlayPayout,
        resetBets,
    };
}
