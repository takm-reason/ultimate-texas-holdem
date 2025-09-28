interface ChipsProps {
    amount: number;
    className?: string;
}

export default function Chips({ amount, className = '' }: ChipsProps) {
    // 金額を略さずそのまま表示
    const formatAmount = (num: number) => {
        return num.toLocaleString();
    };

    return (
        <div className={`flex flex-col items-center bg-gray-800 text-white px-6 py-5 max-[400px]:px-3 max-[400px]:py-3 rounded-lg shadow-lg ${className}`}>
            {/* チップアイコン */}
            <div className="flex -space-x-2 max-[400px]:-space-x-1 mb-4 max-[400px]:mb-2">
                <div className="w-8 h-8 max-[400px]:w-6 max-[400px]:h-6 rounded-full bg-red-500 border-2 border-white shadow-sm flex items-center justify-center">
                    <div className="text-xs max-[400px]:text-[10px] font-bold text-white">100</div>
                </div>
                <div className="w-8 h-8 max-[400px]:w-6 max-[400px]:h-6 rounded-full bg-blue-500 border-2 border-white shadow-sm flex items-center justify-center">
                    <div className="text-xs max-[400px]:text-[10px] font-bold text-white">50</div>
                </div>
                <div className="w-8 h-8 max-[400px]:w-6 max-[400px]:h-6 rounded-full bg-green-500 border-2 border-white shadow-sm flex items-center justify-center">
                    <div className="text-xs max-[400px]:text-[10px] font-bold text-white">10</div>
                </div>
            </div>
            {/* チップ数のみ表示（文字列なし） */}
            <span className="text-lg max-[400px]:text-base font-bold text-yellow-400">
                {formatAmount(amount)}
            </span>
        </div>
    );
}