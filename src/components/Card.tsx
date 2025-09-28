interface CardProps {
    suit?: 'hearts' | 'diamonds' | 'clubs' | 'spades';
    value?: string | number;
    isBack?: boolean;
    className?: string;
}

export default function Card({ suit = 'hearts', value = 'A', isBack = false, className = '' }: CardProps) {
    const suitSymbols = {
        hearts: '♥',
        diamonds: '♦',
        clubs: '♣',
        spades: '♠'
    };

    const suitColors = {
        hearts: 'text-red-500',
        diamonds: 'text-red-500',
        clubs: 'text-black',
        spades: 'text-black'
    };

    if (isBack) {
        return (
            <div className={`w-16 h-24 bg-blue-800 rounded-lg border-2 border-white shadow-md flex items-center justify-center ${className}`}>
                <div className="w-12 h-20 bg-blue-600 rounded border border-blue-400 flex items-center justify-center">
                    <div className="text-blue-300 text-xs">🂠</div>
                </div>
            </div>
        );
    }

    return (
        <div className={`w-16 h-24 bg-white rounded-lg border-2 border-gray-300 shadow-md flex flex-col items-center justify-center p-1 ${className}`}>
            <div className="flex flex-col items-center">
                <div className={`text-xl font-bold ${suitColors[suit]} mb-1`}>
                    {value}
                </div>
                <div className={`text-3xl ${suitColors[suit]}`}>
                    {suitSymbols[suit]}
                </div>
            </div>
        </div>
    );
}