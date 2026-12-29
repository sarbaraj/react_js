const Input = ({ handleChange, label, name, id, type = "text", placeholder = "type here.." }) => {
  return (
    <div>
      <label>{label}</label>
      <input
        name={name}
        id={id}
        type={type}
        placeholder={placeholder}
        onChange={handleChange}
      />
    </div>
  );
};

export default Input;
