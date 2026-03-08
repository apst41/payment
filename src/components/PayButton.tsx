type Props = {
    amount: number
}

const PayButton = ({ amount }: Props) => {

    return (

        <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition">

            Pay MK {amount.toLocaleString()} →

        </button>

    )
}

export default PayButton