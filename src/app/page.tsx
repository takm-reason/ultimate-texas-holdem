
'use client';

import Card from '../components/Card';
import Chips from '../components/Chips';
import PhaseBar from '../components/PhaseBar';
import GameControls from '../components/GameControls';
import { useGamePhase } from '../hooks/useGamePhase';

export default function Home() {
  const {
    gamePhase,
    setGamePhase,
    playerHand,
    dealerHand,
    communityCards,
    nextPhase,
    resetGame,
  } = useGamePhase();

  // 各種ハンドラ
  const handleBet = () => {
    setGamePhase('preflop');
  };
  const handleCheck = () => {
    nextPhase();
  };
  const handlePlay = (multiplier: string) => {
    console.log(`${multiplier} プレイを選択`);
    if (multiplier === '1x') {
      setGamePhase('showdown');
    } else {
      nextPhase();
    }
  };
  const handleFold = () => {
    console.log('フォールド');
    setGamePhase('showdown');
  };

  return (
    <main className="min-h-screen bg-green-800 p-4">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-white mb-2">
            Ultimate Texas Hold&apos;em
          </h1>
        </div>

        {/* フェーズ表示 */}
        <div className="flex justify-center mb-4 md:mb-6">
          <PhaseBar gamePhase={gamePhase} />
        </div>

        {/* ゲームエリア */}
        <div className="bg-green-700 rounded-xl p-6 shadow-2xl flex justify-center">
          <div className="space-y-8">
            {/* ディーラーハンドとチップ */}
            <div className="relative text-right flex justify-end">
              <div className="absolute left-0 top-0">
                <Chips amount={5000} />
              </div>
              <div className="w-fit">
                <h2 className="text-base font-semibold text-white mb-4">ディーラーハンド</h2>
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
              </div>
            </div>
            {/* コミュニティカード */}
            <div className="text-center flex justify-center">
              <div className="w-fit">
                <h2 className="text-base font-semibold text-white mb-4">コミュニティカード</h2>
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
            <div className="text-center flex justify-center">
              <div className="w-fit">
                <h2 className="text-base font-semibold text-white mb-4">あなたのハンド</h2>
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
        <div className="text-center mt-6">
          <GameControls
            gamePhase={gamePhase}
            handleBet={handleBet}
            handleCheck={handleCheck}
            handlePlay={handlePlay}
            handleFold={handleFold}
            resetGame={resetGame}
          />
        </div>
      </div>
    </main>
  );
}
