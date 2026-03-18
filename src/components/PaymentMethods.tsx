import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { api } from "../api/client"
import type { Order } from "../api/types"

type Method = "mobile" | "bank" | "card"

type Provider = "airtel" | "tnm"

const INPUT_BASE =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500"

function cn(...classes: Array<string | false | null | undefined>) {
    return classes.filter(Boolean).join(" ")
}

function isValidEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

function luhnCheck(cardNumberDigits: string) {
    let sum = 0
    let shouldDouble = false

    for (let i = cardNumberDigits.length - 1; i >= 0; i--) {
        let digit = Number(cardNumberDigits[i])
        if (Number.isNaN(digit)) return false

        if (shouldDouble) {
            digit *= 2
            if (digit > 9) digit -= 9
        }

        sum += digit
        shouldDouble = !shouldDouble
    }

    return sum % 10 === 0
}

function validateExpiry(value: string) {
    const trimmed = value.trim()
    const match = /^(\d{2})\s*\/\s*(\d{2})$/.exec(trimmed)
    if (!match) return "Expiry must be MM/YY"

    const mm = Number(match[1])
    const yy = Number(match[2])
    if (mm < 1 || mm > 12) return "Invalid expiry month"

    const year = 2000 + yy
    const now = new Date()
    const currentYear = now.getFullYear()
    const currentMonth = now.getMonth() + 1

    if (year < currentYear) return "Card is expired"
    if (year === currentYear && mm < currentMonth) return "Card is expired"

    return null
}

type PaymentMethodsProps = {
    orderId: string
    order: Order | null
}

const PaymentMethods = ({ orderId, order }: PaymentMethodsProps) => {
    const navigate = useNavigate()
    const totalAmount = order?.total ?? 0
    const [method, setMethod] = useState<Method>("mobile")
    const [submitting, setSubmitting] = useState(false)
    const [provider, setProvider] = useState<Provider>("airtel")

    const [phoneNumber, setPhoneNumber] = useState("")
    const [fullName, setFullName] = useState("")
    const [emailAddress, setEmailAddress] = useState("")

    const [bankName, setBankName] = useState("")
    const [accountNumber, setAccountNumber] = useState("")
    const [accountName, setAccountName] = useState("")

    const [cardNumber, setCardNumber] = useState("")
    const [cardExpiry, setCardExpiry] = useState("")
    const [cardCvv, setCardCvv] = useState("")
    const [cardholderName, setCardholderName] = useState("")

    const [errors, setErrors] = useState<Record<string, string>>({})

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

    const labelClass = (field: string) =>
        cn("block text-sm font-medium mb-2", errors[field] ? "text-red-500" : "text-gray-700")

    const inputClass = (field: string) =>
        cn(
            INPUT_BASE,
            errors[field] && "border-red-400 focus:border-red-500 focus:ring-red-100",
        )

    const setField = (field: string, value: string, setter: (v: string) => void) => {
        setter(value)
        if (errors[field]) {
            setErrors((prev) => {
                const next = { ...prev }
                delete next[field]
                return next
            })
        }
    }

    const validateForMethod = () => {
        const next: Record<string, string> = {}

        const normalizedPhoneDigits = phoneNumber.replace(/\D/g, "")
        const normalizedEmail = emailAddress.trim()

        if (method === "mobile") {
            if (normalizedPhoneDigits.length < 10) {
                next.phoneNumber = "Phone number must be at least 10 digits"
            }
        }

        if (method === "bank") {
            if (!bankName) next.bankName = "Please select your bank"

            const acctDigits = accountNumber.replace(/\s/g, "")
            if (acctDigits.length < 8) next.accountNumber = "Account number is required"

            if (!accountName.trim()) next.accountName = "Account name is required"
        }

        if (method === "card") {
            const digits = cardNumber.replace(/\D/g, "")
            if (digits.length < 12 || digits.length > 19) {
                next.cardNumber = "Card number is invalid"
            } else if (!luhnCheck(digits)) {
                next.cardNumber = "Card number is invalid"
            }

            const expiryError = validateExpiry(cardExpiry)
            if (expiryError) next.cardExpiry = expiryError

            const cvvDigits = cardCvv.replace(/\D/g, "")
            if (cvvDigits.length < 3 || cvvDigits.length > 4) next.cardCvv = "CVV is invalid"

            if (!cardholderName.trim()) next.cardholderName = "Cardholder name is required"
        }

        if (!fullName.trim()) next.fullName = "Name is required"
        if (!normalizedEmail) next.emailAddress = "Valid email is required"
        else if (!isValidEmail(normalizedEmail)) next.emailAddress = "Valid email is required"

        setErrors(next)
        return Object.keys(next).length === 0
    }

    const onPay = async () => {
        const ok = validateForMethod()
        if (!ok) return
        if (!orderId || totalAmount <= 0) return

        setSubmitting(true)
        try {
            const result = await api.submitPayment({
                orderId,
                method,
                provider: method === "mobile" ? provider : undefined,
            })
            const ref = encodeURIComponent(result.reference)
            navigate(
                `/processing?result=${result.status === "success" ? "success" : "failure"}&reference=${ref}`,
                {
                    state: {
                        header: {
                            merchantName: "Infinitypay",
                            amount: order?.total ?? 0,
                            orderId: order?.id
                        },
                        order
                    }
                }
            )
        } catch {
            setErrors({ form: "Payment could not be submitted. Please try again." })
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="bg-white rounded-none p-4 shadow-none md:bg-gray-50 md:rounded-lg md:p-8 md:shadow-sm">
            <div className="mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">Payment Method</h2>
                <p className="text-gray-500 mt-1">Choose how you'd like to pay</p>
                {errors.form && <p className="mt-2 text-sm text-red-500">{errors.form}</p>}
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
                <div className="bg-white rounded-none p-0 shadow-none md:rounded-lg md:p-6 md:shadow-sm">
                    <h3 className="font-semibold text-gray-900 mb-4">Select Provider</h3>

                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                        <label
                            className={cn(
                                "cursor-pointer rounded-xl border p-4 flex items-center gap-4",
                                provider === "airtel" ? "border-blue-500 shadow-sm" : "hover:bg-gray-50 border-gray-300",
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
                                provider === "tnm" ? "border-blue-500 shadow-sm" : "hover:bg-gray-50 border-gray-300",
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
                            <label className={labelClass("phoneNumber")}>Phone Number</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="7" y="2" width="10" height="20" rx="2" />
                                        <path d="M11 18h2" />
                                    </svg>
                                </span>
                                <input
                                    value={phoneNumber}
                                    onChange={(e) => setField("phoneNumber", e.target.value, setPhoneNumber)}
                                    className={cn(inputClass("phoneNumber"), "pl-11")}
                                    placeholder="099 XXX XXXX"
                                />
                            </div>
                            {errors.phoneNumber && <p className="mt-2 text-sm text-red-500">{errors.phoneNumber}</p>}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass("fullName")}>Full Name</label>
                                <input
                                    value={fullName}
                                    onChange={(e) => setField("fullName", e.target.value, setFullName)}
                                    className={inputClass("fullName")}
                                    placeholder="John Banda"
                                />
                                {errors.fullName && <p className="mt-2 text-sm text-red-500">{errors.fullName}</p>}
                            </div>
                            <div>
                                <label className={labelClass("emailAddress")}>Email Address</label>
                                <input
                                    value={emailAddress}
                                    onChange={(e) => setField("emailAddress", e.target.value, setEmailAddress)}
                                    className={inputClass("emailAddress")}
                                    placeholder="john@example.com"
                                />
                                {errors.emailAddress && <p className="mt-2 text-sm text-red-500">{errors.emailAddress}</p>}
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onPay}
                            disabled={submitting}
                            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3.5 rounded-lg font-semibold transition flex items-center justify-center gap-3"
                        >
                            {submitting ? "Processing…" : <><span>Pay MK {totalAmount.toLocaleString()}</span><span aria-hidden="true">→</span></>}
                        </button>

                        <p className="text-center text-sm text-gray-500">{helperText}</p>
                    </div>
                </div>
            )}

            {method === "bank" && (
                <div className="bg-white rounded-none p-0 shadow-none md:rounded-lg md:p-6 md:shadow-sm">
                    <div className="space-y-5">
                        <div>
                            <label className={labelClass("bankName")}>Select Bank</label>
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
                                <select
                                    value={bankName}
                                    onChange={(e) => setField("bankName", e.target.value, setBankName)}
                                    className={cn(inputClass("bankName"), "pl-11 appearance-none")}
                                >
                                    <option value="">Choose your bank</option>
                                    <option value="National Bank">National Bank</option>
                                    <option value="Standard Bank">Standard Bank</option>
                                    <option value="FDH Bank">FDH Bank</option>
                                </select>
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </span>
                            </div>
                            {errors.bankName && <p className="mt-2 text-sm text-red-500">{errors.bankName}</p>}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass("accountNumber")}>Account Number</label>
                                <input
                                    value={accountNumber}
                                    onChange={(e) => setField("accountNumber", e.target.value, setAccountNumber)}
                                    className={inputClass("accountNumber")}
                                    placeholder="XXXX XXXX XXXX"
                                />
                                {errors.accountNumber && <p className="mt-2 text-sm text-red-500">{errors.accountNumber}</p>}
                            </div>
                            <div>
                                <label className={labelClass("accountName")}>Account Name</label>
                                <input
                                    value={accountName}
                                    onChange={(e) => setField("accountName", e.target.value, setAccountName)}
                                    className={inputClass("accountName")}
                                    placeholder="Account holder name"
                                />
                                {errors.accountName && <p className="mt-2 text-sm text-red-500">{errors.accountName}</p>}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass("fullName")}>Full Name</label>
                                <input
                                    value={fullName}
                                    onChange={(e) => setField("fullName", e.target.value, setFullName)}
                                    className={inputClass("fullName")}
                                    placeholder="John Banda"
                                />
                                {errors.fullName && <p className="mt-2 text-sm text-red-500">{errors.fullName}</p>}
                            </div>
                            <div>
                                <label className={labelClass("emailAddress")}>Email Address</label>
                                <input
                                    value={emailAddress}
                                    onChange={(e) => setField("emailAddress", e.target.value, setEmailAddress)}
                                    className={inputClass("emailAddress")}
                                    placeholder="john@example.com"
                                />
                                {errors.emailAddress && <p className="mt-2 text-sm text-red-500">{errors.emailAddress}</p>}
                            </div>
                        </div>

                        <div className="rounded-xl bg-gray-50 px-5 py-4 text-sm text-gray-500">
                            {helperText}
                        </div>

                        <button
                            type="button"
                            onClick={onPay}
                            disabled={submitting}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3.5 rounded-lg font-semibold transition flex items-center justify-center gap-3"
                        >
                            {submitting ? "Processing…" : <><span>Pay MK {totalAmount.toLocaleString()}</span><span aria-hidden="true">→</span></>}
                        </button>
                    </div>
                </div>
            )}

            {method === "card" && (
                <div className="bg-white rounded-none p-0 shadow-none md:rounded-lg md:p-6 md:shadow-sm">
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
                            <label className={labelClass("cardNumber")}>Card Number</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="5" width="20" height="14" rx="2" />
                                        <path d="M2 10h20" />
                                    </svg>
                                </span>
                                <input
                                    value={cardNumber}
                                    onChange={(e) => setField("cardNumber", e.target.value, setCardNumber)}
                                    className={cn(inputClass("cardNumber"), "pl-11")}
                                    placeholder="4242 4242 4242 4242"
                                />
                            </div>
                            {errors.cardNumber && <p className="mt-2 text-sm text-red-500">{errors.cardNumber}</p>}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass("cardExpiry")}>Expiry Date</label>
                                <input
                                    value={cardExpiry}
                                    onChange={(e) => setField("cardExpiry", e.target.value, setCardExpiry)}
                                    className={inputClass("cardExpiry")}
                                    placeholder="MM/YY"
                                />
                                {errors.cardExpiry && <p className="mt-2 text-sm text-red-500">{errors.cardExpiry}</p>}
                            </div>
                            <div>
                                <label className={labelClass("cardCvv")}>CVV</label>
                                <div className="relative">
                                    <input
                                        value={cardCvv}
                                        onChange={(e) => setField("cardCvv", e.target.value, setCardCvv)}
                                        className={cn(inputClass("cardCvv"), "pr-11")}
                                        placeholder="***"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="3" y="11" width="18" height="11" rx="2" />
                                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                        </svg>
                                    </span>
                                </div>
                                {errors.cardCvv && <p className="mt-2 text-sm text-red-500">{errors.cardCvv}</p>}
                            </div>
                        </div>

                        <div>
                            <label className={labelClass("cardholderName")}>Cardholder Name</label>
                            <input
                                value={cardholderName}
                                onChange={(e) => setField("cardholderName", e.target.value, setCardholderName)}
                                className={inputClass("cardholderName")}
                                placeholder="JOHN BANDA"
                            />
                            {errors.cardholderName && <p className="mt-2 text-sm text-red-500">{errors.cardholderName}</p>}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className={labelClass("fullName")}>Full Name</label>
                                <input
                                    value={fullName}
                                    onChange={(e) => setField("fullName", e.target.value, setFullName)}
                                    className={inputClass("fullName")}
                                    placeholder="John Banda"
                                />
                                {errors.fullName && <p className="mt-2 text-sm text-red-500">{errors.fullName}</p>}
                            </div>
                            <div>
                                <label className={labelClass("emailAddress")}>Email Address</label>
                                <input
                                    value={emailAddress}
                                    onChange={(e) => setField("emailAddress", e.target.value, setEmailAddress)}
                                    className={inputClass("emailAddress")}
                                    placeholder="john@example.com"
                                />
                                {errors.emailAddress && <p className="mt-2 text-sm text-red-500">{errors.emailAddress}</p>}
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={onPay}
                            disabled={submitting}
                            className="w-full mt-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white py-3.5 rounded-lg font-semibold transition flex items-center justify-center gap-3"
                        >
                            {submitting ? "Processing…" : <>
                                <span className="inline-flex items-center gap-2">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="11" width="18" height="11" rx="2" />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                    <span>Pay MK {totalAmount.toLocaleString()}</span>
                                </span>
                                <span aria-hidden="true">→</span>
                            </>}
                        </button>

                        <p className="text-center text-sm text-gray-500">{helperText}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PaymentMethods
