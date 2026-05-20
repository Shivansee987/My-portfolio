import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/portrait.jpg";
import goldTexture from "@/assets/gold-texture.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shivansee — Frontend Developer & Product Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Shivansee — frontend developer building modern, scalable digital experiences with clean UI and product engineering thinking.",
      },
      { property: "og:title", content: "Shivansee — Frontend Developer & Product Engineer" },
      {
        property: "og:description",
        content:
          "Building modern web experiences with clean UI & scalable engineering.",
      },
      { property: "og:image", content: portrait },
    ],
  }),
  component: Portfolio,
});

const posts = [
  {
    tag: "Milestone",
    date: "Internship",
    title: "A new chapter at Social[CX]",
    body: "Excited to start my journey as a Product Development Intern at Social[CX], where I'll be working on modern web applications, UI development, and scalable digital experiences. Looking forward to learning, building, and growing through real-world product engineering.",
  },
  {
    tag: "Project",
    date: "In progress",
    title: "Digitizing government academic processes",
    body: "Currently working on a government-oriented analytics and evaluation platform focused on digitizing academic processes through dashboards, automation, and structured data systems using React.js, Django REST Framework, and PostgreSQL.",
  },
  {
    tag: "Craft",
    date: "Note",
    title: "On clean UI and scalable frontends",
    body: "Passionate about creating clean UI, responsive web applications, and scalable frontend systems that combine design, performance, and functionality to deliver impactful user experiences.",
  },
  {
    tag: "Reflection",
    date: "Lesson",
    title: "Code teaches more than syntax",
    body: "Every project teaches something beyond coding — problem solving, system thinking, collaboration, and how technology can create real-world impact. Continuously learning and improving one build at a time.",
  },
  {
    tag: "Growth",
    date: "Remote",
    title: "International remote internship exposure",
    body: "Grateful to gain international remote internship exposure while enhancing my frontend development skills, product thinking, and understanding of modern development workflows in collaborative environments.",
  },
  {
    tag: "Philosophy",
    date: "Manifesto",
    title: "Beyond the code",
    body: "Building modern digital experiences isn't just about writing code — it's about creating systems that are intuitive, scalable, efficient, and meaningful for users.",
  },
];

const stack = [
  "React.js", "TypeScript", "Next.js", "Tailwind CSS",
  "Django REST", "PostgreSQL", "Node.js", "Framer Motion",
  "Figma", "Git", "REST APIs", "System Design",
];

function Portfolio() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Stack />
      <PostsSection />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <a href="#top" className="font-serif text-xl tracking-tight">
          Shivansee<span className="text-gold">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <a href="#about" className="hover:text-gold transition-colors">About</a>
          <a href="#work" className="hover:text-gold transition-colors">Work</a>
          <a href="#posts" className="hover:text-gold transition-colors">Journal</a>
          <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
        </nav>
        <a
          href="https://www.linkedin.com/in/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-[0.2em] border border-gold/40 text-gold px-4 py-2 hover:bg-gold hover:text-primary-foreground transition-all"
        >
          LinkedIn
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen grain pt-28 pb-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left — type */}
        <div className="lg:col-span-7 animate-fade-up">
          <div className="flex items-center gap-3 mb-8 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span className="w-8 h-px bg-gold" />
            <span>Vol. 01 · Portfolio</span>
            <span>·</span>
            <span>MMXXVI</span>
          </div>

          <h1 className="font-serif text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.95] tracking-tight">
            Frontend
            <br />
            <span className="italic gold-gradient">developer</span>
            <br />
            with a product
            <br />
            <span className="italic">mind.</span>
          </h1>

          <p className="mt-10 max-w-xl text-base lg:text-lg text-muted-foreground leading-relaxed">
            I'm <span className="text-foreground">Shivansee</span> — building modern web experiences
            with clean UI, scalable architecture, and a deep care for the people on the other side
            of the screen.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href="#posts"
              className="group inline-flex items-center gap-3 bg-gold text-primary-foreground px-7 py-4 text-xs uppercase tracking-[0.25em] hover:bg-gold-soft transition-colors"
            >
              Read the journal
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-foreground/80 hover:text-gold transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Right — portrait */}
        <div className="lg:col-span-5 relative animate-fade-up">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={portrait}
              alt="Portrait of Shivansee"
              width={1024}
              height={1280}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 vignette pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[10px] uppercase tracking-[0.3em] text-gold-soft/80">
              <span>Shivansee · 2026</span>
              <span>N° 001</span>
            </div>
          </div>
          <div className="absolute -top-4 -left-4 w-24 h-24 border-l border-t border-gold/60" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r border-b border-gold/60" />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Clean UI", "Scalable Systems", "Product Thinking", "React", "Design Engineering", "Performance"];
  return (
    <div className="relative border-y border-border/40 py-6 overflow-hidden">
      <div className="flex gap-16 whitespace-nowrap animate-marquee">
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="font-serif italic text-3xl md:text-5xl text-foreground/30 flex items-center gap-16">
            {w}
            <span className="text-gold not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="relative py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-6">— About</p>
          <h2 className="font-serif text-5xl lg:text-6xl leading-tight">
            A short
            <br />
            <span className="italic">introduction.</span>
          </h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6 space-y-8">
          <p className="font-serif text-2xl lg:text-3xl leading-snug text-foreground/90">
            Passionate about creating modern, user-centric web applications and professional
            digital experiences using frontend technologies and smart system design.
          </p>
          <p className="text-base text-muted-foreground leading-relaxed">
            Focused on building scalable platforms, interactive dashboards, and impactful products
            with clean architecture and performance-driven development. Currently a Product
            Development Intern at <span className="text-gold">Social[CX]</span>, exploring how
            engineering meets design in real-world products.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-6">
            <Stat n="6+" label="Live projects" />
            <Stat n="2026" label="Currently shipping" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="border-t border-border/60 pt-4">
      <div className="font-serif text-4xl text-gold">{n}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
    </div>
  );
}

function Stack() {
  return (
    <section id="work" className="relative py-24 px-6 lg:px-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">— Toolkit</p>
            <h2 className="font-serif text-4xl lg:text-5xl">The instruments.</h2>
          </div>
          <span className="hidden md:block text-xs uppercase tracking-[0.3em] text-muted-foreground">
            12 disciplines
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {stack.map((item, i) => (
            <div
              key={item}
              className="group relative border-t border-border/40 py-6 px-2 hover:bg-accent/30 transition-colors"
            >
              <span className="absolute top-6 left-2 text-[10px] text-gold/60 font-sans">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-serif text-2xl pl-8 group-hover:text-gold transition-colors">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PostsSection() {
  return (
    <section id="posts" className="relative py-32 px-6 lg:px-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-6">— The Journal</p>
            <h2 className="font-serif text-5xl lg:text-7xl leading-[0.95]">
              Notes from
              <br />
              <span className="italic gold-gradient">the build.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 text-muted-foreground leading-relaxed self-end">
            A curated archive of writing, milestones, and reflections — pulled from my LinkedIn.
            Each entry is a small window into how I think about product, craft, and the work.
          </p>
        </div>

        <div className="hairline mb-12" />

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {posts.map((p, i) => (
            <article key={i} className="group relative">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-6">
                <span className="text-gold">{p.tag}</span>
                <span>{String(i + 1).padStart(2, "0")} / {String(posts.length).padStart(2, "0")}</span>
              </div>
              <h3 className="font-serif text-3xl lg:text-4xl leading-tight mb-5 group-hover:text-gold transition-colors">
                {p.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-[15px]">
                {p.body}
              </p>
              <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.25em] text-muted-foreground">
                <span>{p.date}</span>
                <a
                  href="https://www.linkedin.com/in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold hover:text-gold-soft transition-colors"
                >
                  Read on LinkedIn →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 lg:px-12 border-t border-border/40 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url(${goldTexture})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          maskImage: "linear-gradient(180deg, transparent, black 40%, black 60%, transparent)",
        }}
      />
      <div className="relative max-w-5xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold mb-8">— Get in touch</p>
        <h2 className="font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.95]">
          Let's build something
          <br />
          <span className="italic gold-gradient">worth keeping.</span>
        </h2>
        <p className="mt-10 max-w-xl mx-auto text-muted-foreground">
          Open to product engineering roles, frontend collaborations, and the occasional thoughtful
          freelance project.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href="https://www.linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-primary-foreground px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-gold-soft transition-colors"
          >
            Connect on LinkedIn
          </a>
          <a
            href="mailto:hello@shivansee.dev"
            className="border border-gold/50 text-gold px-8 py-4 text-xs uppercase tracking-[0.25em] hover:bg-gold hover:text-primary-foreground transition-colors"
          >
            Send an email
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border/40 py-10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
        <span>© MMXXVI · Shivansee</span>
        <span className="font-serif italic text-base normal-case tracking-normal text-foreground/60">
          Crafted in the quiet hours.
        </span>
        <span>Vol. 01 — Edition One</span>
      </div>
    </footer>
  );
}
