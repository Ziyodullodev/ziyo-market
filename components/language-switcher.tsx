"use client"

import { useState, useEffect } from "react"
import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

type Language = "uz" | "ru" | "en"

export function LanguageSwitcher() {
  const [language, setLanguage] = useState<Language>("uz")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load language from localStorage if available
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage)
    localStorage.setItem("language", newLanguage)
  }

  if (!mounted) {
    return (
      <Button variant="outline" size="icon" className="border-primary">
        <Globe className="h-[1.2rem] w-[1.2rem]" />
      </Button>
    )
  }

  const languageIcons = {
    uz: "🇺🇿",
    ru: "🇷🇺",
    en: "🇺🇸",
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" className="border-primary">
          <span className="text-lg">{languageIcons[language]}</span>
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleLanguageChange("uz")} className={language === "uz" ? "bg-muted" : ""}>
          🇺🇿 O&apos;zbek
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleLanguageChange("ru")} className={language === "ru" ? "bg-muted" : ""}>
          🇷🇺 Русский
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleLanguageChange("en")} className={language === "en" ? "bg-muted" : ""}>
          🇺🇸 English
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
