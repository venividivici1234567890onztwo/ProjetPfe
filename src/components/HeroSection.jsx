import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Users, TrendingUp } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import studentsImg from "@/assets/students.jpg";

const stats = [
  { icon: Users, value: "2,500+", label: "Étudiants actifs" },
  { icon: Zap, value: "95%", label: "Satisfaction" },
  { icon: TrendingUp, value: "40%", label: "Moins de stress" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16" aria-label="Hero">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Students training together in a gym"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute top-20 right-0 w-72 h-72 bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-6">
                🛡️ Student Well-Being Platform
              </span>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] text-foreground mb-6">
                Devenez un{" "}
                <span className="text-gradient-warrior">Warrior</span>
                <br />
                <span className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl">
                  Corps en Forme, Esprit Fort
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-muted-foreground text-base sm:text-lg max-w-lg mb-8 leading-relaxed"
            >
              Conseils IA pour sport, nutrition, santé mentale. Trouvez partenaires étudiants et analysez
              vos données anti-burnout.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground font-bold text-base px-8 py-6 rounded-xl glow-green hover:brightness-110 transition-all"
                aria-label="Commencer gratuitement"
              >
                <Link to="/login">
                  Commencer Gratuitement
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-border text-foreground font-semibold text-base px-8 py-6 rounded-xl hover:border-primary/40 hover:text-primary transition-all"
                aria-label="En savoir plus sur Warriors Gym"
              >
                <Link to="/about">En savoir plus</Link>
              </Button>
            </motion.div>

            {/* Mini stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap gap-8 mt-12"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-xl text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Student image */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute -inset-4 bg-primary/15 rounded-3xl blur-2xl" />
              {/* Green accent border */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/40 via-transparent to-secondary/30" />
              <img
                src={studentsImg}
                alt="Two students ready for training"
                className="relative rounded-2xl w-full max-w-md object-cover shadow-2xl"
              />
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl px-4 py-3 glow-green-sm">
                <p className="font-display font-bold text-sm text-foreground">Rejoins la team 💪</p>
                <p className="text-xs text-muted-foreground">+120 nouveaux ce mois</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Diagonal accent lines */}
      <div className="absolute -bottom-4 left-8 w-24 h-1 bg-primary/40 rotate-[-30deg] hidden md:block" />
      <div className="absolute top-32 right-12 w-16 h-1 bg-primary/30 rotate-[30deg] hidden md:block" />
    </section>
  );
};

export default HeroSection;

