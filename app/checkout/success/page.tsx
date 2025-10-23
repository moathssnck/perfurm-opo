"use client"

import { CheckCircle2, Package, Truck, Home, Mail, Phone, MapPin, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"

export default function OrderSuccessPage() {
  const [orderNumber] = useState(() => `ORD-${Date.now().toString().slice(-8)}`)
  const [estimatedDelivery] = useState(() => {
    const date = new Date()
    date.setDate(date.getDate() + 3)
    return date.toLocaleDateString("ar-KW", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-28 h-28 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full mb-6 shadow-2xl shadow-green-500/50 animate-bounce">
            <CheckCircle2 className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-3">تم تأكيد طلبك بنجاح!</h1>
          <p className="text-lg text-muted-foreground">شكراً لثقتك بنا. سنقوم بتوصيل طلبك في أقرب وقت</p>
        </div>

        <div className="bg-white rounded-2xl border border-border shadow-xl mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90 mb-1">رقم الطلب</p>
                <p className="text-2xl font-bold">{orderNumber}</p>
              </div>
              <div className="text-left">
                <p className="text-sm opacity-90 mb-1">المبلغ الإجمالي</p>
                <p className="text-2xl font-bold">10.270 د.ك</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-5 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-900 mb-1">التوصيل المتوقع</p>
                  <p className="text-base font-bold text-blue-700">{estimatedDelivery}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-foreground">تم تأكيد الطلب</h3>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      الآن
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">تم استلام طلبك وتأكيد الدفع بنجاح</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-foreground">جاري التحضير</h3>
                    <span className="text-xs text-muted-foreground">قريباً</span>
                  </div>
                  <p className="text-sm text-muted-foreground">سيتم تحضير وتغليف طلبك بعناية فائقة</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                  <Truck className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="flex-1 pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-muted-foreground">الشحن والتوصيل</h3>
                    <span className="text-xs text-muted-foreground">1-2 يوم عمل</span>
                  </div>
                  <p className="text-sm text-muted-foreground">سيتم شحن طلبك وتوصيله إلى عنوانك</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-border shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            المنتجات المطلوبة
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors">
              <div className="w-20 h-20 bg-muted rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                <img
                  src="/rabanne-black-gold-perfume-bottle.jpg"
                  alt="Rabanne Perfume"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground mb-1">عطر رابان الأسود والذهبي</h3>
                <p className="text-sm text-muted-foreground mb-2">عطر فاخر - 100 مل</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">الكمية: 1</span>
                  <span className="text-lg font-bold text-primary">4.150 د.ك</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors">
              <div className="w-20 h-20 bg-muted rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                <img
                  src="/freelance-amber-perfume-bottle.jpg"
                  alt="Freelance Perfume"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground mb-1">عطر فريلانس</h3>
                <p className="text-sm text-muted-foreground mb-2">عطر فاخر - 100 مل</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">الكمية: 1</span>
                  <span className="text-lg font-bold text-primary">4.120 د.ك</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-blue-900 mb-2">تم إرسال تأكيد الطلب</h3>
              <p className="text-sm text-blue-700 mb-3">
                تم إرسال تفاصيل طلبك ورابط التتبع إلى بريدك الإلكتروني. تحقق من صندوق الوارد أو البريد المزعج.
              </p>
              <div className="flex items-center gap-4 text-sm text-blue-600">
                <span className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  للاستفسار: 1234567
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            asChild
            className="flex-1 h-14 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-bold text-base shadow-lg shadow-primary/30"
          >
            <Link href="/products">
              <Home className="ml-2 h-5 w-5" />
              متابعة التسوق
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="flex-1 h-14 border-2 hover:bg-muted font-bold text-base bg-transparent"
          >
            <Link href={`/orders/${orderNumber}`}>
              <MapPin className="ml-2 h-5 w-5" />
              تتبع الطلب
            </Link>
          </Button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-2">هل تحتاج إلى مساعدة؟</p>
          <Link href="/support" className="text-primary hover:underline font-medium">
            تواصل مع خدمة العملاء
          </Link>
        </div>
      </div>
    </div>
  )
}
