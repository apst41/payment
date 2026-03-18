import { useEffect } from "react"
import { useNavigate, useSearchParams, useLocation } from "react-router-dom"
import PaymentHeader from "../components/PaymentHeader"

const PaymentProcessingPage = () => {

    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const location = useLocation()

    const header = location.state?.header
    const order = location.state?.order

    const result = searchParams.get("result")
    const reference = searchParams.get("reference")

    useEffect(() => {

        const timer = setTimeout(() => {

            const ref = reference ? `?reference=${reference}` : ""

            if (result === "failure") {
                navigate(`/failure${ref}`, { state: { header, order } })
            } else {
                navigate(`/success${ref}`, { state: { header, order } })
            }

        }, 2000)

        return () => clearTimeout(timer)

    }, [result, reference, navigate, header, order])

    return (
        <div className="min-h-screen bg-gray-50">

            <PaymentHeader
                merchantName={header?.merchantName}
                amount={header?.amount}
                orderId={header?.orderId}
            />

            <div className="flex items-center justify-center px-6 py-20">

                <div className="bg-white rounded-lg shadow-sm p-10 text-center max-w-md w-full">

                    <div className="flex justify-center mb-6">
                        <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    </div>

                    <h1 className="text-xl font-semibold text-gray-900">
                        Processing your payment
                    </h1>

                    <p className="text-sm text-gray-500 mt-3">
                        Please wait while we confirm your payment.
                        <br />
                        Do not close or refresh this page.
                    </p>

                    <p className="text-sm text-gray-400 mt-6 animate-pulse">
                        Connecting to payment provider...
                    </p>

                </div>

            </div>
        </div>
    )
}

export default PaymentProcessingPage