function Card({ children, className = '', onClick, ...rest }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition duration-200 ease-in-out dark:border-slate-700 dark:bg-slate-900 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Card;
