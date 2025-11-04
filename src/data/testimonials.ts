export interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  highlight?: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "David Oluwaseun",
    role: "Founder & CEO",
    company: "SolarCode",
    avatar: "/avatars/david.jpg",
    quote: "SolarCode transformed how we build software. From concept to deployment in hours, not weeks.",
    highlight: "hours, not weeks",
  },
  {
    name: "Sarah Adebayo",
    role: "Full-Stack Developer",
    company: "TechFlow Solutions",
    avatar: "/avatars/sarah.jpg",
    quote: "The AI collaboration features are incredible. Real-time code generation with team members is a game-changer.",
    highlight: "game-changer",
  },
  {
    name: "Michael Johnson",
    role: "Startup Founder",
    company: "InnovateHub",
    avatar: "/avatars/michael.jpg",
    quote: "We launched our MVP in 2 days using SolarCode. The UI/UX generation saved us thousands in design costs.",
    highlight: "2 days",
  },
];