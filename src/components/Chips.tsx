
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
        <div className={`flex flex-col rounded-md px-3 py-2 bg-gray-800 shadow items-center w-40 min-w-[160px] ${className}`}>
            <div className="mb-2">
                {/* チップアイコン */}
                <div className="flex -space-x-2 max-[400px]:-space-x-1 mb-2">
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
            </div>
            <span className="text-white font-semibold mb-1">もちチップ</span>
            <span className="text-white text-xl font-bold">{formatAmount(amount)}</span>
        </div>
    );
}