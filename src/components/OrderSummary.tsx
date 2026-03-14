import { useState } from "react"
import type { Order } from "../api/types"

type Props = {
  order: Order | null
  loading?: boolean
}

const OrderSummary = ({ order, loading = false }: Props) => {
  const [open, setOpen] = useState(false)

  if (loading) {
    return (
      <div className="bg-white rounded-none p-4 shadow-none md:bg-gray-50 md:rounded-lg md:p-6 md:shadow-sm">
        <div className="flex items-center gap-2 text-gray-900 mb-5">
          <span className="h-8 w-8 rounded-lg bg-gray-200 animate-pulse" />
          <span className="h-5 w-32 rounded bg-gray-200 animate-pulse" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex justify-between">
              <span className="h-4 w-24 rounded bg-gray-200 animate-pulse" />
              <span className="h-4 w-16 rounded bg-gray-200 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!order) {
    return null
  }

  const { items, subtotal, vat, vatRate, total, currency = "MWK" } = order

  return (
    <div className="bg-white rounded-none p-4 shadow-none md:bg-gray-50 md:rounded-lg md:p-6 md:shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-gray-900 mb-5 md:cursor-default"
      >
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg border bg-gray-50 flex items-center justify-center text-gray-600">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
              <path d="M9 5a3 3 0 0 0 6 0" />
              <path d="M8 11h8" />
              <path d="M8 15h6" />
            </svg>
          </span>
          <h3 className="font-semibold">Order Summary</h3>
        </div>
        <span className={`md:hidden transition-transform ${open ? "rotate-180" : ""}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </button>

      <div className={`${open ? "block" : "hidden"} md:block`}>
        <div className="space-y-4 text-sm">
          {items.map((item) => (
            <div key={item.name} className="flex justify-between items-start">
              <div>
                <div className="font-medium text-gray-900">{item.name}</div>
                {item.description && (
                  <div className="text-gray-500 text-xs mt-1">{item.description}</div>
                )}
              </div>
              <div className="text-gray-900">MK {item.amount.toLocaleString()}</div>
            </div>
          ))}

          <div className="border-t border-gray-200 pt-4 space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span>MK {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">VAT {vatRate != null ? `(${vatRate}%)` : ""}</span>
              <span>MK {vat.toLocaleString()}</span>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
            <span className="font-medium text-gray-900">Total</span>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold px-2 py-1 rounded-md bg-gray-100 text-gray-700">
                {currency}
              </span>
              <span className="text-xl font-semibold text-gray-900">
                MK {total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary
