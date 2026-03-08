const OrderSummary = () => {
    const subtotal = 20000
    const vat = 3300
    const total = subtotal + vat

    return (

        <div className="bg-white rounded-none p-4 shadow-none md:bg-gray-50 md:rounded-lg md:p-6 md:shadow-sm">

            <div className="flex items-center gap-2 text-gray-900 mb-5">
                <span className="h-8 w-8 rounded-lg border bg-gray-50 flex items-center justify-center text-gray-600">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                        <path d="M9 5a3 3 0 0 0 6 0" />
                        <path d="M8 11h8" />
                        <path d="M8 15h6" />
                    </svg>
                </span>
                <h3 className="font-semibold">Order Summary</h3>
            </div>

            <div className="space-y-4 text-sm">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="font-medium text-gray-900">Premium Subscription</div>
                        <div className="text-gray-500 text-xs mt-1">Monthly plan</div>
                    </div>
                    <div className="text-gray-900">MK 15,000</div>
                </div>

                <div className="flex justify-between items-start">
                    <div>
                        <div className="font-medium text-gray-900">Setup Fee</div>
                        <div className="text-gray-500 text-xs mt-1">One-time charge</div>
                    </div>
                    <div className="text-gray-900">MK 5,000</div>
                </div>

                <div className="border-t pt-4 space-y-3 text-gray-700">
                    <div className="flex justify-between">
                        <span className="text-gray-500">Subtotal</span>
                        <span>MK {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">VAT (16.5%)</span>
                        <span>MK {vat.toLocaleString()}</span>
                    </div>
                </div>

                <div className="border-t pt-4 flex justify-between items-center">
                    <span className="font-medium text-gray-900">Total</span>
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold px-2 py-1 rounded-md bg-gray-100 text-gray-700">
                            MWK
                        </span>
                        <span className="text-xl font-semibold text-gray-900">
                            MK {total.toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>

        </div>

    )
}

export default OrderSummary