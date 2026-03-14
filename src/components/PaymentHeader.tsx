type Props = {
    merchantName?: string
    amount?: number
    payingLabel?: string
    orderId?: string
}

const PaymentHeader = ({
                           merchantName = "Infinitypay",
                           amount = 0,
                           payingLabel = "Paying to",
                           orderId
                       }: Props) => {

    return (

        <div className="bg-white border-b border-gray-100">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V7l-8-4-8 4v5c0 6 8 10 8 10z" />
                            <path d="M9 12l2 2 4-4" />
                        </svg>
                    </div>
                    <div className="leading-tight">
                        <p className="font-semibold text-gray-900">MalawiPay</p>
                        <p className="text-xs text-gray-500">Secure Payment Gateway</p>
                    </div>
                </div>

                <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
                    <span className="text-green-600">●</span>
                    <span>256-bit SSL Encrypted</span>
                </div>
            </div>

            <div className="bg-gray-50">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-blue-50 border flex items-center justify-center text-blue-600">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M3 21h18" />
                                <path d="M5 21V7l7-4 7 4v14" />
                                <path d="M9 21v-6h6v6" />
                            </svg>
                        </div>

                        <div className="leading-tight">
                            <p className="text-sm text-gray-500">{payingLabel}</p>
                            <p className="text-lg font-semibold text-gray-900">{merchantName}</p>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="text-sm text-gray-500">Amount</p>
                        <p className="text-xl font-semibold text-gray-900">
                            MK {amount.toLocaleString()}
                        </p>
                        {orderId && (
                            <p className="text-xs text-gray-400 mt-1">
                                Order #{orderId}
                            </p>
                        )}
                    </div>

                </div>
            </div>

        </div>

    )
}

export default PaymentHeader