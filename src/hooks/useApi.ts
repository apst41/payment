// import { useState } from "react"
//
// export const useApi = () => {
//
//     const [loading, setLoading] = useState(false)
//     const [error, setError] = useState<never>(null)
//
//     const callApi = async (apiFunction:never, ...args:never[]) => {
//
//         try {
//
//             setLoading(true)
//             setError(null)
//
//             const response = await apiFunction(...args)
//
//             return response
//
//         } catch (err) {
//
//             setError(err)
//             throw err
//
//         } finally {
//
//             setLoading(false)
//
//         }
//     }
//
//     return { callApi, loading, error }
// }