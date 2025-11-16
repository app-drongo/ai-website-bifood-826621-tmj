'use client';

import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  badge: 'Customer Reviews',
  title: 'Loved by food enthusiasts across Paris',
  description:
    'Discover why BIFOOD has become the premier destination for authentic Moroccan cuisine in the heart of Paris.',
  testimonials: [
    {
      name: 'Sophie Dubois',
      role: 'Food Blogger',
      company: 'Paris Eats',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'An extraordinary culinary journey! The tagine was perfectly spiced and the couscous melted in my mouth. BIFOOD brings the authentic flavors of Morocco to Paris beautifully.',
    },
    {
      name: 'Ahmed El Mansouri',
      role: 'Chef',
      company: 'Le Petit Marrakech',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "As a fellow chef specializing in North African cuisine, I'm impressed by BIFOOD's commitment to authenticity. Every dish tells a story of Morocco's rich culinary heritage.",
    },
    {
      name: 'Marie Leclerc',
      role: 'Travel Writer',
      company: 'Condé Nast Traveler',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'BIFOOD transported me straight to the souks of Marrakech. The lamb mechoui was tender and aromatic, and the mint tea was the perfect ending to an unforgettable meal.',
    },
    {
      name: 'Jean-Pierre Martin',
      role: 'Restaurant Critic',
      company: 'Le Figaro',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "A hidden gem in Paris! The pastilla was a revelation - delicate pastry with perfectly seasoned filling. BIFOOD deserves recognition as one of the city's finest Moroccan restaurants.",
    },
    {
      name: 'Fatima Benali',
      role: 'Food Enthusiast',
      company: 'Local Resident',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Finally, authentic Moroccan food that reminds me of home! The harira soup and fresh bread brought back childhood memories. The hospitality here is as warm as the spices.',
    },
    {
      name: 'Thomas Rousseau',
      role: 'Sommelier',
      company: 'Wine & Dine Paris',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "The wine pairing suggestions were exceptional. The staff's knowledge of both Moroccan cuisine and French wines created perfect harmony on the palate. Truly memorable dining experience.",
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <Star className="size-4 fill-primary" />
            <span data-editable="badge">{config.badge}</span>
          </div>

          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            data-editable="title"
          >
            {config.title}
          </h2>

          <p className="mt-4 text-lg text-muted-foreground" data-editable="description">
            {config.description}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <Quote className="absolute right-6 top-6 size-8 text-primary/10" />

              <div className="relative">
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-primary text-primary" />
                  ))}
                </div>

                <blockquote
                  className="text-base leading-relaxed text-foreground"
                  data-editable={`testimonials[${idx}].quote`}
                >
                  &quot;{testimonial.quote}&quot;
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  <div className="relative size-12 overflow-hidden rounded-full border-2 border-primary/10">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                  </div>
                  <div>
                    <p
                      className="font-semibold text-foreground"
                      data-editable={`testimonials[${idx}].name`}
                    >
                      {testimonial.name}
                    </p>
                    <p
                      className="text-sm text-muted-foreground"
                      data-editable={`testimonials[${idx}].role`}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
