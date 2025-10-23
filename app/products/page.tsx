import { Menu, ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

const products = [
  { id: 1, name: "عطر فاخر", price: "3,500", image: "/product-1.jpg", badge: null },
  { id: 2, name: "أوبسيشن للرجال", price: "2,800", image: "/product-2.jpg", badge: null },
  { id: 3, name: "عطر الياسمين", price: "4,200", image: "/product-3.jpg", badge: null },
  { id: 4, name: "عطر الورد", price: "3,900", image: "/product-4.jpg", badge: null },
  { id: 5, name: "عطر الإمارات", price: "5,500", image: "/product-5.jpg", badge: null },
  { id: 6, name: "عطر الصحراء", price: "4,800", image: "/product-6.jpg", badge: null },
  { id: 7, name: "عطر الليل", price: "3,200", image: "/product-7.jpg", badge: null },
  { id: 8, name: "عطر النهار", price: "2,900", image: "/product-8.jpg", badge: null },
  { id: 9, name: "عطر الملكي", price: "6,200", image: "/product-9.jpg", badge: "NEW" },
  { id: 10, name: "عطر الأميرة", price: "5,800", image: "/product-10.jpg", badge: null },
  { id: 11, name: "عطر الفجر", price: "4,100", image: "/product-11.jpg", badge: null },
  { id: 12, name: "عطر الغروب", price: "3,700", image: "/product-12.jpg", badge: null },
  { id: 13, name: "عطر الربيع", price: "4,500", image: "/product-13.jpg", badge: null },
  { id: 14, name: "عطر الصيف", price: "4,300", image: "/product-14.jpg", badge: null },
  { id: 15, name: "عطر الخريف", price: "3,600", image: "/product-15.jpg", badge: "SALE" },
  { id: 16, name: "عطر الشتاء", price: "5,200", image: "/product-16.jpg", badge: null },
  { id: 17, name: "عطر الجنة", price: "7,500", image: "/product-17.jpg", badge: null },
  { id: 18, name: "عطر الحب", price: "4,900", image: "/product-18.jpg", badge: null },
  { id: 19, name: "عطر الأمل", price: "3,400", image: "/product-19.jpg", badge: null },
  { id: 20, name: "عطر السعادة", price: "4,600", image: "/product-20.jpg", badge: null },
  { id: 21, name: "عطر الحرية", price: "5,100", image: "/product-21.jpg", badge: null },
  { id: 22, name: "عطر الأناقة", price: "6,800", image: "/product-22.jpg", badge: null },
  { id: 23, name: "عطر الفخامة", price: "8,200", image: "/product-23.jpg", badge: "NEW" },
  { id: 24, name: "عطر الجمال", price: "4,700", image: "/product-24.jpg", badge: null },
  { id: 25, name: "عطر الرقي", price: "5,900", image: "/product-25.jpg", badge: null },
  { id: 26, name: "عطر الأصالة", price: "6,300", image: "/product-26.jpg", badge: null },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
          </Button>
          <div className="text-sm font-medium">Ajmal</div>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/checkout">
              <ShoppingCart className="h-6 w-6" />
            </Link>
          </Button>
        </div>

        {/* Banner */}
        <div className="relative h-24 bg-gradient-to-r from-amber-50 to-pink-50 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xs text-muted-foreground mb-1">عروض خاصة</div>
              <div className="text-sm font-bold">خصم يصل إلى 30%</div>
            </div>
          </div>
        </div>
      </header>

      {/* Products Grid */}
      <main className="px-4 py-6">
        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          {products.map((product) => (
            <div key={product.id} className="bg-card rounded-lg border border-border overflow-hidden shadow-sm">
              <div className="relative aspect-square bg-muted">
                <Image
                  src={`/.jpg?height=300&width=300&query=${product.name}`}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                {product.badge && (
                  <div
                    className={`absolute top-2 right-2 text-xs px-2 py-1 rounded-full font-semibold ${
                      product.badge === "NEW"
                        ? "bg-green-500 text-white"
                        : product.badge === "SALE"
                          ? "bg-red-500 text-white"
                          : ""
                    }`}
                  >
                    {product.badge}
                  </div>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 left-2 bg-white/80 hover:bg-white h-8 w-8"
                >
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-3 text-center">
                <h3 className="text-sm font-medium mb-2 text-foreground line-clamp-1">{product.name}</h3>
                <div className="text-lg font-bold text-foreground mb-1">{product.price}</div>
                <div className="text-xs text-muted-foreground">د.ك</div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Shipping Info */}
      <section className="bg-muted/50 py-6 px-4 text-center">
        <p className="text-sm text-muted-foreground">الشحن إلى الكويت والإمارات والبحرين</p>
      </section>

      {/* WhatsApp Button */}
      <div className="fixed bottom-20 left-4 z-50">
        <Button size="icon" className="h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg">
          <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </Button>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border">
        <div className="flex justify-around items-center h-16 max-w-2xl mx-auto">
          <Button variant="ghost" className="flex-col h-auto py-2">
            <div className="h-6 w-6 mb-1 rounded-full bg-foreground" />
            <span className="text-xs">الرئيسية</span>
          </Button>
          <Button variant="ghost" className="flex-col h-auto py-2">
            <div className="h-6 w-6 mb-1 rounded-full bg-muted" />
            <span className="text-xs">المفضلة</span>
          </Button>
          <Button variant="ghost" className="flex-col h-auto py-2">
            <div className="h-6 w-6 mb-1 rounded-full bg-muted" />
            <span className="text-xs">الحساب</span>
          </Button>
        </div>
      </nav>
    </div>
  )
}
