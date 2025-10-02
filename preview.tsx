"use client"

import { useState } from "react"

export default function LandingPagePreview() {
  const [showModal, setShowModal] = useState(false)
  const [isMenuHovered, setIsMenuHovered] = useState(false)

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black text-gray-300">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <div className="w-full h-full bg-gradient-to-br from-black/80 to-black/40"></div>
      </div>

      {/* Side Navigation */}
      <div
        className="fixed top-0 left-0 z-50 h-full"
        onMouseEnter={() => setIsMenuHovered(true)}
        onMouseLeave={() => setIsMenuHovered(false)}
      >
        <div
          className={`h-full bg-black bg-opacity-80 border-r border-[#222222] transition-all duration-300 ease-in-out flex flex-col ${isMenuHovered ? "w-64" : "w-16"}`}
        >
          {/* Logo Area (only visible when expanded) */}
          <div className="p-4 h-20 flex items-center justify-center border-b border-[#222222]">
            <div
              className={`transition-opacity duration-300 w-full flex justify-center ${isMenuHovered ? "opacity-100" : "opacity-0"}`}
            >
              <div className="w-[120px] h-[30px] bg-gray-700 rounded"></div>
            </div>
          </div>

          {/* Navigation Links (only visible when expanded) */}
          <nav className={`flex flex-col mt-8 ${isMenuHovered ? "opacity-100" : "opacity-0"}`}>
            {["About", "Financial Instruments", "Developers", "AI Agents", "Investment Vehicles"].map((item) => (
              <button
                key={item}
                className="px-4 py-2.5 hover:bg-[#111111] transition-colors duration-200 text-sm font-light text-left"
              >
                <span>{item}</span>
              </button>
            ))}
          </nav>

          {/* Social Icons (only visible when expanded) */}
          <div className="mt-auto mb-6 px-4">
            <div
              className={`flex transition-opacity duration-300 ${isMenuHovered ? "justify-start space-x-4 opacity-100" : "justify-center opacity-0"}`}
            >
              <div className="w-5 h-5 rounded-full bg-gray-600"></div>
              <div className="w-5 h-5 rounded-full bg-gray-600"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="absolute bottom-16 left-16 z-10">
        <h1 className="text-7xl font-ultralight tracking-wider leading-none text-white">Bancambios</h1>
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setShowModal(true)}
            className="border border-[#CCCCCC] border-[0.25px] text-[#CCCCCC] hover:bg-[#222222] hover:text-white transition-all duration-300 text-sm px-8 py-2"
          >
            Enter
          </button>
        </div>
      </div>

      {/* Modal (shown when Enter is clicked) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black bg-opacity-70" onClick={() => setShowModal(false)}></div>
          <div className="relative bg-black border border-[#333333] text-[#CCCCCC] p-6 rounded-md w-full max-w-md">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-white"
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>
            <h2 className="text-2xl tracking-wider mb-2">Request Full Access</h2>
            <p className="text-[#999999] mb-4">Enter your email to request access to Bancambios.</p>
            <form className="space-y-4">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-[#111111] border border-[#333333] text-[#CCCCCC] p-3 rounded-md"
              />
              <button type="submit" className="w-full bg-[#222222] hover:bg-[#333333] text-[#CCCCCC] p-3 rounded-md">
                SUBMIT REQUEST
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
