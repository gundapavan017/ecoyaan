"use client"

import { useState } from "react"

export default function AddressForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pincode: "",
    city: "",
    state: ""
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="label-text">Full Name</label>
          <input 
            type="text" name="name" required value={formData.name} onChange={handleChange}
            placeholder="John Doe" className="input-field"
          />
        </div>
        <div>
          <label className="label-text">Email Address</label>
          <input 
            type="email" name="email" required value={formData.email} onChange={handleChange}
            placeholder="john@example.com" className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="label-text">Phone Number</label>
        <input 
          type="tel" name="phone" required value={formData.phone} onChange={handleChange}
          placeholder="+91 XXXXX XXXXX" className="input-field"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="label-text">Pincode</label>
          <input 
            type="text" name="pincode" required value={formData.pincode} onChange={handleChange}
            placeholder="400001" className="input-field"
          />
        </div>
        <div>
          <label className="label-text">City</label>
          <input 
            type="text" name="city" required value={formData.city} onChange={handleChange}
            placeholder="Mumbai" className="input-field"
          />
        </div>
        <div>
          <label className="label-text">State</label>
          <input 
            type="text" name="state" required value={formData.state} onChange={handleChange}
            placeholder="Maharashtra" className="input-field"
          />
        </div>
      </div>

      <button type="submit" className="btn-primary w-full mt-4">
        Continue to Payment
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </button>
    </form>
  )
}
