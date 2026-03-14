import type { Merchant, Order, PaymentResult, SubmitPaymentBody } from "./types"

const BASE = "/api"

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error((err as { error?: string }).error || res.statusText)
  }
  return res.json()
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error((err as { error?: string }).error || res.statusText)
  }
  return res.json()
}

export const api = {
  getMerchant: () => get<Merchant>("/merchant"),
  getOrder: (orderId: string) => get<Order>(`/orders/${orderId}`),
  submitPayment: (body: SubmitPaymentBody) =>
    post<PaymentResult>("/payments", body),
  getPaymentResult: (reference: string) =>
    get<PaymentResult>(`/payments/${reference}`),
}
