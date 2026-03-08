import AmountCard from "./AmountCard"
import PayButton from "./PayButton"

const PAYMENT_OPTIONS = [
    { id: "card", label: "Debit / Credit Card", icon: "💳" },
    { id: "mobile", label: "Mobile Money", icon: "📱" },
    { id: "bank", label: "Bank Transfer", icon: "🏦" },
]

const PaymentMethods = () => {
    const totalAmount = 23300

    return (
        <div className="bg-white border rounded-xl p-8 shadow-sm">
            <h3 className="font-semibold mb-4">Select payment method</h3>

            <div className="space-y-3 mb-6">
                {PAYMENT_OPTIONS.map((option) => (
                    <label
                        key={option.id}
                        className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50"
                    >
                        <input
                            type="radio"
                            name="payment-method"
                            value={option.id}
                            defaultChecked={option.id === "card"}
                            className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-2xl">{option.icon}</span>
                        <span>{option.label}</span>
                    </label>
                ))}
            </div>

            <AmountCard amount={totalAmount} />
            <PayButton amount={totalAmount} />
        </div>
    )
}

export default PaymentMethods
