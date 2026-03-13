"use client"

export default function CartItems({ items }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.product_id} className="glass-card rounded-2xl p-4 flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="w-24 h-24 rounded-xl overflow-hidden bg-secondary-100 shrink-0">
            <img 
              src={item.image} 
              alt={item.product_name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between py-1 grow">
            <div>
              <h3 className="font-semibold text-secondary-900 leading-tight">{item.product_name}</h3>
              <p className="text-sm text-secondary-500 mt-1">Quantity: {item.quantity}</p>
            </div>
            <div className="flex justify-between items-end">
              <span className="font-bold text-primary-700">₹{item.product_price}</span>
              <div className="flex items-center gap-1 text-xs text-secondary-400">
                <span>Total: ₹{item.product_price * item.quantity}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
