export interface OrderItem {
  name: string
  description?: string
  amount: number
}

export interface Order {
  id: string
  items: OrderItem[]
  subtotal: number
  vat: number
  vatRate?: number
  total: number
  currency?: string
}

export interface Merchant {
  name: string
}

export interface PaymentResult {
  reference: string
  status: "success" | "failed"
  orderId?: string
  paidWith?: string
  failureReason?: string
  createdAt?: string
}

export interface SubmitPaymentBody {
  orderId: string
  method: "mobile" | "bank" | "card"
  provider?: "airtel" | "tnm"
}
