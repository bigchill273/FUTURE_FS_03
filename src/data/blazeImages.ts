import heroLg from '../assets/images/hero_blaze_addis-lg.webp';
import heroSm from '../assets/images/hero_blaze_addis-sm.webp';
import habeshanLg from '../assets/images/dish_habeshan_feast-lg.webp';
import habeshanSm from '../assets/images/dish_habeshan_feast-sm.webp';
import pizzaLg from '../assets/images/dish_artisan_pizza-lg.webp';
import pizzaSm from '../assets/images/dish_artisan_pizza-sm.webp';
import burgerLg from '../assets/images/dish_gourmet_burger-lg.webp';
import burgerSm from '../assets/images/dish_gourmet_burger-sm.webp';
import breakfastLg from '../assets/images/dish_spiced_breakfast-lg.webp';
import breakfastSm from '../assets/images/dish_spiced_breakfast-sm.webp';
import bakeryLg from '../assets/images/dish_bakery_pastries-lg.webp';
import bakerySm from '../assets/images/dish_bakery_pastries-sm.webp';
import pastaGrillLg from '../assets/images/dish_pasta_grill-lg.webp';
import pastaGrillSm from '../assets/images/dish_pasta_grill-sm.webp';

export interface ResponsiveImageAsset {
  sm: string;
  lg: string;
  smWidth: number;
  lgWidth: number;
  width: number;
  height: number;
}

export const BLAZE_IMAGES = {
  hero: {
    sm: heroSm,
    lg: heroLg,
    smWidth: 600,
    lgWidth: 1200,
    width: 1200,
    height: 670,
  },
  habeshan: {
    sm: habeshanSm,
    lg: habeshanLg,
    smWidth: 480,
    lgWidth: 900,
    width: 900,
    height: 672,
  },
  pizza: {
    sm: pizzaSm,
    lg: pizzaLg,
    smWidth: 480,
    lgWidth: 900,
    width: 900,
    height: 672,
  },
  burger: {
    sm: burgerSm,
    lg: burgerLg,
    smWidth: 480,
    lgWidth: 900,
    width: 900,
    height: 672,
  },
  breakfast: {
    sm: breakfastSm,
    lg: breakfastLg,
    smWidth: 480,
    lgWidth: 900,
    width: 900,
    height: 672,
  },
  bakery: {
    sm: bakerySm,
    lg: bakeryLg,
    smWidth: 480,
    lgWidth: 900,
    width: 900,
    height: 672,
  },
  pastaGrill: {
    sm: pastaGrillSm,
    lg: pastaGrillLg,
    smWidth: 480,
    lgWidth: 900,
    width: 900,
    height: 672,
  },
} as const satisfies Record<string, ResponsiveImageAsset>;

export type BlazeImageKey = keyof typeof BLAZE_IMAGES;
