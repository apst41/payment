import PaymentHeader from "../components/PaymentHeader"
import OrderSummary from "../components/OrderSummary"

const PaymentSuccessPage = () => {
    const reference = "INV-2026-48392"

    return (
        <div className="min-h-screen bg-gray-50">
            <PaymentHeader merchantName="Infinitypay"/>

            <div className="max-w-3xl mx-auto px-6 py-12">
                <div className="bg-white rounded-lg p-8 shadow-sm">
                    <div className="flex items-center gap-4 mb-6">
                        <div
                            className="h-12 w-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                            <svg
                                viewBox="0 0 24 24"
                                width="22"
                                height="22"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                <path d="M22 4 12 14.01l-3-3"/>
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-2xl font-semibold text-gray-900">Payment successful</h1>
                            <p className="text-sm text-gray-500 mt-1">
                                Thank you. Your payment has been processed securely through MalawiPay.
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mt-6">
                        <div className="space-y-4 text-sm text-gray-700">

                            <div className="grid grid-cols-[110px_1fr] items-center">
                                <span className="text-gray-500">Status</span>
                                <span className="inline-flex items-center gap-2 text-green-600 font-medium">
                                <span className="h-2 w-2 rounded-full bg-green-500"/>
                                        Completed
                                 </span>
                            </div>

                            <div className="grid grid-cols-[110px_1fr] items-center">
                                <span className="text-gray-500">Reference</span>
                                <span className="font-medium text-gray-900">{reference}</span>
                            </div>

                            <div className="grid grid-cols-[110px_1fr] items-center">
                                <span className="text-gray-500">Paid with</span>
                                <span className="font-medium text-gray-900">Airtel Money</span>
                            </div>

                            <div className="grid grid-cols-[110px_1fr] items-center">
                                <span className="text-gray-500">Date</span>
                                <span className="font-medium text-gray-900">
                                            {new Date().toLocaleString()}
                                </span>
                            </div>

                        </div>
                        <OrderSummary/>
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                        <button
                            type="button"
                            className="inline-flex flex-1 justify-center items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
                        >
                            <span>Back to Infinitypay</span>
                        </button>
                        <button
                            type="button"
                            className="inline-flex flex-1 justify-center items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                width="18"
                                height="18"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M4 4h7l5 5v11H4z"/>
                                <path d="M14 4v5h5"/>
                            </svg>
                            <span>Download receipt</span>
                        </button>
                    </div>
                </div>

                <p className="mt-6 text-xs text-gray-500 text-center">
                    A confirmation has been sent to your email with the payment details.
                </p>
            </div>
        </div>
    )
}

export default PaymentSuccessPage

