import { useEffect, useState } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import PaymentHeader from "../components/PaymentHeader"
import OrderSummary from "../components/OrderSummary"
import { api } from "../api/client"
import type { Merchant, Order, PaymentResult } from "../api/types"

const PaymentFailurePage = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const reference = searchParams.get("reference")

  const [merchant, setMerchant] = useState<Merchant | null>(null)
  const [payment, setPayment] = useState<PaymentResult | null>(null)
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!reference) {
      setError("Missing payment reference")
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    api
      .getPaymentResult(reference)
      .then((p) => {
        if (cancelled) return
        setPayment(p)
        return p.orderId ? api.getOrder(p.orderId) : null
      })
      .then((o) => {
        if (!cancelled && o) setOrder(o)
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load")
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    api.getMerchant().then((m) => {
      if (!cancelled) setMerchant(m)
    })

    return () => {
      cancelled = true
    }
  }, [reference])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (error && !payment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-lg p-8 shadow-sm max-w-md w-full text-center">
          <p className="text-red-600 font-medium">{error}</p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-4 text-blue-600 font-medium"
          >
            Back to checkout
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PaymentHeader merchantName={merchant?.name ?? "Infinitypay"} />

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg p-8 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-12 w-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Payment failed</h1>
              <p className="text-sm text-gray-500 mt-1">
                We couldn&apos;t complete your payment. Your account has not been charged.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-6">
            <div className="space-y-4 text-sm text-gray-700">
              <div className="grid grid-cols-[110px_1fr] items-center">
                <span className="text-gray-500">Status</span>
                <span className="inline-flex items-center gap-2 text-red-600 font-medium">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  Failed
                </span>
              </div>
              <div className="grid grid-cols-[110px_1fr] items-center">
                <span className="text-gray-500">Reference</span>
                <span className="font-medium text-gray-900">{payment?.reference ?? reference}</span>
              </div>
              <div className="grid grid-cols-[110px_1fr] items-start">
                <span className="text-gray-500">Reason</span>
                <p className="text-gray-700">
                  {payment?.failureReason ?? "Payment could not be completed. Please try again."}
                </p>
              </div>
            </div>
            <OrderSummary order={order} loading={false} />
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex flex-1 justify-center items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
            >
              <span>Try payment again</span>
            </button>
            <button
              type="button"
              className="inline-flex flex-1 justify-center items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7h18" />
                <path d="M6 3h12" />
                <path d="M6 3v4" />
                <path d="M18 3v4" />
                <rect x="3" y="7" width="18" height="14" rx="2" />
              </svg>
              <span>Contact support</span>
            </button>
          </div>
        </div>

        <p className="mt-6 text-xs text-gray-500 text-center">
          If the issue persists, please contact your bank or mobile money provider for further assistance.
        </p>
      </div>
    </div>
  )
}

export default PaymentFailurePage
