"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import ProductCard from "@/components/product-card"
import { products } from "@/lib/data"

// Sample favorites data
const initialFavorites = ["cement-50kg", "paint-white-10l", "tiles-ceramic"]

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(initialFavorites)

  // Get product details for favorites
  const favoriteProducts = products.filter((product) => favorites.includes(product.id))

  if (favorites.length === 0) {
    return (
      <div className="container px-4 py-8 md:px-6 md:py-12">
        <h1 className="text-3xl font-bold mb-6">Your Favorites</h1>
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="mb-4">
            <Heart className="h-16 w-16 mx-auto text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">No favorites yet</h2>
          <p className="text-muted-foreground mb-6">Products you save as favorites will appear here.</p>
          <Button asChild>
            <Link href="/categories">Browse Products</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container px-4 py-6 md:px-6 md:py-8">
      <h1 className="text-3xl font-bold mb-6">Your Favorites</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {favoriteProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            description={product.description}
            price={product.price}
            oldPrice={product.oldPrice}
            image={product.image}
            rating={product.rating}
            reviewCount={product.reviewCount}
            onSale={product.onSale}
          />
        ))}
      </div>
    </div>
  )
}
