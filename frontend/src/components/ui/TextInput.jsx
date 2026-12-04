//shared textinput component
export default function TextInput({
  className = '',
  variant = 'default',
  ...props
}) {
  const borderClass =
    variant === 'accent'
      ? 'border-accent'
      : 'border-transparent';

  return (
    <input
      {...props}
      className={`
        h-[30px] w-[400px] m-[10px] p-[4px]
        bg-white caret-black text-black outline-none
        border-2 border-solid rounded-control
        focus:border-accent placeholder:font-pixel
        ${borderClass}
        ${className}
      `}
    />
  );
}