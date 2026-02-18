"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useSearch } from "@/context/SearchContext";
import { useDebounce } from "@/hooks/useDebounce";
import { MobileMenu } from "./MobileMenu";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?sort=bestseller", label: "Bestsellers" },
  { href: "/compare", label: "Compare" },
  { href: "/about", label: "About" },
];

export function Header() {
  const { state } = useCart();
  const { setQuery, results, isOpen, setIsOpen } = useSearch();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [localQuery, setLocalQuery] = useState("");
  const debouncedQuery = useDebounce(localQuery, 300);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(debouncedQuery);
  }, [debouncedQuery, setQuery]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setIsOpen]);

  const showResults = (searchFocused || isOpen) && results.length > 0;

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-16 md:h-[72px]">
            {/* Mobile: Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-text-primary p-2 -ml-2"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Left: Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">P</span>
              </div>
              <span className="text-lg md:text-xl font-semibold text-text-primary tracking-tight">
                PrimeTech
              </span>
            </Link>

            {/* Center: Nav links (desktop) */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-text-secondary hover:text-text-primary text-sm font-medium px-4 py-2 rounded-full transition-colors hover:bg-cream-dark"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right: Search, Cart, User */}
            <div className="flex items-center gap-2">
              {/* Search bar (desktop) */}
              <div ref={searchRef} className="relative hidden md:block">
                <div
                  className={`flex items-center border rounded-full transition-all ${
                    searchFocused ? "w-72 border-text-primary" : "w-52 border-border"
                  }`}
                >
                  <svg
                    className="w-4 h-4 text-text-muted ml-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search"
                    value={localQuery}
                    onChange={(e) => setLocalQuery(e.target.value)}
                    onFocus={() => {
                      setSearchFocused(true);
                      setIsOpen(true);
                    }}
                    className="w-full bg-transparent text-text-primary placeholder-text-muted text-sm px-3 py-2 outline-none"
                  />
                </div>

                {/* Search Results Dropdown */}
                {showResults && (
                  <div className="absolute top-full mt-2 w-96 bg-white rounded-xl border border-border shadow-card-hover overflow-hidden z-50">
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        onClick={() => {
                          setSearchFocused(false);
                          setIsOpen(false);
                          setLocalQuery("");
                        }}
                        className="flex items-center gap-3 p-3 hover:bg-cream-dark transition-colors"
                      >
                        <div className="w-12 h-12 bg-cream-dark rounded-lg overflow-hidden flex-shrink-0 relative">
                          <Image
                            src={product.images[0].src}
                            alt={product.images[0].alt}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-text-primary truncate">
                            {product.name}
                          </p>
                          <p className="text-sm text-text-primary font-semibold">
                            {formatPrice(product.discountPrice ?? product.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                    <Link
                      href={`/shop?search=${encodeURIComponent(localQuery)}`}
                      onClick={() => {
                        setSearchFocused(false);
                        setIsOpen(false);
                      }}
                      className="block text-center text-sm text-text-secondary font-medium py-3 border-t border-border hover:bg-cream-dark transition-colors"
                    >
                      View all results
                    </Link>
                  </div>
                )}
              </div>

              {/* Cart Icon */}
              <Link
                href="/cart"
                className="relative text-text-primary p-2 hover:bg-cream-dark rounded-full transition-colors"
                aria-label="Shopping cart"
              >
                <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {state.totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {state.totalItems}
                  </span>
                )}
              </Link>

              {/* User Icon */}
              <button
                className="text-text-primary p-2 hover:bg-cream-dark rounded-full transition-colors hidden sm:block"
                aria-label="User account"
              >
                <svg className="w-[22px] h-[22px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
}
