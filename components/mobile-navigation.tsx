"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Layers, ShoppingCart, ClipboardList, User } from "lucide-react"
import { cn } from "@/lib/utils"

export default function MobileNavigation() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-background border-t md:hidden">
      <div className="grid h-full grid-cols-5">
        <Link
          href="/"
          className={cn(
            "flex flex-col items-center justify-center",
            pathname === "/" ? "text-primary" : "text-muted-foreground",
          )}
        >
          <Home className="h-5 w-5" />
          <span className="text-xs mt-1">Home</span>
        </Link>
        <Link
          href="/categories"
          className={cn(
            "flex flex-col items-center justify-center",
            pathname === "/categories" || pathname.startsWith("/categories/")
              ? "text-primary"
              : "text-muted-foreground",
          )}
        >
          <Layers className="h-5 w-5" />
          <span className="text-xs mt-1">Categories</span>
        </Link>
        <Link
          href="/cart"
          className={cn(
            "flex flex-col items-center justify-center relative",
            pathname === "/cart" ? "text-primary" : "text-muted-foreground",
          )}
        >
          <ShoppingCart className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-white">
            3
          </span>
          <span className="text-xs mt-1">Cart</span>
        </Link>
        <Link
          href="/orders"
          className={cn(
            "flex flex-col items-center justify-center",
            pathname === "/orders" || pathname.startsWith("/orders/") ? "text-primary" : "text-muted-foreground",
          )}
        >
          <ClipboardList className="h-5 w-5" />
          <span className="text-xs mt-1">Orders</span>
        </Link>
        <Link
          href="/profile"
          className={cn(
            "flex flex-col items-center justify-center",
            pathname === "/profile" ? "text-primary" : "text-muted-foreground",
          )}
        >
          <User className="h-5 w-5" />
          <span className="text-xs mt-1">Profile</span>
        </Link>
      </div>
    </div>
  )
}
