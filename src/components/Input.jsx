
import "../styles/Input.css";

function Input({
  label,
  name,
  value,
  placeholder,
  onChange,
  error,
  maxLength
}) {
  return (
    <div className="input-group">
      {label && <label htmlFor={name}>{label}</label>}

      <input
        id={name}
        name={name}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        maxLength={maxLength}
        className={error ? "input invalid" : "input"}
      />

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default Input;
