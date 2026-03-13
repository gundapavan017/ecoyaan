"use client"

import { useContext, useEffect } from "react"
import { useRouter } from "next/navigation"
import { CartContext } from "@/context/CartContext"
import CartItems from "@/components/CartItems"
import OrderSummary from "@/components/OrderSummary"

export default function PaymentPage() {
  const router = useRouter()
  const { cart, address } = useContext(CartContext)
  
  const subtotal = cart.reduce((acc, item) => acc + item.product_price * item.quantity, 0)
  const shipping = 50
  const total = subtotal + shipping

  const handlePayment = () => {
    router.push("/success")
  }

  useEffect(() => {
    if (!address) {
      router.push("/checkout")
    }
  }, [address, router])

  if (!address) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="flex flex-col items-center mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-secondary-900 tracking-tight">Review & Pay</h1>
        <p className="text-secondary-500 mt-2">Almost there! One last look at your order details.</p>
        
        <div className="flex items-center gap-4 mt-8">
           <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
          </div>
          <div className="w-12 h-1 bg-primary-200 rounded-full"></div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
          </div>
          <div className="w-12 h-1 bg-primary-200 rounded-full"></div>
          <div className="flex items-center gap-2 font-bold text-primary-600">
            <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-lg">3</div>
            <span>Payment</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3 space-y-8">
          <section>
            <h2 className="text-xl font-bold text-secondary-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-600"><path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"/></svg>
              Your Selection
            </h2>
            <CartItems items={cart} />
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-bold text-secondary-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-600"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              Shipping To
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-secondary-400">Recipient</p>
                <p className="font-semibold text-secondary-900">{address.name}</p>
              </div>
              <div>
                <p className="text-secondary-400">Contact</p>
                <p className="font-semibold text-secondary-900">{address.phone}</p>
              </div>
              <div className="col-span-2">
                <p className="text-secondary-400">Address</p>
                <p className="font-semibold text-secondary-900">{address.pincode}, {address.city}, {address.state}</p>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-24">
            <OrderSummary subtotal={subtotal} shipping={shipping} total={total} />
            
            <div className="mt-6 glass-card rounded-2xl p-6 border-dashed border-2 border-primary-200">
              <h3 className="font-bold text-secondary-900 mb-2">Secure Checkout</h3>
              <p className="text-sm text-secondary-500 mb-4">Your payment information is encrypted and processed securely.</p>
              <button 
                onClick={handlePayment}
                className="btn-primary w-full py-4 text-lg shadow-xl shadow-primary-200"
              >
                Pay ₹{total}
              </button>
              <div className="flex justify-center gap-4 mt-6 opacity-30">
                <div className="w-10 h-6 bg-secondary-900 rounded-sm"></div>
                <div className="w-10 h-6 bg-secondary-900 rounded-sm"></div>
                <div className="w-10 h-6 bg-secondary-900 rounded-sm"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
