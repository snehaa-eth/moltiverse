import { ColorClassSource, VariantColorClassSource } from '@/types/styles';

const PrimarySnackbarVariantClasses: ColorClassSource = {
  primary:
    'bg-chalk-white text-board-green [&>.line-loader]:bg-light-chalk-white',
  secondary:
    'bg-chalk-blue text-board-green [&>.line-loader]:bg-light-chalk-blue',
  success:
    'bg-chalk-green text-board-green [&>.line-loader]:bg-light-chalk-green',
  error: 'bg-chalk-pink text-board-green [&>.line-loader]:bg-light-chalk-pink',
  warning:
    'bg-chalk-yellow text-board-green [&>.line-loader]:bg-light-chalk-yellow',
  board:
    'bg-dark-board-green text-chalk-white [&>.line-loader]:bg-light-chalk-white',
};

const SecondarySnackbarVariantClasses: ColorClassSource = {
  primary:
    'bg-chalk-white text-board-green [&>.line-loader]:bg-light-chalk-white',
  secondary:
    'bg-chalk-blue text-board-green [&>.line-loader]:bg-light-chalk-blue',
  success:
    'bg-chalk-green text-board-green [&>.line-loader]:bg-light-chalk-green',
  error: 'bg-chalk-pink text-board-green [&>.line-loader]:bg-light-chalk-pink',
  warning:
    'bg-chalk-yellow text-board-green [&>.line-loader]:bg-light-chalk-yellow',
  board:
    'bg-dark-board-green text-chalk-white [&>.line-loader]:bg-light-chalk-white',
};

export const SnackbarClassSource: VariantColorClassSource = {
  primary: PrimarySnackbarVariantClasses,
  secondary: SecondarySnackbarVariantClasses,
};
