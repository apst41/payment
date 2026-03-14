import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import PaymentHeader from "../components/PaymentHeader"
import PaymentMethods from "../components/PaymentMethods"
import OrderSummary from "../components/OrderSummary"
import { api } from "../api/client"
import type { Merchant, Order } from "../api/types"

const CheckoutPage = () => {

    const [searchParams] = useSearchParams()
    const orderId = searchParams.get("orderId") || "1"

    const [merchant, setMerchant] = useState<Merchant | null>(null)
    const [order, setOrder] = useState<Order | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {

        let cancelled = false
        setLoading(true)
        setError(null)

        Promise.all([
            api.getMerchant(),
            api.getOrder(orderId)
        ])
            .then(([m, o]) => {

                if (!cancelled) {
                    setMerchant(m)
                    setOrder(o)
                }

            })
            .catch((e) => {

                if (!cancelled) {
                    setError(e instanceof Error ? e.message : "Failed to load")
                }

            })
            .finally(() => {

                if (!cancelled) {
                    setLoading(false)
                }

            })

        return () => {
            cancelled = true
        }

    }, [orderId])

    const amount = order?.total ?? 0

    if (loading) {

        return (
            <div className="min-h-screen bg-gray-50">
                <div className="max-w-6xl mx-auto px-6 py-20 flex justify-center">
                    <div className="h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"/>
                </div>
            </div>
        )

    }

    if (error) {

        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
                <div className="bg-white rounded-lg p-8 shadow-sm max-w-md w-full text-center">
                    <p className="text-red-600 font-medium">Something went wrong</p>
                    <p className="text-sm text-gray-500 mt-2">{error}</p>
                    <p className="text-xs text-gray-400 mt-4">
                        Ensure the mock server is running:
                        <code className="bg-gray-100 px-1 rounded ml-1">
                            npm run mock
                        </code>
                    </p>
                </div>
            </div>
        )

    }

    return (

        <div className="min-h-screen bg-gray-50">

            <PaymentHeader
                merchantName={merchant?.name ?? "Infinitypay"}
                payingLabel="Paying to"
                amount={amount}
                orderId={orderId}
            />

            <div className="max-w-6xl mx-auto px-6 py-10">

                <div className="grid md:grid-cols-2 gap-10">

                    <div className="order-1 md:order-2 space-y-6 md:sticky md:top-10 h-fit">

                        <OrderSummary
                            order={order}
                            loading={false}
                        />

                        <div className="bg-gray-100 border rounded-xl p-4 text-sm text-gray-500">
                            By completing this payment, you agree to our Terms of Service and Privacy Policy.
                            All transactions are processed securely through MalawiPay's payment infrastructure.
                        </div>

                    </div>

                    <div className="order-2 md:order-1">

                        <PaymentMethods
                            orderId={orderId}
                            order={order}
                            amount={amount}
                        />

                    </div>

                </div>

            </div>

            <div className="flex justify-center gap-6 text-sm text-gray-500 pb-10">

                <span>🛡 PCI DSS Compliant</span>
                <span>🔒 End-to-end Encryption</span>

            </div>

        </div>

    )
}

export default CheckoutPage