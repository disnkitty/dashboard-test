function Button({ type = 'button', className='', onClick, children, ...rest }) {
  return (
    <button type={type} onClick={onClick} className={`cursor-pointer transition-transform duration-300 hover:scale-110
 ${className}`} {...rest}>
      {children}
    </button>
  );
}

export default Button;