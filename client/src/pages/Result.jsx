import React, { useState } from 'react'
import { Wand2, Download, RefreshCw, Image as ImageIcon } from 'lucide-react'


const Result = () => {
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [input, setInput] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setLoading(true)
    setImage(null)

    try {
      const response = await fetch(
        'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${HF_TOKEN}`
          },
          body: JSON.stringify({ inputs: input }),
        }
      )

      if (!response.ok) throw new Error('Failed')

      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      setImage(url)
    } catch (err) {
      alert('Generation failed, please try again')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] p-6 max-w-4xl mx-auto">

      <div className="relative bg-white border border-slate-100 p-4 rounded-3xl shadow-2xl shadow-slate-200/80 w-full max-w-md aspect-square flex items-center justify-center overflow-hidden transition-all duration-500">

        {!image && !loading && (
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
              <ImageIcon size={28} />
            </div>
            <p className="text-sm font-semibold text-slate-400">Your AI Canvas is Empty</p>
          </div>
        )}

        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="relative w-14 h-14">
              <div className="absolute inset-0 border-4 border-blue-600/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-sm font-bold text-slate-700 animate-pulse">Generating...</p>
            <p className="text-xs text-slate-400">This may take 20–30 seconds</p>
          </div>
        )}

        {image && !loading && (
          <img
            src={image}
            alt="AI Generated"
            className="w-full h-full object-cover rounded-2xl"
          />
        )}
      </div>

      {!loading && !image && (
        <form
          onSubmit={handleSubmit}
          className="mt-10 flex w-full max-w-2xl bg-white border border-slate-200 p-2 rounded-2xl shadow-xl focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all duration-300"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="A cinematic 3D render of a chibi tiger in fresh snow..."
            className="flex-1 bg-transparent outline-none px-4 text-slate-800 placeholder-slate-400 text-sm font-medium"
          />
          <button
            type="submit"
            className="bg-slate-900 text-white font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2"
          >
            <Wand2 size={16} />
            Generate
          </button>
        </form>
      )}

      {image && !loading && (
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <button
            type="button"
            onClick={() => { setImage(null); setInput('') }}
            className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 font-bold text-sm px-8 py-3.5 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <RefreshCw size={15} />
            Generate Another
          </button>

          
            href={image}
            download="imagify-render.jpg"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2"
          <a>
            <Download size={15} />
            Download Image
          </a>
        </div>
      )}

    </div>
  )
}

export default Result