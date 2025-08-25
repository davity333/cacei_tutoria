function Input({ type, className, value, onChange, placeholder, onSubmit }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={className}
      onSubmit={onSubmit}
    />
  );
}

export default Input;
