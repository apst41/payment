const OfflinePage = () => (
  <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
    <div className="bg-white rounded-lg shadow-sm p-10 max-w-md w-full text-center">
      <div className="h-16 w-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-6">
        <svg
          viewBox="0 0 24 24"
          width="32"
          height="32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
          <line x1="2" y1="2" x2="22" y2="22" />
        </svg>
      </div>
      <h1 className="text-xl font-semibold text-gray-900">Internet is down</h1>
      <p className="text-sm text-gray-500 mt-2">
        You&apos;re offline. Please check your connection and try again.
      </p>
      <p className="text-xs text-gray-400 mt-4">
        We&apos;ll automatically show the app again when you&apos;re back online.
      </p>
    </div>
  </div>
)

export default OfflinePage
