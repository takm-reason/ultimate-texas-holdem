'use client';

import { useState, useRef, useEffect } from 'react';
import { useCallback, useMemo } from 'react';
import Card from '../components/Card';
import Chips from '../components/Chips';

type GamePhase = 'bet' | 'preflop' | 'flop' | 'turn' | 'river' | 'showdown';

export default function Home() {
  const [gamePhase, setGamePhase] = useState<GamePhase>('bet');
  // カード型定義
  type CardType = {
    suit: 'hearts' | 'spades' | 'diamonds' | 'clubs';
    value: string;
    revealed: boolean;
  };
  const suits = useMemo(() => ['hearts', 'spades', 'diamonds', 'clubs'] as const, []);
  const values = useMemo(() => ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'], []);
  const getRandomCard = useCallback((exclude: { suit: string, value: string }[] = []): { suit: CardType['suit'], value: string } => {
    let card: { suit: CardType['suit'], value: string };
    do {
      card = {
        suit: suits[Math.floor(Math.random() * suits.length)],
        value: values[Math.floor(Math.random() * values.length)]
      };
    } while (exclude.some(e => e.suit === card.suit && e.value === card.value));
    return card;
  }, [suits, values]);

  const getRandomHand = useCallback((count: number, exclude: { suit: string, value: string }[] = []): { suit: CardType['suit'], value: string }[] => {
    const hand: { suit: CardType['suit'], value: string }[] = [];
    for (let i = 0; i < count; i++) {
      const card = getRandomCard([...exclude, ...hand]);
      hand.push(card);
    }
    return hand;
  }, [getRandomCard]);

  // useStateで各ハンド・コミュニティカードを管理
  const [playerHand, setPlayerHand] = useState<CardType[]>([]);
  const [dealerHand, setDealerHand] = useState<CardType[]>([]);
  const [communityCards, setCommunityCards] = useState<CardType[]>([]);
  // 初回レンダリング時にランダムカード生成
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
      setCommunityCards(newCommunityCards.map((card: { suit: CardType['suit'], value: string }) => ({ suit: card.suit, value: card.value, revealed: false })));
    }
  }, [getRandomHand, playerHand.length, dealerHand.length, communityCards.length]);

  // フェーズごとにカード公開状態を更新
  useEffect(() => {
    // プレイヤーハンド
    setPlayerHand(prev => prev.map(card => ({ ...card, revealed: gamePhase !== 'bet' })));
    // ディーラーハンド
    setDealerHand(prev => prev.map(card => ({ ...card, revealed: gamePhase === 'showdown' })));
    // コミュニティカード
    setCommunityCards(prev => prev.map((card, idx) => {
      if (gamePhase === 'bet' || gamePhase === 'preflop') return { ...card, revealed: false };
      if (gamePhase === 'flop' && idx < 3) return { ...card, revealed: true };
      if ((gamePhase === 'turn' || gamePhase === 'river' || gamePhase === 'showdown') && idx < 5) return { ...card, revealed: true };
      return { ...card, revealed: false };
    }));
  }, [gamePhase]);

  const nextPhase = () => {
    const phases: GamePhase[] = ['bet', 'preflop', 'flop', 'turn', 'river', 'showdown'];
    const currentIndex = phases.indexOf(gamePhase);
    if (currentIndex < phases.length - 1) {
      setGamePhase(phases[currentIndex + 1]);
    }
  };

  const resetGame = () => {
    // 新しいランダムカードを生成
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
    setCommunityCards(newCommunityCards.map((card: { suit: CardType['suit'], value: string }) => ({ suit: card.suit, value: card.value, revealed: false })));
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
