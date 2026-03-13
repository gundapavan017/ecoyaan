import Link from "next/link"
import CartItems from "@/components/CartItems"
import OrderSummary from "@/components/OrderSummary"
import { cartData } from "@/data/cartData"

export default async function CartPage() {
  const subtotal = cartData.cartItems.reduce(
    (acc, item) => acc + item.product_price * item.quantity,
    0
  )
  const total = subtotal + cartData.shipping_fee

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-secondary-900 tracking-tight">Your Cart</h1>
          <p className="text-secondary-500 mt-1">Complete your purchase of eco-friendly essentials.</p>
        </div>
        <div className="hidden sm:block">
          <div className="flex items-center gap-2 text-sm font-medium text-primary-600">
            <span className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center">1</span>
            <span>Review Items</span>
            <div className="w-8 h-px bg-secondary-200"></div>
            <span className="w-6 h-6 rounded-full bg-secondary-100 text-secondary-400 flex items-center justify-center">2</span>
            <span className="text-secondary-400">Checkout</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CartItems items={cartData.cartItems} />
        </div>
        <div>
          <OrderSummary subtotal={subtotal} shipping={cartData.shipping_fee} total={total} />
          <Link href="/checkout">
            <button className="btn-primary w-full mt-4">
              Proceed to Shipping
            </button>
          </Link>
          <p className="text-center text-xs text-secondary-400 mt-4 px-4">
            Free shipping on orders over ₹999. Taxes calculated at checkout.
          </p>
        </div>
      </div>
    </div>
  )
}
