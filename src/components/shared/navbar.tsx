"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Menu,
  Phone,
  Lock,
  Heart,
  Sun,
  Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { useRouter } from "@/store/router";
import { useFavorites } from "@/store/favorites";
import { NAV_ITEMS, BUSINESS } from "@/lib/constants";
import { useTheme } from "next-themes";
import { useIsClient } from "@/hooks/use-is-client";

export function Navbar() {
  const navigate = useRouter((s) => s.navigate);
  const path = useRouter((s) => s.path);
  const favCount = useFavorites((s) => s.ids.length);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const mounted = useIsClient();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (route: string) => {
    navigate(route);
    setOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/90 shadow-sm backdrop-blur-md"
          : "bg-background/70 backdrop-blur-sm"
      }`}
    >
      <div className="container-tight flex h-16 items-center justify-between gap-4 lg:h-20">
        {/* Logo */}
        <button
          onClick={() => go("home")}
          className="flex items-center gap-2.5"
          aria-label="A1 Vision Real Estate home"
        >
          <Image
            src="/logo.png"
            alt="A1 Vision Real Estate logo"
            width={44}
            height={44}
            className="h-10 w-auto shrink-0 object-contain"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-bold tracking-tight text-primary">
              A1 Vision Real Estate
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {BUSINESS.tagline}
            </span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = path === item.route || (item.route !== "home" && path.startsWith(item.route));
            return (
              <button
                key={item.route}
                onClick={() => go(item.route)}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-primary"
                    : "text-foreground/70 hover:text-primary"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => go("favorites")}
            className="relative hidden h-10 w-10 place-items-center rounded-md text-foreground/70 hover:bg-accent hover:text-primary sm:grid"
            aria-label="Saved properties"
          >
            <Heart size={18} />
            {favCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-gold-foreground">
                {favCount}
              </span>
            )}
          </button>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hidden h-10 w-10 place-items-center rounded-md text-foreground/70 hover:bg-accent hover:text-primary sm:grid"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          <a
            href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
            className="hidden items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 md:flex"
          >
            <Phone size={15} />
            Call us
          </a>

          <button
            onClick={() => go("admin")}
            className="hidden h-10 w-10 place-items-center rounded-md text-foreground/50 hover:bg-accent hover:text-primary md:grid"
            aria-label="Admin login"
            title="Admin"
          >
            <Lock size={16} />
          </button>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[360px]">
              <SheetTitle className="px-1 pb-2 font-serif text-lg text-primary">
                Menu
              </SheetTitle>
              <nav className="mt-4 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <SheetClose asChild key={item.route}>
                    <button
                      onClick={() => go(item.route)}
                      className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-foreground/80 hover:bg-accent hover:text-primary"
                    >
                      {item.label}
                    </button>
                  </SheetClose>
                ))}
                <div className="my-2 h-px bg-border" />
                <SheetClose asChild>
                  <button
                    onClick={() => go("favorites")}
                    className="flex items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium text-foreground/80 hover:bg-accent hover:text-primary"
                  >
                    Saved Properties
                    {favCount > 0 && (
                      <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1.5 text-xs font-bold text-gold-foreground">
                        {favCount}
                      </span>
                    )}
                  </button>
                </SheetClose>
                <SheetClose asChild>
                  <button
                    onClick={() => go("mortgage-calculator")}
                    className="rounded-md px-3 py-2.5 text-left text-sm font-medium text-foreground/80 hover:bg-accent hover:text-primary"
                  >
                    Mortgage Calculator
                  </button>
                </SheetClose>
                <SheetClose asChild>
                  <button
                    onClick={() => go("admin")}
                    className="flex items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-medium text-foreground/80 hover:bg-accent hover:text-primary"
                  >
                    <Lock size={14} /> Admin Login
                  </button>
                </SheetClose>
                <a
                  href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}
                  className="mt-2 flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <Phone size={15} /> {BUSINESS.phone}
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
