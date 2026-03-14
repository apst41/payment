import { useState, useEffect } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import CheckoutPage from "./pages/CheckoutPage"
import PaymentSuccessPage from "./pages/PaymentSuccessPage"
import PaymentFailurePage from "./pages/PaymentFailurePage"
import PaymentProcessingPage from "./pages/PaymentProcessingPage"
import OfflinePage from "./pages/OfflinePage"

function App() {
    const [isOnline, setIsOnline] = useState(navigator.onLine)

    useEffect(() => {
        const handleOnline = () => setIsOnline(true)
        const handleOffline = () => setIsOnline(false)
        window.addEventListener("online", handleOnline)
        window.addEventListener("offline", handleOffline)
        return () => {
            window.removeEventListener("online", handleOnline)
            window.removeEventListener("offline", handleOffline)
        }
    }, [])

    if (!isOnline) {
        return <OfflinePage />
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<CheckoutPage />} />
                <Route path="/success" element={<PaymentSuccessPage />} />
                <Route path="/failure" element={<PaymentFailurePage />} />
                <Route path="/processing" element={<PaymentProcessingPage />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App