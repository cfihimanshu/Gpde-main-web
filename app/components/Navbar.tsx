"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 80) {
          current = section.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLinkClasses = (href: string) => {
    const isActive = activeSection === href.replace("#", "");
    return `px-3.5 py-1.5 text-[13px] font-medium rounded-md transition-all duration-150 no-underline ${isActive ? "bg-forest-light text-forest" : "text-text-muted hover:bg-forest-light hover:text-forest"
      }`;
  };

  return (
    <nav className="bg-cream/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="max-w-[1440px] md:px-10 mx-auto px-6 flex items-center justify-between h-[70px]">
        <a href="#" className="flex items-center gap-3 no-underline">
          <img src="/logo1.png" alt="GPDE Logo" className="h-[50px] md:h-[60px] w-auto object-contain scale-125 md:scale-[1.4] origin-left" />
          <div className="border-l border-border pl-3 py-0.5 hidden sm:block">
            {/* <span className="text-[9px] text-text-light block leading-[1.3]">powered by Citiline Technology<br />Private Limited </span> */}
          </div>
        </a>
        <div className="hidden md:flex gap-1 items-center">
          
          <a href="#features" className={getLinkClasses("#features")}>Features</a>
          <a href="#demo" className={getLinkClasses("#demo")}>Live Demo</a>
          <a href="#partners" className={getLinkClasses("#partners")}>District Partners</a>
          <a href="#faq" className={getLinkClasses("#faq")}>FAQ</a>
          <a
            href="#lead-form"
            className="bg-forest text-white px-5 py-2 rounded-lg font-semibold cursor-pointer hover:bg-ink-mid transition-colors no-underline ml-2"
          >
            Get Started →
          </a>
        </div>
      </div>
    </nav>
  );
}
