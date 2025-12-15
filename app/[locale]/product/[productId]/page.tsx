"use client";

import { notFound, useParams } from "next/navigation";
import { getProductById } from "@/data/products";
import { useTranslations, useLocale } from "next-intl";
import { ProductGalleryZoom } from "@/components/product-gallery-zoom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/cart";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ShoppingCart } from "lucide-react";

export default function ProductPage() {
  const params = useParams();
  const locale = useLocale();
  const t = useTranslations();
  const addItem = useCartStore((state) => state.addItem);

  const product = getProductById(params.productId as string);

  if (!product) {
    notFound();
  }

  const productName =
    locale === "ar"
      ? product.nameAr
      : locale === "tr"
      ? product.nameTr
      : product.name;
  const productDescription =
    locale === "ar"
      ? product.descriptionAr
      : locale === "tr"
      ? product.descriptionTr
      : product.description;

  const handleAddToCart = () => {
    addItem(product);
  };

  return (
    <div className="container py-8">
      <Link href={`/${locale}/category/${product.category}`}>
        <Button variant="ghost" className="mb-6 gap-2">
          <ArrowLeft className="h-4 w-4" />
          {t("common.backToHome")}
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ProductGalleryZoom
            images={product.images}
            productName={productName}
          />
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          <div>
            <h1 className="text-4xl font-bold mb-4">{productName}</h1>
            <div className="flex items-center gap-3 mb-4">
              <p className="text-4xl font-bold text-primary">
                ${product.price}
              </p>
              <Badge
                variant={product.inStock ? "default" : "destructive"}
                className={product.inStock ? "bg-green-500" : ""}
              >
                {product.inStock
                  ? t("product.inStock")
                  : t("product.outOfStock")}
              </Badge>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-xl font-semibold mb-2">
              {t("product.description")}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {productDescription}
            </p>
          </div>

          <Separator />

          <Card>
            <CardHeader>
              <CardTitle>{t("product.specifications")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="font-medium">{t("product.dimensions")}:</span>
                <span className="text-muted-foreground">
                  {product.specifications.dimensions}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-medium">{t("product.material")}:</span>
                <span className="text-muted-foreground">
                  {product.specifications.material}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-medium">{t("product.color")}:</span>
                <span className="text-muted-foreground">
                  {product.specifications.color}
                </span>
              </div>
            </CardContent>
          </Card>

          <Button
            size="lg"
            className="w-full gap-2 text-lg py-6"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            <ShoppingCart className="h-5 w-5" />
            {t("product.addToCart")}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
