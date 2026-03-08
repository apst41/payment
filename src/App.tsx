import { BrowserRouter, Routes, Route } from "react-router-dom"
import CheckoutPage from "./pages/CheckoutPage"
import PaymentSuccessPage from "./pages/PaymentSuccessPage"
import PaymentFailurePage from "./pages/PaymentFailurePage"
import PaymentProcessingPage from "./pages/PaymentProcessingPage.tsx";

function App() {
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