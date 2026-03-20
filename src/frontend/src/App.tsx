import {
  Award,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  Globe,
  Heart,
  Leaf,
  Menu,
  Moon,
  RefreshCw,
  Shield,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// ─── Header ────────────────────────────────────────────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Specialties", href: "#specialties" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 group"
            data-ocid="header.link"
          >
            <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center flex-shrink-0">
              <span className="font-serif text-white font-bold text-sm tracking-wide">
                MH
              </span>
            </div>
            <div className="hidden sm:block">
              <div className="font-serif text-heading font-semibold text-base leading-tight">
                Mythri Suthar
              </div>
              <div className="font-sans text-xs text-body">
                CHt. | Hypnotherapist
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
                className="font-sans text-sm font-medium text-body hover:text-teal transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              data-ocid="header.book_appointment.button"
              className="inline-flex items-center gap-2 bg-teal text-white font-sans font-semibold text-sm px-5 py-2.5 rounded-full hover:opacity-90 transition-opacity duration-200"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden p-2 text-body hover:text-teal transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="header.mobile_menu.toggle"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-border"
          >
            <nav className="flex flex-col px-4 py-3 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-sans text-sm font-medium text-body hover:text-teal py-2.5 border-b border-border/50 last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-teal text-white font-sans font-semibold text-sm px-5 py-2.5 rounded-full"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="pt-16 md:pt-20 bg-cool-band min-h-[90vh] flex items-center"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-teal font-sans text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              Certified Clinical Hypnotherapist · 5+ Years
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-heading leading-[1.15] mb-6">
              Healing Begins <span className="italic text-gold">Within</span>
              <br />
              <span className="text-3xl md:text-4xl lg:text-[2.8rem] font-medium">
                Compassionate Hypnotherapy
              </span>
              <br />
              <span className="text-3xl md:text-4xl lg:text-[2.8rem] font-medium">
                for Mind &amp; Soul
              </span>
            </h1>
            <p className="font-sans text-base md:text-lg text-body leading-relaxed mb-8 max-w-xl">
              With over 5 years of dedicated practice, Mythri Suthar brings
              evidence-informed hypnotherapy to those seeking lasting
              transformation in mental health and emotional well-being.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                data-ocid="hero.schedule_consultation.button"
                className="inline-flex items-center justify-center gap-2 bg-cta-gradient text-white font-sans font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-full shadow-card hover:shadow-card-hover transition-shadow duration-300"
              >
                <Calendar className="w-4 h-4" />
                Schedule a Consultation
              </a>
              <a
                href="#about"
                data-ocid="hero.learn_more.button"
                className="inline-flex items-center justify-center gap-2 bg-white text-teal border-2 font-sans font-semibold text-sm px-8 py-4 rounded-full hover:bg-secondary transition-colors duration-200"
                style={{ borderColor: "oklch(var(--primary))" }}
              >
                Learn More
              </a>
            </div>
            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              {["GHSC", "IPHM", "AHA (AUS)", "AHA (USA)"].map((badge) => (
                <span
                  key={badge}
                  className="font-sans text-xs font-semibold text-teal bg-white/80 px-3 py-1.5 rounded-full border border-border shadow-xs"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div
                className="absolute -inset-4 rounded-[2rem] opacity-30"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(var(--cta-from)), oklch(var(--cta-to)))",
                }}
              />
              <div className="relative overflow-hidden rounded-[1.75rem] shadow-card-hover">
                <img
                  src="/assets/generated/dr-mythri-portrait.dim_600x700.jpg"
                  alt="Mythri Suthar — Clinical Hypnotherapist"
                  className="w-full max-w-[380px] lg:max-w-[440px] object-cover"
                  loading="eager"
                />
              </div>
              {/* Floating credential badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-sans text-xs font-bold text-heading">
                    4 International
                  </div>
                  <div className="font-sans text-xs text-body">
                    Accreditations
                  </div>
                </div>
              </div>
              {/* Language badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card px-4 py-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-gold" />
                <span className="font-sans text-xs font-semibold text-heading">
                  EN · HI
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-[2rem] opacity-20"
                style={{ backgroundColor: "oklch(var(--accent))" }}
              />
              <div className="relative overflow-hidden rounded-[1.75rem] shadow-card">
                <img
                  src="/assets/generated/dr-mythri-portrait.dim_600x700.jpg"
                  alt="About Mythri Suthar"
                  className="w-full max-w-sm object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative dots */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 grid grid-cols-4 gap-1.5">
                {Array.from({ length: 16 }, (_, i) => `dot-${i}`).map(
                  (dotKey) => (
                    <div
                      key={dotKey}
                      className="w-1.5 h-1.5 rounded-full bg-gold opacity-40"
                    />
                  ),
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="inline-flex items-center gap-2 text-gold font-sans text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-8 h-px bg-gold inline-block" />
              About
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-heading mb-6">
              Mythri Suthar
            </h2>
            <div className="space-y-4 font-sans text-base text-body leading-relaxed">
              <p>
                Welcome to a space of healing, transformation, and renewed hope.
                I am Mythri Suthar, a certified Clinical Hypnotherapist with
                over five years of dedicated practice in the art and science of
                hypnotherapy.
              </p>
              <p>
                My journey into hypnotherapy was driven by a profound belief in
                the mind's innate capacity to heal itself. I hold accreditation
                from the General Hypnotherapy Standards Council (GHSC), the
                International Practitioners of Holistic Medicine (IPHM), the
                Australian Hypnotherapy Association (AHA), and the American
                Hypnosis Association (AHA) — credentials that reflect my
                unwavering commitment to the highest professional and ethical
                standards in clinical practice.
              </p>
              <p>
                My work is rooted in compassion. I specialize in{" "}
                <strong className="text-teal font-semibold">
                  Mental Health Therapy
                </strong>{" "}
                and{" "}
                <strong className="text-teal font-semibold">
                  Child &amp; Adolescent Therapy
                </strong>
                , areas where I have witnessed the profound impact that gentle,
                guided hypnotherapy can have on restoring emotional balance and
                building inner resilience.
              </p>
              <p>
                Whether you are navigating anxiety, emotional challenges,
                childhood trauma, or seeking to empower your child's confidence
                and mental well-being, I am here to walk this journey with you.
              </p>
              <p className="italic text-sm">
                I consult in{" "}
                <strong className="not-italic font-semibold">English</strong>{" "}
                and <strong className="not-italic font-semibold">Hindi</strong>,
                ensuring care that is accessible and culturally sensitive.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Mental Health Therapy",
                "Child & Adolescent Therapy",
                "Trauma-Informed Care",
                "Evidence-Informed Practice",
              ].map((tag) => (
                <span
                  key={tag}
                  className="font-sans text-xs font-semibold text-teal bg-secondary px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Specialties Section ──────────────────────────────────────────────────
const specialties = [
  {
    icon: Brain,
    title: "Mental Health Therapy",
    desc: "Evidence-informed hypnotherapy for anxiety, depression, and emotional regulation.",
  },
  {
    icon: Heart,
    title: "Child & Adolescent Therapy",
    desc: "Safe, age-appropriate therapeutic environments nurturing young minds.",
  },
  {
    icon: Leaf,
    title: "Anxiety & Stress Relief",
    desc: "Gentle techniques to calm the nervous system and restore inner peace.",
  },
  {
    icon: Shield,
    title: "Emotional Resilience Building",
    desc: "Empowering clients to develop lasting coping strategies and strength.",
  },
  {
    icon: Sparkles,
    title: "Trauma-Informed Hypnotherapy",
    desc: "Compassionate healing modalities for trauma recovery and integration.",
  },
  {
    icon: Star,
    title: "Confidence & Self-Esteem",
    desc: "Transforming limiting beliefs into authentic self-worth and confidence.",
  },
  {
    icon: RefreshCw,
    title: "Behavioral Pattern Transformation",
    desc: "Rewiring unconscious patterns to support lasting positive change.",
  },
  {
    icon: Moon,
    title: "Sleep & Relaxation Therapy",
    desc: "Restoring restful sleep and deep relaxation through guided hypnosis.",
  },
];

function SpecialtiesSection() {
  return (
    <section id="specialties" className="bg-warm-beige py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 text-gold font-sans text-xs font-semibold uppercase tracking-widest mb-4">
            <span className="w-8 h-px bg-gold inline-block" />
            Areas of Practice
            <span className="w-8 h-px bg-gold inline-block" />
          </div>
          <h2 className="font-serif text-3xl md:text-[2.5rem] font-bold text-heading">
            Specialties &amp; Expertise
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {specialties.map((spec, i) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={spec.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                data-ocid={`specialties.item.${i + 1}`}
                className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-teal transition-colors duration-300">
                  <Icon className="w-5 h-5 text-teal group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-serif text-base font-semibold text-heading mb-2 leading-snug">
                  {spec.title}
                </h3>
                <p className="font-sans text-sm text-body leading-relaxed">
                  {spec.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Education Section ────────────────────────────────────────────────────
const credentials = [
  {
    abbr: "GHSC",
    title: "General Hypnotherapy Standards Council",
    detail: "Registered & Accredited Member",
    icon: Award,
  },
  {
    abbr: "IPHM",
    title: "International Practitioners of Holistic Medicine",
    detail: "Certified Practitioner",
    icon: BookOpen,
  },
  {
    abbr: "AHA",
    title: "Australian Hypnotherapy Association",
    detail: "Professional Member",
    icon: Globe,
  },
  {
    abbr: "AHA",
    title: "American Hypnosis Association",
    detail: "Certified Member",
    icon: Star,
  },
  {
    abbr: "Clinical",
    title: "Specialized Clinical Training",
    detail:
      "Advanced training in Mental Health Hypnotherapy and Child & Adolescent Therapeutic Modalities",
    icon: Brain,
  },
  {
    abbr: "Languages",
    title: "Multilingual Consultations",
    detail:
      "Sessions available in English and Hindi for culturally sensitive care",
    icon: Globe,
  },
];

function EducationSection() {
  return (
    <section id="education" className="bg-white py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 text-gold font-sans text-xs font-semibold uppercase tracking-widest mb-4">
            <span className="w-8 h-px bg-gold inline-block" />
            Credentials
            <span className="w-8 h-px bg-gold inline-block" />
          </div>
          <h2 className="font-serif text-3xl md:text-[2.5rem] font-bold text-heading">
            Education &amp; Qualifications
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {credentials.map((cred, i) => {
            const Icon = cred.icon;
            return (
              <motion.div
                key={`${cred.abbr}-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-ocid={`education.item.${i + 1}`}
                className="group relative bg-white border border-border rounded-2xl p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Accent stripe */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{
                    background:
                      "linear-gradient(90deg, oklch(var(--cta-from)), oklch(var(--cta-to)))",
                  }}
                />
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <span className="font-sans text-xs font-bold uppercase tracking-widest text-gold block mb-1">
                      {cred.abbr}
                    </span>
                    <h3 className="font-serif text-base font-semibold text-heading leading-snug mb-2">
                      {cred.title}
                    </h3>
                    <p className="font-sans text-sm text-body leading-relaxed">
                      {cred.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Section ───────────────────────────────────────────────────
const whyChoose = [
  {
    icon: Award,
    title: "Internationally Accredited",
    desc: "Holding four prestigious international credentials, Mythri maintains the highest standards of clinical excellence and ethical practice.",
  },
  {
    icon: Heart,
    title: "Compassionate, Child-Friendly Care",
    desc: "Specialized in Child & Adolescent Therapy, creating a safe, warm, and age-appropriate therapeutic environment where young clients feel seen and supported.",
  },
  {
    icon: Sparkles,
    title: "Holistic & Personalized Approach",
    desc: "Every session is uniquely tailored to the individual, integrating evidence-informed techniques for lasting, transformative outcomes.",
  },
];

function WhyChooseSection() {
  return (
    <section className="bg-warm-beige py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 text-gold font-sans text-xs font-semibold uppercase tracking-widest mb-4">
            <span className="w-8 h-px bg-gold inline-block" />
            Trust & Care
            <span className="w-8 h-px bg-gold inline-block" />
          </div>
          <h2 className="font-serif text-3xl md:text-[2.5rem] font-bold text-heading">
            Why Patients Choose Mythri Suthar
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {whyChoose.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                data-ocid={`why_choose.item.${i + 1}`}
                className="bg-white rounded-2xl p-8 shadow-card text-center group hover:shadow-card-hover transition-shadow duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-cta-gradient flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-xl font-bold text-heading mb-3">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-body leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 bg-cta-gradient rounded-2xl p-8 md:p-12 text-center text-white shadow-card"
        >
          <h3 className="font-serif text-2xl md:text-3xl font-bold mb-3">
            Begin Your Journey to Healing Today
          </h3>
          <p className="font-sans text-sm md:text-base opacity-90 max-w-xl mx-auto mb-7">
            Take the first step towards lasting transformation. Schedule a
            confidential consultation with Mythri Suthar.
          </p>
          <a
            href="#contact"
            data-ocid="why_choose.cta.button"
            className="inline-flex items-center gap-2 bg-white font-sans font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-full hover:opacity-90 transition-opacity"
            style={{ color: "oklch(var(--primary))" }}
          >
            <Calendar className="w-4 h-4" />
            Book a Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────
function ContactSection() {
  return (
    <section id="contact" className="bg-white py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 text-gold font-sans text-xs font-semibold uppercase tracking-widest mb-4">
            <span className="w-8 h-px bg-gold inline-block" />
            Get in Touch
            <span className="w-8 h-px bg-gold inline-block" />
          </div>
          <h2 className="font-serif text-3xl md:text-[2.5rem] font-bold text-heading mb-5">
            Ready to Start Your Healing Journey?
          </h2>
          <p className="font-sans text-base text-body leading-relaxed max-w-xl mx-auto mb-10">
            Reach out to schedule a confidential consultation. I offer sessions
            in both English and Hindi, and am committed to providing you with a
            safe, compassionate, and transformative experience.
          </p>

          {/* Contact Card */}
          <div className="bg-secondary rounded-3xl p-8 md:p-12 shadow-card max-w-2xl mx-auto">
            <div className="space-y-5">
              {[
                {
                  icon: CheckCircle2,
                  text: "Confidential one-on-one sessions",
                },
                { icon: CheckCircle2, text: "Available in English & Hindi" },
                { icon: CheckCircle2, text: "Child & Adult therapy offered" },
                { icon: CheckCircle2, text: "Evidence-informed hypnotherapy" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 text-left"
                  >
                    <Icon className="w-5 h-5 text-teal flex-shrink-0" />
                    <span className="font-sans text-sm font-medium text-body">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-8">
              <a
                href="mailto:contact@mythrisuthar.com"
                data-ocid="contact.book_appointment.button"
                className="inline-flex items-center gap-2 bg-cta-gradient text-white font-sans font-bold text-sm uppercase tracking-wider px-10 py-4 rounded-full shadow-card hover:shadow-card-hover transition-shadow duration-300"
              >
                <Calendar className="w-4 h-4" />
                Book an Appointment
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-teal text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <span className="font-serif text-white font-bold text-sm">
                  MH
                </span>
              </div>
              <div>
                <div className="font-serif font-semibold text-white">
                  Mythri Suthar
                </div>
                <div className="font-sans text-xs text-white/70">
                  CHt. | Hypnotherapist
                </div>
              </div>
            </div>
            <p className="font-sans text-sm text-white/70 leading-relaxed">
              Compassionate, evidence-informed hypnotherapy for lasting
              transformation.
            </p>
          </div>

          {/* Credentials */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4">
              Credentials
            </h4>
            <div className="space-y-1.5">
              {[
                "GHSC — General Hypnotherapy Standards Council",
                "IPHM — International Practitioners of Holistic Medicine",
                "AHA — Australian Hypnotherapy Association",
                "AHA — American Hypnosis Association",
              ].map((c) => (
                <p key={c} className="font-sans text-xs text-white/70">
                  {c}
                </p>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4">
              Navigation
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Home", href: "#home" },
                { label: "About", href: "#about" },
                { label: "Specialties", href: "#specialties" },
                { label: "Education", href: "#education" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-sans text-sm text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-white/60">
            Languages: English | Hindi
          </p>
          <p className="font-sans text-xs text-white/60 text-center">
            © {year} Mythri Suthar. Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/90 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SpecialtiesSection />
        <EducationSection />
        <WhyChooseSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
