interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export const Button = ({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonProps) => {
  const variants = {
    primary: "bg-primary-white text-primary-orange",
    secondary: "bg-primary-orange text-primary-white",
  };

  return (
    <button
      className={`px-10 py-2.5 rounded-[24px] whitespace-nowrap mt-6 ${variants[variant]} ${
        className || ""
      }`}
      {...props}
    >
      {children}
    </button>
  );
};
