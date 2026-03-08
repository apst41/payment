interface Props {
    amount: number;
}

const AmountCard = ({ amount }: Props) => {
    return (
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <p className="text-gray-500 text-sm">Amount</p>
            <h2 className="text-3xl font-bold">MK {amount.toLocaleString()}</h2>
        </div>
    );
};

export default AmountCard;