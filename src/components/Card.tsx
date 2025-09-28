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
            <div className={`w-16 h-24 max-[400px]:w-12 max-[400px]:h-18 bg-blue-800 rounded-lg border-2 border-white shadow-md flex items-center justify-center ${className}`}>
                <div className="w-12 h-20 max-[400px]:w-9 max-[400px]:h-14 bg-blue-600 rounded border border-blue-400 flex items-center justify-center">
                    <div className="text-blue-300 text-xs max-[400px]:text-[10px]">🂠</div>
                </div>
            </div>
        );
    }

    return (
        <div className={`w-16 h-24 max-[400px]:w-12 max-[400px]:h-18 bg-white rounded-lg border-2 border-gray-300 shadow-md flex flex-col items-center justify-center p-1 max-[400px]:p-0.5 ${className}`}>
            <div className="flex flex-col items-center">
                <div className={`text-xl max-[400px]:text-base font-bold ${suitColors[suit]} mb-1 max-[400px]:mb-0.5`}>
                    {value}
                </div>
                <div className={`text-3xl max-[400px]:text-xl ${suitColors[suit]}`}>
                    {suitSymbols[suit]}
                </div>
            </div>
        </div>
    );
}