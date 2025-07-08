const FormInput = ({ label, value, readOnly = false }) => (
  <div>
    <label className="block font-medium mb-1 text-sm">{label}</label>
    <input
      type="text"
      value={value}
      readOnly={readOnly}
      className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100"
    />
  </div>
);

export default FormInput;
