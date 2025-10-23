"use client"

import { useState } from "react"
import { Menu, ShoppingCart, ArrowRight, CreditCard, Truck, Shield, Lock, CheckCircle2, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Link from "next/link"

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState("knet")
  const [isProcessing, setIsProcessing] = useState(false)

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postal: "",
  })

  // Sample cart items
  const cartItems = [
    {
      id: 1,
      name: "عطر رابان الأسود والذهبي",
      price: 4.15,
      quantity: 1,
      image: "/rabanne-black-gold-perfume-bottle.jpg",
    },
    { id: 2, name: "عطر فريلانس", price: 4.12, quantity: 1, image: "/freelance-amber-perfume-bottle.jpg" },
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 2.0
  const total = subtotal + shipping

  const isFormValid = () => {
    return (
      formData.firstName &&
      formData.lastName &&
      formData.phone &&
      formData.email &&
      formData.address &&
      formData.city &&
      formData.postal
    )
  }

  const handleCheckout = async () => {
    if (!isFormValid()) {
      alert("الرجاء ملء جميع الحقول المطلوبة")
      return
    }

    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      if (paymentMethod === "knet") {
        // Redirect to KNET payment gateway simulation
        window.location.href = "/checkout/knet-payment"
      } else {
        // Handle other payment methods
        alert("معالجة الدفع...")
      }
      setIsProcessing(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20" dir="rtl">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="flex items-center justify-between px-4 py-4 max-w-7xl mx-auto">
          <Menu className="h-6 w-6 text-foreground cursor-pointer hover:text-primary transition-colors" />
          <div className="text-2xl font-bold text-primary">عجمال</div>
          <div className="relative">
            <ShoppingCart className="h-6 w-6 text-foreground" />
            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartItems.length}
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shadow-lg shadow-primary/30">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="mt-2 text-xs font-medium text-foreground">السلة</span>
            </div>
            <div className="w-16 h-1 bg-primary rounded-full" />
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold shadow-lg shadow-primary/30 ring-4 ring-primary/20">
                2
              </div>
              <span className="mt-2 text-xs font-medium text-primary">الدفع</span>
            </div>
            <div className="w-16 h-1 bg-border rounded-full" />
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-bold">
                3
              </div>
              <span className="mt-2 text-xs text-muted-foreground">التأكيد</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">معلومات الشحن</h2>
                  <p className="text-xs text-muted-foreground">أدخل عنوان التوصيل</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-sm font-medium">
                      الاسم الأول <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="أدخل الاسم الأول"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-sm font-medium">
                      اسم العائلة <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="lastName"
                      placeholder="أدخل اسم العائلة"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    رقم الهاتف <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+965 XXXX XXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    البريد الإلكتروني <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address" className="text-sm font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    العنوان <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="address"
                    placeholder="المنطقة، الشارع، المبنى، الشقة"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="h-11"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city" className="text-sm font-medium">
                      المدينة <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="city"
                      placeholder="الكويت"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postal" className="text-sm font-medium">
                      الرمز البريدي <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="postal"
                      placeholder="XXXXX"
                      value={formData.postal}
                      onChange={(e) => setFormData({ ...formData, postal: e.target.value })}
                      className="h-11"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">طريقة الدفع</h2>
                  <p className="text-xs text-muted-foreground">اختر طريقة الدفع المناسبة</p>
                </div>
              </div>

              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                <div
                  className={`flex items-center space-x-3 space-x-reverse border-2 rounded-xl p-4 hover:border-primary transition-all cursor-pointer ${
                    paymentMethod === "knet" ? "border-primary bg-primary/5 shadow-sm" : "border-border"
                  }`}
                >
                  <RadioGroupItem value="knet" id="knet" className="mt-0" />
                  <Label htmlFor="knet" className="flex-1 cursor-pointer flex items-center gap-4">
                    <div className="w-14 h-10 bg-[#00923F] rounded-lg flex items-center justify-center shadow-sm">
                      <span className="text-white font-bold text-sm">KNET</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-foreground">كي نت</div>
                      <div className="text-xs text-muted-foreground">الدفع عبر بطاقة كي نت الكويتية</div>
                    </div>
                    {paymentMethod === "knet" && <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />}
                  </Label>
                </div>

                <div
                  className={`flex items-center space-x-3 space-x-reverse border-2 rounded-xl p-4 hover:border-primary transition-all cursor-pointer ${
                    paymentMethod === "visa" ? "border-primary bg-primary/5 shadow-sm" : "border-border"
                  }`}
                >
                  <RadioGroupItem value="visa" id="visa" className="mt-0" />
                  <Label htmlFor="visa" className="flex-1 cursor-pointer flex items-center gap-4">
                    <div className="w-14 h-10 bg-gradient-to-r from-[#1A1F71] to-[#0066B2] rounded-lg flex items-center justify-center shadow-sm">
                      <span className="text-white font-bold text-xs">VISA</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-foreground">فيزا / ماستركارد</div>
                      <div className="text-xs text-muted-foreground">الدفع ببطاقة الائتمان الدولية</div>
                    </div>
                    {paymentMethod === "visa" && <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />}
                  </Label>
                </div>

                <div
                  className={`flex items-center space-x-3 space-x-reverse border-2 rounded-xl p-4 hover:border-primary transition-all cursor-pointer ${
                    paymentMethod === "cod" ? "border-primary bg-primary/5 shadow-sm" : "border-border"
                  }`}
                >
                  <RadioGroupItem value="cod" id="cod" className="mt-0" />
                  <Label htmlFor="cod" className="flex-1 cursor-pointer flex items-center gap-4">
                    <div className="w-14 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center shadow-sm">
                      <span className="text-white font-bold text-xs">نقدي</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-foreground">الدفع عند الاستلام</div>
                      <div className="text-xs text-muted-foreground">ادفع نقداً عند استلام الطلب</div>
                    </div>
                    {paymentMethod === "cod" && <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />}
                  </Label>
                </div>
              </RadioGroup>

              <div className="mt-6 flex items-start gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-900 mb-1">معاملات آمنة ومشفرة</p>
                  <p className="text-xs text-green-700">
                    جميع المعاملات محمية بتشفير SSL 256-bit. معلوماتك الشخصية والمالية في أمان تام.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-border shadow-lg sticky top-24">
              <div className="p-6 border-b border-border bg-gradient-to-br from-primary/5 to-transparent">
                <h2 className="text-xl font-bold text-foreground">ملخص الطلب</h2>
                <p className="text-sm text-muted-foreground mt-1">مراجعة طلبك قبل الدفع</p>
              </div>

              <div className="p-6">
                {/* Cart Items */}
                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="relative w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                          {item.quantity}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-foreground line-clamp-2 mb-1">{item.name}</h3>
                        <p className="text-xs text-muted-foreground mb-2">عطر فاخر - 100 مل</p>
                        <p className="text-base font-bold text-primary">{item.price.toFixed(3)} د.ك</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pricing Details */}
                <div className="space-y-3 border-t border-border pt-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">المجموع الفرعي</span>
                    <span className="font-semibold text-foreground">{subtotal.toFixed(3)} د.ك</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">رسوم الشحن</span>
                    <span className="font-semibold text-foreground">{shipping.toFixed(3)} د.ك</span>
                  </div>
                  <div className="flex justify-between items-center text-lg font-bold border-t border-border pt-3">
                    <span className="text-foreground">المجموع الكلي</span>
                    <span className="text-2xl text-primary">{total.toFixed(3)} د.ك</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button
                  onClick={handleCheckout}
                  disabled={isProcessing || !isFormValid()}
                  className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-bold py-6 text-base shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      جاري المعالجة...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Lock className="w-5 h-5" />
                      إتمام الطلب بأمان
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  )}
                </Button>

                <div className="mt-4 text-center">
                  <Link
                    href="/products"
                    className="text-sm text-primary hover:underline font-medium inline-flex items-center gap-1"
                  >
                    ← العودة للتسوق
                  </Link>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <Shield className="w-5 h-5 text-green-600" />
                      <span className="text-xs text-muted-foreground">دفع آمن</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Truck className="w-5 h-5 text-blue-600" />
                      <span className="text-xs text-muted-foreground">شحن سريع</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="text-xs text-muted-foreground">ضمان الجودة</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
