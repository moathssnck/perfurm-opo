"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2, XCircle, Loader2, Shield, Lock, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function KnetPaymentPage() {
  const router = useRouter()
  const [cardNumber, setCardNumber] = useState("")
  const [pin, setPin] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "failed">("idle")
  const [progress, setProgress] = useState(0)

  const total = 10.27 // This should come from the cart

  useEffect(() => {
    if (paymentStatus === "processing") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return prev
          return prev + 10
        })
      }, 300)
      return () => clearInterval(interval)
    }
  }, [paymentStatus])

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    setPaymentStatus("processing")
    setProgress(0)

    // Simulate KNET payment processing
    setTimeout(() => {
      setProgress(100)
      // Simulate success (90% success rate)
      const isSuccess = Math.random() > 0.1

      setTimeout(() => {
        if (isSuccess) {
          setPaymentStatus("success")
          setTimeout(() => {
            router.push("/checkout/success")
          }, 2000)
        } else {
          setPaymentStatus("failed")
          setIsProcessing(false)
        }
      }, 500)
    }, 3000)
  }

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "")
    const chunks = cleaned.match(/.{1,4}/g)
    return chunks ? chunks.join(" ") : cleaned
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#00923F] via-[#00A847] to-[#00923F] flex items-center justify-center p-4"
      dir="rtl"
    >
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-block bg-white rounded-2xl px-10 py-6 shadow-2xl">
            <h1 className="text-5xl font-bold text-[#00923F] mb-2">KNET</h1>
            <p className="text-sm text-gray-600 font-medium">بوابة الدفع الإلكتروني الكويتية</p>
            <div className="flex items-center justify-center gap-2 mt-3 text-xs text-gray-500">
              <Lock className="w-3 h-3" />
              <span>اتصال آمن ومشفر</span>
            </div>
          </div>
        </div>

        {paymentStatus === "idle" && (
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8 p-6 bg-gradient-to-br from-[#00923F]/5 to-emerald-50 rounded-xl border border-[#00923F]/20">
              <p className="text-sm text-muted-foreground font-medium mb-2">المبلغ المطلوب دفعه</p>
              <p className="text-4xl font-bold text-[#00923F]">{total.toFixed(3)}</p>
              <p className="text-lg text-muted-foreground mt-1">دينار كويتي</p>
            </div>

            <form onSubmit={handlePayment} className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="cardNumber" className="text-sm font-semibold flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#00923F]" />
                  رقم البطاقة
                </Label>
                <div className="relative">
                  <Input
                    id="cardNumber"
                    type="text"
                    placeholder="XXXX XXXX XXXX XXXX"
                    value={cardNumber}
                    onChange={(e) => {
                      const formatted = formatCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))
                      setCardNumber(formatted)
                    }}
                    maxLength={19}
                    required
                    className="text-center text-xl tracking-wider h-14 font-mono border-2 focus:border-[#00923F] focus:ring-[#00923F]"
                  />
                  {cardNumber.length === 19 && (
                    <CheckCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-600" />
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="pin" className="text-sm font-semibold flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#00923F]" />
                  الرقم السري (PIN)
                </Label>
                <div className="relative">
                  <Input
                    id="pin"
                    type="password"
                    placeholder="••••"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    maxLength={4}
                    required
                    className="text-center text-2xl tracking-widest h-14 font-mono border-2 focus:border-[#00923F] focus:ring-[#00923F]"
                  />
                  {pin.length === 4 && (
                    <CheckCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-600" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground text-center">أدخل الرقم السري المكون من 4 أرقام</p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 h-12 border-2 hover:bg-gray-50 font-semibold bg-transparent"
                  onClick={() => router.back()}
                >
                  <ArrowLeft className="ml-2 h-4 w-4" />
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  className="flex-1 h-12 bg-gradient-to-r from-[#00923F] to-[#00A847] hover:from-[#007A35] hover:to-[#00923F] text-white font-bold shadow-lg shadow-[#00923F]/30 hover:shadow-xl transition-all"
                  disabled={cardNumber.length < 19 || pin.length < 4}
                >
                  <Lock className="ml-2 h-4 w-4" />
                  تأكيد الدفع
                </Button>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-blue-900 mb-1">معاملة آمنة ومشفرة</p>
                  <p className="text-xs text-blue-700">
                    جميع البيانات محمية بتشفير SSL 256-bit. لن يتم حفظ معلومات بطاقتك.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {paymentStatus === "processing" && (
          <div className="bg-white rounded-2xl shadow-2xl p-10 text-center">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 border-8 border-[#00923F]/20 rounded-full" />
              <div className="absolute inset-0 border-8 border-transparent border-t-[#00923F] rounded-full animate-spin" />
              <Loader2 className="absolute inset-0 m-auto w-12 h-12 text-[#00923F]" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">جاري معالجة الدفع</h2>
            <p className="text-muted-foreground mb-6">الرجاء الانتظار، لا تغلق هذه الصفحة</p>
            <div className="space-y-3">
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#00923F] to-[#00A847] transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm font-semibold text-[#00923F]">{progress}%</p>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Lock className="w-4 h-4" />
              <span>اتصال آمن</span>
            </div>
          </div>
        )}

        {paymentStatus === "success" && (
          <div className="bg-white rounded-2xl shadow-2xl p-10 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/50">
              <CheckCircle2 className="w-14 h-14 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">تمت العملية بنجاح!</h2>
            <p className="text-muted-foreground mb-6">تم الدفع بنجاح وتأكيد طلبك</p>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-6 border border-green-200">
              <p className="text-sm text-muted-foreground mb-2">المبلغ المدفوع</p>
              <p className="text-3xl font-bold text-[#00923F]">{total.toFixed(3)} د.ك</p>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>جاري التحويل إلى صفحة التأكيد...</span>
            </div>
          </div>
        )}

        {paymentStatus === "failed" && (
          <div className="bg-white rounded-2xl shadow-2xl p-10 text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-red-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg shadow-red-500/50">
              <XCircle className="w-14 h-14 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">فشلت العملية</h2>
            <p className="text-muted-foreground mb-8">عذراً، لم نتمكن من إتمام عملية الدفع. يرجى المحاولة مرة أخرى.</p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-12 border-2 hover:bg-gray-50 font-semibold bg-transparent"
                onClick={() => router.push("/checkout")}
              >
                <ArrowLeft className="ml-2 h-4 w-4" />
                العودة
              </Button>
              <Button
                className="flex-1 h-12 bg-gradient-to-r from-[#00923F] to-[#00A847] hover:from-[#007A35] hover:to-[#00923F] text-white font-bold shadow-lg"
                onClick={() => {
                  setPaymentStatus("idle")
                  setCardNumber("")
                  setPin("")
                  setProgress(0)
                }}
              >
                إعادة المحاولة
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function CreditCard({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  )
}
