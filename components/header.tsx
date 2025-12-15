"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { CartSheet } from "./cart-sheet";
import { LanguageSwitcher } from "./language-switcher";
import { motion, AnimatePresence } from "framer-motion";
import { Store, Menu, X, Package } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-sm"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
              <Store className="h-8 w-8 text-primary relative z-10" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Elite Furniture
              </span>
              <p className="text-xs text-muted-foreground">
                Premium Collection
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href={`/${locale}`}
              className="px-4 py-2 text-sm font-medium rounded-lg transition-all hover:bg-accent hover:text-accent-foreground"
            >
              {t("nav.home")}
            </Link>
            <Link
              href={`/${locale}/products`}
              className="px-4 py-2 text-sm font-medium rounded-lg transition-all hover:bg-accent hover:text-accent-foreground flex items-center gap-2"
            >
              <Package className="h-4 w-4" />
              {t("nav.allProducts")}
            </Link>
            <Link
              href={`/${locale}/categories`}
              className="px-4 py-2 text-sm font-medium rounded-lg transition-all hover:bg-accent hover:text-accent-foreground"
            >
              {t("nav.categories")}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <CartSheet />
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t bg-background/95 backdrop-blur-xl"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-3">
              <Link
                href={`/${locale}`}
                className="px-4 py-3 text-sm font-medium rounded-lg transition-all hover:bg-accent hover:text-accent-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("nav.home")}
              </Link>
              <Link
                href={`/${locale}/products`}
                className="px-4 py-3 text-sm font-medium rounded-lg transition-all hover:bg-accent hover:text-accent-foreground flex items-center gap-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Package className="h-4 w-4" />
                {t("nav.allProducts")}
              </Link>
              <Link
                href={`/${locale}/categories`}
                className="px-4 py-3 text-sm font-medium rounded-lg transition-all hover:bg-accent hover:text-accent-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t("nav.categories")}
              </Link>
              <div className="pt-3 border-t sm:hidden">
                <LanguageSwitcher />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
