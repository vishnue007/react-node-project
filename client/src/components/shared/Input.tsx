const Input = ({
  type,
  placeholder,
  className = "w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none",
}: {
  type: string;
  placeholder: string;
  className?: string;
}) => {
  return <input type={type} placeholder={placeholder} className={className} />;
};

export default Input;
