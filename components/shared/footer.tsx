/** @format */

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";

export const Footer = () => {
  const footerLinks = [
    {
      title: "Shop",
      links: [
        { label: "All Products", href: "/products" },
        { label: "Bulk Orders", href: "/products?category=bulk-orders" },
        { label: "Customize", href: "/customize" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Centre", href: "/help" },
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Privacy Policy", href: "/privacy" },
      ],
    },
  ];

  const contactInfo = [
    { icon: Phone, text: "1-866-413-3653" },
    { icon: Mail, text: "sales@tshirtprintingvancouver.ca" },
  ];

  return (
    <div
      style={{ height: "522px", paddingTop: "57px" }}
      className="max-w-[1920px] mx-auto bg-primary-orange relative flex flex-col justify-between"
    >
      <Image
        src="/assets/footerGirl.webp"
        className="absolute -top-[370px] -left-10"
        alt="girl"
        height={426}
        width={486}
      />
      <Image
        src="/assets/footerBg.webp"
        className="absolute top-0 right-0 z-0"
        alt="paper"
        height={523}
        width={566}
      />
      <div className="flex items-center justify-center">
        <div className="h-[3px] bg-primary-white w-full" />
        <Image src="/icons/logo.png" alt="logo" height={54} width={218} />
        <div className="h-[3px] bg-primary-white w-full" />
      </div>
      <div className="flex items-center justify-between max-w-[1440px] mx-auto w-full px-4 z-10">
        <p className="text-primary-white text-[48px] font-semibold leading-[52px] font-montserrat uppercase">
          Thoughtfully made apparel. <br /> Reliably printed.
        </p>
        <div className="flex gap-[60px] font-montserrat text-primary-white">
          {footerLinks.map((column) => (
            <div key={column.title} className="flex flex-col gap-2">
              <h4 className="text-[20px] font-bold mb-1">{column.title}</h4>
              {column.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[16px] font-medium hover:underline whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <h4 className="text-[20px] font-bold mb-1">Get In Touch</h4>
            {contactInfo.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <item.icon size={20} />
                <p className="text-[16px] font-medium whitespace-nowrap">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="z-10">
        <div className="h-[3px] bg-primary-white w-full" />
        <div className="py-6 max-w-[1440px] mx-auto px-4">
          <p className="text-primary-white text-[16px] font-medium opacity-80">
            © Copyright 2025, All Rights Reserved
          </p>
        </div>
      </div>
    </div>
  );
};
