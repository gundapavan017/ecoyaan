import Link from "next/link"

export default function SuccessPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center animate-in fade-in zoom-in duration-700">
        <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary-600"><path d="M20 6 9 17l-5-5"/></svg>
        </div>
        <h1 className="text-4xl font-extrabold text-secondary-900 mb-4 tracking-tight">Order Confirmed!</h1>
        <p className="text-lg text-secondary-600 max-w-md mx-auto mb-10">
          Thank you for choosing sustainability. Your eco-friendly products will be with you shortly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <button className="btn-primary">
              Continue Shopping
            </button>
          </Link>
          <button className="bg-white border border-secondary-200 text-secondary-900 font-semibold py-3 px-6 rounded-xl hover:bg-secondary-50 transition-colors">
            Download Invoice
          </button>
        </div>
        <p className="mt-12 text-sm text-secondary-400">
          A confirmation email has been sent to your primary address.
        </p>
      </div>
    </div>
  )
}
