import { getTranslations } from "next-intl/server";
import { categories, products } from "@/data/products";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, TrendingUp, Award, Zap } from "lucide-react";
import { HeroSwiper } from "@/components/hero-swiper";
import { ProductCard } from "@/components/product-card";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  // Get featured products (first 8)
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen">
      {/* Hero Swiper */}
      <HeroSwiper />

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg">Premium Quality</h3>
              <p className="text-sm text-muted-foreground">
                Handcrafted with care
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg">Best Prices</h3>
              <p className="text-sm text-muted-foreground">
                Competitive pricing
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg">Fast Shipping</h3>
              <p className="text-sm text-muted-foreground">Quick delivery</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-3 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg">Top Rated</h3>
              <p className="text-sm text-muted-foreground">
                Customer satisfaction
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                {t("home.featuredProducts")}
              </h2>
              <p className="text-muted-foreground">
                Discover our most popular items
              </p>
            </div>
            <Link
              href={`/${locale}/products`}
              className="flex items-center gap-2 text-primary hover:gap-3 transition-all font-medium"
            >
              View All Products
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                {t("home.exploreCategories")}
              </h2>
              <p className="text-muted-foreground">
                Discover our premium furniture collection
              </p>
            </div>
            <Link
              href={`/${locale}/categories`}
              className="flex items-center gap-2 text-primary hover:gap-3 transition-all font-medium"
            >
              View All
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                href={`/${locale}/category/${category.id}`}
              >
                <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer h-full border-2 hover:border-primary/20">
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10">
                    <Image
                      src={category.image}
                      alt={t(category.nameKey)}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {t(category.nameKey)}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {category.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
