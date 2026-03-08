const PaymentHeader = () => {

    return (

        <div className="border-b bg-white">

            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

                <div className="flex items-center gap-3">

                    <div className="bg-blue-500 text-white p-2 rounded-lg">
                        🔒
                    </div>

                    <div>
                        <p className="font-semibold">MalawiPay</p>
                        <p className="text-xs text-gray-500">
                            Secure Payment Gateway
                        </p>
                    </div>

                </div>

                <div className="text-green-600 text-sm">
                    🛡 256-bit SSL Encrypted
                </div>

            </div>

        </div>

    )
}

export default PaymentHeader