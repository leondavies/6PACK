export const metadata = {
  title: "Body Fat Calculator NZ: Free Body Fat Percentage",
  description: "Free body fat percentage calculator. All you need is a tape measure. See your category and how close you are to visible abs.",
  keywords: "body fat calculator, body fat percentage calculator, Navy method, body composition, lean mass calculator, fitness tracking New Zealand",
  openGraph: {
    title: "Free Body Fat Calculator | Body Fat Percentage Calculator New Zealand",
    description: "Calculate your body fat percentage with our free, accurate Navy method calculator. Track your body composition and health with personalized recommendations.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=630&fit=crop&fm=webp&q=85",
        width: 1200,
        height: 630,
        alt: "Body Fat Calculator",
      },
    ],
    url: "https://www.6pack.co.nz/calculators/body-fat/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Body Fat Calculator | Body Fat Percentage Calculator New Zealand",
    description: "Calculate your body fat percentage with our free, accurate Navy method calculator. Track your body composition and health.",
    images: ["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&h=630&fit=crop&fm=webp&q=85"],
  },
  alternates: {
    canonical: "https://www.6pack.co.nz/calculators/body-fat/",
  },
}

export default function BodyFatLayout({ children }) {
  return children;
}