import React from 'react'

export default function Features() {
    const features = [
        {
            title: "Free Delivery",
            description: "Same-Day on select items",
            icon: "🚚",
        },
        {
            title: "Secure Payment",
            description: "100% encrypted checkout ",
            icon: "🔒",
        },
        {
            title:"Best Price",
            description: "Best Price Guarantee ",
            icon: "💰",
        }
    ]
  return (
    <div className="mb-15 grid gap-4 px-4 pt-6 sm:px-6 md:grid-cols-2 md:px-10 lg:grid-cols-3 lg:px-[10vw]">
      {
        features.map((feature) => (
            <div key={feature.title} className="bg-[#0d0d0d] border-[0.1px]  border-[#ffffff] rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 bg-[#2a2a1a] rounded-xl flex items-center justify-center text-2xl">
                    {feature.icon}
                </div>
                <div>
                    <h3 className="text-lg font-bold text-amber-50">{feature.title}</h3>
                    <p className="text-sm text-gray-500">{feature.description}</p>
                </div>
            </div>
        ))
      }
    </div>
  )
}

