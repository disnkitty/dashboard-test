import Person from '../img/Name=Person.svg?react';
const sizeClass = {
  md: '[&>svg]:h-6 [&>svg]:w-6',
  sm: '[&>svg]:h-4 [&>svg]:w-4',
};

function IconPerson({ className = '', size = 'md', name }) {
  return (
    <span
      className={`inline-flex shrink-0 text-cinder ${sizeClass[size]} ${className}`}
      role="presentation"
    >
      <Person />
      {name}
    </span>
  );
}

export default IconPerson;
