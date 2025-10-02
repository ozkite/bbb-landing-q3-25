"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { EnterModal } from "@/components/enter-modal"
import { SideNavigation } from "@/components/side-navigation"
import { ConnectWalletButton } from "@/components/connect-wallet-button"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="relative h-screen overflow-hidden bg-black text-[#CCCCCC] font-light">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-black/80 to-black/40"></div>
      </div>
    )
  }

  return (
    <div className="relative h-screen overflow-hidden bg-black text-[#CCCCCC] font-light">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/corporate-building.jpg"
          alt="Modern corporate building architecture"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>

      {/* Side Navigation */}
      <SideNavigation />

      {/* Connect Wallet Button - Top Right - Responsive positioning */}
      <div
        className="absolute top-4 right-4 md:top-6 md:right-6 z-20 opacity-0 animate-fade-in"
        style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}
      >
        <ConnectWalletButton />
      </div>

      {/* Enter button positioned at the bottom - Responsive positioning */}
      <div className="absolute bottom-8 md:bottom-16 inset-x-0 flex justify-center z-10 px-4">
        <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
          <EnterModal />
        </div>
      </div>
    </div>
  )
}
