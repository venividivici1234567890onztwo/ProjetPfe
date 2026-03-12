import { Link } from "react-router-dom";
import { ArrowLeft, Shield, MessageCircle, Bot, BarChart3, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const About = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="border-b border-border bg-gradient-to-b from-background/80 to-background/40 backdrop-blur">
        <header className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Retour à l&apos;accueil
          </Link>
          <Link to="/" className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-display font-bold text-lg tracking-tight">
              Warriors <span className="text-primary">Gym</span>
            </span>
          </Link>
          <div className="hidden sm:flex gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Se connecter</Link>
            </Button>
            <Button asChild size="sm" className="glow-green">
              <Link to="/signup">Créer un compte</Link>
            </Button>
          </div>
        </header>
      </div>

      <main className="container mx-auto px-4 py-10 md:py-16 space-y-10 md:space-y-16 max-w-5xl">
        {/* Hero intro */}
        <section className="grid md:grid-cols-[2fr,1.3fr] gap-10 items-start">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
              Plateforme bien-être étudiant
            </p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black leading-tight mb-4">
              Bienvenue sur <span className="text-gradient-warrior">Warriors Gym</span>
              <span className="block text-xl sm:text-2xl mt-2">Ton allié bien-être étudiant</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Warriors Gym est une plateforme web innovante, conçue spécialement pour les étudiants qui
              luttent contre le stress des exams, la fatigue et le manque de motivation. Inspirée par le
              thème des <span className="font-semibold">guerriers du quotidien</span>, elle t&apos;aide à
              booster ta santé physique et mentale grâce à des outils intelligents et gratuits.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card/60 p-5 sm:p-6 space-y-3 shadow-lg shadow-black/30">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Créée par un étudiant
            </p>
            <p className="font-display text-lg font-semibold">
              Par un étudiant, pour les étudiants
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Warriors Gym est développée par <span className="font-medium">Aziz Jemi</span>, étudiant en
              Génie Logiciel à l&apos;ISI Kef. Pas de pubs intrusives, pas de frais cachés – juste des
              outils pour t&apos;aider à <span className="font-semibold">conquérir ta forme</span> et
              protéger ta santé mentale.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                React &amp; Node.js
              </span>
              <span className="rounded-full bg-secondary/10 px-3 py-1 text-xs text-secondary">
                OpenAI &amp; Data Science
              </span>
              <span className="rounded-full bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
                Pensé pour les étudiants
              </span>
            </div>
          </div>
        </section>

        {/* Stack / why section */}
        <section className="grid md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold">Pourquoi Warriors Gym ?</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              La vie étudiante, c&apos;est des <span className="font-medium">nuits courtes</span>, du{" "}
              <span className="font-medium">stress</span> et souvent peu de temps pour le sport. Warriors
              Gym combine <span className="font-medium">IA</span>, <span className="font-medium">communauté</span> et{" "}
              <span className="font-medium">analyse de données</span> pour t&apos;accompagner au quotidien.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card/60 p-5 space-y-2 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground mb-1">Une stack moderne au service de ton bien-être</p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                <span className="font-medium">React</span> pour une interface fluide et moderne
              </li>
              <li>
                <span className="font-medium">Node.js &amp; Socket.io</span> pour le chat en temps réel
              </li>
              <li>
                <span className="font-medium">OpenAI</span> pour le coaching IA personnalisé
              </li>
              <li>
                <span className="font-medium">Python &amp; Data Science</span> pour analyser tes données et
                prévenir le burnout
              </li>
            </ul>
            <p className="text-xs text-muted-foreground/80 pt-1">
              Accessible depuis ton téléphone ou ton ordinateur – parfait pour une pause entre deux cours.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="space-y-6">
          <h2 className="font-display text-2xl font-bold">Fonctionnalités principales</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card/70 p-5 space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary mb-1">
                <Bot className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">Chatbot IA Coach</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ton assistant personnel 24/7. Pose-lui des questions sur l&apos;entraînement, la nutrition
                ou la gestion du stress avant un exam, et reçois des conseils adaptés à ton rythme d&apos;étudiant.
              </p>
              <p className="text-xs text-muted-foreground">
                Exemple : &quot;Quel programme pour perdre du poids en révisant ?&quot;
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card/70 p-5 space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary mb-1">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">Chat entre étudiants</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Trouve des partenaires de motivation, organise des sessions sport, partage des tips et
                relève des défis avec d&apos;autres étudiants, en toute sécurité.
              </p>
              <p className="text-xs text-muted-foreground">
                Matching simple basé sur ton niveau, tes horaires et tes objectifs.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card/70 p-5 space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary mb-1">
                <BarChart3 className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">Insights Data Science</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Saisis ton sommeil, ton énergie, ton stress, et laisse les modèles de Data Science analyser
                les tendances pour te donner des recommandations concrètes.
              </p>
              <p className="text-xs text-muted-foreground">
                Exemple : &quot;Ton risque fatigue est à 45% – ajoute un jour de repos !&quot;
              </p>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="grid md:grid-cols-[1.3fr,1.7fr] gap-8 items-start">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold">Sécurité et confidentialité</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tes données sont sensibles et précieuses. Warriors Gym intègre des mesures inspirées des
              principes <span className="font-medium">OWASP</span> : JWT sécurisé, sanitization contre XSS
              et injections, rate limiting, et analyses anonymisées.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card/60 p-5 text-sm text-muted-foreground leading-relaxed">
            <p>
              Tu gardes le contrôle : tout suivi avancé se fait avec{" "}
              <span className="font-medium">opt-in clair</span>, et aucune donnée personnelle n&apos;est
              partagée sans ton accord. L&apos;objectif est simple : t&apos;aider à aller mieux, pas te
              surveiller.
            </p>
          </div>
        </section>

        {/* How to start + contact */}
        <section className="grid md:grid-cols-[1.6fr,1.4fr] gap-8 items-start">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold">Comment commencer ?</h2>
            <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
              <li>Inscris-toi gratuitement en 30 secondes (email ou Google).</li>
              <li>Explore ton dashboard pour découvrir tes premiers insights.</li>
              <li>
                Lance une conversation avec le coach IA ou trouve un partenaire de chat pour te motiver.
              </li>
            </ol>
            <div className="flex flex-wrap gap-3 pt-3">
              <Button asChild size="sm" className="glow-green">
                <Link to="/signup">Créer mon compte</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link to="/login">J&apos;ai déjà un compte</Link>
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/70 p-5 space-y-3">
            <p className="font-display text-lg font-semibold">Une app pensée pour les étudiants tunisiens</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Warriors Gym n&apos;est pas juste une app : c&apos;est un allié pour garder un{" "}
              <span className="font-medium">esprit sain dans un corps sain</span>, en phase avec la réalité
              des campus tunisiens.
            </p>
            <div className="flex items-center gap-3 pt-1 text-sm text-muted-foreground">
              <Mail className="h-4 w-4 text-primary" />
              <a
                href="mailto:azizjemi072@gmail.com"
                className="underline underline-offset-2 hover:text-primary"
              >
                azizjemi072@gmail.com
              </a>
            </div>
            <p className="text-xs text-muted-foreground/80 pt-2">
              Créée par <span className="font-medium">Aziz Jemi</span> – Étudiant en Génie Logiciel à
              l&apos;ISI Kef.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;

