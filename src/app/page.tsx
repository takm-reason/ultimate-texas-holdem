

'use client';

import React from 'react';

import Card from '../components/Card';
import Chips from '../components/Chips';
import PhaseBar from '../components/PhaseBar';
import GameControls from '../components/GameControls';

import { useGamePhase } from '../hooks/useGamePhase';
import { getBestHandName, compareHands } from '../utils/handName';

export default function Home() {
  // 勝敗結果
  const [resultText, setResultText] = React.useState('勝敗');
  // チップ状態管理
  const INITIAL_CHIPS = 5000;
  const [chips, setChips] = React.useState(INITIAL_CHIPS);
  const [ante, setAnte] = React.useState(0);
  const [blind, setBlind] = React.useState(0);
  const [play, setPlay] = React.useState(0);
  // 配当状態管理
  const [antePayout, setAntePayout] = React.useState(0);
  const [blindPayout, setBlindPayout] = React.useState(0);
  const [playPayout, setPlayPayout] = React.useState(0);
  const {
    gamePhase,
    setGamePhase,
    playerHand,
    dealerHand,
    communityCards,
    nextPhase,
    resetGame,
  } = useGamePhase();

  // 次のゲームボタン用ラップ関数
  const handleResetGame = () => {
    // 配当合計を加算
    setChips((prev) => prev + antePayout + blindPayout + playPayout);
    setAnte(0);
    setBlind(0);
    setPlay(0);
    setAntePayout(0);
    setBlindPayout(0);
    setPlayPayout(0);
    resetGame();
  };

  // 各種ハンドラ
  const handleBet = () => {
    setGamePhase('preflop');
    setAnte(10);
    setBlind(10);
    setChips((prev) => prev - 10 - 10);
  };
  const handleCheck = () => {
    nextPhase();
  };
  const handlePlay = (multiplier: string) => {
    console.log(`${multiplier} プレイを選択`);
    let playValue = 0;
    if (multiplier === '1x') {
      playValue = 10;
    } else if (multiplier === '2x') {
      playValue = 20;
    } else if (multiplier === '3x') {
      playValue = 30;
    } else if (multiplier === '4x') {
      playValue = 40;
    }
    if (['1x', '2x', '3x', '4x'].includes(multiplier)) {
      setGamePhase('showdown');
      setChips((prev) => prev - playValue);
      setPlay(playValue);
      setResultText('勝敗');
      setTimeout(() => {
        const player7 = [...playerHand, ...communityCards];
        const dealer7 = [...dealerHand, ...communityCards];
        if (player7.length === 7 && dealer7.length === 7) {
          const result = compareHands(player7, dealer7);
          if (result === 1) {
            setResultText('勝ち');
            setAntePayout(ante * 2);
            // Blind配当ロジック
            const handName = getBestHandName(player7);
            const blindTable: Record<string, number> = {
              'ロイヤルフラッシュ': 501,
              'ストレートフラッシュ': 51,
              'フォーオブアカインド': 11,
              'フルハウス': 4,
              'フラッシュ': 3,
              'ストレート': 2,
              'スリーカード': 1,
              'ツーペア': 1,
              'ワンペア': 1,
              'ハイカード': 1,
            };
            setBlindPayout(blind * (blindTable[handName] || 1));
            setPlayPayout(playValue * 2);
          } else {
            setResultText('負け');
            setAntePayout(0);
            setBlindPayout(0);
            setPlayPayout(0);
          }
        } else {
          setResultText('勝敗判定不可（カード不足）');
          setAntePayout(0);
          setBlindPayout(0);
          setPlayPayout(0);
        }
      }, 100);
    } else {
      nextPhase();
      setPlay(playValue);
    }
  };
  const handleFold = () => {
    console.log('フォールド');
    setGamePhase('showdown');
    setResultText('フォールド');
    setAntePayout(0);
    setBlindPayout(0);
    setPlayPayout(0);
  };

  return (
    <main className="flex flex-col min-h-screen items-center justify-center bg-green-800 p-2">
      <div className="max-w-4xl w-full mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-2">
          <h1 className="text-3xl font-bold text-white mb-2">
            Ultimate Texas Hold&apos;em
          </h1>
        </div>

        {/* フェーズ表示 */}
        <div className="flex justify-center mb-2 md:mb-4">
          <PhaseBar gamePhase={gamePhase} />
        </div>

        {/* ゲームエリア */}
        <div className="bg-green-700 rounded-xl p-4 max-[400px]:p-1 shadow-2xl flex justify-center">
          <div className="space-y-6 max-[400px]:space-y-2">
            {/* ディーラーハンドとチップ */}
            <div className="flex justify-center items-center mb-1">
              {/* 持ってるチップエリア */}
              <div className="flex flex-col items-end mr-6">
                <Chips amount={chips} />
              </div>
              {/* ディーラーハンドエリア */}
              <div className="w-fit">
                <h2 className="text-base font-semibold text-white mb-2 text-center">ディーラーハンド</h2>
                <div className="flex justify-center gap-3">
                  {dealerHand.map((card, index) => (
                    <Card
                      key={index}
                      suit={card.revealed ? card.suit : undefined}
                      value={card.revealed ? card.value : undefined}
                      isBack={!card.revealed}
                    />
                  ))}
                </div>
                {/* ディーラー役表示エリア */}
                <div className="my-2 text-center">
                  {(() => {
                    const revealedDealerCards = dealerHand.filter(card => card.revealed);
                    const revealedCommunityCards = communityCards.filter(card => card.revealed);
                    const allRevealedDealerCards = [...revealedDealerCards, ...revealedCommunityCards];
                    let handName = '';
                    if (allRevealedDealerCards.length < 5) {
                      handName = '役名';
                    } else {
                      handName = getBestHandName(allRevealedDealerCards) || '役名';
                    }
                    return (
                      <span className="text-sm text-yellow-300 font-bold bg-green-900 rounded px-2 py-1 shadow max-w-[160px] whitespace-normal break-words block mx-auto">{handName}</span>
                    );
                  })()}
                </div>
              </div>
            </div>
            {/* コミュニティカード */}
            <div className="text-center flex justify-center">
              <div className="w-fit">
                <h2 className="text-base font-semibold text-white mb-2">コミュニティカード</h2>
                <div className="flex justify-center gap-2">
                  {communityCards.map((card, index) => (
                    <Card
                      key={index}
                      suit={card.revealed ? card.suit : undefined}
                      value={card.revealed ? card.value : undefined}
                      isBack={!card.revealed}
                    />
                  ))}
                </div>
              </div>
            </div>
            {/* プレイヤーハンド */}
            <div className="flex justify-center items-center">
              {/* チップ表示エリア（数字のみ） */}
              <div className="flex flex-col items-end mr-6">
                <div className="mb-4 flex flex-col items-end">
                  <div className="flex flex-col rounded-md px-3 py-1 bg-green-900 shadow items-start w-40 min-w-[160px]">
                    <div className="flex items-center justify-start w-full">
                      <span className="text-white font-semibold mr-2">Ante</span>
                      <span className="text-white text-lg font-bold ml-auto">{ante}</span>
                    </div>
                    <div className="flex items-center mt-1 w-full">
                      <span className="text-yellow-400 font-semibold mr-2">配当</span>
                      <span className="text-yellow-400 text-base font-bold ml-auto">{antePayout}</span>
                    </div>
                  </div>
                </div>
                <div className="mb-4 flex flex-col items-end">
                  <div className="flex flex-col rounded-md px-3 py-1 bg-green-900 shadow items-start w-40 min-w-[160px]">
                    <div className="flex items-center justify-start w-full">
                      <span className="text-white font-semibold mr-2">Blind</span>
                      <span className="text-white text-lg font-bold ml-auto">{blind}</span>
                    </div>
                    <div className="flex items-center mt-1 w-full">
                      <span className="text-yellow-400 font-semibold mr-2">配当</span>
                      <span className="text-yellow-400 text-base font-bold ml-auto">{blindPayout}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex flex-col rounded-md px-3 py-1 bg-green-900 shadow items-start w-40 min-w-[160px]">
                    <div className="flex items-center justify-start w-full">
                      <span className="text-white font-semibold mr-2">Play</span>
                      <span className="text-white text-lg font-bold ml-auto">{play}</span>
                    </div>
                    <div className="flex items-center mt-1 w-full">
                      <span className="text-yellow-400 font-semibold mr-2">配当</span>
                      <span className="text-yellow-400 text-base font-bold ml-auto">{playPayout}</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* 役表示とあなたのハンド */}
              <div className="w-fit">
                {/* 勝敗表示エリア */}
                <div className="my-2 text-center">
                  <span className="text-base text-white font-bold bg-green-900 rounded px-2 py-1 shadow max-w-[160px] whitespace-normal break-words block mx-auto">
                    {gamePhase === 'showdown' ? resultText : '勝敗'}
                  </span>
                </div>
                {/* 自分の役表示エリア */}
                <div className="my-2 text-center">
                  {(() => {
                    const revealedPlayerCards = playerHand.filter(card => card.revealed);
                    const revealedCommunityCards = communityCards.filter(card => card.revealed);
                    const allRevealedCards = [...revealedPlayerCards, ...revealedCommunityCards];
                    let handName = '';
                    if (allRevealedCards.length < 5) {
                      handName = '役名';
                    } else {
                      handName = getBestHandName(allRevealedCards) || '役名';
                    }
                    return (
                      <span className="text-sm text-yellow-300 font-bold bg-green-900 rounded px-2 py-1 shadow max-w-[160px] whitespace-normal break-words block mx-auto">{handName}</span>
                    );
                  })()}
                </div>
                <h2 className="text-base font-semibold text-white mb-2 text-center">あなたのハンド</h2>
                <div className="flex justify-center gap-3">
                  {playerHand.map((card, index) => (
                    <Card
                      key={index}
                      suit={card.revealed ? card.suit : undefined}
                      value={card.revealed ? card.value : undefined}
                      isBack={!card.revealed}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ゲームコントロール */}
        <div className="text-center mt-4">
          <GameControls
            gamePhase={gamePhase}
            handleBet={handleBet}
            handleCheck={handleCheck}
            handlePlay={handlePlay}
            handleFold={handleFold}
            resetGame={handleResetGame}
          />
        </div>
      </div>
    </main>
  );
}
