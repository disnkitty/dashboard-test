
import Moon from '../img/Name=Moon.svg?react';

const sizeClass = {
  md: '[&>svg]:h-6 [&>svg]:w-6',
  sm: '[&>svg]:h-4 [&>svg]:w-4',
};

function IconMoon({ className = '', size = 'md',  }) {
  return (
    <span
      className={` inline-flex shrink-0 text-cinder ${sizeClass[size]} ${className} `}
      role="presentation"
    >
      <Moon />
    </span>
  );
}

export default IconMoon;
