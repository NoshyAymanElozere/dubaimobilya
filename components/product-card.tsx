"use client";

import { Product } from "@/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cart";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const t = useTranslations();
  const locale = useLocale();
  const addItem = useCartStore((state) => state.addItem);

  const productName =
    locale === "ar"
      ? product.nameAr
      : locale === "tr"
      ? product.nameTr
      : product.name;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Link href={`/${locale}/product/${product.id}`}>
        <Card className="group h-full overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer border-2 hover:border-primary/20">
          <CardHeader className="p-0">
            <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10">
              <Image
                src={product.images[0]}
                alt={productName}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {!product.inStock && (
                <Badge
                  variant="destructive"
                  className="absolute top-3 right-3 shadow-lg"
                >
                  {t("product.outOfStock")}
                </Badge>
              )}
              {product.inStock && (
                <Badge className="absolute top-3 right-3 bg-green-500 shadow-lg">
                  {t("product.inStock")}
                </Badge>
              )}
            </div>
          </CardHeader>

          <CardContent className="p-5">
            <h3 className="font-semibold text-base md:text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors min-h-[3rem]">
              {productName}
            </h3>
            <div className="flex items-center justify-between">
              <p className="text-2xl md:text-3xl font-bold text-primary">
                ${product.price}
              </p>
              <Badge variant="outline" className="text-xs">
                {product.specifications.material}
              </Badge>
            </div>
          </CardContent>

          <CardFooter className="p-5 pt-0">
            <Button
              className="w-full gap-2 shadow-md hover:shadow-lg transition-all"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              size="lg"
            >
              <ShoppingCart className="h-4 w-4" />
              {t("product.addToCart")}
            </Button>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}
