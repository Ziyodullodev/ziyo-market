"use client"

import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import ProductCard from "@/components/product-card"
import { products } from "@/lib/data"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [searchResults, setSearchResults] = useState(products)

  useEffect(() => {
    if (query) {
      const filteredProducts = products.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase()) ||
          product.brand.toLowerCase().includes(query.toLowerCase()) ||
          product.material.toLowerCase().includes(query.toLowerCase()),
      )
      setSearchResults(filteredProducts)
    } else {
      setSearchResults(products)
    }
  }, [query])

  return (
    <div className="container px-4 py-6 md:px-6 md:py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">Search Results</span>
      </div>

      <div className="mb-6">
        <h1 className="text-3xl font-bold">Search Results</h1>
        {query ? (
          <p className="text-muted-foreground">
            {searchResults.length} results for &quot;{query}&quot;
          </p>
        ) : (
          <p className="text-muted-foreground">All products</p>
        )}
      </div>

      {searchResults.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {searchResults.map((product) => (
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
              salePercentage={product.salePercentage}
              isNew={product.isNew}
              isLimitedStock={product.isLimitedStock}
              countdownDays={product.countdownDays}
              countdownHours={product.countdownHours}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <h2 className="text-xl font-semibold mb-2">No products found</h2>
          <p className="text-muted-foreground mb-6">Try searching with different keywords.</p>
          <Button asChild>
            <Link href="/categories">Browse Categories</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
