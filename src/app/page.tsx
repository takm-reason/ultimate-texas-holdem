'use client';

import { useState, useRef, useEffect } from 'react';
import Card from '../components/Card';
import Chips from '../components/Chips';

type GamePhase = 'bet' | 'preflop' | 'flop' | 'turn' | 'river' | 'showdown';

export default function Home() {
  const [gamePhase, setGamePhase] = useState<GamePhase>('bet');

  const nextPhase = () => {
    const phases: GamePhase[] = ['bet', 'preflop', 'flop', 'turn', 'river', 'showdown'];
    const currentIndex = phases.indexOf(gamePhase);
    if (currentIndex < phases.length - 1) {
      setGamePhase(phases[currentIndex + 1]);
    }
  };

  const resetGame = () => {
    setGamePhase('bet');
  };

  const handleBet = () => {
    // ベット処理
    setGamePhase('preflop');
  };

  const handleCheck = () => {
    // チェック処理
    nextPhase();
  };

  const handlePlay = (multiplier: string) => {
    // プレイ処理
    console.log(`${multiplier} プレイを選択`);
    if (multiplier === '1x') {
      setGamePhase('showdown');
    } else {
      nextPhase();
    }
  };

  const handleFold = () => {
    // フォールド処理 - ショーダウンフェーズに移行してカードを表示
    console.log('フォールド');
    setGamePhase('showdown');
  };

  // フェーズに応じたボタン配列を取得する関数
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

  // サンプルデータ
  const dealerHand = [
    { suit: 'hearts' as const, value: 'A', revealed: gamePhase === 'showdown' },
    { suit: 'spades' as const, value: 'K', revealed: gamePhase === 'showdown' }
  ];

  const communityCards = [
    { suit: 'diamonds' as const, value: '10', revealed: gamePhase !== 'bet' && gamePhase !== 'preflop' },
    { suit: 'clubs' as const, value: 'J', revealed: gamePhase !== 'bet' && gamePhase !== 'preflop' },
    { suit: 'hearts' as const, value: 'Q', revealed: gamePhase !== 'bet' && gamePhase !== 'preflop' },
    { suit: 'spades' as const, value: 'A', revealed: gamePhase === 'turn' || gamePhase === 'river' || gamePhase === 'showdown' },
    { suit: 'diamonds' as const, value: 'K', revealed: gamePhase === 'turn' || gamePhase === 'river' || gamePhase === 'showdown' }
  ];

  const playerHand = [
    { suit: 'hearts' as const, value: '9', revealed: true },
    { suit: 'clubs' as const, value: '9', revealed: true }
  ];

  // フェーズラベルとref配列
  const phaseLabels = ['ベット', 'プリフロップ', 'フロップ', 'ターン&リバー', 'ショーダウン'];
  const phaseRefs = useRef<(HTMLDivElement | null)[]>([]);

  // gamePhase変更時に該当フェーズを中央にスクロール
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
                  {/* 区切り線を削除 */}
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
        </div>

        {/* ゲームエリア */}
        <div className="bg-green-700 rounded-xl p-6 shadow-2xl flex justify-center">
          {/* ゲーム内容コンテナ - 横幅を最小限に抑制してセンタリング */}
          <div className="space-y-8">

            {/* ディーラーハンドとチップ */}
            <div className="relative text-right flex justify-end">
              {/* チップ表示エリア（左側・上寄せ） */}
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
                      suit={card.suit}
                      value={card.value}
                      isBack={false}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ゲームコントロール */}
        <div className="text-center mt-6">
          <div className="grid grid-cols-3 gap-3 w-fit mx-auto">
            {(() => {
              const btns = getPhaseButtons();
              // 3つ分のセルを用意
              const cells: Array<React.ReactNode> = [null, null, null];
              // ボタン数で配置を決定
              const actualBtns = btns.filter(Boolean);
              if (actualBtns.length === 1) {
                cells[2] = actualBtns[0]; // 右端
              } else if (actualBtns.length === 2) {
                cells[1] = actualBtns[0]; // 中央
                cells[2] = actualBtns[1]; // 右端
              } else if (actualBtns.length === 3) {
                cells[0] = actualBtns[0]; // 左
                cells[1] = actualBtns[1]; // 中央
                cells[2] = actualBtns[2]; // 右
              }
              return cells.map((btn, idx) => (
                <div key={idx} className="flex justify-center w-full min-w-[96px]">
                  {btn}
                </div>
              ));
            })()}
          </div>
        </div>
      </div>
    </main>
  );
}
