const OrderSummary = () => {

    return (

        <div className="bg-white border rounded-xl p-6 shadow-sm">

            <h3 className="font-semibold mb-4">
                Order Summary
            </h3>

            <div className="space-y-3 text-sm">

                <div className="flex justify-between">
                    <span>Premium Subscription</span>
                    <span>MK 15,000</span>
                </div>

                <div className="flex justify-between text-gray-500">
                    <span>Monthly plan</span>
                </div>

                <div className="flex justify-between mt-2">
                    <span>Setup Fee</span>
                    <span>MK 5,000</span>
                </div>

                <div className="flex justify-between text-gray-500">
                    <span>One-time charge</span>
                </div>

                <hr />

                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>MK 20,000</span>
                </div>

                <div className="flex justify-between">
                    <span>VAT (16.5%)</span>
                    <span>MK 3,300</span>
                </div>

                <hr />

                <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>MK 23,300</span>
                </div>

            </div>

        </div>

    )
}

export default OrderSummary