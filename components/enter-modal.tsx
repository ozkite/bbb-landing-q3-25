"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/use-toast"
import { useModal } from "@/contexts/modal-context"

export function EnterModal() {
  const { isOpen, openModal, closeModal } = useModal()
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 800))

      console.log("Email submitted:", email)

      toast({
        title: "Access request submitted",
        description: "We'll be in touch with you shortly.",
      })

      setEmail("")
      closeModal()
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (open ? openModal() : closeModal())}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-[#CCCCCC] border-[0.25px] text-[#CCCCCC] hover:bg-[#222222] hover:text-white transition-all duration-300 text-sm md:text-base px-6 py-2 md:px-8 md:py-3 h-auto group bg-black/20 backdrop-blur-sm"
          onClick={openModal}
        >
          <span className="group-hover:translate-x-0.5 transition-transform duration-300 tracking-wider">Enter</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-black border-[#333333] text-[#CCCCCC] sm:max-w-md mx-4 w-[calc(100vw-2rem)] sm:w-full">
        <DialogHeader>
          <DialogTitle className="text-xl md:text-2xl tracking-wider">Request Full Access</DialogTitle>
          <DialogDescription className="text-[#999999] text-sm md:text-base">
            Enter your email to request access to Bancambios.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="bg-[#111111] border-[#333333] text-[#CCCCCC] focus:border-[#555555] h-10 md:h-12 text-sm md:text-base"
            disabled={isSubmitting}
          />
          <Button
            type="submit"
            className="w-full bg-[#222222] hover:bg-[#333333] text-[#CCCCCC] border-0 h-10 md:h-12 text-sm md:text-base"
            disabled={isSubmitting}
          >
            {isSubmitting ? "SUBMITTING..." : "SUBMIT REQUEST"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
