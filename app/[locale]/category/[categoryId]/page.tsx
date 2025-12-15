import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getProductsByCategory } from "@/data/products";
import { CategoryType } from "@/types";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  params: Promise<{ locale: string; categoryId: string }>;
};

const validCategories: CategoryType[] = [
  "tv-units",
  "corner-units",
  "book-sets",
  "dining-rooms",
  "bedrooms",
  "wedding-packages",
];

export async function generateStaticParams() {
  return validCategories.map((categoryId) => ({
    categoryId,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, categoryId } = await params;
  const t = await getTranslations({ locale });

  if (!validCategories.includes(categoryId as CategoryType)) {
    return {};
  }

  return {
    title: t(`categories.${categoryId}`),
  };
}

export default async function CategoryPage({ params }: Props) {
  const { locale, categoryId } = await params;

  if (!validCategories.includes(categoryId as CategoryType)) {
    notFound();
  }

  const t = await getTranslations({ locale });
  const products = getProductsByCategory(categoryId as CategoryType);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Link href={`/${locale}/categories`}>
            <Button variant="ghost" size="icon" className="hover:bg-primary/10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              {t(`categories.${categoryId}`)}
            </h1>
            <p className="text-muted-foreground mt-2 text-sm md:text-base">
              {products.length} products available
            </p>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              No products found in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
