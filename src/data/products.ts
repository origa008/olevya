export type ProductBadge = 'New' | 'Best Seller'

export type Product = {
  id: string
  slug: string
  name: string
  price: number
  image: string
  badge?: ProductBadge
  shortDescription: string
  description: string
  ingredients: string
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'velvet-dew-daily-lotion',
    name: 'Velvet Dew Daily Lotion',
    price: 42,
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=640&q=80',
    badge: 'New',
    shortDescription: 'Fast-absorbing hydration with shea and jojoba.',
    description:
      'A featherlight daily lotion that melts into skin. Formulated for all-day softness without residue.',
    ingredients: 'Water, Shea Butter, Jojoba Oil, Glycerin, Vitamin E, Fragrance (allergen-free blend).',
  },
  {
    id: '2',
    slug: 'moonlit-calm-restorative',
    name: 'Moonlit Calm Restorative',
    price: 48,
    image:
      'https://images.unsplash.com/photo-1571875257727-256c39da42cd?w=640&q=80',
    badge: 'Best Seller',
    shortDescription: 'Evening ritual blend to calm dry, stressed skin.',
    description:
      'Richer texture for night-time repair. Chamomile and oat soothe while ceramides support the barrier.',
    ingredients: 'Water, Oat Kernel Oil, Ceramide NP, Chamomile Extract, Squalane.',
  },
  {
    id: '3',
    slug: 'citrus-veil-energizing',
    name: 'Citrus Veil Energizing',
    price: 38,
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=640&q=80',
    shortDescription: 'Bright notes of yuzu and gentle AHA-free polish.',
    description:
      'Morning freshness in a bottle. Botanical oils and caffeine help skin look awake and smooth.',
    ingredients: 'Water, Sunflower Seed Oil, Yuzu Peel Extract, Caffeine, Panthenol.',
  },
  {
    id: '4',
    slug: 'bare-mineral-sensitivity',
    name: 'Bare Mineral Sensitivity',
    price: 44,
    image:
      'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=640&q=80',
    badge: 'New',
    shortDescription: 'Fragrance-free, minimal ingredients for reactive skin.',
    description:
      'Only what sensitive skin needs: barrier support, lasting moisture, zero essential oils.',
    ingredients: 'Water, Glycerin, Petrolatum, Niacinamide, Dimethicone.',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
