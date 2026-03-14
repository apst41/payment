/**
 * Mock data for payment flow testing.
 * In production, replace with real backend.
 */

export const merchant = {
  name: "Infinitypay",
};

const orders = {
  "1": {
    id: "1",
    items: [
      { name: "Premium Subscription", description: "Monthly plan", amount: 15000 },
      { name: "Setup Fee", description: "One-time charge", amount: 5000 },
    ],
    subtotal: 20000,
    vat: 3300,
    vatRate: 16.5,
    total: 23300,
    currency: "MWK",
  },
};

const paymentResults = new Map();

export function getOrder(orderId) {
  return orders[orderId] || null;
}

export function savePaymentResult(reference, payload) {
  paymentResults.set(reference, payload);
}

export function getPaymentResult(reference) {
  return paymentResults.get(reference) || null;
}