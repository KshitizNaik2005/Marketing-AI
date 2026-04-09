function InputField({ label, type, placeholder }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-600">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
      />
    </div>
  );
}

export default InputField;