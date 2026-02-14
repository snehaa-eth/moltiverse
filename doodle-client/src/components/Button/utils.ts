import { ColorClassSource, VariantColorClassSource } from '@/types/styles';

const PrimaryButtonVariantClasses: ColorClassSource = {
  primary:
    'border-4 btn-primary border-button-violet bg-button-violet text-chalk-white hover:bg-button-violet-dark hover:border-button-violet-dark disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:bg-light-chalk-white disabled:hover:cursor-not-allowed',
  secondary:
    'border-4 btn-primary border-button-violet bg-button-violet text-chalk-white hover:bg-button-violet-dark hover:border-button-violet-dark disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:bg-light-chalk-white disabled:hover:cursor-not-allowed',
  success:
    'border-4 btn-primary border-button-violet bg-button-violet text-chalk-white hover:bg-button-violet-dark hover:border-button-violet-dark disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:bg-light-chalk-white disabled:hover:cursor-not-allowed',
  error:
    'border-4 btn-primary border-button-violet bg-button-violet text-chalk-white hover:bg-button-violet-dark hover:border-button-violet-dark disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:bg-light-chalk-white disabled:hover:cursor-not-allowed',
  warning:
    'border-4 btn-primary border-button-violet bg-button-violet text-chalk-white hover:bg-button-violet-dark hover:border-button-violet-dark disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:bg-light-chalk-white disabled:hover:cursor-not-allowed',
  board:
    'border-4 btn-primary border-button-violet bg-button-violet text-chalk-white hover:bg-button-violet-dark hover:border-button-violet-dark disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:bg-light-chalk-white disabled:hover:cursor-not-allowed',
};

const SecondaryButtonVariantClasses: ColorClassSource = {
  primary:
    'border-t-2 border-l-2 border-r-8 border-b-8 bg-transparent border-chalk-white text-chalk-white hover:text-board-green focus:text-board-green hover:bg-chalk-white focus:bg-chalk-white disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:hover:text-light-chalk-white disabled:hover:bg-transparent disabled:hover:cursor-not-allowed',
  secondary:
    'border-t-2 border-l-2 border-r-8 border-b-8 bg-transparent border-chalk-blue text-chalk-blue hover:text-board-green focus:text-board-green hover:bg-chalk-blue focus:bg-chalk-blue disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:hover:text-light-chalk-white disabled:hover:bg-transparent disabled:hover:cursor-not-allowed',
  success:
    'border-t-2 border-l-2 border-r-8 border-b-8 bg-transparent border-chalk-green text-chalk-green hover:text-board-green focus:text-board-green hover:bg-chalk-green focus:bg-chalk-green disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:hover:text-light-chalk-white disabled:hover:bg-transparent disabled:hover:cursor-not-allowed',
  error:
    'border-t-2 border-l-2 border-r-8 border-b-8 bg-transparent border-chalk-pink text-chalk-pink hover:text-board-green focus:text-board-green hover:bg-chalk-pink focus:bg-chalk-pink disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:hover:text-light-chalk-white disabled:hover:bg-transparent disabled:hover:cursor-not-allowed',
  warning:
    'border-t-2 border-l-2 border-r-8 border-b-8 bg-transparent border-chalk-yellow text-chalk-yellow hover:text-board-green focus:text-board-green hover:bg-chalk-yellow focus:bg-chalk-yellow disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:hover:text-light-chalk-white disabled:hover:bg-transparent disabled:hover:cursor-not-allowed',
  board:
    'border-t-2 border-l-2 border-r-8 border-b-8 bg-transparent border-chalk-white text-chalk-white hover:text-board-green focus:text-board-green hover:bg-chalk-white focus:bg-chalk-white disabled:border-light-chalk-white disabled:text-light-chalk-white disabled:hover:text-light-chalk-white disabled:hover:bg-transparent disabled:hover:cursor-not-allowed',
};

export const ButtonClassSource: VariantColorClassSource = {
  primary: PrimaryButtonVariantClasses,
  secondary: SecondaryButtonVariantClasses,
};
