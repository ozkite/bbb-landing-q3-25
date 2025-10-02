"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { useModal } from "@/contexts/modal-context"
import { Twitter, Send } from "lucide-react"
import { DeveloperModal } from "./developer-modal"

export function SideNavigation() {
  const [isHovered, setIsHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [isDeveloperModalOpen, setIsDeveloperModalOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { openModal } = useModal()

  useEffect(() => {
    setMounted(true)

    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768)
      setIsTablet(window.innerWidth > 768 && window.innerWidth <= 1024)
    }

    checkScreenSize()
    window.addEventListener("resize", checkScreenSize)

    return () => window.removeEventListener("resize", checkScreenSize)
  }, [])

  // Close menu when switching to mobile
  useEffect(() => {
    if (isMobile) {
      setIsHovered(false)
    }
  }, [isMobile])

  const navItems = [
    { name: "About", href: "#", action: "default" },
    { name: "Financial Instruments", href: "#", action: "default" },
    { name: "Investment Vehicles", href: "#", action: "default" },
    { name: "RWA", href: "#", action: "default" },
    { name: "Robotics", href: "#", action: "default" },
    { name: "Datahubs", href: "#", action: "default" },
    { name: "AI Framework", href: "#", action: "default" },
    { name: "divider", href: "#", action: "divider" },
    { name: "Developers", href: "#", action: "developer" },
    { name: "Foundation", href: "#", action: "default" },
    { name: "Contact", href: "#", action: "default" },
  ]

  const socialLinks = [
    { name: "X / Twitter", icon: Twitter, href: "https://x.com/bancambios" },
    { name: "Telegram", icon: Send, href: "https://t.me/bancambios" },
  ]

  // Handle click on menu items
  const handleMenuClick = (e: React.MouseEvent, action: string) => {
    e.preventDefault()

    if (action === "developer") {
      setIsDeveloperModalOpen(true)
    } else {
      openModal()
    }

    if (isMobile) {
      setIsOpen(false)
    }
  }

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  if (!mounted) {
    return null
  }

  return (
    <>
      {/* Developer Modal */}
      <DeveloperModal isOpen={isDeveloperModalOpen} onClose={() => setIsDeveloperModalOpen(false)} />

      {/* Mobile menu button */}
      {isMobile && (
        <button
          onClick={toggleMenu}
          className="fixed top-4 left-4 z-50 w-10 h-10 flex flex-col justify-center items-center gap-1.5 focus:outline-none bg-black/20 backdrop-blur-sm rounded-md"
          aria-label="Toggle menu"
        >
          <span
            className={cn("w-6 h-0.5 bg-white transition-transform duration-300", isOpen && "translate-y-2 rotate-45")}
          />
          <span className={cn("w-6 h-0.5 bg-white transition-opacity duration-300", isOpen && "opacity-0")} />
          <span
            className={cn(
              "w-6 h-0.5 bg-white transition-transform duration-300",
              isOpen && "-translate-y-2 -rotate-45",
            )}
          />
        </button>
      )}

      {/* Desktop and Tablet side navigation */}
      {!isMobile && (
        <div
          className="fixed top-0 left-0 z-50 h-full"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className={cn(
              "h-full bg-black/40 backdrop-blur-sm border-r border-[#222222] transition-all duration-300 ease-in-out flex flex-col",
              isHovered ? (isTablet ? "w-56" : "w-64") : "w-16",
            )}
          >
            {/* Logo Area */}
            <div className="p-4 h-20 flex items-center justify-center border-b border-[#222222]">
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Full logo - visible when expanded */}
                <div
                  className={cn(
                    "absolute transition-all duration-300",
                    isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95",
                  )}
                >
                  <Image
                    src="/images/white-bancambios-logo.png"
                    alt="Bancambios Logo"
                    width={isTablet ? 120 : 140}
                    height={isTablet ? 26 : 30}
                    className="transition-all duration-300"
                  />
                </div>

                {/* B logo - visible when collapsed */}
                <div
                  className={cn(
                    "absolute transition-all duration-300",
                    isHovered ? "opacity-0 scale-95" : "opacity-100 scale-100",
                  )}
                >
                  <Image
                    src="/images/b-logo.png"
                    alt="B Logo"
                    width={28}
                    height={28}
                    className="transition-all duration-300"
                  />
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className={cn("flex flex-col mt-6 overflow-y-auto flex-1", isHovered ? "opacity-100" : "opacity-0")}>
              {navItems.map((item) =>
                item.action === "divider" ? (
                  <div key={item.name} className="my-2 mx-4 border-t border-[#333333]" />
                ) : (
                  <button
                    key={item.name}
                    onClick={(e) => handleMenuClick(e, item.action)}
                    className={cn(
                      "px-4 py-2 hover:bg-black/50 transition-colors duration-200 font-light text-left whitespace-nowrap",
                      isTablet ? "text-xs" : "text-sm",
                    )}
                  >
                    <span>{item.name}</span>
                  </button>
                ),
              )}
            </nav>

            {/* Social Icons - positioned at bottom */}
            <div className="mt-auto mb-6 px-4">
              <div
                className={cn(
                  "flex transition-opacity duration-300",
                  isHovered ? "justify-start space-x-4 opacity-100" : "justify-center opacity-0",
                )}
              >
                {socialLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#CCCCCC] hover:text-white transition-colors duration-200 group"
                      aria-label={link.name}
                    >
                      <Icon
                        size={isHovered ? (isTablet ? 18 : 20) : 18}
                        strokeWidth={1.5}
                        className="group-hover:scale-110 transition-transform duration-200"
                      />
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {isMobile && (
        <div
          className={cn(
            "fixed inset-0 z-40 bg-black/95 backdrop-blur-sm transition-transform duration-300 ease-in-out transform",
            isOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex flex-col h-full pt-16 px-6">
            <div className="flex justify-center mb-8">
              <Image src="/images/white-bancambios-logo.png" alt="Bancambios Logo" width={140} height={35} />
            </div>
            <nav className="flex flex-col space-y-4 overflow-y-auto flex-1">
              {navItems.map((item) =>
                item.action === "divider" ? (
                  <div key={item.name} className="my-2 border-t border-[#333333]" />
                ) : (
                  <button
                    key={item.name}
                    onClick={(e) => handleMenuClick(e, item.action)}
                    className="text-white text-base py-3 border-b border-[#222222] hover:text-gray-300 transition-colors text-left font-light"
                  >
                    {item.name}
                  </button>
                ),
              )}
            </nav>

            {/* Social Icons in mobile menu */}
            <div className="mt-auto mb-8 flex justify-center space-x-8">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#CCCCCC] hover:text-white transition-colors duration-200 group"
                    aria-label={link.name}
                  >
                    <Icon
                      size={28}
                      strokeWidth={1.5}
                      className="group-hover:scale-110 transition-transform duration-200"
                    />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
