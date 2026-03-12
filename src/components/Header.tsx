import { Shield, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const Header = ({ leftContent }: { leftContent?: React.ReactNode }) => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = stored ? stored === "dark" : systemPrefersDark;

    setIsDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    document.documentElement.classList.toggle("dark", nextIsDark);
    window.localStorage.setItem("theme", nextIsDark ? "dark" : "light");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <div className="flex items-center gap-2">
          {leftContent}
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group" aria-label="Warriors Gym Home">
          <Shield className="h-7 w-7 text-primary transition-transform group-hover:scale-110" />
          <span className="font-display font-extrabold text-lg tracking-tight text-foreground">
            Warriors <span className="text-primary">Gym</span>
          </span>
        </a>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground"
            aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
            onClick={toggleTheme}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {/* (Navigation masquée tant que l'utilisateur n'est pas connecté) */}
        </div>
      </div>
    </header>
  );
};

export default Header;
