// lib/data/categories.ts

export interface Category {
  name: string;
  slug: string;
  label?: string;
  image: string;
  span?: string;
}

export const categories: Category[] = [
  {
    name: "MATCHING SETS", //
    slug: "matching-sets",
    label: "Trending Now",
    image: "/Utility Jacket & Cargo Pants Set black.jpg", //
    span: "md:col-span-2",
  },
  {
    name: "STREETWEAR", //
    slug: "streetwear",
    label: "Best Sellers",
    image: "/Urban Graphic Tee & Trackpants summer fit pure black.jpg", //
    span: "md:col-span-2",
  },
  {
    name: "TRACKSUITS", //
    slug: "tracksuits",
    label: "New Arrivals",
    image: "/Nike Essential Fleece Tracksuit green.jpg", //
    span: "md:col-span-2",
  },
  {
    name: "FOOTWEAR", //
    slug: "footwear",
    label: "Classy Looks",
    image: "/Premium Suede Timberland-Style Boots black.jpg", //
    span: "md:col-span-2",
  },
];

export const heroCategories = categories.slice(0, 5);

export const discoveryChips = [
  { id: 'trending', label: '🔥 Trending', context: 'Trending Styles' },
  { id: 'best-sellers', label: '💯 Best Sellers', context: 'Best Sellers' },
  { id: 'just-dropped', label: '🆕 Just Dropped', context: 'New Arrivals' },
  { id: 'matching-sets', label: '👕 Matching Sets', context: 'Co-ords & Utility Sets' }, //
  { id: 'streetwear', label: '🛹 Streetwear', context: 'Graphic Tees & Fits' }, //
  { id: 'tracksuits', label: '🏃‍♂️ Tracksuits', context: 'Fleece & Floral' }, //
  { id: 'footwear', label: '🥾 Premium Footwear', context: 'Boots & Slides' }, //
  { id: 'formal-wear', label: '👔 Formal Wear', context: 'Smart Casual' }, //
  { id: 'jeans', label: '👖 Jeans', context: 'Patched Denim' }, //
];

export const filterCategories = ['All', 'Matching Sets', 'Streetwear', 'Tracksuits', 'Footwear', 'Formal Wear', 'Jeans']; //

export const searchSuggestions = ['Utility Jacket', 'Timberland Boots', 'Graphic Tee', 'Floral Tracksuit', 'Patched Denim', 'V-Neck Sweater']; //

export const navSearchSuggestions = ['Matching Sets', 'Streetwear', 'Tracksuits', 'Footwear', 'Jeans']; //

export const navLinksData = [
  { label: "Shop All", href: "/shop", baseTextClass: "text-white", hoverTextClass: "hover:text-[#C6FF00]", underlineClass: "bg-[#C6FF00]", isLive: false },
  { label: "New Drops", href: "/shop?category=new-arrivals", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-white", underlineClass: "bg-white", isLive: false },
  { label: "Trending", href: "/shop?category=trending", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-white", underlineClass: "bg-white", isLive: false },
  { label: "Offers", href: "/shop?category=offers", baseTextClass: "text-gray-400", hoverTextClass: "hover:text-[#FF0000]", underlineClass: "bg-[#FF0000]", isLive: true },
];

export const priceRanges = ['Under 2600', '2600 - 3200', 'Over 3200'];

export const filterSizes = ['S', 'M', 'L', 'XL', '30', '32', '34', '36', '40', '41', '42', '43', '44']; //