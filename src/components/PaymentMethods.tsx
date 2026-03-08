import { useMemo, useState } from "react"

type Method = "mobile" | "bank" | "card"

type Provider = "airtel" | "tnm"

const INPUT_BASE =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500"

function cn(...classes: Array<string | false | null | undefined>) {
    return classes.filter(Boolean).join(" ")
}

const PaymentMethods = () => {
    const totalAmount = 23300
    const [method, setMethod] = useState<Method>("mobile")
    const [provider, setProvider] = useState<Provider>("airtel")

    const helperText = useMemo(() => {
        if (method === "mobile") {
            return provider === "airtel"
                ? "A payment prompt will be sent to your Airtel Money number"
                : "A payment prompt will be sent to your TNM Mpamba number"
        }

        if (method === "bank") {
            return "A direct debit request will be initiated from your bank account. You may receive an SMS or email confirmation from your bank to authorize this transaction."
        }

        return "Your card details are encrypted and processed securely."
    }, [method, provider])

    return (
        <div className="bg-gray-50 rounded-xl p-8 shadow-sm">
            <div className="mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">Payment Method</h2>
                <p className="text-gray-500 mt-1">Choose how you'd like to pay</p>
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-xl bg-gray-100 p-1 mb-8">
                <button
                    type="button"
                    onClick={() => setMethod("mobile")}
                    className={cn(
                        "rounded-lg px-3 py-4 text-sm font-medium flex flex-col items-center gap-2 transition",
                        method === "mobile" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-800",
                    )}
                >
                    <span className={cn("h-8 w-8 rounded-lg flex items-center justify-center", method === "mobile" ? "bg-blue-50 text-blue-600" : "bg-white text-gray-400")}>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="7" y="2" width="10" height="20" rx="2" />
                            <path d="M11 18h2" />
                        </svg>
                    </span>
                    <span>Mobile Money</span>
                </button>

                <button
                    type="button"
                    onClick={() => setMethod("bank")}
                    className={cn(
                        "rounded-lg px-3 py-4 text-sm font-medium flex flex-col items-center gap-2 transition",
                        method === "bank" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-800",
                    )}
                >
                    <span className={cn("h-8 w-8 rounded-lg flex items-center justify-center", method === "bank" ? "bg-blue-50 text-blue-600" : "bg-white text-gray-400")}>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 10h18" />
                            <path d="M5 10V20" />
                            <path d="M9 10V20" />
                            <path d="M15 10V20" />
                            <path d="M19 10V20" />
                            <path d="M2 20h20" />
                            <path d="M12 3 2 10h20L12 3z" />
                        </svg>
                    </span>
                    <span>Bank Transfer</span>
                </button>

                <button
                    type="button"
                    onClick={() => setMethod("card")}
                    className={cn(
                        "rounded-lg px-3 py-4 text-sm font-medium flex flex-col items-center gap-2 transition",
                        method === "card" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-800",
                    )}
                >
                    <span className={cn("h-8 w-8 rounded-lg flex items-center justify-center", method === "card" ? "bg-blue-50 text-blue-600" : "bg-white text-gray-400")}>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="5" width="20" height="14" rx="2" />
                            <path d="M2 10h20" />
                        </svg>
                    </span>
                    <span>Credit Card</span>
                </button>
            </div>

            {method === "mobile" && (
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-gray-900 mb-4">Select Provider</h3>

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                        <label
                            className={cn(
                                "cursor-pointer rounded-xl border p-4 flex items-center gap-4",
                                provider === "airtel" ? "border-blue-500 ring-4 ring-blue-50" : "hover:bg-gray-50",
                            )}
                        >
                            <input
                                type="radio"
                                name="provider"
                                className="h-4 w-4 text-blue-600"
                                checked={provider === "airtel"}
                                onChange={() => setProvider("airtel")}
                            />
                            <span className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-600">
                                AIR
                            </span>
                            <span className="leading-tight">
                                <span className="block font-medium text-gray-900">Airtel Money</span>
                                <span className="block text-xs text-gray-500 mt-1">Instant transfer</span>
                            </span>
                        </label>

                        <label
                            className={cn(
                                "cursor-pointer rounded-xl border p-4 flex items-center gap-4",
                                provider === "tnm" ? "border-blue-500 ring-4 ring-blue-50" : "hover:bg-gray-50",
                            )}
                        >
                            <input
                                type="radio"
                                name="provider"
                                className="h-4 w-4 text-blue-600"
                                checked={provider === "tnm"}
                                onChange={() => setProvider("tnm")}
                            />
                            <span className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-600">
                                TNM
                            </span>
                            <span className="leading-tight">
                                <span className="block font-medium text-gray-900">TNM Mpamba</span>
                                <span className="block text-xs text-gray-500 mt-1">Instant transfer</span>
                            </span>
                        </label>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="7" y="2" width="10" height="20" rx="2" />
                                        <path d="M11 18h2" />
                                    </svg>
                                </span>
                                <input className={cn(INPUT_BASE, "pl-11")} placeholder="099 XXX XXXX" />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                <input className={INPUT_BASE} placeholder="John Banda" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input className={INPUT_BASE} placeholder="john@example.com" />
                            </div>
                        </div>

                        <button
                            type="button"
                            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-lg font-semibold transition flex items-center justify-center gap-3"
                        >
                            <span>Pay MK {totalAmount.toLocaleString()}</span>
                            <span aria-hidden="true">→</span>
                        </button>

                        <p className="text-center text-sm text-gray-500">{helperText}</p>
                    </div>
                </div>
            )}

            {method === "bank" && (
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Select Bank</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 3 2 10h20L12 3z" />
                                        <path d="M3 10h18" />
                                        <path d="M5 10V20" />
                                        <path d="M9 10V20" />
                                        <path d="M15 10V20" />
                                        <path d="M19 10V20" />
                                        <path d="M2 20h20" />
                                    </svg>
                                </span>
                                <select className={cn(INPUT_BASE, "pl-11 appearance-none")}>
                                    <option>Choose your bank</option>
                                    <option>National Bank</option>
                                    <option>Standard Bank</option>
                                    <option>FDH Bank</option>
                                </select>
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </span>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
                                <input className={INPUT_BASE} placeholder="XXXX XXXX XXXX" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Account Name</label>
                                <input className={INPUT_BASE} placeholder="Account holder name" />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                <input className={INPUT_BASE} placeholder="John Banda" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input className={INPUT_BASE} placeholder="john@example.com" />
                            </div>
                        </div>

                        <div className="rounded-xl bg-gray-50 px-5 py-4 text-sm text-gray-500">
                            {helperText}
                        </div>

                        <button
                            type="button"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-lg font-semibold transition flex items-center justify-center gap-3"
                        >
                            <span>Pay MK {totalAmount.toLocaleString()}</span>
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </div>
            )}

            {method === "card" && (
                <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <span className="text-sm text-gray-500">Accepted cards</span>
                        <div className="flex items-center gap-2">
                            <span className="h-8 w-14 rounded-lg border bg-gray-50 flex items-center justify-center text-[10px] font-semibold text-gray-600">
                                VISA
                            </span>
                            <span className="h-8 w-14 rounded-lg border bg-gray-50 flex items-center justify-center text-[10px] font-semibold text-gray-600">
                                MC
                            </span>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="5" width="20" height="14" rx="2" />
                                        <path d="M2 10h20" />
                                    </svg>
                                </span>
                                <input className={cn(INPUT_BASE, "pl-11")} placeholder="4242 4242 4242 4242" />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                                <input className={INPUT_BASE} placeholder="MM/YY" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                                <div className="relative">
                                    <input className={cn(INPUT_BASE, "pr-11")} placeholder="***" />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="3" y="11" width="18" height="11" rx="2" />
                                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                            <input className={INPUT_BASE} placeholder="JOHN BANDA" />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                <input className={INPUT_BASE} placeholder="John Banda" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input className={INPUT_BASE} placeholder="john@example.com" />
                            </div>
                        </div>

                        <button
                            type="button"
                            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-lg font-semibold transition flex items-center justify-center gap-3"
                        >
                            <span className="inline-flex items-center gap-2">
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <span>Pay MK {totalAmount.toLocaleString()}</span>
                            </span>
                            <span aria-hidden="true">→</span>
                        </button>

                        <p className="text-center text-sm text-gray-500">{helperText}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PaymentMethods
