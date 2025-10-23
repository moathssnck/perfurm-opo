import { Menu, ShoppingCart, Instagram, Facebook, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function PerfumeShop() {
  return (
    <div className="min-h-screen bg-cream" dir="rtl">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-cream">
        <Button variant="ghost" size="icon" className="text-foreground">
          <Menu className="h-6 w-6" />
        </Button>
        <div className="text-sm font-medium">من دون عنوان</div>
        <Button variant="ghost" size="icon" className="text-foreground" asChild>
          <Link href="/checkout">
            <ShoppingCart className="h-6 w-6" />
          </Link>
        </Button>
      </header>

      {/* Hero Section - Rabanne */}
      <section className="relative bg-[#8B2635] text-white px-6 py-12 overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 opacity-30">
          <Image src="/white-floral-decoration.jpg" alt="" width={128} height={128} className="object-contain" />
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 opacity-30">
          <Image src="/white-floral-decoration.jpg" alt="" width={128} height={128} className="object-contain" />
        </div>

        <div className="relative z-10 text-center">
          <div className="inline-block bg-red-600 text-white text-xs px-3 py-1 rounded-full mb-4">NEW!</div>

          <div className="mb-6">
            <Image
              src="/rabanne-black-gold-perfume-bottle.jpg"
              alt="Rabanne Perfume"
              width={200}
              height={300}
              className="mx-auto"
            />
          </div>

          <h1 className="text-2xl font-bold mb-4">مبدأ ١ مع ٥٠ من Rabanne</h1>

          <p className="text-sm leading-relaxed mb-6 opacity-90">
            عطر رابان الجديد يجمع بين الأناقة والجرأة في تركيبة فريدة تدوم طويلاً. مثالي للمناسبات الخاصة والاستخدام
            اليومي. تركيبة غنية بالنفحات الشرقية والزهرية التي تترك انطباعاً لا يُنسى.
          </p>

          <div className="text-3xl font-bold mb-6">4,15,000</div>

          <Button className="bg-white text-[#8B2635] hover:bg-gray-100 px-8 py-6 text-lg font-semibold rounded-md">
            شراء الآن
          </Button>
        </div>
      </section>

      {/* Freelance Section */}
      <section className="bg-cream px-6 py-12">
        <div className="max-w-md mx-auto text-center">
          <div className="mb-6">
            <Image
              src="/freelance-amber-perfume-bottle.jpg"
              alt="Freelance Perfume"
              width={200}
              height={300}
              className="mx-auto"
            />
          </div>

          <h2 className="text-2xl font-bold mb-4 text-foreground">حرية - تحكم في عالمك بنفسك!</h2>

          <p className="text-sm leading-relaxed mb-6 text-muted-foreground">
            عطر فريلانس يمنحك الثقة والحرية للتعبير عن شخصيتك الفريدة. تركيبة عصرية تجمع بين النفحات الخشبية والتوابل
            الدافئة.
          </p>

          <div className="text-3xl font-bold mb-6 text-foreground">4,12,000</div>

          <Button
            variant="outline"
            className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-cream px-8 py-6 text-lg font-semibold rounded-md bg-transparent"
          >
            شراء الآن
          </Button>
        </div>
      </section>

      {/* Boss Bottled Promo Cards */}
      <section className="px-4 py-8 space-y-4">
        <div className="relative rounded-lg overflow-hidden h-64">
          <Image
            src="/boss-bottled-perfume-with-orange-background.jpg"
            alt="Boss Bottled"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 right-4 text-white text-right">
            <div className="text-2xl font-bold mb-2">
              اشتري الآن
              <br />
              بوس بوتلد
            </div>
            <div className="text-lg font-semibold">Buy Now for 3,000 OR more!</div>
          </div>
        </div>

        <div className="relative rounded-lg overflow-hidden h-64">
          <Image src="/boss-bottled-perfume-with-ice-crystals.jpg" alt="Boss Bottled" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 right-4 text-white text-right">
            <div className="text-2xl font-bold mb-2">
              اشتري الآن
              <br />
              بوس بوتلد
            </div>
            <div className="text-lg font-semibold">Buy Now for 3,000 OR more!</div>
          </div>
        </div>
      </section>

      {/* Mancera Dramatic Section */}
      <section className="relative h-96 overflow-hidden">
        <Image
          src="/mancera-perfume-bottle-dramatic-clouds-lighting.jpg"
          alt="Mancera Perfume"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-8 right-6 text-white text-right">
          <div className="text-sm mb-2 opacity-90">NEW TOBACCO INTENSE</div>
          <h3 className="text-3xl font-bold mb-2">MANCERA</h3>
          <p className="text-sm opacity-90">عطر مانسيرا الجديد - تجربة فاخرة لا تُنسى</p>
        </div>
      </section>

      {/* Spicebomb Extreme */}
      <section className="bg-gray-100 px-6 py-12">
        <div className="max-w-md mx-auto text-center">
          <div className="mb-6">
            <Image
              src="/viktor-rolf-spicebomb-extreme-perfume.jpg"
              alt="Spicebomb Extreme"
              width={200}
              height={300}
              className="mx-auto"
            />
          </div>

          <div className="text-sm text-muted-foreground mb-2">VIKTOR & ROLF</div>
          <h2 className="text-2xl font-bold mb-4 text-foreground">SPICEBOMB EXTREME</h2>
          <div className="text-3xl font-bold mb-6 text-foreground">4,20,000</div>
        </div>
      </section>

      {/* Boss Bottled Unlimited */}
      <section className="bg-[#1a3a52] text-white px-6 py-12">
        <div className="max-w-md mx-auto text-center">
          <div className="mb-6">
            <Image
              src="/hugo-boss-bottled-unlimited-blue-bottle.jpg"
              alt="Boss Bottled Unlimited"
              width={200}
              height={300}
              className="mx-auto"
            />
          </div>

          <div className="text-sm mb-2 opacity-90">HUGO BOSS</div>
          <h2 className="text-2xl font-bold mb-4">BOSS BOTTLED UNLIMITED</h2>
          <div className="text-3xl font-bold mb-6">4,18,000</div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-[#2a2a2a] text-white px-6 py-12">
        <div className="max-w-md mx-auto text-center">
          <h3 className="text-xl font-bold mb-4">اشترك في نشرتنا الإخبارية</h3>
          <p className="text-sm mb-6 opacity-90">احصل على آخر العروض والمنتجات الجديدة مباشرة إلى بريدك الإلكتروني</p>
          <div className="flex gap-2 mb-8">
            <Button className="flex-1 bg-white text-[#2a2a2a] hover:bg-gray-100 font-semibold">اشتراك</Button>
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="flex-1 px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/60 text-right"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white px-6 py-8">
        <div className="max-w-md mx-auto">
          <div className="flex justify-center gap-6 mb-6">
            <Button variant="ghost" size="icon" className="text-white hover:text-gray-300">
              <Instagram className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:text-gray-300">
              <Facebook className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:text-gray-300">
              <Youtube className="h-5 w-5" />
            </Button>
          </div>

          <nav className="flex justify-center gap-6 text-sm mb-6">
            <Link href="/" className="hover:text-gray-300">
              الرئيسية
            </Link>
            <Link href="/products" className="hover:text-gray-300">
              المنتجات
            </Link>
            <a href="#" className="hover:text-gray-300">
              من نحن
            </a>
            <a href="#" className="hover:text-gray-300">
              اتصل بنا
            </a>
          </nav>

          <div className="text-center text-xs text-gray-400">© 2025 من دون عنوان. جميع الحقوق محفوظة.</div>
        </div>
      </footer>
    </div>
  )
}
