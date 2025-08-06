import Link from "next/link"
import Image from "next/image"
import { Clock, Package, Truck, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { products } from "@/lib/data"

// Sample orders data
const orders = [
  {
    id: "ORD-001",
    date: "2023-05-10",
    status: "delivered",
    items: [
      { productId: "cement-50kg", quantity: 5 },
      { productId: "rebar-12mm", quantity: 10 },
    ],
    total: 349.95,
    address: "123 Main St, Tashkent",
    deliveryDate: "2023-05-15",
  },
  {
    id: "ORD-002",
    date: "2023-05-18",
    status: "shipped",
    items: [
      { productId: "paint-white-10l", quantity: 2 },
      { productId: "bricks-red", quantity: 100 },
    ],
    total: 219.99,
    address: "456 Oak Ave, Samarkand",
    deliveryDate: "2023-05-22",
  },
  {
    id: "ORD-003",
    date: "2023-05-20",
    status: "pending",
    items: [
      { productId: "tiles-ceramic", quantity: 50 },
      { productId: "insulation-foam", quantity: 3 },
    ],
    total: 412.5,
    address: "789 Pine Rd, Bukhara",
    deliveryDate: "2023-05-25",
  },
]

// Helper function to get status icon and color
const getStatusInfo = (status: string) => {
  switch (status) {
    case "pending":
      return {
        icon: <Clock className="h-4 w-4" />,
        label: "Pending",
        color: "bg-yellow-500",
      }
    case "shipped":
      return {
        icon: <Truck className="h-4 w-4" />,
        label: "Shipped",
        color: "bg-blue-500",
      }
    case "delivered":
      return {
        icon: <CheckCircle className="h-4 w-4" />,
        label: "Delivered",
        color: "bg-green-500",
      }
    default:
      return {
        icon: <Package className="h-4 w-4" />,
        label: "Processing",
        color: "bg-gray-500",
      }
  }
}

export default function OrdersPage() {
  return (
    <div className="container px-4 py-6 md:px-6 md:py-8">
      <h1 className="text-3xl font-bold mb-6">Your Orders</h1>

      <Tabs defaultValue="all" className="mb-6">
        <TabsList>
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="shipped">Shipped</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="pending">
          <div className="space-y-4">
            {orders
              .filter((order) => order.status === "pending")
              .map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
          </div>
        </TabsContent>
        <TabsContent value="shipped">
          <div className="space-y-4">
            {orders
              .filter((order) => order.status === "shipped")
              .map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
          </div>
        </TabsContent>
        <TabsContent value="delivered">
          <div className="space-y-4">
            {orders
              .filter((order) => order.status === "delivered")
              .map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function OrderCard({ order }: { order: (typeof orders)[0] }) {
  const statusInfo = getStatusInfo(order.status)

  // Get product details for order items
  const orderProducts = order.items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return {
        ...product,
        quantity: item.quantity,
      }
    })
    .filter(Boolean) as ((typeof products)[0] & { quantity: number })[]

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <CardTitle className="text-lg">{order.id}</CardTitle>
            <p className="text-sm text-muted-foreground">Ordered on {new Date(order.date).toLocaleDateString()}</p>
          </div>
          <Badge className="w-fit flex items-center gap-1" variant="secondary">
            {statusInfo.icon}
            {statusInfo.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4">
            {orderProducts.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className="relative h-16 w-16 overflow-hidden rounded-md">
                  <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Delivery Address</p>
              <p className="text-sm text-muted-foreground">{order.address}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Delivery Date</p>
              <p className="text-sm text-muted-foreground">{new Date(order.deliveryDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Total</p>
              <p className="text-sm font-semibold">${order.total.toFixed(2)}</p>
            </div>
          </div>

          <div className="flex justify-end">
            <Button asChild variant="outline" size="sm">
              <Link href={`/orders/${order.id}`}>View Details</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
