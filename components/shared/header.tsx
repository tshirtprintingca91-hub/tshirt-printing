import Image from "next/image";
import Link from "next/link";

export const Header = () => {
  const headerLinks = [
    {
      label: "PRODUCTS",
      href: "/products",
    },
    {
      label: "CUSTOMIZE",
      href: "/customize",
    },
    {
      label: "BULK ORDERS",
      href: "/products?category=bulk-orders",
    },
    {
      label: "LOGIN",
      href: "/login",
    },
  ];
  return (
    <div className="max-w-[1920px] mx-auto h-[94px] bg-primary-orange">
      <div className="flex items-center justify-center h-full w-full max-w-[1440px] mx-auto">
        <Image src="/icons/logo.png" alt="" height={54} width={218} />
        <div className="h-[3px] bg-primary-white w-full" />
        <div className="flex items-center gap-6 ml-2">
          {headerLinks.map((link) => (
            <Link
              className="text-[18px] whitespace-nowrap font-semibold text-primary-white"
              key={link.label}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Image
          src="/icons/cart.svg"
          className="ml-6"
          alt="cart"
          height={32}
          width={32}
        />
      </div>
    </div>
  );
};
