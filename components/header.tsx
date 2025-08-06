"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Menu, Search, ShoppingCart, User, X, LogIn, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useTheme } from "next-themes"

export default function Header() {
  const pathname = usePathname()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // After mounting, we can safely show the UI
  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would redirect to search results
    window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2 md:gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4">
                <Link href="/" className="text-lg font-semibold" onClick={() => document.body.click()}>
                  Home
                </Link>
                <Link href="/categories" className="text-lg font-semibold" onClick={() => document.body.click()}>
                  Categories
                </Link>
                <Link href="/cart" className="text-lg font-semibold" onClick={() => document.body.click()}>
                  Cart
                </Link>
                <Link href="/orders" className="text-lg font-semibold" onClick={() => document.body.click()}>
                  Orders
                </Link>
                <Link href="/profile" className="text-lg font-semibold" onClick={() => document.body.click()}>
                  Profile
                </Link>
                <Link href="/favorites" className="text-lg font-semibold" onClick={() => document.body.click()}>
                  Favorites
                </Link>
                <Link href="/login" className="text-lg font-semibold" onClick={() => document.body.click()}>
                  Login
                </Link>
                <Link href="/register" className="text-lg font-semibold" onClick={() => document.body.click()}>
                  Register
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">Ziyo Market</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/" ? "text-primary" : "text-muted-foreground",
            )}
          >
            Home
          </Link>
          <Link
            href="/categories"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/categories" || pathname.startsWith("/categories/")
                ? "text-primary"
                : "text-muted-foreground",
            )}
          >
            Categories
          </Link>
          <Link
            href="/orders"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/orders" ? "text-primary" : "text-muted-foreground",
            )}
          >
            Orders
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {isSearchOpen ? (
            <form onSubmit={handleSearch} className="absolute inset-0 flex items-center bg-background px-4 h-16">
              <Input
                className="flex-1 h-10"
                placeholder="Search for products..."
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button type="submit" variant="ghost" size="icon" className="ml-2">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="ml-2" onClick={() => setIsSearchOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </form>
          ) : (
            <>
              <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(true)}>
                <Search className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Button>
              <div className="hidden md:flex">
                <LanguageSwitcher />
              </div>
              {mounted && (
                <Button variant="outline" size="icon" onClick={toggleTheme} className="hidden md:flex border-primary">
                  {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                  <span className="sr-only">Toggle theme</span>
                </Button>
              )}
              <Link href="/favorites">
                <Button variant="ghost" size="icon" className="hidden md:flex">
                  <Heart className="h-5 w-5" />
                  <span className="sr-only">Favorites</span>
                </Button>
              </Link>
              <Link href="/cart">
                <Button variant="ghost" size="icon" className="hidden md:flex relative">
                  <ShoppingCart className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-white">
                    3
                  </span>
                  <span className="sr-only">Cart</span>
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="ghost" size="icon" className="hidden md:flex">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Profile</span>
                </Button>
              </Link>
              <Link href="/login" className="hidden md:block">
                <Button variant="outline" size="sm" className="ml-2">
                  <LogIn className="h-4 w-4 mr-2" />
                  Login
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
