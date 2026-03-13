"use client"

import { useContext } from "react"
import { useRouter } from "next/navigation"
import { CartContext } from "@/context/CartContext"
import AddressForm from "@/components/AddressForm"

export default function CheckoutPage() {
  const router = useRouter()
  const { setAddress } = useContext(CartContext)

  const handleSubmit = (data) => {
    setAddress(data)
    router.push("/payment")
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex flex-col items-center mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-secondary-900 tracking-tight">Shipping Details</h1>
        <p className="text-secondary-500 mt-2 max-w-md">Please provide your delivery information to continue your sustainable journey.</p>
        
        <div className="flex items-center gap-4 mt-8">
           <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </div>
          </div>
          <div className="w-16 h-1 bg-primary-200 rounded-full"></div>
          <div className="flex items-center gap-2 font-bold text-primary-600">
            <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-lg">2</div>
            <span>Shipping</span>
          </div>
          <div className="w-16 h-1 bg-secondary-100 rounded-full"></div>
          <div className="flex items-center gap-2 text-secondary-400">
            <div className="w-8 h-8 rounded-full bg-secondary-100 flex items-center justify-center">3</div>
            <span>Payment</span>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-8 max-w-2xl mx-auto">
        <AddressForm onSubmit={handleSubmit} />
      </div>
    </div>
  )
}
