"use client"

import { Button } from "@/components/ui/button"
import { Wallet } from "lucide-react"
import { useModal } from "@/contexts/modal-context"

export function ConnectWalletButton() {
  const { openModal } = useModal()

  const handleConnect = () => {
    openModal()
  }

  return (
    <Button
      variant="outline"
      onClick={handleConnect}
      className="border-[#CCCCCC] border-[0.25px] text-[#CCCCCC] hover:bg-[#222222] hover:text-white transition-all duration-300 text-xs md:text-sm px-3 py-2 md:px-4 md:py-2 h-auto group bg-black/20 backdrop-blur-sm"
    >
      <Wallet size={14} className="mr-1 md:mr-2 group-hover:scale-110 transition-transform duration-200" />
      <span className="group-hover:translate-x-0.5 transition-transform duration-300 whitespace-nowrap">
        Connect Wallet
      </span>
    </Button>
  )
}
