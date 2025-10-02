"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/use-toast"
import { Github, GitBranch } from "lucide-react"

type DeveloperModalProps = {
  isOpen: boolean
  onClose: () => void
}

export function DeveloperModal({ isOpen, onClose }: DeveloperModalProps) {
  const [email, setEmail] = useState("")
  const [repoUrl, setRepoUrl] = useState("")
  const [isGitHub, setIsGitHub] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    try {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 800))

      // Handle form submission here
      console.log("Developer request submitted:", { email, repoUrl, platform: isGitHub ? "GitHub" : "GitLab" })

      // Show success toast
      toast({
        title: "Developer access requested",
        description: "We'll review your profile and be in touch shortly.",
      })

      setEmail("")
      setRepoUrl("")
      onClose()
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
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-black border-[#333333] text-[#CCCCCC] sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl tracking-wider">Developer Access</DialogTitle>
          <DialogDescription className="text-[#999999]">
            Share your GitHub or GitLab profile to request developer access to Bancambios.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-[#111111] border-[#333333] text-[#CCCCCC] focus:border-[#555555] h-12"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="repo">Repository Profile</Label>
              <div className="flex space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className={`px-3 py-1 h-auto ${isGitHub ? "bg-[#222222]" : "bg-transparent"}`}
                  onClick={() => setIsGitHub(true)}
                >
                  <Github size={16} className="mr-1" /> GitHub
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className={`px-3 py-1 h-auto ${!isGitHub ? "bg-[#222222]" : "bg-transparent"}`}
                  onClick={() => setIsGitHub(false)}
                >
                  <GitBranch size={16} className="mr-1" /> GitLab
                </Button>
              </div>
            </div>
            <Input
              id="repo"
              type="url"
              placeholder={isGitHub ? "https://github.com/yourusername" : "https://gitlab.com/yourusername"}
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              required
              className="bg-[#111111] border-[#333333] text-[#CCCCCC] focus:border-[#555555] h-12"
              disabled={isSubmitting}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#222222] hover:bg-[#333333] text-[#CCCCCC] border-0"
            disabled={isSubmitting}
          >
            {isSubmitting ? "SUBMITTING..." : "SUBMIT REQUEST"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
