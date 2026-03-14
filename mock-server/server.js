/**
 * Mock API server for local testing.
 * Run: npm run mock (or node mock-server/server.js)
 * API base: http://localhost:3001/api
 */

import express from "express";
import cors from "cors";
import {
  merchant,
  getOrder,
  savePaymentResult,
  getPaymentResult,
} from "./data.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/merchant", (req, res) => {
  res.json(merchant);
});

app.get("/api/orders/:orderId", (req, res) => {
  const order = getOrder(req.params.orderId);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }
  res.json(order);
});

app.post("/api/payments", (req, res) => {
  const { orderId, method, provider } = req.body || {};
  const forceResult = req.query.result;

  if (!orderId) {
    return res.status(400).json({ error: "orderId is required" });
  }

  const order = getOrder(orderId);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  const reference = `INV-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

  const status = forceResult === "failure" ? "failed" : "success";
  const paidWith =
      method === "mobile"
          ? provider === "tnm"
              ? "TNM Mpamba"
              : "Airtel Money"
          : method === "bank"
              ? "Bank Transfer"
              : "Credit Card";

  const payload = {
    reference,
    status,
    orderId: order.id,
    paidWith: status === "success" ? paidWith : undefined,
    failureReason:
        status === "failed"
            ? "Payment declined by your provider. Please check your balance or card details."
            : undefined,
    createdAt: new Date().toISOString(),
  };

  savePaymentResult(reference, payload);
  res.status(200).json(payload);
});

app.get("/api/payments/:reference", (req, res) => {
  const result = getPaymentResult(req.params.reference);
  if (!result) {
    return res.status(404).json({ error: "Payment not found" });
  }
  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Mock API server running at http://localhost:${PORT}`);
  console.log("  GET  /api/merchant");
  console.log("  GET  /api/orders/:orderId");
  console.log("  POST /api/payments (body: orderId, method, provider?)");
  console.log("  GET  /api/payments/:reference");
});