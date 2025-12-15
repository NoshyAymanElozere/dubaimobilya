"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import {
  Store,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Youtube,
} from "lucide-react";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href={`/${locale}`} className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                <Store className="h-10 w-10 text-primary relative z-10" />
              </div>
              <div>
                <span className="font-bold text-2xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Elite Furniture
                </span>
                <p className="text-xs text-gray-400">Premium Collection</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary/20 flex items-center justify-center transition-all hover:scale-110"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary/20 flex items-center justify-center transition-all hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary/20 flex items-center justify-center transition-all hover:scale-110"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary/20 flex items-center justify-center transition-all hover:scale-110"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">{t("footer.quickLinks")}</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href={`/${locale}`}
                  className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/products`}
                  className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  {t("nav.allProducts")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/categories`}
                  className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  {t("nav.categories")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-lg mb-6">{t("footer.categories")}</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href={`/${locale}/category/tv-units`}
                  className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  {t("categories.tv-units")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/category/bedrooms`}
                  className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  {t("categories.bedrooms")}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/category/dining-rooms`}
                  className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 bg-primary rounded-full" />
                  {t("categories.dining-rooms")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">{t("footer.contact")}</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+905457104119"
                  className="text-gray-400 hover:text-primary transition-colors flex items-center gap-3"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span dir="ltr">+90 545 710 41 19</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@elitefurniture.com"
                  className="text-gray-400 hover:text-primary transition-colors flex items-center gap-3"
                >
                  <Mail className="w-5 h-5 text-primary" />
                  info@elitefurniture.com
                </a>
              </li>
              <li>
                <div className="text-gray-400 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <span>Turkey, Istanbul</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Elite Furniture. {t("footer.rights")}
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link
              href={`/${locale}/privacy`}
              className="hover:text-primary transition-colors"
            >
              {t("footer.privacy")}
            </Link>
            <Link
              href={`/${locale}/terms`}
              className="hover:text-primary transition-colors"
            >
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
