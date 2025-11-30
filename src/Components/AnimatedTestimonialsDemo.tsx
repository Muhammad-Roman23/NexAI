// src/components/AnimatedTestimonialsDemo.tsx
import { AnimatedTestimonials } from "../Components/ui/AnimatedTestimonials";

export function AnimatedTestimonialsDemo() {
  const testimonials = [
    {
      quote:
        "The attention to detail and innovative features have completely transformed our workflow. This is exactly what we've been looking for.",
      name: "Sarah Chen",
      designation: "Product Manager",
      company: "TechFlow",
      src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop",
      rating: 5,
      twitter: "https://twitter.com/sarahchen",
      linkedin: "https://linkedin.com/in/sarahchen",
      date: "March 2025",
    },
    {
      quote:
        "Implementation was seamless and the results exceeded our expectations. The platform's flexibility is remarkable.",
      name: "Michael Rodriguez",
      designation: "CTO",
      company: "InnovateSphere",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop",
      rating: 5,
      twitter: "https://twitter.com/mikerodz",
      linkedin: "https://linkedin.com/in/michaelrodriguez",
      date: "February 2025",
    },
    {
      quote:
        "This solution has significantly improved our team's productivity. The intuitive interface makes complex tasks simple.",
      name: "Emily Watson",
      designation: "Operations Director",
      company: "CloudScale",
      src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop",
      rating: 5,
      twitter: "https://twitter.com/emilywatson",
      date: "January 2025",
    },
    {
      quote:
        "Outstanding support and robust features. It's rare to find a product that delivers on all its promises.",
      name: "James Kim",
      designation: "Engineering Lead",
      company: "DataPro",
      src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop",
      rating: 5,
      linkedin: "https://linkedin.com/in/jameskim",
      date: "December 2024",
    },
    {
      quote:
        "The scalability and performance have been game-changing for our organization. Highly recommend to any growing business.",
      name: "Lisa Thompson",
      designation: "VP of Technology",
      company: "FutureNet",
      src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop",
      rating: 5,
      twitter: "https://twitter.com/lisathompson",
      linkedin: "https://linkedin.com/in/lisathompson",
      date: "November 2024",
    },
  ];

  return <AnimatedTestimonials testimonials={testimonials} autoplay={true} />;
}