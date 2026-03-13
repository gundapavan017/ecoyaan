export default function OrderSummary({ subtotal, shipping, total }) {
  return (
    <div className="glass-card rounded-2xl p-6 mt-6 space-y-4 border-primary-100 bg-primary-50/30">
      <h2 className="text-lg font-bold text-secondary-900 border-b border-secondary-100 pb-3">Payment Details</h2>
      <div className="space-y-2.5">
        <div className="flex justify-between text-secondary-600">
          <span>Subtotal</span>
          <span className="font-medium">₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-secondary-600">
          <span>Shipping Fee</span>
          <span className="font-medium">₹{shipping}</span>
        </div>
        <div className="pt-3 border-t border-secondary-100 flex justify-between items-center text-xl">
          <span className="font-bold text-secondary-900">Total</span>
          <span className="font-extrabold text-primary-700">₹{total}</span>
        </div>
      </div>
    </div>
  )
}
