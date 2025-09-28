interface ChipsProps {
    amount: number;
    className?: string;
}

export default function Chips({ amount, className = '' }: ChipsProps) {
    const formatAmount = (num: number) => {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    };

    return (
        <div className={`flex items-center gap-3 max-[400px]:gap-1 bg-gray-800 text-white px-4 py-2 max-[400px]:px-2 max-[400px]:py-1 rounded-lg shadow-lg ${className}`}>
            {/* チップアイコン */}
            <div className="flex -space-x-2 max-[400px]:-space-x-1">
                <div className="w-8 h-8 max-[400px]:w-6 max-[400px]:h-6 rounded-full bg-red-500 border-2 border-white shadow-sm flex items-center justify-center">
                    <div className="text-xs max-[400px]:text-[10px] font-bold text-white">100</div>
                </div>
                <div className="w-8 h-8 max-[400px]:w-6 max-[400px]:h-6 rounded-full bg-blue-500 border-2 border-white shadow-sm flex items-center justify-center">
                    <div className="text-xs max-[400px]:text-[10px] font-bold text-white">50</div>
                </div>
                <div className="w-8 h-8 max-[400px]:w-6 max-[400px]:h-6 rounded-full bg-green-500 border-2 border-white shadow-sm flex items-center justify-center">
                    <div className="text-xs max-[400px]:text-[10px] font-bold text-white">25</div>
                </div>
            </div>

            {/* チップ数表示 */}
            <div className="flex flex-col">
                <span className="text-sm max-[400px]:text-xs text-gray-300">チップ</span>
                <span className="text-lg max-[400px]:text-base font-bold text-yellow-400">
                    {formatAmount(amount)}
                </span>
            </div>
        </div>
    );
}