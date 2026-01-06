import "./Button.css";

function Button({ text, onClick, color }) {
  return (
    <button
      className="custom-btn"
      style={{ backgroundColor: color }}
      onClick={onClick}
      type="submit"
    >
      {text}
    </button>
  );
}

export default Button;
