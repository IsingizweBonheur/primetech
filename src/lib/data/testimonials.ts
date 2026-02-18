export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Jane Cooper",
    role: "Business Owner",
    rating: 5,
    text: "PrimeTech Hub's laptops are amazing for the price. I bought a Grade A EliteBook and it looks and performs like new. The 6-month warranty gave me extra confidence.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
  },
  {
    id: "test-2",
    name: "Darlene Robertson",
    role: "Graphic Designer",
    rating: 5,
    text: "Fantastic products and fast delivery! My Dell Precision workstation handles all my design work perfectly. The tested & verified process really shows in the quality.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
  },
  {
    id: "test-3",
    name: "Jacob Jones",
    role: "Software Developer",
    rating: 4,
    text: "Love PrimeTech Hub's selection! Got a ThinkPad X1 Carbon that's been my daily driver for months. The keyboard is incredible and battery life is outstanding.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  },
  {
    id: "test-4",
    name: "Esther Howard",
    role: "University Student",
    rating: 5,
    text: "As a student on a budget, PrimeTech Hub was a lifesaver. Got a reliable laptop at half the retail price. WhatsApp support was super helpful in choosing the right one.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
  },
  {
    id: "test-5",
    name: "Michael Adjei",
    role: "IT Manager",
    rating: 5,
    text: "We've ordered 15 laptops from PrimeTech Hub for our office. Every single one passed our IT checks. Their testing process is thorough and reliable. Highly recommended for bulk orders.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
  },
  {
    id: "test-6",
    name: "Abigail Mensah",
    role: "Freelance Writer",
    rating: 4,
    text: "The MacBook Air M1 I got from PrimeTech is phenomenal. Battery lasts all day at the coffee shop. The condition grading was accurate — it truly looks brand new.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
  },
];
