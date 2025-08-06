import Image from "next/image"
import Link from "next/link"
import { Hammer, Truck, Shield, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import ProductCard from "@/components/product-card"
import { products, categories } from "@/lib/data"

export default function Home() {
  return (
    <div className="flex flex-col gap-8 py-6">
      {/* Hero Banner */}
      <section className="relative">
        <div className="container px-4 md:px-6">
          <div className="relative overflow-hidden rounded-lg">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/20">
              <Image
                src="/placeholder.svg?height=500&width=1200"
                alt="Construction materials"
                width={1200}
                height={500}
                className="h-full w-full object-cover opacity-50"
                priority
              />
            </div>
            <div className="relative px-6 py-12 md:px-12 md:py-24">
              <div className="max-w-md space-y-4">
                <h1 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl">
                  Qurilish uchun eng yaxshi narxlar!
                </h1>
                <p className="text-white/90 md:text-lg">Har kuni yangi chegirmalar. Tez yetkazib berish bilan.</p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button asChild size="lg" className="bg-success hover:bg-success/90 text-white">
                    <Link href="/categories">Mahsulotlarni ko&apos;rish</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/20">
                    <Link href="/categories">View Catalog</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container px-4 md:px-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="flex flex-col items-center text-center p-4">
            <div className="mb-2 rounded-full bg-primary/10 p-3">
              <Truck className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-sm font-medium md:text-base">Fast Delivery</h3>
            <p className="text-xs text-muted-foreground md:text-sm">Same-day delivery available</p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="mb-2 rounded-full bg-primary/10 p-3">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-sm font-medium md:text-base">Quality Guarantee</h3>
            <p className="text-xs text-muted-foreground md:text-sm">All products certified</p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="mb-2 rounded-full bg-primary/10 p-3">
              <Hammer className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-sm font-medium md:text-base">Professional Tools</h3>
            <p className="text-xs text-muted-foreground md:text-sm">Industry-standard equipment</p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <div className="mb-2 rounded-full bg-primary/10 p-3">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-sm font-medium md:text-base">24/7 Support</h3>
            <p className="text-xs text-muted-foreground md:text-sm">Always here to help</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container px-4 md:px-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold tracking-tight">Categories</h2>
          <Link href="/categories" className="text-sm font-medium text-primary hover:underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.slice(0, 4).map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.id}`}
              className="group relative overflow-hidden rounded-lg"
            >
              <div className="aspect-square relative">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="text-lg font-semibold text-white">{category.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container px-4 md:px-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold tracking-tight">Featured Products</h2>
          <Link href="/categories" className="text-sm font-medium text-primary hover:underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.slice(0, 8).map((product) => (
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
      </section>
    </div>
  )
}
