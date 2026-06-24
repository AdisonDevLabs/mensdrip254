// lib/data/brand.ts
import { Truck, MessageCircle, Star, Sparkles, Tag, CheckCircle, ShieldCheck } from 'lucide-react';

export const brand = {
  name: "Mensdrip",
  shortName: "Mensdrip",
  logo: "/mensdrip-logo.jpeg",
  tagline: "The Ultimate Men's Fashion Hub 🔥",
  description:
    "Premium men's boutique located in Nakuru. Specializing in high-end streetwear, matching sets, fleece tracksuits, patched denim, and premium footwear like suede boots and classic sneakers.",
  location: "Kenyatta Avenue, Nakuru, Kenya",
  seo: {
    title: "Mensdrip | Premium Men's Streetwear & Fashion in Nakuru",
    description: "Shop the latest men's streetwear, matching sets, tracksuits, patched denim, and premium footwear. Visit our physical store on Kenyatta Avenue, Nakuru, or order via WhatsApp.",
  },

  hero: {
    badge: "157K+ Followers on TikTok ⚡",
    headlineTop: "ELEVATE",
    headlineHighlight: "YOUR DRIP",
    backgroundImage: "/Playing Cards Pattern Co-ord Set pure white.jpg", 
    ctaPrimary: "Order on WhatsApp",
    ctaSecondary: "Shop Collection",
  },

  sections: {
    featured: {
      title: "Featured Fits",
      subtitle: "Find your perfect look. Browse through our heavy-duty tracksuits, sleek matching co-ords, and statement streetwear."
    },
    flashDeals: {
      badge: "Live Offers",
      title: "Flash Deals",
      subtitle: "Cop customer favorites like our Patched Denim and Co-ord Sets at unbeatable prices before stocks run out.",
      cta: "View All Deals"
    },
    newArrivals: {
      badge: "Just Dropped",
      title: "Latest Styles",
      subtitle: "Fresh items added weekly directly from our TikTok catalog — stay ahead of the trend.",
      cta: "View All Arrivals",
      trendingBadgePrefix: "Trending in" 
    },
    bestSellers: {
      badge: "Customer Favorites",
      title: "BEST SELLERS",
      subtitle: "Highly reviewed and loved by style enthusiasts in Nakuru and across Kenya.",
      cta: "View All Favorites"
    },
    whyUs: {
      badge: "Trust & Reliability",
      titleTop: "WHY SHOP WITH",
      subtitle: "We offer top-tier design curation, exact sizing guidance, and an easy localized boutique shopping experience."
    },
    reviews: {
      badge: "Real Feedback from TikTok & WhatsApp",
      titleTop: "WHAT OUR",
      titleBottom: "CUSTOMERS SAY"
    },
    whatsappCta: {
      badge: "We Are Active",
      titleTop: "LOCK IN",
      titleBottom: "YOUR FIT",
      subtitle: "Chat with us directly on WhatsApp to secure your size and confirm store pickup or countrywide delivery details."
    }
  },

  whatsappNumber: "254103533346",
  whatsappMessage: {
    general:
      "Niaje Mensdrip,\n\nI would like to place an order.\n\nItem Screenshot/Name:\n\nSize:\nPreferred Colour:\n\nDelivery/Pickup Location:\n\nPlease confirm availability. Shukran!",
  },
  socialLinks: {
    instagram: "https://instagram.com/mensdrip", // Update if you have the exact IG
    facebook: "https://facebook.com/mensdrip",   // Update if you have the exact FB
    tiktok: "https://tiktok.com/@mensdrip254official4",
  },
  deliveryInfo: {
    standard: "Countrywide delivery via safe courier services (G4S/Fargo/Wells Fargo)",
    nakuru: "Store pickup available at Kenyatta Avenue, Nakuru",
  },
  trustStatements: [
    "157K+ TikTok Community",
    "1.1M+ TikTok Likes",
    "Premium Quality Guaranteed",
    "Easy WhatsApp Ordering",
  ],
  features: [
    {
      title: "Streetwear & Sets",
      description: "Carefully selected tracksuits, co-ords, and streetwear fits that prioritize exquisite detailing, quality fabrics, and daily comfort."
    },
    {
      title: "Premium Footwear",
      description: "From rugged Timberland-style suede boots to sleek loafers and chunky sneakers, we have options to elevate any look."
    },
    {
      title: "Locally Trusted Boutique",
      description: "Ditch the online guesswork—visit our physical retail location directly at Kenyatta Avenue in Nakuru."
    },
    {
      title: "Instant WhatsApp Support",
      description: "No complex checkout flows—just forward a screenshot of the fit you spotted on TikTok to lock it down."
    }
  ],
  whatsappTrustSignals: [
    "Replies within minutes",
    "Secure payment on confirmation",
    "Fast parcel delivery across Kenya",
    "Verified Nakuru Fashion Hub"
  ],
  whatsappMockChat: [
    {
      sender: "user",
      text: `Niaje Mensdrip!

I'd like to order:

• Chrome Hearts Floral Tracksuit
Size: L
Colour: Red

Pickup: Kenyatta Avenue

Subtotal: KSh 5,500

Iko available for pickup today?`,
      time: "02:14 PM"
    },
    {
      sender: "brand",
      text: `Niaje! Yes, the Chrome Hearts Tracksuit in Size L iko fully stocked at our Kenyatta Ave store. 

We can hold it for you. Unaweza lipa via cash or M-Pesa ukifika. Karibu sana! 🔥`,
      time: "02:16 PM"
    }
  ],
  salesCallout: "Elevate Your Drip 🔥",
  
  featuredImages: [
    "/1000689662.jpg",
    "/1000689671.jpg",
    "/1000689649.jpg",
    "/1000689640.jpg",
    "/1000689618.jpg",
    "/1000689636.jpg",
    "/1000689625.jpg",
    "/1000689644.jpg"
  ]
};

export const announcementMessages = [
  { text: "Visit Us on Kenyatta Avenue, Nakuru", icon: Star },
  { text: "Order Easily Via WhatsApp (0103533346)", icon: MessageCircle },
  { text: "157K+ Followers on TikTok", icon: Sparkles },
  { text: "Premium Matching Sets & Streetwear Available", icon: Tag },
  { text: "Reliable Shipping Countrywide", icon: Truck },
];

export const cartTrustFeatures = [
  { text: "Countrywide Shipping / Store Pickup", icon: Truck },
  { text: "Premium Curation Selection", icon: CheckCircle },
  { text: "Secure Direct Checkout Support", icon: ShieldCheck },
  { text: "WhatsApp Store Management", icon: MessageCircle },
];

export const footerQuickShopLinks = [
  { label: "Streetwear & Graphic Tees", href: "/shop?category=streetwear" },
  { label: "Matching Co-ords", href: "/shop?category=matching-sets" },
  { label: "Fleece Tracksuits", href: "/shop?category=tracksuits" },
  { label: "Premium Footwear", href: "/shop?category=footwear" },
  { label: "Patched Denim Jeans", href: "/shop?category=jeans" },
];

export const footerSupportLinks = [
  { label: "How to Order", href: "/how-to-order" },
  { label: "Delivery Info", href: "/delivery" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "FAQ", href: "/faq" },
];