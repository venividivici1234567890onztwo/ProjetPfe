import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bot, MessageCircle, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const cards = [
  {
    icon: Bot,
    title: "Chatbot IA Coach",
    description:
      "Conseils personnalisés entraînements, nutrition et gestion du stress. Votre coach virtuel disponible 24/7.",
    accent: "primary",
    cta: "Essayer le coach",
  },
  {
    icon: MessageCircle,
    title: "Chat Étudiant",
    description:
      "Trouvez partenaires pour sport et motivation. Créez des groupes et relevez des défis ensemble.",
    accent: "secondary",
    cta: "Trouver un partenaire",
  },
  {
    icon: BarChart3,
    title: "Insights Data Science",
    description:
      "Visualisez sommeil, stress et prédisez risques de burnout grâce à l'analyse de vos données.",
    accent: "primary",
    cta: "Voir mes insights",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: "easeOut" },
  }),
};

const TeaserCards = () => {
  return (
    <section className="relative py-24 bg-gradient-warrior" aria-label="Features">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary text-sm font-semibold tracking-widest uppercase mb-3">
            Fonctionnalités
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-foreground mb-4">
            Vos outils de <span className="text-gradient-warrior">Warrior</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tout ce dont vous avez besoin pour performer et rester en forme.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="group relative rounded-2xl border border-border bg-card p-8 hover:border-primary/40 transition-all duration-300 hover:glow-green-sm flex flex-col"
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 ${
                  card.accent === "primary"
                    ? "bg-primary/10 text-primary"
                    : "bg-secondary/10 text-secondary"
                } group-hover:scale-110 transition-transform duration-300`}
              >
                <card.icon className="h-7 w-7" />
              </div>

              <h3 className="font-display font-bold text-xl text-foreground mb-3">{card.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                {card.description}
              </p>

              <Button
                asChild
                variant="ghost"
                className="w-fit p-0 h-auto text-primary hover:text-primary font-semibold text-sm group/btn"
              >
                <Link to="/login">
                  {card.cta}
                  <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </Button>

              {/* Hover accent line */}
              <div className="absolute bottom-0 left-8 right-8 h-0.5 bg-primary/0 group-hover:bg-primary/50 transition-all duration-300 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeaserCards;

