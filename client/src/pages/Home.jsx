import React from 'react'
import { useNavigate } from 'react-router-dom'
import { stepsData, testimonialsData, previewIds } from '../assets/assets'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center w-full">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="flex flex-col items-center text-center pt-16 pb-10 px-4 w-full max-w-4xl mx-auto">

        {/* Badge pill */}
        <div className="inline-flex items-center gap-1.5 border border-slate-200 bg-white rounded-full px-4 py-1.5 text-xs text-slate-500 shadow-sm mb-7">
          Best text to image generator
          <span className="text-orange-400 text-sm">✨</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl font-normal tracking-tight text-[#0f172a] leading-[1.12] mb-5">
          Turn text to
          <br />
          <span className="text-blue-600 font-medium">image</span>
          , in seconds.
        </h1>

        {/* Description */}
        <p className="text-slate-500 text-sm sm:text-base max-w-lg leading-relaxed mb-8">
          Unleash your creativity with AI. Turn your imagination into visual art in seconds — just type, and watch the magic happen.
        </p>

        {/* CTA */}
        <button
          onClick={() => navigate('/result')}
          className="bg-zinc-900 hover:bg-zinc-700 text-white text-sm font-medium px-8 py-3 rounded-full transition-colors mb-12"
        >
          Generate Images ✨
        </button>

        {/* Thumbnail carousel */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {previewIds.map((id, i) => (
            <img
              key={i}
              src={`https://images.unsplash.com/${id}?q=80&w=120&auto=format&fit=crop`}
              alt=""
              className="w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-xl object-cover border border-slate-100 shadow-sm"
            />
          ))}
        </div>
        <p className="text-[11px] text-slate-400 mt-3 tracking-wide">Generated images from imagify</p>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <section className="w-full max-w-3xl mx-auto px-4 pt-20 pb-10">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold text-[#0f172a]">How it works</h2>
          <p className="text-slate-400 text-xs mt-1.5 font-medium">Transform Words Into Stunning Images</p>
        </div>

        <div className="flex flex-col gap-4">
          {stepsData.map((step, i) => (
            <div
              key={i}
              className="flex items-center gap-5 bg-white border border-slate-100 rounded-2xl px-6 py-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-xl shrink-0">
                {step.icon}
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0f172a]">{step.title}</h3>
                <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES SHOWCASE ────────────────────────────── */}
      <section className="w-full max-w-5xl mx-auto px-4 pt-24 pb-10">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold text-[#0f172a]">Create AI Images</h2>
          <p className="text-slate-400 text-xs mt-1.5 font-medium">Turn your imagination into visuals</p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch gap-0 bg-white border border-slate-100 rounded-3xl shadow-sm overflow-hidden">
          {/* Left: image */}
          <div className="md:w-[45%] shrink-0">
            <img
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=700&auto=format&fit=crop"
              alt="AI generated character"
              className="w-full h-full object-cover"
              style={{ minHeight: '320px' }}
            />
          </div>

          {/* Right: text */}
          <div className="flex-1 flex flex-col justify-center px-8 py-10">
            <h3 className="text-xl font-semibold text-[#0f172a] leading-snug mb-5">
              Introducing the AI-Powered Text to Image Generator
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed mb-4">
              Easily bring your ideas to life with our free AI image generator. Whether you need stunning visuals or unique imagery, our tool transforms your text into eye-catching images with just a few clicks. Imagine it, describe it, and watch it come to life instantly.
            </p>
            <p className="text-slate-500 text-xs leading-relaxed">
              Simply type in a text prompt, and our cutting-edge AI will generate high-quality images in seconds. From product visuals to character designs and portraits, even concepts that don't yet exist can be visualized effortlessly. Powered by advanced AI technology, the creative possibilities are limitless!
            </p>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────── */}
      <section className="w-full max-w-5xl mx-auto px-4 pt-24 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonialsData.map((t, i) => (
            <div
              key={i}
              className="bg-white border border-slate-100 rounded-2xl shadow-sm p-7 flex flex-col items-center text-center hover:shadow-md transition-shadow"
            >
              <img
                src={t.avatar}
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-slate-100 mb-3"
              />
              <h4 className="text-sm font-bold text-[#0f172a]">{t.name}</h4>
              <p className="text-[11px] text-slate-400 font-medium mb-2">{t.role}</p>
              <div className="flex items-center gap-0.5 text-orange-400 text-xs mb-4">
                {'★'.repeat(t.stars)}
                {'☆'.repeat(5 - t.stars)}
              </div>
              <p className="text-slate-400 text-xs leading-relaxed italic">
                "{t.text}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER CTA ───────────────────────────────────── */}
      <section className="flex flex-col items-center text-center py-24 px-4">
        <h2 className="text-2xl font-semibold text-slate-700 mb-6">See the magic. Try now</h2>
        <button
          onClick={() => navigate('/result')}
          className="bg-zinc-900 hover:bg-zinc-700 text-white text-sm font-medium px-8 py-3 rounded-full transition-colors"
        >
          Generate Images ✨
        </button>
      </section>

    </div>
  )
}

export default Home