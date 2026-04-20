function Select({
  label,
  value,
  onChange,
  options = [],
  className = '',
  ...rest
}) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="text-sm">{label}</label>}

      <select
        value={value}
        onChange={onChange}
        className="border rounded px-3 py-2 cursor-pointer"
        {...rest}
      >
       
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
