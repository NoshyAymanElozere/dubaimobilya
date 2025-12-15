import { Product, Category, CategoryType } from "@/types";

export const categories: Category[] = [
  {
    id: "tv-units",
    name: "TV Units",
    nameKey: "categories.tv-units",
    image:
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Modern and stylish TV units for your living room",
  },
  {
    id: "corner-units",
    name: "Corner Units",
    nameKey: "categories.corner-units",
    image:
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Space-saving corner furniture solutions",
  },
  {
    id: "book-sets",
    name: "Book Sets",
    nameKey: "categories.book-sets",
    image:
      "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Elegant bookshelves and storage solutions",
  },
  {
    id: "dining-rooms",
    name: "Dining Rooms",
    nameKey: "categories.dining-rooms",
    image:
      "https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Complete dining room furniture sets",
  },
  {
    id: "bedrooms",
    name: "Bedrooms",
    nameKey: "categories.bedrooms",
    image:
      "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Comfortable and stylish bedroom furniture",
  },
  {
    id: "wedding-packages",
    name: "Wedding Packages",
    nameKey: "categories.wedding-packages",
    image:
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Complete furniture packages for newlyweds",
  },
];

// Generate mock products for each category
const generateProducts = (category: CategoryType, count: number): Product[] => {
  const baseProducts: Record<CategoryType, Partial<Product>[]> = {
    "tv-units": [
      {
        name: "Modern TV Stand",
        nameAr: "حامل تلفزيون عصري",
        nameTr: "Modern TV Standı",
        description: "Sleek and modern TV stand with storage compartments",
        descriptionAr: "حامل تلفزيون أنيق وعصري مع أماكن تخزين",
        descriptionTr: "Zarif ve modern depolama bölmeli TV standı",
        specifications: {
          dimensions: "180cm x 45cm x 55cm",
          material: "MDF with veneer finish",
          color: "Walnut",
        },
      },
      {
        name: "Floating TV Unit",
        nameAr: "وحدة تلفزيون معلقة",
        nameTr: "Asma TV Ünitesi",
        description: "Wall-mounted floating TV unit for contemporary spaces",
        descriptionAr: "وحدة تلفزيون معلقة على الحائط للمساحات المعاصرة",
        descriptionTr: "Çağdaş alanlar için duvara monte yüzen TV ünitesi",
        specifications: {
          dimensions: "200cm x 40cm x 35cm",
          material: "Lacquered MDF",
          color: "White Gloss",
        },
      },
    ],
    "corner-units": [
      {
        name: "Corner Display Cabinet",
        nameAr: "خزانة عرض زاوية",
        nameTr: "Köşe Vitrin Dolabı",
        description: "Elegant corner cabinet with glass shelves",
        descriptionAr: "خزانة زاوية أنيقة مع أرفف زجاجية",
        descriptionTr: "Cam raflı zarif köşe dolabı",
        specifications: {
          dimensions: "80cm x 80cm x 180cm",
          material: "Solid wood with glass",
          color: "Oak",
        },
      },
    ],
    "book-sets": [
      {
        name: "Modern Bookshelf",
        nameAr: "رف كتب عصري",
        nameTr: "Modern Kitaplık",
        description: "Multi-tier bookshelf with contemporary design",
        descriptionAr: "رف كتب متعدد المستويات بتصميم معاصر",
        descriptionTr: "Çağdaş tasarımlı çok katmanlı kitaplık",
        specifications: {
          dimensions: "120cm x 35cm x 200cm",
          material: "Engineered wood",
          color: "Black",
        },
      },
    ],
    "dining-rooms": [
      {
        name: "Dining Table Set",
        nameAr: "طقم طاولة طعام",
        nameTr: "Yemek Masası Takımı",
        description: "Complete dining set with 6 chairs",
        descriptionAr: "طقم طعام كامل مع 6 كراسي",
        descriptionTr: "6 sandalyeli komple yemek takımı",
        specifications: {
          dimensions: "180cm x 90cm x 75cm",
          material: "Solid wood",
          color: "Natural oak",
        },
      },
    ],
    bedrooms: [
      {
        name: "Bedroom Set",
        nameAr: "طقم غرفة نوم",
        nameTr: "Yatak Odası Takımı",
        description: "Complete bedroom set with bed, wardrobe, and nightstands",
        descriptionAr: "طقم غرفة نوم كامل مع سرير وخزانة وطاولات جانبية",
        descriptionTr: "Yatak, dolap ve komodinli komple yatak odası takımı",
        specifications: {
          dimensions: "Queen Size",
          material: "Solid wood and MDF",
          color: "Espresso",
        },
      },
    ],
    "wedding-packages": [
      {
        name: "Complete Wedding Package",
        nameAr: "حزمة زفاف كاملة",
        nameTr: "Komple Düğün Paketi",
        description: "Full furniture package for newlyweds",
        descriptionAr: "حزمة أثاث كاملة للمتزوجين الجدد",
        descriptionTr: "Yeni evliler için tam mobilya paketi",
        specifications: {
          dimensions: "Complete set",
          material: "Mixed materials",
          color: "Various",
        },
      },
    ],
  };

  const products: Product[] = [];
  const baseList = baseProducts[category];

  for (let i = 0; i < count; i++) {
    const base = baseList[i % baseList.length];
    const productNum = i + 1;

    products.push({
      id: `${category}-${productNum}`,
      name: `${base.name} ${productNum > baseList.length ? productNum : ""}`,
      nameAr: `${base.nameAr} ${
        productNum > baseList.length ? productNum : ""
      }`,
      nameTr: `${base.nameTr} ${
        productNum > baseList.length ? productNum : ""
      }`,
      description: base.description!,
      descriptionAr: base.descriptionAr!,
      descriptionTr: base.descriptionTr!,
      price: Math.floor(Math.random() * 2000) + 500,
      category,
      images: [
        `https://images.pexels.com/photos/${1350789 + i * 100}/pexels-photo-${
          1350789 + i * 100
        }.jpeg?auto=compress&cs=tinysrgb&w=800`,
        `https://images.pexels.com/photos/${1643383 + i * 100}/pexels-photo-${
          1643383 + i * 100
        }.jpeg?auto=compress&cs=tinysrgb&w=800`,
        `https://images.pexels.com/photos/${1457842 + i * 100}/pexels-photo-${
          1457842 + i * 100
        }.jpeg?auto=compress&cs=tinysrgb&w=800`,
      ],
      specifications: base.specifications!,
      inStock: Math.random() > 0.2,
    });
  }

  return products;
};

// Generate products for all categories
export const products: Product[] = [
  ...generateProducts("tv-units", 8),
  ...generateProducts("corner-units", 6),
  ...generateProducts("book-sets", 7),
  ...generateProducts("dining-rooms", 6),
  ...generateProducts("bedrooms", 8),
  ...generateProducts("wedding-packages", 5),
];

export const getProductsByCategory = (category: CategoryType): Product[] => {
  return products.filter((p) => p.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};
