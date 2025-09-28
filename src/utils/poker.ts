import { CardType } from '../types/card';

export const suits: CardType['suit'][] = ['hearts', 'spades', 'diamonds', 'clubs'];
export const values: string[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

export function getRandomCard(exclude: { suit: string, value: string }[] = []): { suit: CardType['suit'], value: string } {
    let card: { suit: CardType['suit'], value: string };
    do {
        card = {
            suit: suits[Math.floor(Math.random() * suits.length)],
            value: values[Math.floor(Math.random() * values.length)]
        };
    } while (exclude.some(e => e.suit === card.suit && e.value === card.value));
    return card;
}

export function getRandomHand(count: number, exclude: { suit: string, value: string }[] = []): { suit: CardType['suit'], value: string }[] {
    const hand: { suit: CardType['suit'], value: string }[] = [];
    for (let i = 0; i < count; i++) {
        const card = getRandomCard([...exclude, ...hand]);
        hand.push(card);
    }
    return hand;
}
