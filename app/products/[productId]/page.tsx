"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Heart, Minus, Plus, Star, Truck, Calendar, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { products, reviews } from "@/lib/data"
import { cn } from "@/lib/utils"

export default function ProductDetailPage({ params }: { params: { productId: string } }) {
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const product = products.find((p) => p.id === params.productId) || products[0]
  const productReviews = reviews.filter((r) => r.productId === params.productId)

  // Get related products (same category, excluding current product)
  const relatedProducts = products.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4)

  const handleIncrement = () => {
    setQuantity(quantity + 1)
  }

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  return (
    <div className="container px-4 py-6 md:px-6 md:py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/categories" className="hover:text-primary">
          Categories
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href={`/categories/${product.categoryId}`} className="hover:text-primary">
          {products
            .find((p) => p.categoryId === product.categoryId)
            ?.categoryId.split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground truncate">{product.name}</span>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Product Image */}
        <div className="relative">
          <div className="relative aspect-square overflow-hidden rounded-lg">
            <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
          </div>

          {/* Status badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.onSale && product.salePercentage && (
              <Badge className="bg-accent text-white">–{product.salePercentage}%</Badge>
            )}
            {product.isNew && <Badge className="bg-success text-white">New</Badge>}
            {product.isLimitedStock && (
              <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                Low Stock
              </Badge>
            )}
          </div>

          {/* Countdown badge */}
          {product.onSale && product.countdownDays !== undefined && product.countdownHours !== undefined && (
            <div className="absolute bottom-2 left-2 right-2">
              <Badge variant="outline" className="w-full justify-center bg-background/80 backdrop-blur-sm">
                Chegirma tugashiga: {product.countdownDays} kun {product.countdownHours} soat
              </Badge>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-5 w-5",
                      i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted",
                    )}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">${product.oldPrice.toFixed(2)}</span>
                  <Badge className="bg-accent text-white">
                    {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% off
                  </Badge>
                </>
              )}
            </div>
            <p className="text-muted-foreground mt-1">{product.inStock ? "In Stock" : "Out of Stock"}</p>
          </div>

          <p className="text-base">{product.description}</p>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">Free delivery on orders over $100</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">Delivery within 1-3 business days</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">Secure packaging</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold">Product Attributes</h3>
            <div className="grid grid-cols-2 gap-y-2">
              <div className="text-sm text-muted-foreground">Brand</div>
              <div className="text-sm font-medium">{product.brand}</div>

              <div className="text-sm text-muted-foreground">Weight</div>
              <div className="text-sm font-medium">{product.weight}</div>

              <div className="text-sm text-muted-foreground">Dimensions</div>
              <div className="text-sm font-medium">{product.dimensions}</div>

              <div className="text-sm text-muted-foreground">Material</div>
              <div className="text-sm font-medium">{product.material}</div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={handleDecrement} disabled={quantity <= 1}>
                  <Minus className="h-4 w-4" />
                  <span className="sr-only">Decrease quantity</span>
                </Button>
                <span className="w-8 text-center">{quantity}</span>
                <Button variant="outline" size="icon" onClick={handleIncrement}>
                  <Plus className="h-4 w-4" />
                  <span className="sr-only">Increase quantity</span>
                </Button>
              </div>
              <div className="flex-1">
                <Button className="w-full bg-success hover:bg-success/90" disabled={!product.inStock}>
                  Add to Cart
                </Button>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={toggleFavorite}
                className={cn(isFavorite && "border-accent text-accent")}
              >
                <Heart className={cn("h-5 w-5", isFavorite && "fill-accent")} />
                <span className="sr-only">Add to favorites</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews and Related Products */}
      <div className="mt-12 space-y-8">
        <Tabs defaultValue="reviews">
          <TabsList>
            <TabsTrigger value="reviews">Customer Reviews ({productReviews.length})</TabsTrigger>
            <TabsTrigger value="description">Description</TabsTrigger>
          </TabsList>
          <TabsContent value="reviews" className="space-y-6 pt-4">
            {productReviews.length > 0 ? (
              productReviews.map((review) => (
                <div key={review.id} className="border-b pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{review.userName}</p>
                        <p className="text-sm text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-4 w-4",
                            i < review.rating ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted",
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2">{review.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">No reviews yet.</p>
            )}
          </TabsContent>
          <TabsContent value="description" className="pt-4">
            <p>{product.description}</p>
            <div className="mt-4 space-y-2">
              <p>
                <strong>Brand:</strong> {product.brand}
              </p>
              <p>
                <strong>Material:</strong> {product.material}
              </p>
              <p>
                <strong>Weight:</strong> {product.weight}
              </p>
              <p>
                <strong>Dimensions:</strong> {product.dimensions}
              </p>
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Related Products</h2>
          <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
              {relatedProducts.map((product) => (
                <div key={product.id} className="min-w-[250px] max-w-[250px] snap-start">
                  <Link href={`/products/${product.id}`} className="block">
                    <div className="relative aspect-square overflow-hidden rounded-lg mb-2">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform hover:scale-105"
                      />
                      {product.onSale && product.salePercentage && (
                        <Badge className="absolute top-2 left-2 bg-accent text-white">–{product.salePercentage}%</Badge>
                      )}
                    </div>
                    <h3 className="font-medium line-clamp-1">{product.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-bold">${product.price.toFixed(2)}</span>
                      {product.oldPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.oldPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
