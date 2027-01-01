export const metadata = {
  title: "Fitness Articles: Fat Loss, Muscle, Nutrition & Recovery",
  description: "Practical fitness guides for New Zealanders: losing fat, building muscle, eating well on a budget, training at home and recovering properly.",
  keywords: [
    'fitness articles New Zealand',
    'workout guides NZ',
    'muscle building articles',
    'weight loss guides',
    'nutrition articles NZ',
    'exercise science',
    'fitness tips New Zealand',
    'strength training guides',
    'bodybuilding articles',
    'health and fitness blog NZ',
    'expert fitness advice',
    'New Zealand fitness content',
    'workout plans articles',
    'fitness motivation',
    'exercise techniques',
    'training strategies',
    'Kiwi fitness blog',
    'NZ health articles',
    'fitness research New Zealand',
    'expert workout advice'
  ],
  openGraph: {
    title: "Fitness Articles | 6Pack NZ",
    description: "Practical fitness guides for New Zealanders: losing fat, building muscle, eating well on a budget, training at home and recovering properly.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=1200&h=630&fit=crop&fm=webp&q=85",
        width: 1200,
        height: 630,
        alt: "6Pack NZ Fitness Articles - Expert Training Guides and Workout Content for New Zealand",
      },
    ],
    url: "https://www.6pack.co.nz/articles/",
    type: "website",
    siteName: "6Pack NZ",
    locale: "en_NZ",
  },
  twitter: {
    card: "summary_large_image",
    site: "@6pack_nz",
    creator: "@6pack_nz",
    title: "Fitness Articles | 6Pack NZ",
    description: "Practical fitness guides for New Zealanders: losing fat, building muscle, eating well on a budget, training at home and recovering properly.",
    images: ["https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=1200&h=630&fit=crop&fm=webp&q=85"],
  },
  alternates: {
    canonical: "https://www.6pack.co.nz/articles/",
  },
}

export default function ArticlesLayout({ children }) {
  return children;
}