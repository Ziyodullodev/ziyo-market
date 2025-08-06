"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Clock, Package, Truck, CheckCircle, Download, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { products, orderDetails } from "@/lib/data"

// Helper function to get status icon and color
const getStatusInfo = (status: string) => {
  switch (status) {
    case "pending":
      return {
        icon: <Clock className="h-5 w-5" />,
        label: "Pending",
        color: "bg-yellow-500",
        textColor: "text-yellow-500",
      }
    case "shipped":
      return {
        icon: <Truck className="h-5 w-5" />,
        label: "Shipped",
        color: "bg-blue-500",
        textColor: "text-blue-500",
      }
    case "delivered":
      return {
        icon: <CheckCircle className="h-5 w-5" />,
        label: "Delivered",
        color: "bg-green-500",
        textColor: "text-green-500",
      }
    default:
      return {
        icon: <Package className="h-5 w-5" />,
        label: "Processing",
        color: "bg-gray-500",
        textColor: "text-gray-500",
      }
  }
}

export default function OrderDetailPage({ params }: { params: { orderId: string } }) {
  const order = orderDetails[params.orderId as keyof typeof orderDetails]

  if (!order) {
    return (
      <div className="container px-4 py-8 md:px-6 md:py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Order Not Found</h1>
        <p className="mb-6">The order you are looking for does not exist.</p>
        <Button asChild>
          <Link href="/orders">Back to Orders</Link>
        </Button>
      </div>
    )
  }

  const statusInfo = getStatusInfo(order.status)

  // Get product details for order items
  const orderProducts = order.items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return {
        ...product,
        quantity: item.quantity,
        price: item.price,
      }
    })
    .filter(Boolean) as ((typeof products)[0] & { quantity: number; price: number })[]

  return (
    <div className="container px-4 py-6 md:px-6 md:py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/orders" className="hover:text-primary">
          Orders
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-foreground">{order.id}</span>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          {/* Order Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Order {order.id}</h1>
              <p className="text-muted-foreground">Placed on {new Date(order.date).toLocaleDateString()}</p>
            </div>
            <Badge className="w-fit flex items-center gap-1 px-3 py-1.5" variant="outline">
              {statusInfo.icon}
              <span className={statusInfo.textColor}>{statusInfo.label}</span>
            </Badge>
          </div>

          {/* Order Items */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Order Items</h2>
              <div className="space-y-4">
                {orderProducts.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative h-20 w-20 overflow-hidden rounded-md flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link href={`/products/${item.id}`} className="font-medium hover:underline">
                          {item.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm">Quantity: {item.quantity}</p>
                        <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Delivery Information */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Delivery Information</h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4" /> Delivery Address
                  </h3>
                  <p className="text-muted-foreground mt-1">{order.address}</p>
                </div>
                <div>
                  <h3 className="font-medium flex items-center gap-2">
                    <Phone className="h-4 w-4" /> Contact Phone
                  </h3>
                  <p className="text-muted-foreground mt-1">{order.contactPhone}</p>
                </div>
                <div>
                  <h3 className="font-medium">Delivery Method</h3>
                  <p className="text-muted-foreground mt-1">{order.deliveryMethod}</p>
                </div>
                <div>
                  <h3 className="font-medium">Estimated Delivery</h3>
                  <p className="text-muted-foreground mt-1">{new Date(order.deliveryDate).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-4 rounded-lg overflow-hidden border">
                <div className="aspect-video bg-muted relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <MapPin className="h-8 w-8 text-accent" />
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 bg-background/80 backdrop-blur-sm p-2 rounded-md text-center text-sm">
                    Delivery location map
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="sticky top-20">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>${order.shipping.toFixed(2)}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Discount</span>
                    <span className="text-accent">-${order.discount.toFixed(2)}</span>
                  </div>
                )}
                <Separator className="my-2" />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="font-medium">Payment Method</h3>
                  <p className="text-muted-foreground mt-1">{order.paymentMethod}</p>
                </div>
                <div>
                  <h3 className="font-medium">Payment Status</h3>
                  <p className={`mt-1 ${order.paymentStatus === "Paid" ? "text-success" : "text-accent"}`}>
                    {order.paymentStatus}
                  </p>
                </div>
                {order.trackingNumber && (
                  <div>
                    <h3 className="font-medium">Tracking Number</h3>
                    <p className="text-muted-foreground mt-1 font-mono">{order.trackingNumber}</p>
                  </div>
                )}
              </div>

              <Button className="w-full mt-6" variant="outline">
                <Download className="h-4 w-4 mr-2" /> Download Invoice
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
