import PaymentHeader from "../components/PaymentHeader"
import PaymentMethods from "../components/PaymentMethods"
import OrderSummary from "../components/OrderSummary"

const CheckoutPage = () => {

    return (

        <div className="min-h-screen bg-gray-50">

            <PaymentHeader />

            <div className="max-w-6xl mx-auto px-6 py-10">

                {/* Merchant */}
                <div className="flex items-center gap-3 mb-10">

                    <div className="bg-blue-100 p-3 rounded-lg">
                        🏪
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Paying to</p>
                        <p className="text-xl font-semibold">Infinitypay</p>
                    </div>

                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    {/* Order Summary (mobile first) */}
                    <div className="order-1 md:order-2 space-y-6 md:sticky md:top-10 h-fit">

                        <OrderSummary />

                        <div className="bg-gray-100 border rounded-xl p-4 text-sm text-gray-500">
                            By completing this payment, you agree to our Terms of Service and Privacy Policy.
                            All transactions are processed securely through MalawiPay's payment infrastructure.
                        </div>

                    </div>

                    {/* Payment Methods */}
                    <div className="order-2 md:order-1">
                        <PaymentMethods />
                    </div>

                </div>

            </div>

            {/* Footer */}

            <div className="flex justify-center gap-6 text-sm text-gray-500 pb-10">
                <span>🛡 PCI DSS Compliant</span>
                <span>🔒 End-to-end Encryption</span>
            </div>

        </div>

    )
}

export default CheckoutPage