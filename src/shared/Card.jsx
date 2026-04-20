function Card({ children, className = '', onCLick, ...rest }) {
  return (
    <div
      onCLick={onCLick}
      className={`border rounded-lg p-4 shadow-sm bg-white ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Card;
