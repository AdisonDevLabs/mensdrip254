// lib/data/testimonials.ts

export interface Testimonial {
  id: string | number;
  name: string;
  location?: string;
  rating: number;
  text: string;
  product?: string;
  profile: string;
  date?: string;
  purchased?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Kevin M. – Section 58",
    location: "Section 58",
    rating: 5,
    text: "Hizi patched denim ni moto sana! The quality is top tier and the embroidery is super clean. Fits perfect, and the star hardware gives it that premium look. Definitely copping another pair.",
    product: "Streetwear Patched Denim Jeans",
    profile: "https://picsum.photos/seed/kevin/150/150",
  },
  {
    id: 2,
    name: "Brian K. – Naka",
    location: "Naka",
    rating: 5,
    text: "Tracksuit fiti sana for this weather. Material ni heavy na the fit is exact. Delivery to Naka was smooth and fast. Zile picha ziko kwa site ni exactly what you get.",
    product: "Nike Essential Fleece Tracksuit",
    profile: "https://picsum.photos/seed/brian/150/150",
  },
  {
    id: 3,
    name: "Victor W. – Rongai",
    location: "Rongai",
    rating: 5,
    text: "The Timberland-style suede boots ziko litty! The traction is solid na ziko comfortable mbaya for everyday wear. Wasee wangu wote wananiuliza nilitoa wapi. Absolute value for money.",
    product: "Premium Suede Timberland-Style Boots",
    profile: "https://picsum.photos/seed/victor/150/150",
  },
];

export const productReviews: Testimonial[] = [
  {
    id: 1,
    name: "Stacy N.",
    location: "Kiamunyi",
    rating: 5,
    date: "3 days ago",
    text: "The Chrome Hearts tracksuit looks exactly like the pics. Hardware is solid and the floral print is high quality. I slayed my weekend look effortlessly 💯.",
    purchased: true,
    profile: "https://picsum.photos/seed/stacy/150/150",
  },
  {
    id: 2,
    name: "Dennis O.",
    location: "Milimani",
    rating: 5,
    date: "1 week ago",
    text: "Fit ya summer imeweza. The oversized graphic tee is exactly the vibe I wanted. Trousers ziko comfortable, real value for money, hakuna long story.",
    purchased: true,
    profile: "https://picsum.photos/seed/dennis/150/150",
  },
];

export const reviewAvatars = [
  "https://picsum.photos/seed/user1/100/100",
  "https://picsum.photos/seed/user2/100/100",
  "https://picsum.photos/seed/user3/100/100"
];

export const reviewStats = {
  averageRating: "4.9/5 Average Rating",
  totalCustomers: "1,500+ Happy Customers"
};