// 1. Установите зависимости: npm i clsx tailwind-merge
import Moon from '../img/Name=Moon.svg?react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const sizeClass = {
  md: '[&>svg]:h-6 [&>svg]:w-6',
  sm: '[&>svg]:h-4 [&>svg]:w-4',
};

function IconMoon({ className, size = 'md' }) {
  return (
    <span
      className={twMerge(
        clsx(
          'inline-flex shrink-0 text-cinder dark:text-slate-100',
          sizeClass[size],
          className
        )
      )}
      role="presentation"
    >
      <Moon />
    </span>
  );
}

export default IconMoon;