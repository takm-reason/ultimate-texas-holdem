// カードの強さを数値化
const cardOrder = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

export type BestHandResult = {
    name: string;
    rank: number;
    mainCards: CardType[]; // 役を構成するカード
    kicker: CardType[];    // 残りのカード（強い順）
};

// 7枚から最強の5枚役・ランク・キッカーを返す
export function getBestHand(cards: CardType[]): BestHandResult {
    if (cards.length < 5) return { name: '', rank: 0, mainCards: [], kicker: [] };
    function getCombinations(arr: CardType[], k: number): CardType[][] {
        const results: CardType[][] = [];
        function helper(start: number, combo: CardType[]) {
            if (combo.length === k) {
                results.push(combo);
                return;
            }
            for (let i = start; i < arr.length; i++) {
                helper(i + 1, combo.concat([arr[i]]));
            }
        }
        helper(0, []);
        return results;
    }
    const hands = getCombinations(cards, 5);
    const handRank: Record<string, number> = {
        'ロイヤルフラッシュ': 10,
        'ストレートフラッシュ': 9,
        'フォーオブアカインド': 8,
        'フルハウス': 7,
        'フラッシュ': 6,
        'ストレート': 5,
        'スリーカード': 4,
        'ツーペア': 3,
        'ワンペア': 2,
        'ハイカード': 1,
        '': 0
    };
    let best: BestHandResult = { name: '', rank: 0, mainCards: [], kicker: [] };
    for (const hand of hands) {
        const name = getHandName(hand);
        const rank = handRank[name] || 0;
        // mainCards: hand, kicker: 強い順で残り
        const kicker: CardType[] = [...hand].sort((a, b) => cardOrder.indexOf(b.value) - cardOrder.indexOf(a.value));
        if (rank > best.rank || (rank === best.rank && compareCardStrength(hand, best.mainCards) > 0)) {
            best = { name, rank, mainCards: hand, kicker };
        }
    }
    return best;
}

// 役構成カードの強さ比較（役ごとに一番強いカードで比較）
function compareCardStrength(a: CardType[], b: CardType[]): number {
    // 役ごとに比較方法を分岐
    const getValueCount = (cards: CardType[]) => {
        const valueCount: Record<string, number> = {};
        for (const card of cards) {
            valueCount[card.value] = (valueCount[card.value] || 0) + 1;
        }
        return valueCount;
    };
    const aCount = getValueCount(a);
    const bCount = getValueCount(b);
    // ペア・スリーカード・フォーオブアカインド・ツーペア
    const getGroupValues = (countObj: Record<string, number>, n: number) =>
        Object.entries(countObj)
            .filter(([, cnt]) => cnt === n)
            .map(([val]) => val)
            .sort((v1, v2) => cardOrder.indexOf(v2) - cardOrder.indexOf(v1));
    // ワンペア
    const aPair = getGroupValues(aCount, 2);
    const bPair = getGroupValues(bCount, 2);
    // スリーカード
    const aThree = getGroupValues(aCount, 3);
    const bThree = getGroupValues(bCount, 3);
    // フォーオブアカインド
    const aFour = getGroupValues(aCount, 4);
    const bFour = getGroupValues(bCount, 4);
    // ツーペア
    const aTwoPair = aPair.length === 2 ? aPair : [];
    const bTwoPair = bPair.length === 2 ? bPair : [];
    // 役判定
    if (aFour.length && bFour.length) {
        // フォーオブアカインド
        if (cardOrder.indexOf(aFour[0]) > cardOrder.indexOf(bFour[0])) return 1;
        if (cardOrder.indexOf(aFour[0]) < cardOrder.indexOf(bFour[0])) return -1;
    } else if (aThree.length && bThree.length && aPair.length && bPair.length) {
        // フルハウス
        if (cardOrder.indexOf(aThree[0]) > cardOrder.indexOf(bThree[0])) return 1;
        if (cardOrder.indexOf(aThree[0]) < cardOrder.indexOf(bThree[0])) return -1;
        // フルハウスのペア比較
        if (cardOrder.indexOf(aPair[0]) > cardOrder.indexOf(bPair[0])) return 1;
        if (cardOrder.indexOf(aPair[0]) < cardOrder.indexOf(bPair[0])) return -1;
    } else if (aThree.length && bThree.length) {
        // スリーカード
        if (cardOrder.indexOf(aThree[0]) > cardOrder.indexOf(bThree[0])) return 1;
        if (cardOrder.indexOf(aThree[0]) < cardOrder.indexOf(bThree[0])) return -1;
    } else if (aTwoPair.length && bTwoPair.length) {
        // ツーペア
        for (let i = 0; i < 2; i++) {
            if (cardOrder.indexOf(aTwoPair[i]) > cardOrder.indexOf(bTwoPair[i])) return 1;
            if (cardOrder.indexOf(aTwoPair[i]) < cardOrder.indexOf(bTwoPair[i])) return -1;
        }
    } else if (aPair.length && bPair.length) {
        // ワンペア
        if (cardOrder.indexOf(aPair[0]) > cardOrder.indexOf(bPair[0])) return 1;
        if (cardOrder.indexOf(aPair[0]) < cardOrder.indexOf(bPair[0])) return -1;
    }
    // それ以外（ストレート・フラッシュ・ハイカード等）は強い順で比較
    const aSorted = [...a].sort((x, y) => cardOrder.indexOf(y.value) - cardOrder.indexOf(x.value));
    const bSorted = [...b].sort((x, y) => cardOrder.indexOf(y.value) - cardOrder.indexOf(x.value));
    for (let i = 0; i < 5; i++) {
        if (cardOrder.indexOf(aSorted[i]?.value || '2') > cardOrder.indexOf(bSorted[i]?.value || '2')) return 1;
        if (cardOrder.indexOf(aSorted[i]?.value || '2') < cardOrder.indexOf(bSorted[i]?.value || '2')) return -1;
    }
    return 0;
}

// 勝敗判定: 1=player勝ち, -1=dealer勝ち, 0=引き分け
export function compareHands(player7: CardType[], dealer7: CardType[]): number {
    // 7枚から最強の5枚役を抽出
    const player = getBestHand(player7);
    const dealer = getBestHand(dealer7);
    if (player.rank > dealer.rank) return 1;
    if (player.rank < dealer.rank) return -1;
    // 役構成カードの強さ
    const mainComp = compareCardStrength(player.mainCards, dealer.mainCards);
    if (mainComp !== 0) return mainComp;
    // キッカー比較
    const playerKicker = player.kicker.filter(c => !player.mainCards.some(mc => mc.value === c.value && mc.suit === c.suit));
    const dealerKicker = dealer.kicker.filter(c => !dealer.mainCards.some(mc => mc.value === c.value && mc.suit === c.suit));
    for (let i = 0; i < 5; i++) {
        const pv = playerKicker[i]?.value || '2';
        const dv = dealerKicker[i]?.value || '2';
        if (cardOrder.indexOf(pv) > cardOrder.indexOf(dv)) return 1;
        if (cardOrder.indexOf(pv) < cardOrder.indexOf(dv)) return -1;
    }
    return 0;
}
// 5枚の組み合わせから最強役名を返す
export function getBestHandName(cards: CardType[]): string {
    if (cards.length < 5) return '';
    // 5枚の全組み合わせを生成
    function getCombinations(arr: CardType[], k: number): CardType[][] {
        const results: CardType[][] = [];
        function helper(start: number, combo: CardType[]) {
            if (combo.length === k) {
                results.push(combo);
                return;
            }
            for (let i = start; i < arr.length; i++) {
                helper(i + 1, combo.concat([arr[i]]));
            }
        }
        helper(0, []);
        return results;
    }
    const hands = getCombinations(cards, 5);
    // 役の強さを数値化
    const handRank: Record<string, number> = {
        'ロイヤルフラッシュ': 10,
        'ストレートフラッシュ': 9,
        'フォーオブアカインド': 8,
        'フルハウス': 7,
        'フラッシュ': 6,
        'ストレート': 5,
        'スリーカード': 4,
        'ツーペア': 3,
        'ワンペア': 2,
        'ハイカード': 1,
        '': 0
    };
    let best = '';
    let bestRank = 0;
    for (const hand of hands) {
        const name = getHandName(hand);
        if (handRank[name] > bestRank) {
            best = name;
            bestRank = handRank[name];
        }
    }
    return best || 'ハイカード';
}
import { CardType } from '../types/card';

export function getHandName(cards: CardType[]): string {
    if (cards.length !== 5) return '';

    // 値ごとの枚数をカウント
    const valueCount: Record<string, number> = {};
    for (const card of cards) {
        valueCount[card.value] = (valueCount[card.value] || 0) + 1;
    }
    const counts = Object.values(valueCount);
    const pairs = counts.filter(count => count === 2).length;
    const three = counts.filter(count => count === 3).length;
    const four = counts.filter(count => count === 4).length;

    // スートごとの枚数
    const suitCount: Record<CardType['suit'], number> = { hearts: 0, spades: 0, diamonds: 0, clubs: 0 };
    for (const card of cards) {
        suitCount[card.suit]++;
    }
    const flushSuit = Object.entries(suitCount).find(([, count]) => count === 5)?.[0];

    // ストレート判定
    const order = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    const idxs = cards.map(card => order.indexOf(card.value)).sort((a, b) => a - b);
    let straight = false;
    for (let i = 0; i <= idxs.length - 5; i++) {
        if (idxs.slice(i, i + 5).every((v, j, a) => j === 0 || v - a[j - 1] === 1)) {
            straight = true;
            break;
        }
    }
    // A2345ストレート対応
    if (JSON.stringify(idxs) === JSON.stringify([0, 1, 2, 3, 12])) straight = true;

    // ストレートフラッシュ・ロイヤルフラッシュ
    if (flushSuit) {
        const flushCards = cards.filter(card => card.suit === flushSuit);
        const flushIdxs = flushCards.map(card => order.indexOf(card.value)).sort((a, b) => a - b);
        let flushStraight = false;
        for (let i = 0; i <= flushIdxs.length - 5; i++) {
            if (flushIdxs.slice(i, i + 5).every((v, j, a) => j === 0 || v - a[j - 1] === 1)) {
                flushStraight = true;
                break;
            }
        }
        // A2345ストレートフラッシュ対応
        if (JSON.stringify(flushIdxs) === JSON.stringify([0, 1, 2, 3, 12])) flushStraight = true;
        if (flushStraight) {
            // ロイヤルフラッシュ
            if (flushIdxs.join(',') === '8,9,10,11,12') {
                return 'ロイヤルフラッシュ';
            }
            return 'ストレートフラッシュ';
        }
        return 'フラッシュ';
    }

    // フォーオブアカインド
    if (four === 1) {
        return 'フォーオブアカインド';
    }
    // フルハウス
    if (three === 1 && pairs === 1) {
        return 'フルハウス';
    }
    // ストレート
    if (straight) {
        return 'ストレート';
    }
    // スリーカード
    if (three === 1) {
        return 'スリーカード';
    }
    // ツーペア
    if (pairs === 2) {
        return 'ツーペア';
    }
    // ワンペア
    if (pairs === 1) {
        return 'ワンペア';
    }
    return 'ハイカード';
}
