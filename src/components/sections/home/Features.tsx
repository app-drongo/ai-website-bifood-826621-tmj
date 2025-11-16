'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import Image from 'next/image';

const DEFAULT_FEATURES = {
  badge: 'Our Specialties',
  mainTitle: 'Authentic Moroccan Cuisine',
  mainTitleHighlight: 'Crafted with Passion in Paris',
  mainDescription:
    'Experience the rich flavors and aromatic spices of Morocco at BIFOOD. Our master chefs bring traditional recipes and modern culinary techniques together to create an unforgettable dining experience in the heart of Paris.',
  feature1Title: 'Traditional Tagines',
  feature1Description:
    'Slow-cooked in authentic clay pots with aromatic spices, tender lamb, and fresh vegetables. Each tagine tells a story of Moroccan heritage passed down through generations.',
  feature1Badge: 'Signature',
  feature1Image:
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop&crop=center',
  feature2Title: 'Couscous Royal',
  feature2Description:
    'Our crown jewel - fluffy semolina couscous served with tender lamb, chicken, merguez sausage, and seven vegetables in a rich, aromatic broth.',
  feature2Badge: 'Royal',
  feature2Image:
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&crop=center',
  feature3Title: 'Fresh Moroccan Pastries',
  feature3Description:
    'Delicate pastries filled with almonds, honey, and rose water. Our baklava and chebakia are made fresh daily using traditional family recipes.',
  feature3Badge: 'Artisan',
  feature3Image:
    'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=300&fit=crop&crop=center',
  feature4Title: 'Authentic Mint Tea',
  feature4Description:
    'Traditional Moroccan mint tea served in ornate glasses with fresh spearmint leaves and sugar cubes, prepared with the ceremonial three pours.',
  feature4Badge: 'Traditional',
  feature4Image:
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop&crop=center',
  feature5Title: 'Grilled Lamb Mechoui',
  feature5Description:
    'Tender lamb shoulder marinated in Moroccan spices and slow-roasted to perfection. Served with traditional bread and harissa sauce.',
  feature5Badge: 'Premium',
  feature5Image:
    'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop&crop=center',
  feature6Title: 'Vegetarian Pastilla',
  feature6Description:
    'Crispy phyllo pastry filled with spiced vegetables, almonds, and fresh herbs. A delightful plant-based twist on the classic Moroccan dish.',
  feature6Badge: 'Plant-Based',
  feature6Image:
    'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400&h=300&fit=crop&crop=center',
  feature7Title: 'Moroccan Spice Blends',
  feature7Description:
    'Our secret spice blends imported directly from Marrakech souks, including ras el hanout, baharat, and our signature BIFOOD blend.',
  feature7Badge: 'Authentic',
  feature7Image:
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop&crop=center',
  feature8Title: 'Halal Certified Meats',
  feature8Description:
    'All our meats are halal certified and sourced from trusted suppliers. We ensure the highest quality while respecting Islamic dietary laws.',
  feature8Badge: 'Certified',
  feature8Image:
    'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop&crop=center',
  feature9Title: 'Moroccan Wine Selection',
  feature9Description:
    'Curated selection of Moroccan wines from the Atlas Mountains, perfectly paired with our dishes to enhance the authentic dining experience.',
  feature9Badge: 'Curated',
  feature9Image:
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop&crop=center',
  ctaQuestion: 'Ready to embark on a culinary journey to Morocco?',
  primaryCTA: 'Reserve Your Table',
  primaryCTAHref: '/reservations',
  secondaryCTA: 'View Our Menu',
  secondaryCTAHref: '/menu',
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const features = [
    {
      title: config.feature1Title,
      description: config.feature1Description,
      badge: config.feature1Badge,
      image: config.feature1Image,
    },
    {
      title: config.feature2Title,
      description: config.feature2Description,
      badge: config.feature2Badge,
      image: config.feature2Image,
    },
    {
      title: config.feature3Title,
      description: config.feature3Description,
      badge: config.feature3Badge,
      image: config.feature3Image,
    },
    {
      title: config.feature4Title,
      description: config.feature4Description,
      badge: config.feature4Badge,
      image: config.feature4Image,
    },
    {
      title: config.feature5Title,
      description: config.feature5Description,
      badge: config.feature5Badge,
      image: config.feature5Image,
    },
    {
      title: config.feature6Title,
      description: config.feature6Description,
      badge: config.feature6Badge,
      image: config.feature6Image,
    },
    {
      title: config.feature7Title,
      description: config.feature7Description,
      badge: config.feature7Badge,
      image: config.feature7Image,
    },
    {
      title: config.feature8Title,
      description: config.feature8Description,
      badge: config.feature8Badge,
      image: config.feature8Image,
    },
    {
      title: config.feature9Title,
      description: config.feature9Description,
      badge: config.feature9Badge,
      image: config.feature9Image,
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="mainTitle">{config.mainTitle}</span>
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              <span data-editable="mainTitleHighlight">{config.mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span data-editable="mainDescription">{config.mainDescription}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Feature Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <Badge
                    variant="secondary"
                    className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm"
                  >
                    <span data-editable={`feature${index + 1}Badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                <CardHeader className="relative">
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    <span data-editable={`feature${index + 1}Title`}>{feature.title}</span>
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    <span data-editable={`feature${index + 1}Description`}>
                      {feature.description}
                    </span>
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            <span data-editable="ctaQuestion">{config.ctaQuestion}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="px-6 py-3"
              onClick={() => navigate(config.primaryCTAHref)}
              data-editable-href="primaryCTAHref"
              data-href={config.primaryCTAHref}
            >
              <span data-editable="primaryCTA">{config.primaryCTA}</span>
            </Button>
            <Button
              variant="outline"
              className="px-6 py-3"
              onClick={() => navigate(config.secondaryCTAHref)}
              data-editable-href="secondaryCTAHref"
              data-href={config.secondaryCTAHref}
            >
              <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
