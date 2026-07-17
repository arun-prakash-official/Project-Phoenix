function Button({
  children,
  variant = "primary",
}) {

  const variants = {

    primary:
      "bg-cyan-400 text-black",

    secondary:
      "bg-slate-700 text-white",

    danger:
      "bg-red-500 text-white",

  };

  return (

    <button
      className={`
        px-8
        py-4
        min-w-55
        rounded-xl
        font-semibold
        transition-all
        duration-300
        cursor-pointer
        hover:scale-105
        active:scale-95
        hover:shadow-2xl
        hover:shadow-cyan-500/50
        ${variants[variant]}
      `}
    >

      {children}

    </button>
  );
}

export default Button;