"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Car, Youtube, Instagram, Twitter, Linkedin, Languages } from "lucide-react";

const translations = {
  lv: {
    title: "AutoCheck 24",
    status: "Ups...",
    line1: "Mūsu lietotne šobrīd nav pieejama. Mēs veicam tehniskos darbus, lai padarītu AutoCheck 24 vēl uzticamāku.",
    line2: "Lūdzu, uzgaidiet — drīz viss atkal darbosies.",
    eta: "Mēs plānojam pabeigt atjaunināšanu",
    time: "līdz 05:00",
    thanks: "Pateicamies par sapratni un pacietību. ✨",
    copyright: "© {year} AutoCheck24",
    langName: "Latviešu",
  },
  en: {
    title: "AutoCheck 24",
    status: "Oops...",
    line1: "Our application is currently unavailable. We are performing maintenance to make AutoCheck 24 even more reliable.",
    line2: "Please wait - everything will be back up and running soon.",
    eta: "We plan to complete the update",
    time: "by 05:00",
    thanks: "Thank you for your understanding and patience. ✨",
    copyright: "© {year} AutoCheck24",
    langName: "English",
  },
  ru: {
    title: "AutoCheck 24",
    status: "Упс...",
    line1: "Наше приложение временно недоступно. Мы проводим технические работы, чтобы сделать AutoCheck 24 еще надежнее.",
    line2: "Пожалуйста, подождите — скоро все снова будет работать.",
    eta: "Мы планируем завершить обновление",
    time: "к 05:00",
    thanks: "Благодарим за понимание и терпение. ✨",
    copyright: "© {year} AutoCheck24",
    langName: "Русский",
  },
};

type Language = keyof typeof translations;
const languageOptions: { id: Language; name: string }[] = [
    { id: 'lv', name: 'Latviešu' },
    { id: 'en', name: 'English' },
    { id: 'ru', name: 'Русский' },
];


export default function MaintenancePage() {
  const [currentYear, setCurrentYear] = useState("");
  const [language, setLanguage] = useState<Language>("lv");

  useEffect(() => {
    // This code runs only on the client, avoiding hydration mismatch.
    const now = new Date();
    setCurrentYear(now.getFullYear().toString());
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);


  const t = translations[language];

  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center bg-background p-4 font-body">
      <div className="absolute top-4 right-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Languages className="h-[1.2rem] w-[1.2rem]" />
              <span className="sr-only">Change language</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {languageOptions.map((lang) => (
              <DropdownMenuItem key={lang.id} onClick={() => setLanguage(lang.id)}>
                {lang.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="w-full max-w-md animate-in fade-in-0 zoom-in-95 duration-500">
        <Card className="rounded-2xl border-border/50 shadow-2xl shadow-black/50">
          <CardHeader className="items-center space-y-4 pt-8 text-center">
            <div className="flex items-center gap-4">
              <Car className="h-14 w-14 text-primary" />
              <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                {t.title}
              </h1>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <CardTitle className="font-headline text-5xl font-extrabold tracking-tight">
                {t.status}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 px-8 pb-8 pt-4 text-center">
            <div className="space-y-2 text-lg text-foreground/80">
              <p>{t.line1}</p>
              <p>{t.line2}</p>
            </div>
            
            <div className="rounded-lg border border-border bg-card/50 p-3 text-sm text-foreground/60">
              <p>
                {t.eta}{' '}
                <span className="font-semibold text-foreground/80">
                  {t.time}
                </span>.
              </p>
            </div>

            <p className="px-4 text-sm text-foreground/50">
              {t.thanks}
            </p>

            <div className="flex justify-center space-x-4 pt-2">
              <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
              <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-foreground/50 hover:text-primary transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
      {currentYear && (
        <footer className="absolute bottom-6 text-center text-xs text-foreground/40">
          {t.copyright.replace('{year}', currentYear)}
        </footer>
      )}
    </main>
  );
}
