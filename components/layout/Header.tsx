"use client";

import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Accordion } from "@/components/ui/accordion";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { navAssistanceLinks } from "@/data/assistance-nav";
import { cities, cityPath } from "@/data/cities";
import { ayurvedaColumns, modernTreatmentColumns, type NavColumn } from "@/data/treatment-nav";
import { WhatsAppLink } from "@/components/contact/WhatsAppLink";
import { telHref } from "@/lib/site";
import { cn } from "@/lib/utils";

function active(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const menuPanel =
  "invisible pointer-events-none absolute z-50 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100";

export function Header() {
  const t = useTranslations("nav");
  const call = useTranslations("mobile")("call");
  const skip = useTranslations("a11y")("skip");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  const cityLinks = cities.map((city) => ({ href: cityPath(city), label: city.searchName }));
  const planLinks = [
    { href: "/why-india", label: t("why") },
    { href: "/patient-services", label: t("services") },
    { href: "/medical-visa-india", label: t("visa") },
    { href: "/patients-from", label: t("from") },
    { href: "/faq", label: t("faq") },
    { href: "/contact", label: t("contact") },
  ];
  const assistanceLinks = navAssistanceLinks();
  const quoteHref = pathname.includes("/medical-assistance/repatriation-support")
    ? "/medical-assistance/request?service=repatriation-support"
    : "/get-a-free-quote";
  const quoteLabel = pathname.includes("/medical-assistance/repatriation-support") ? "Speak to our support team" : t("quote");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const frame = requestAnimationFrame(() => setDark(document.documentElement.classList.contains("dark")));
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  }

  function close() {
    setOpen(false);
  }

  return (
    <>
      <a href="#content" className="skip-link">{skip}</a>
      <header className={cn("fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md", scrolled ? "border-border bg-background/90 shadow-sm" : "border-transparent bg-background/80")}>
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
          <Link href="/" aria-label="techDr medical tourism" className="shrink-0">
            <Logo />
          </Link>
          <nav aria-label="Primary" className="ms-3 hidden h-16 min-w-0 flex-1 items-center gap-x-3 lg:flex">
            <Mega label={t("treatments")} href="/treatments" pathname={pathname} columns={modernTreatmentColumns} wide />
            <Mega label={t("ayurveda")} href="/treatments/ayurveda" pathname={pathname} columns={ayurvedaColumns} />
            <Drop label={t("destinations")} href="/countries" pathname={pathname} items={cityLinks} />
            <Drop label={t("how")} href="/how-it-works" pathname={pathname} items={planLinks} />
            <Drop label={t("assistance")} href="/medical-assistance" pathname={pathname} items={assistanceLinks} />
            <NavLink href="/blog" pathname={pathname} bar>{t("blog")}</NavLink>
          </nav>
          <div className="ms-auto flex shrink-0 items-center gap-2">
            <button type="button" className="inline-flex size-10 items-center justify-center rounded-full border border-border" onClick={toggleTheme} aria-label={t("theme")}>
              {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
            <Button href={quoteHref} className="hidden px-4 hover:translate-y-0 sm:inline-flex">{quoteLabel}</Button>
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger className="inline-flex size-10 items-center justify-center rounded-full border border-border lg:hidden" aria-label={t("openMenu")}>
                <Menu className="size-5" />
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-secondary/40" />
                <Dialog.Content className="fixed inset-y-0 end-0 z-50 flex w-[min(100%,22rem)] flex-col overflow-y-auto bg-background p-5 shadow-xl">
                  <Dialog.Title className="sr-only">{t("openMenu")}</Dialog.Title>
                  <div className="flex items-center justify-between gap-3">
                    <Logo />
                    <Dialog.Close className="inline-flex size-11 items-center justify-center rounded-full border border-border" aria-label={t("closeMenu")}>
                      <X className="size-5" />
                    </Dialog.Close>
                  </div>
                  <Accordion.Root type="multiple" className="mt-4">
                    <MenuSection title={t("treatments")}>
                      <NavLink href="/treatments" pathname={pathname} onClick={close} className="min-h-11 text-base">{t("treatments")}</NavLink>
                      {modernTreatmentColumns.map((column) => (
                        <MobileColumn key={column.title} column={column} pathname={pathname} onClick={close} />
                      ))}
                    </MenuSection>
                    <MenuSection title={t("ayurveda")}>
                      <NavLink href="/treatments/ayurveda" pathname={pathname} onClick={close} className="min-h-11 text-base">{t("ayurveda")}</NavLink>
                      {ayurvedaColumns.map((column) => (
                        <MobileColumn key={column.title} column={column} pathname={pathname} onClick={close} />
                      ))}
                    </MenuSection>
                    <MenuSection title={t("destinations")}>
                      <NavLink href="/countries" pathname={pathname} onClick={close} className="min-h-11 text-base">{t("destinations")}</NavLink>
                      {cityLinks.map((item) => (
                        <NavLink key={item.href} href={item.href} pathname={pathname} onClick={close} className="min-h-11 ps-2 text-base">{item.label}</NavLink>
                      ))}
                    </MenuSection>
                    <MenuSection title={t("how")}>
                      <NavLink href="/how-it-works" pathname={pathname} onClick={close} className="min-h-11 text-base">{t("how")}</NavLink>
                      {planLinks.map((item) => (
                        <NavLink key={item.href} href={item.href} pathname={pathname} onClick={close} className="min-h-11 ps-2 text-base">{item.label}</NavLink>
                      ))}
                    </MenuSection>
                    <MenuSection title={t("assistance")}>
                      <NavLink href="/medical-assistance" pathname={pathname} onClick={close} className="min-h-11 text-base">{t("assistance")}</NavLink>
                      {assistanceLinks.map((item) => (
                        <NavLink key={item.href} href={item.href} pathname={pathname} onClick={close} className="min-h-11 ps-2 text-base">{item.label}</NavLink>
                      ))}
                    </MenuSection>
                  </Accordion.Root>
                  <div className="mt-3 flex flex-col">
                    <NavLink href="/blog" pathname={pathname} onClick={close} className="min-h-11 text-base">{t("blog")}</NavLink>
                    <NavLink href="/cost" pathname={pathname} onClick={close} className="min-h-11 text-base">{t("costs")}</NavLink>
                    <NavLink href={quoteHref} pathname={pathname} onClick={close} className="min-h-11 text-base">{quoteLabel}</NavLink>
                    <WhatsAppLink className="min-h-11 text-base">{t("whatsapp")}</WhatsAppLink>
                    <a className="inline-flex min-h-11 items-center text-base" href={telHref()}>{call}</a>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
      <div className="h-16" />
    </>
  );
}

function NavLink({
  href,
  pathname,
  children,
  onClick,
  className,
  bar = false,
}: {
  href: string;
  pathname: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  bar?: boolean;
}) {
  const on = active(pathname, href);
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={on ? "page" : undefined}
      className={cn(
        "inline-flex shrink-0 items-center font-medium",
        bar ? "h-16 whitespace-nowrap border-b-2 text-sm" : "text-base",
        on ? "text-foreground" : "text-foreground/80 hover:text-foreground",
        bar && (on ? "border-primary" : "border-transparent"),
        className,
      )}
    >
      {children}
    </Link>
  );
}

function Mega({
  label,
  href,
  pathname,
  columns,
  wide = false,
}: {
  label: string;
  href: string;
  pathname: string;
  columns: NavColumn[];
  wide?: boolean;
}) {
  const on = active(pathname, href) || columns.some((column) => column.links.some((item) => active(pathname, item.href)));
  return (
    <div className={cn("group flex h-16 items-center", wide ? "static" : "relative")}>
      <Link
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        aria-haspopup="true"
        className={cn(
          "inline-flex h-16 shrink-0 items-center gap-1 whitespace-nowrap border-b-2 text-sm font-medium",
          on ? "border-primary text-foreground" : "border-transparent text-foreground/80 hover:text-foreground",
        )}
      >
        {label}
        <ChevronDown className="size-3.5 opacity-70" aria-hidden />
      </Link>
      <div className={cn(menuPanel, wide ? "inset-x-0 top-full px-4" : "start-0 top-full")}>
        <div data-lenis-prevent="" className={cn("overscroll-contain rounded-2xl border border-border bg-background shadow-lg", wide ? "mx-auto max-h-[min(70vh,38rem)] max-w-6xl overflow-y-auto p-3" : "max-h-[min(70vh,38rem)] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto p-4")}>
          <div className={cn("grid", wide ? "grid-cols-4 gap-x-4 gap-y-3" : "grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-3")}>
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-xs font-semibold tracking-wide text-muted uppercase">{column.title}</p>
                <ul className={wide ? "mt-1" : "mt-2 space-y-0.5"}>
                  {column.links.map((item) => (
                    <li key={item.href + item.label}>
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={wide ? "block rounded-md px-1.5 py-0.5 text-[13px] leading-5 hover:bg-surface" : "block rounded-lg px-2 py-1.5 text-sm leading-snug hover:bg-surface"}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileColumn({
  column,
  pathname,
  onClick,
}: {
  column: NavColumn;
  pathname: string;
  onClick: () => void;
}) {
  return (
    <div className="mt-3">
      <p className="text-xs font-semibold tracking-wide text-muted uppercase">{column.title}</p>
      {column.links.map((item) => (
        <NavLink key={item.href + item.label} href={item.href} pathname={pathname} onClick={onClick} className="min-h-11 py-2 whitespace-normal ps-2 leading-snug">
          {item.label}
        </NavLink>
      ))}
    </div>
  );
}

function MenuSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Accordion.Item value={title} className="border-b border-border">
      <Accordion.Header>
        <Accordion.Trigger className="group flex min-h-12 w-full items-center justify-between gap-3 text-start text-base font-semibold">
          {title}
          <ChevronDown className="size-4 shrink-0 transition-transform group-data-[state=open]:rotate-180" aria-hidden />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content className="pb-3 data-[state=closed]:hidden">{children}</Accordion.Content>
    </Accordion.Item>
  );
}

function Drop({
  label,
  href,
  pathname,
  items,
}: {
  label: string;
  href: string;
  pathname: string;
  items: { href: string; label: string }[];
}) {
  const on = active(pathname, href) || items.some((item) => active(pathname, item.href));
  return (
    <div className="group relative flex h-16 items-center">
      <Link
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        aria-haspopup="true"
        className={cn(
          "inline-flex h-16 shrink-0 items-center gap-1 whitespace-nowrap border-b-2 text-sm font-medium",
          on ? "border-primary text-foreground" : "border-transparent text-foreground/80 hover:text-foreground",
        )}
      >
        {label}
        <ChevronDown className="size-3.5 opacity-70" aria-hidden />
      </Link>
      <div className={cn(menuPanel, "start-0 top-full")}>
        <ul data-lenis-prevent="" className="max-h-[min(70vh,28rem)] min-w-56 overflow-y-auto overscroll-contain rounded-2xl border border-border bg-background p-1.5 shadow-lg">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block rounded-lg px-3 py-2 text-sm whitespace-nowrap hover:bg-surface"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
