type Props = {
    merchantName?: string
}

const PaymentHeader = ({ merchantName = "Infinitypay" }: Props) => {

    return (

        <div className="border-b bg-white">

            <div className="max-w-6xl mx-auto px-6 py-5 flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-blue-50 border flex items-center justify-center text-blue-600">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21h18" />
                        <path d="M5 21V7l7-4 7 4v14" />
                        <path d="M9 21v-6h6v6" />
                    </svg>
                </div>

                <div className="leading-tight">
                    <p className="text-sm text-gray-500">Paying to</p>
                    <p className="text-lg font-semibold text-gray-900">{merchantName}</p>
                </div>
            </div>

        </div>

    )
}

export default PaymentHeader