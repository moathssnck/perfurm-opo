"use client"

import { useParams, useRouter } from "next/navigation"
import { Package, Truck, CheckCircle2, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function OrderTrackingPage() {
  const params = useParams()
  const router = useRouter()
  const orderId = params.orderId as string

  // Mock order data
  const order = {
    id: orderId,
    status: "processing",
    date: new Date().toLocaleDateString("ar-KW"),
    total: 10.27,
    items: [
      {
        id: 1,
        name: "عطر رابان الأسود والذهبي",
        price: 4.15,
        quantity: 1,
        image: "/rabanne-black-gold-perfume-bottle.jpg",
      },
      { id: 2, name: "عطر فريلانس", price: 4.12, quantity: 1, image: "/freelance-amber-perfume-bottle.jpg" },
    ],
    shippingAddress: {
      name: "أحمد محمد",
      phone: "+965 XXXX XXXX",
      address: "الكويت، السالمية، شارع سالم المبارك",
    },
    timeline: [
      { status: "confirmed", label: "تم تأكيد الطلب", date: new Date().toLocaleDateString("ar-KW"), completed: true },
      { status: "processing", label: "جاري التحضير", date: new Date().toLocaleDateString("ar-KW"), completed: true },
      { status: "shipped", label: "تم الشحن", date: "", completed: false },
      { status: "delivered", label: "تم التوصيل", date: "", completed: false },
    ],
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="flex items-center gap-4 px-4 py-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowRight className="h-6 w-6" />
          </Button>
          <h1 className="text-lg font-bold text-foreground">تتبع الطلب</h1>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Order Info Card */}
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">رقم الطلب</p>
              <p className="text-lg font-bold text-foreground">{order.id}</p>
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground mb-1">التاريخ</p>
              <p className="text-sm font-medium text-foreground">{order.date}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg p-3">
            <Clock className="h-5 w-5 text-blue-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-blue-900">جاري التحضير</p>
              <p className="text-xs text-blue-700">سيتم شحن طلبك قريباً</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="font-bold text-foreground mb-6">حالة الطلب</h2>

          <div className="space-y-6">
            {order.timeline.map((step, index) => (
              <div key={step.status} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      step.completed ? "bg-green-100" : "bg-muted"
                    }`}
                  >
                    {step.status === "confirmed" && (
                      <CheckCircle2
                        className={`w-5 h-5 ${step.completed ? "text-green-600" : "text-muted-foreground"}`}
                      />
                    )}
                    {step.status === "processing" && (
                      <Package className={`w-5 h-5 ${step.completed ? "text-green-600" : "text-muted-foreground"}`} />
                    )}
                    {step.status === "shipped" && (
                      <Truck className={`w-5 h-5 ${step.completed ? "text-green-600" : "text-muted-foreground"}`} />
                    )}
                    {step.status === "delivered" && (
                      <CheckCircle2
                        className={`w-5 h-5 ${step.completed ? "text-green-600" : "text-muted-foreground"}`}
                      />
                    )}
                  </div>
                  {index < order.timeline.length - 1 && (
                    <div className={`w-0.5 h-12 ${step.completed ? "bg-green-600" : "bg-border"}`} />
                  )}
                </div>
                <div className="flex-1 pt-2">
                  <h3 className={`font-medium ${step.completed ? "text-foreground" : "text-muted-foreground"}`}>
                    {step.label}
                  </h3>
                  {step.date && <p className="text-sm text-muted-foreground mt-1">{step.date}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Address */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="font-bold text-foreground mb-4">عنوان الشحن</h2>
          <div className="space-y-2 text-sm">
            <p className="font-medium text-foreground">{order.shippingAddress.name}</p>
            <p className="text-muted-foreground">{order.shippingAddress.phone}</p>
            <p className="text-muted-foreground">{order.shippingAddress.address}</p>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="font-bold text-foreground mb-4">المنتجات</h2>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-foreground line-clamp-2">{item.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">الكمية: {item.quantity}</p>
                  <p className="text-sm font-bold text-primary mt-1">{item.price.toFixed(3)} د.ك</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border mt-4 pt-4">
            <div className="flex justify-between text-lg font-bold">
              <span>المجموع الكلي</span>
              <span className="text-primary">{order.total.toFixed(3)} د.ك</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/products">متابعة التسوق</Link>
          </Button>
          <Button variant="outline">تحتاج مساعدة؟ اتصل بنا</Button>
        </div>
      </div>
    </div>
  )
}
