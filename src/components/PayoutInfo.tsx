import React from 'react';

type Props = {
    label: string;
    bet: number;
    payout: number;
};

const PayoutInfo: React.FC<Props> = ({ label, bet, payout }) => (
    <div className="mb-2 flex flex-col items-end">
        <div className="flex flex-col rounded-md px-3 py-1 bg-green-900 shadow items-start w-40 min-w-[160px]">
            <div className="flex items-center justify-start w-full">
                <span className="text-white text-sm font-semibold mr-2">{label}</span>
                <span className="text-white text-sm font-bold ml-auto">{bet}</span>
            </div>
            <div className="flex items-center mt-1 w-full">
                <span className="text-yellow-400 text-sm font-semibold mr-2">配当</span>
                <span className="text-yellow-400 text-sm font-bold ml-auto">{payout}</span>
            </div>
        </div>
    </div>
);

export default PayoutInfo;
