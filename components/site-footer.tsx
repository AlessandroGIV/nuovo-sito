"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Mail, Phone, Plane } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { ManageCookiesButton } from "@/components/cookie/ManageCookiesButton"

export function SiteFooter() {
  const pathname = usePathname()
  const { t, language } = useLanguage()
  const en = language === "en"
  const isHome = pathname === "/"
  const hideCta = pathname === "/richiesta" || pathname === "/chi-siamo" || pathname === "/compenso" // niente CTA in queste pagine
  // Pagine per le agenzie e gestione: l'invito rivolto ai passeggeri non c'entra
  const isAgencyPage = pathname === "/agenzie" || pathname.startsWith("/agenzie/")
  // Blog: gli articoli chiudono già con il proprio invito verso /richiesta, il riquadro sarebbe una ripetizione
  const isBlog = pathname === "/blog" || pathname.startsWith("/blog/")
  const isReservedArea = pathname.startsWith("/agenzie/area") || pathname.startsWith("/gestione")

  if (isReservedArea) return null

  return (
    <footer className="border-t border-white/10 bg-[#072534] text-white">
      {!isAgencyPage && !isBlog && (
      <section className="container mx-auto px-4 py-12 text-center">
        <h3 className="text-3xl md:text-4xl font-extrabold text-[#FFC300]">{t('ctaTitle')}</h3>
        <p className="mt-3 text-white/80 max-w-2xl mx-auto">
          {t('ctaSubtitle')}
        </p>
        {!isHome && !hideCta && (
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#contact-form"
              className="rounded-md bg-[#FF8A00] px-6 py-3 font-semibold text-white hover:bg-[#ff8a00]/90"
            >
              {t('requestFreeClaim')}
            </Link>
            <Link
              href="/faq"
              className="rounded-md bg-[#FFC300] px-6 py-3 font-semibold text-[#072534] hover:bg-[#FFB800]"
            >
              {t('readFAQ')}
            </Link>
          </div>
        )}
      </section>
      )}

      <div className="container mx-auto grid gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-[#FFC300] font-extrabold">
            <Plane className="h-5 w-5" />
            GiustiziaInVolo
          </div>
          <p className="mt-3 text-white/80">
            {t('footerTagline')}
          </p>
          <p className="mt-2 text-[#FFC300] font-semibold">{t('footerSlogan')}</p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">{t('quickLinks')}</h4>
          <ul className="space-y-2 text-white/80">
            <li>
              <Link href="/">{t('home')}</Link>
            </li>
            <li>
              <Link href="/chi-siamo">{t('whoWeAre')}</Link>
            </li>
            <li>
              <Link href="/compenso">{t('compensation')}</Link>
            </li>
            <li>
              <Link href="/faq">{t('faq')}</Link>
            </li>
            <li>
              <Link href="/agenzie">{en ? "Travel agencies" : "Agenzie di viaggio"}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">{en ? "Refunds" : "Rimborsi"}</h4>
          <ul className="space-y-2 text-white/80">
            <li>
              <Link href="/compagnie-aeree">{en ? "By airline" : "Per compagnia aerea"}</Link>
            </li>
            <li>
              <Link href="/voli">{en ? "By route" : "Per tratta"}</Link>
            </li>
            <li>
              <Link href="/aeroporti">{en ? "By airport" : "Per aeroporto"}</Link>
            </li>
            <li>
              <Link href="/ec261">{en ? "Passenger rights" : "Diritti dei passeggeri"}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">{t('contact')}</h4>
          <ul className="space-y-2 text-white/80">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#FFC300]" />
              <a href="mailto:info@giustiziainvolo.it">{t('contactEmail')}</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#FFC300]" />
              <span>{t('fillForm')}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-white/70 text-sm">
        © 2025 GiustiziaInVolo - {en ? "Legal services lawfully provided" : "Attività legale regolarmente esercitata"} ·{" "}
        <Link href="/privacy" className="underline">
          Privacy Policy
        </Link>{" "}
        ·{" "}
        <Link href="/termini" className="underline">
          {en ? "Terms and Conditions" : "Termini e Condizioni"}
        </Link>{" "}
        ·{" "}
        <Link href="/cookie" className="underline">
          Cookie Policy
        </Link>{" "}
        ·{" "}
        <ManageCookiesButton />
      </div>
    </footer>
  )
}
