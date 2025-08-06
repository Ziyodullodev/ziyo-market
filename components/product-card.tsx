"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, Minus, Plus, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  id: string
  name: string
  description: string
  price: number
  oldPrice?: number
  image: string
  rating: number
  reviewCount: number
  onSale?: boolean
  salePercentage?: number
  isNew?: boolean
  isLimitedStock?: boolean
  countdownDays?: number
  countdownHours?: number
}

export default function ProductCard({
  id,
  name,
  description,
  price,
  oldPrice,
  image,
  rating,
  reviewCount,
  onSale = false,
  salePercentage,
  isNew = false,
  isLimitedStock = false,
  countdownDays,
  countdownHours,
}: ProductCardProps) {
  const [quantity, setQuantity] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  const handleIncrement = () => {
    setQuantity(quantity + 1)
  }

  const handleDecrement = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1)
    }
  }

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFavorite(!isFavorite)
  }

  // Calculate sale percentage if not provided but oldPrice exists
  const calculatedSalePercentage = salePercentage || (oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0)

  return (
    <Card className="overflow-hidden h-full transition-all duration-300 hover:shadow-md">
      <Link href={`/products/${id}`} className="relative block">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover transition-transform hover:scale-105"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm z-10"
            onClick={toggleFavorite}
          >
            <Heart className={cn("h-5 w-5", isFavorite ? "fill-accent text-accent" : "")} />
            <span className="sr-only">Add to favorites</span>
          </Button>

          {/* Status badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {onSale && calculatedSalePercentage > 0 && (
              <Badge className="bg-accent text-white">–{calculatedSalePercentage}%</Badge>
            )}
            {isNew && <Badge className="bg-success text-white">New</Badge>}
            {isLimitedStock && (
              <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                Low Stock
              </Badge>
            )}
          </div>

          {/* Countdown badge */}
          {onSale && countdownDays !== undefined && countdownHours !== undefined && (
            <div className="absolute bottom-2 left-2 right-2">
              <Badge variant="outline" className="w-full justify-center bg-background/80 backdrop-blur-sm text-xs">
                Chegirma tugashiga: {countdownDays} kun {countdownHours} soat
              </Badge>
            </div>
          )}
        </div>
      </Link>
      <CardContent className="p-4">
        <div className="flex items-center gap-1 mb-2">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{rating.toFixed(1)}</span>
          <span className="text-xs text-muted-foreground">({reviewCount} reviews)</span>
        </div>
        <Link href={`/products/${id}`}>
          <h3 className="font-semibold line-clamp-1 hover:underline">{name}</h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2 mt-1 mb-2">{description}</p>
        <div className="flex items-center gap-2 mb-3">
          <span className="font-bold text-lg">${price.toFixed(2)}</span>
          {oldPrice && <span className="text-sm text-muted-foreground line-through">${oldPrice.toFixed(2)}</span>}
        </div>
        <div className="flex items-center justify-between">
          {quantity > 0 ? (
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="h-8 w-8" onClick={handleDecrement}>
                <Minus className="h-4 w-4" />
                <span className="sr-only">Decrease quantity</span>
              </Button>
              <span className="w-8 text-center">{quantity}</span>
              <Button variant="outline" size="icon" className="h-8 w-8" onClick={handleIncrement}>
                <Plus className="h-4 w-4" />
                <span className="sr-only">Increase quantity</span>
              </Button>
            </div>
          ) : (
            <Button
              variant="default"
              size="sm"
              className="w-full bg-success hover:bg-success/90"
              onClick={handleIncrement}
            >
              Add to Cart
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
