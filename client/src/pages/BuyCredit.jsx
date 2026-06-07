import React from 'react'
import { plans } from '../assets/assets'

const BuyCredit = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[88vh] px-4 py-16">

      {/* Badge */}
      <div className="inline-flex items-center border border-slate-200 bg-white rounded-full px-5 py-1.5 text-xs text-slate-500 shadow-sm mb-5">
        Our Plans
      </div>

      {/* Header */}
      <h1 className="text-3xl font-bold text-[#0f172a] tracking-tight mb-12">
        Choose the plan
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-white border border-slate-100 rounded-2xl p-7 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col"
          >
            {/* Logo icon */}
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center mb-5 shadow-sm">
              <span className="text-white font-bold text-base leading-none">i</span>
            </div>

            {/* Plan name + desc */}
            <h3 className="text-base font-bold text-[#0f172a]">{plan.id}</h3>
            <p className="text-slate-400 text-xs mt-0.5 mb-6">{plan.desc}</p>

            {/* Price */}
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-4xl font-normal text-[#0f172a]">${plan.price}</span>
              <span className="text-slate-400 text-xs">/ {plan.credits} credits</span>
            </div>

            {/* CTA — pushed to bottom */}
            <button
              onClick={() => alert(`Starting ${plan.id} plan`)}
              className="mt-auto w-full bg-zinc-900 hover:bg-zinc-700 text-white text-xs font-semibold py-3 rounded-lg transition-colors tracking-wide"
            >
              Get Started
            </button>
          </div>
        ))}
      </div>

    </div>
  )
}

export default BuyCredit