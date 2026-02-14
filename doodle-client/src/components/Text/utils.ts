import { ColorClassSource, VariantColorClassSource } from '@/types/styles';

const PrimaryTextVariantClasses: ColorClassSource = {
  primary: 'text-ink',
  secondary: 'text-chalk-blue',
  success: 'text-chalk-green',
  error: 'text-chalk-pink',
  warning: 'text-chalk-yellow',
  board: 'text-chalk-white',
};

const SecondaryTextVariantClasses: ColorClassSource = {
  primary: 'text-ink',
  secondary: 'text-chalk-blue',
  success: 'text-chalk-green',
  error: 'text-chalk-pink',
  warning: 'text-chalk-yellow',
  board: 'text-chalk-white',
};

export const TextClassSource: VariantColorClassSource = {
  primary: PrimaryTextVariantClasses,
  secondary: SecondaryTextVariantClasses,
};
