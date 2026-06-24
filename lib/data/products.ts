// lib/data/products.ts

export interface Product { //[cite: 1]
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  rating: number;
  reviews: number;
  sizes: string[];
  colors: string[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isFlashDeal?: boolean;
  description: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Blue Utility Jacket & Cargo Pants Set",
    price: 3500,
    originalPrice: 4200,
    image: "/Utility Jacket & Cargo Pants Set black.jpg",
    images: ["/Utility Jacket & Cargo Pants Set black.jpg", "/Utility Jacket & Cargo Pants Set blue.jpg", "/Utility Jacket & Cargo Pants Set cream.jpg", "/Utility Jacket & Cargo Pants Set forest green.jpg"],
    category: "Matching Sets",
    rating: 4.8,
    reviews: 12,
    sizes: ["M", "L", "XL"],
    colors: ["Blue", "Cream", "Forest Green", "Black"],
    isNewArrival: true,
    isBestSeller: true,
    isFlashDeal: false,
    description: "Matching utility jacket and cargo pants set. Features silver hardware, functional pocketing, and a relaxed street-ready fit."
  },
  {
    id: "p2",
    name: "Premium Suede Timberland-Style Boots",
    price: 4500,
    originalPrice: 5500,
    image: "/Premium Suede Timberland-Style Boots black.jpg",
    images: ["/Premium Suede Timberland-Style Boots tan.jpg", "/Premium Suede Timberland-Style Boots black.jpg", "/Premium Suede Timberland-Style Boots grey.jpg", "/Premium Suede Timberland-Style Boots blue.jpg", "/Premium Suede Timberland-Style Boots burgundy.jpg", "/Premium Suede Timberland-Style Boots white.jpg"],
    category: "Footwear",
    rating: 4.9,
    reviews: 45,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Tan", "Black", "Grey", "Blue", "Burgundy", "White"],
    isNewArrival: false,
    isBestSeller: true,
    isFlashDeal: false,
    description: "Classic rugged boots featuring a premium suede finish, padded leather collars, and durable thick rubber soles built for urban wear."
  },
  {
    id: "p3",
    name: "Nike Essential Fleece Tracksuit",
    price: 4000,
    originalPrice: 4800,
    image: "/Nike Essential Fleece Tracksuit green.jpg",
    images: ["/Nike Essential Fleece Tracksuit green.jpg", "/Nike Essential Fleece Tracksuit burgundy.jpg", "/Nike Essential Fleece Tracksuit black.jpg", "/Nike Essential Fleece Tracksuit blue.jpg"],
    category: "Tracksuits",
    rating: 4.7,
    reviews: 30,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Green", "Burgundy", "Black", "Blue"],
    isNewArrival: true,
    isBestSeller: true,
    isFlashDeal: false,
    description: "Cozy Nike fleece pullover hoodie and matching sweatpants. Features a minimalist swoosh logo and premium cotton-blend fabric for everyday comfort."
  },
  {
    id: "p4",
    name: "Playing Cards Pattern Co-ord Set",
    price: 2500,
    originalPrice: 3000,
    image: "/Playing Cards Pattern Co-ord Set brown.jpg",
    images: ["/Playing Cards Pattern Co-ord Set brown.jpg", "/Playing Cards Pattern Co-ord Set red.jpg", "/Playing Cards Pattern Co-ord Set white.jpg", "/Playing Cards Pattern Co-ord Set pure white.jpg", "/Playing Cards Pattern Co-ord Set blue.jpg"],
    category: "Matching Sets",
    rating: 4.5,
    reviews: 18,
    sizes: ["M", "L", "XL"],
    colors: ["Brown", "Red", "White", "Pure White", "Blue"],
    isNewArrival: true,
    isBestSeller: false,
    isFlashDeal: true,
    description: "Eye-catching short-sleeve shirt and shorts matching set featuring an all-over playing card suits pattern. Lightweight and perfect for casual outings."
  },
  {
    id: "p5",
    name: "Monochrome Denim Trucker & Jeans Set",
    price: 5000,
    originalPrice: 6000,
    image: "/Monochrome Denim Trucker & Jeans Set beige.jpg",
    images: ["/Monochrome Denim Trucker & Jeans Set beige.jpg", "/Monochrome Denim Trucker & Jeans Set black.jpg", "/Monochrome Denim Trucker & Jeans Set blue.jpg", "/Monochrome Denim Trucker & Jeans Set green.jpg"],
    category: "Matching Sets",
    rating: 4.8,
    reviews: 25,
    sizes: ["M", "L", "XL"],
    colors: ["Beige", "Black", "Light Blue", "Olive Green"],
    isNewArrival: true,
    isBestSeller: false,
    isFlashDeal: false,
    description: "Structured monochrome outfit complete with a denim trucker jacket, matching straight-leg jeans, and a coordinating turtleneck sweater."
  },
  {
    id: "p6",
    name: "Chrome Hearts Floral Tracksuit",
    price: 5500,
    originalPrice: 6500,
    image: "/Chrome Hearts Floral Tracksuit red.jpg",
    images: ["/Chrome Hearts Floral Tracksuit red.jpg", "/Chrome Hearts Floral Tracksuit cream.jpg", "/Chrome Hearts Floral Tracksuit blue.jpg"],
    category: "Tracksuits",
    rating: 4.9,
    reviews: 40,
    sizes: ["M", "L", "XL"],
    colors: ["Red", "Cream", "Blue"],
    isNewArrival: false,
    isBestSeller: true,
    isFlashDeal: true,
    description: "Statement zip-up hoodie and sweatpants adorned with a signature floral cross pattern. Features premium hardware and heavy-weight fabric."
  },
  {
    id: "p7",
    name: "Smart Casual Dress Shirt & Trousers",
    price: 3800,
    originalPrice: 4500,
    image: "/Smart Casual Dress Shirt & Trousers burgundy.jpg",
    images: ["/Smart Casual Dress Shirt & Trousers burgundy.jpg", "/Smart Casual Dress Shirt & Trousers white.jpg", "/Smart Casual Dress Shirt & Trousers navy-blue.jpg", "/Smart Casual Dress Shirt & Trousers.jpg", "/Smart Casual Dress Shirt & Trousers1.jpg"],
    category: "Formal Wear",
    rating: 4.8,
    reviews: 22,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Burgundy", "White", "Navy Blue"],
    isNewArrival: true,
    isBestSeller: true,
    isFlashDeal: false,
    description: "Sharp and sophisticated smart casual look featuring a tailored button-down shirt paired with slim-fit dress trousers and coordinating loafers."
  },
  {
    id: "p8",
    name: "Vintage Two-Tone Bowling Shirt Set",
    price: 3200,
    originalPrice: 3800,
    image: "/Vintage Two-Tone Bowling Shirt Set khaki.jpg",
    images: ["/Vintage Two-Tone Bowling Shirt Set khaki.jpg", "/Vintage Two-Tone Bowling Shirt Set white.jpg", "/Vintage Two-Tone Bowling Shirt Set green.jpg"],
    category: "Matching Sets",
    rating: 4.6,
    reviews: 15,
    sizes: ["M", "L", "XL"],
    colors: ["Khaki", "White", "Dark Green"],
    isNewArrival: true,
    isBestSeller: false,
    isFlashDeal: false,
    description: "Retro-inspired matching set with a short-sleeve camp collar shirt featuring a bold center stripe, paired with relaxed-fit trousers."
  },
  {
    id: "p9",
    name: "Preppy V-Neck Knit Sweater Outfit",
    price: 3600,
    originalPrice: 4200,
    image: "/Preppy V-Neck Knit Sweater Outfit cream.jpg",
    images: ["/Preppy V-Neck Knit Sweater Outfit cream.jpg", "/Preppy V-Neck Knit Sweater Outfit pink.jpg", "/Preppy V-Neck Knit Sweater Outfit burgundy.jpg", "/Preppy V-Neck Knit Sweater Outfit burgundy1.jpg", "/Preppy V-Neck Knit Sweater Outfit cream1.jpg", "/Preppy V-Neck Knit Sweater Outfit pink 1.jpg"],
    category: "Matching Sets",
    rating: 4.7,
    reviews: 19,
    sizes: ["M", "L", "XL"],
    colors: ["Cream", "Pink", "Burgundy"],
    isNewArrival: true,
    isBestSeller: false,
    isFlashDeal: false,
    description: "Polished preppy ensemble featuring a deep V-neck knit sweater or vest layered over a crisp collared shirt, paired with tailored trousers."
  },
  {
    id: "p10",
    name: "Streetwear Patched Denim Jeans",
    price: 2800,
    originalPrice: 3500,
    image: "/Streetwear Patched Denim Jeans black.jpg",
    images: ["/Streetwear Patched Denim Jeans black.jpg", "/Streetwear Patched Denim Jeans blue.jpg", "/Streetwear Patched Denim Jeans beige.jpg", "/Streetwear Patched Denim Jeans blue.jpg"],
    category: "Jeans",
    rating: 4.8,
    reviews: 31,
    sizes: ["30", "32", "34", "36"],
    colors: ["Black", "Blue", "Beige", "Grey"],
    isNewArrival: false,
    isBestSeller: true,
    isFlashDeal: true,
    description: "Distressed straight-leg denim jeans customized with heavy embroidery, star hardware, and bold gothic-style lettering patches."
  },
  {
    id: "p11",
    name: "Floral Resort Shirt & Trousers Set",
    price: 3300,
    originalPrice: 3900,
    image: "/Floral Resort Shirt & Trousers Set brown.jpg",
    images: ["/Floral Resort Shirt & Trousers Set brown.jpg", "/Floral Resort Shirt & Trousers Set white-orange.jpg", "/Floral Resort Shirt & Trousers Set white-blue.jpg"],
    category: "Matching Sets",
    rating: 4.6,
    reviews: 14,
    sizes: ["M", "L", "XL"],
    colors: ["Brown Floral", "White/Orange Floral", "Black/White Floral"],
    isNewArrival: true,
    isBestSeller: false,
    isFlashDeal: false,
    description: "Breezy short-sleeve resort shirt with an all-over floral print, perfectly matched with tailored slim trousers and two-tone loafers for a clean summer aesthetic."
  },
  {
    id: "p12",
    name: "Designer Graphic Tee & Patched Jeans Combo",
    price: 4200,
    originalPrice: 5000,
    image: "/Designer Graphic Tee & Patched Jeans Combo black-chrome.jpg",
    images: ["/Designer Graphic Tee & Patched Jeans Combo black-chrome.jpg", "/Designer Graphic Tee & Patched Jeans Combo white-rhinestone.jpg", "/Designer Graphic Tee & Patched Jeans Combo red retro.jpg"],
    category: "Streetwear",
    rating: 4.9,
    reviews: 27,
    sizes: ["M", "L", "XL"],
    colors: ["Black Chrome", "White Rhinestone", "Red Retro"],
    isNewArrival: false,
    isBestSeller: true,
    isFlashDeal: false,
    description: "High-end streetwear fit featuring premium graphic t-shirts paired with heavily detailed, distressed, and patched straight-leg denim."
  },
  {
    id: "p13",
    name: "Urban Graphic Tee & Trackpants Summer Fit",
    price: 3000,
    originalPrice: 3600,
    image: "/Urban Graphic Tee & Trackpants summer fit pure black.jpg",
    images: ["/Urban Graphic Tee & Trackpants summer fit pure black.jpg", "/Urban Graphic Tee & Trackpants summer fit black.jpg", "/Urban Graphic Tee & Trackpants Summer Fit orange-supreme.jpg", "/Urban Graphic Tee & Trackpants Summer Fit green-planet.jpg", "/1000689620.jpg", "/Urban Graphic Tee & Trackpants Summer Fit black-white.jpg", "/Urban Graphic Tee & Trackpants Summer Fit white-blue.jpg"],
    category: "Streetwear",
    rating: 4.7,
    reviews: 35,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pure Black", "Black Bandana", "Orange Supreme", "Green Planet", "White Nike Bone", "White Blue"],
    isNewArrival: true,
    isBestSeller: true,
    isFlashDeal: true,
    description: "The ultimate casual summer combo. Oversized graphic and statement tees paired with relaxed track pants or denim, styled perfectly with premium slides and crossbody bags."
  },
  {
    id: "p14",
    name: "Nike Sportswear Essential Hoodie Set",
    price: 4500,
    originalPrice: 5200,
    image: "/Nike Sportswear Essential Hoodie Set forest-green.webp",
    images: ["/Nike Sportswear Essential Hoodie Set forest-green.webp", "/Nike Sportswear Essential Hoodie Set grey.webp", "/Nike Sportswear Essential Hoodie Set blue.webp"],
    category: "Tracksuits",
    rating: 4.8,
    reviews: 52,
    sizes: ["M", "L", "XL"],
    colors: ["Forest Green", "Heather Grey", "Navy Blue"],
    isNewArrival: true,
    isBestSeller: true,
    isFlashDeal: false,
    description: "Clean, everyday essential Nike pullover hoodie paired with matching relaxed sweatpants. Comes with tonal drawstrings and a minimalistic embroidered logo."
  }
];

export const getBestSellers = () => products.filter((p) => p.isBestSeller); //[cite: 1]
export const getNewArrivals = () => products.filter((p) => p.isNewArrival); //[cite: 1]
export const getFlashDeals = () => products.filter((p) => p.isFlashDeal); //[cite: 1]
export const getProductById = (id: string) => products.find((p) => p.id === id); //[cite: 1]

export const colorMap: Record<string, string> = { //[cite: 1]
  'Black': '#000000',
  'White': '#ffffff',
  'Creme White': '#fdfaf2',
  'Red': '#ff0000',
  'Pink': '#ff1493',
  'Purple': '#800080',
  'Blue': '#0000ff',
  'Navy Blue': '#000080',
  'Navy': '#000080',
  'Orange': '#ff4500',
  'Gold': '#ffd700',
  'Silver': '#c0c0c0',
  'Burgundy': '#800020',
  'Grey': '#808080',
  'Cream': '#fffdd0',
  'Tan': '#d2b48c',
  'Forest Green': '#228B22',
  'Dark Green': '#013220',
  'Olive Green': '#556b2f',
  'Beige': '#f5f5dc',
  'Light Blue': '#add8e6',
  'Khaki': '#c3b091',
  'Brown': '#a52a2a'
};

export const sizeGuideData = [ //[cite: 1]
  // Kids Sizes
  {eu: 21, uk: 4.5, us: 5.5, cm: 13.0},
  {eu: 25, uk: 7.5, us: 8.5, cm: 15.5},
  {eu: 26, uk: 8.5, us: 9.5, cm: 16.0},
  {eu: 30, uk: 11.5, us: 12.5, cm: 18.5},
  {eu: 32, uk: 13, us: 1, cm: 20.0},
  {eu: 36, uk: 3.5, us: 4.5, cm: 22.5},
  // Adult Sizes
  {eu: 37, uk: 4, us: 5, cm: 23.0},
  {eu: 38, uk: 5, us: 6, cm: 24.0},
  {eu: 39, uk: 5.5, us: 6.5, cm: 24.5},
  {eu: 40, uk: 6, us: 7, cm: 25.0},
  {eu: 41, uk: 7, us: 8, cm: 26.0},
  {eu: 42, uk: 8, us: 9, cm: 27.0},
  {eu: 43, uk: 9, us: 10, cm: 28.0},
  {eu: 44, uk: 10, us: 11, cm: 29.0}
];