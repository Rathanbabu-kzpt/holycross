import type { Metadata } from "next";
import Image from "next/image";
import {
  Anchor,
  Award,
  BookOpen,
  BookOpenCheck,
  Briefcase,
  CheckCircle2,
  Eye,
  Flame,
  GraduationCap,
  HandHeart,
  Heart,
  Brain,
  Leaf,
  Lightbulb,
  MessageSquareQuote,
  Music,
  Palette,
  Quote,
  Rocket,
  School,
  Shield,
  Sparkles,
  Target,
  Trophy,
  UserCog,
  Users,
} from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { ButterflySwarm } from "@/components/decor/Flying";
import { school } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${school.name}, ${school.place} \u2014 our story, vision, mission, educational philosophy, history and more.`,
};

const commitments = [
  { icon: GraduationCap, title: "Academic Excellence", text: "Building strong foundations of knowledge, understanding, and creativity.", color: "from-crimson to-[#ff6a3d]" },
  { icon: Heart, title: "Moral & Value Formation", text: "Nurturing honesty, discipline, respect, responsibility, compassion and integrity.", color: "from-royal to-[#7b5cff]" },
  { icon: Lightbulb, title: "Scientific Temper & Innovation", text: "Encouraging curiosity, experimentation, logical reasoning and creative thinking.", color: "from-[#f59e0b] to-gold" },
  { icon: Trophy, title: "Sports & Physical Development", text: "Promoting fitness, teamwork, leadership, perseverance and sportsmanship.", color: "from-[#059669] to-[#34d399]" },
  { icon: Palette, title: "Cultural & Creative Development", text: "Providing opportunities for students to discover and express their talents.", color: "from-crimson to-[#ff6a3d]" },
  { icon: Users, title: "Leadership & Social Responsibility", text: "Forming confident individuals who respect diversity, serve others and contribute to the common good.", color: "from-royal to-[#7b5cff]" },
];

const management = [
  { icon: Briefcase, role: "Correspondent", text: "Oversees the school\u2019s administration, growth and long-term direction." },
  { icon: UserCog, role: "Principal", text: "Leads academics, teachers and the day-to-day life of the school." },
  { icon: BookOpenCheck, role: "Academic Coordinators", text: "Plan the curriculum, assessments and classroom support for each stage." },
  { icon: Users, role: "Teaching Staff", text: "Dedicated teachers who know, guide and encourage every child." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About Us"
        title="Our story,"
        highlight="our values"
        intro={`${school.name}, ${school.place} \u2014 a place where learning is joyful, discipline is gentle and every child is valued.`}
        image="/images/welcome-main.jpg"
        sections={[
          { label: "Who We Are", href: "#who-we-are", icon: School },
          { label: "Vision & Mission", href: "#vision-mission", icon: Target },
          { label: "Philosophy", href: "#philosophy", icon: Brain },
          { label: "Our History", href: "#history", icon: BookOpen },
          { label: "Principal\u2019s Message", href: "#principal", icon: MessageSquareQuote },
          { label: "Management", href: "#management", icon: Users },
        ]}
      />

      {/* ═══ WHO WE ARE ═══ */}
      <section id="who-we-are" className="relative overflow-hidden py-20 lg:py-28">
        <ButterflySwarm id="about-s" count={3} seed={5} />
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-xl">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-gold/30 blur-2xl" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl">
              <Image src="/images/gallery-01.jpg" alt="Student reading a book on campus" fill sizes="(min-width:1024px) 520px, 90vw" className="object-cover" />
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title={<span className="whitespace-nowrap">Educating <span className="text-gradient">Heart and Mind</span></span>}
              intro="Established in 2003 | Managed by the Fathers of Holy Cross (CSC), the Province of South India"
            />
            <Reveal delay={100} className="mt-6 space-y-4 text-justify leading-relaxed text-muted">
              <p>
                Holy Cross High School, Ghanpur (Station), established in 2003, is an educational institution managed by the Fathers of Holy Cross (CSC). Inspired by the educational vision and mission of Blessed Basil Moreau, founder of the Congregation of Holy Cross, our institution is committed to the all-round development of young people through quality education, character formation and strong values.
              </p>
              <p>
                For over two decades, we have been dedicated to nurturing young minds, shaping character and empowering children to become responsible citizens and compassionate human beings.
              </p>
              <p>
                Guided by our motto, <em className="font-semibold text-navy">&ldquo;Educating Heart and Mind,&rdquo;</em> we believe that education is not merely the acquisition of knowledge but a transformative journey that develops the intellectual, moral, emotional, physical, social and spiritual dimensions of every individual.
              </p>
            </Reveal>
            <Reveal delay={200} className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {["Nursery to Class X", "English medium", "Co-educational", "Est. 2003"].map((t) => (
                <p key={t} className="flex items-center gap-2.5 font-semibold text-navy">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-crimson" /> {t}
                </p>
              ))}
            </Reveal>
          </div>
        </div>

        {/* Extended "Who We Are" content */}
        <div className="mx-auto mt-16 max-w-4xl px-4 sm:px-6">
          <Reveal className="space-y-4 text-justify leading-relaxed text-muted">
            <p className="text-center font-display text-xl font-bold text-navy sm:text-2xl">
              Education should do more than prepare children for examinations and careers. It should also prepare them for life.
            </p>
            <p>
              We strive to develop the mind through knowledge, creativity and critical thinking, while nurturing the heart through compassion, respect, integrity and service. We believe that true education happens when children learn not only how to succeed but also how to live meaningfully and contribute to the world around them.
            </p>
            <p>
              We strive to create a welcoming and stimulating learning environment where every child is recognised, encouraged and empowered to discover their potential and pursue excellence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ═══ CREST ═══ */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-28">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-navy p-8 text-white sm:p-12">
          <div className="dot-grid absolute inset-0" aria-hidden />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-royal/50 blur-3xl" aria-hidden />
          <div className="relative grid items-center gap-10 lg:grid-cols-3">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <Image src="/brand/logo-512.png" alt={`${school.name} crest`} width={180} height={180} className="h-40 w-40 animate-float drop-shadow-2xl" />
              <p className="eyebrow mt-6 text-gold">Our Crest</p>
              <p className="mt-2 whitespace-nowrap font-display text-3xl font-bold">Every symbol tells our story</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
              {[
                { icon: Flame, title: "The Torch", text: "Knowledge that lights the way \u2014 for the student and for everyone around them." },
                { icon: Leaf, title: "The Palm", text: "Perseverance and victory earned through honest, steady effort." },
                { icon: Anchor, title: "The Anchor & Cross", text: "Faith and hope that keep us steady through every season of life." },
              ].map((c) => (
                <div key={c.title} className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur transition duration-500 hover:-translate-y-2 hover:bg-white/20 hover:shadow-[0_20px_50px_-15px_rgba(255,197,49,0.3)]">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold text-navy">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <p className="mt-5 font-display text-xl font-semibold">{c.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ═══ VISION & MISSION ═══ */}
      <section id="vision-mission" className="relative scroll-mt-28 bg-white py-20 lg:py-28">
        <div className="dot-grid-dark absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Vision & Mission"
            title={<>What we <span className="text-gradient">stand for</span></>}
            intro="Our vision and mission shape every lesson, every activity and every interaction at Holy Cross."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-royal to-navy p-8 text-white transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(36,69,230,0.5)] sm:p-10">
                <Eye className="absolute -bottom-6 -right-6 h-40 w-40 text-white/10" aria-hidden />
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                  <Eye className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-3xl font-bold">Our Vision</h3>
                <p className="mt-4 font-display text-lg font-semibold italic leading-snug text-gold">
                  &ldquo;Holistic Development of All, Through Education, to Enjoy the Dignity and Freedom of Being Fully Human.&rdquo;
                </p>
                <p className="mt-4 text-justify leading-relaxed text-white/85">
                  We envision an educational community that enables every individual to grow to their fullest potential, live with dignity, exercise freedom responsibly and contribute meaningfully to society. Our vision is to form intellectually competent, morally upright, spiritually enriched and socially responsible individuals who become agents of positive change in the world.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-crimson to-crimson-dark p-8 text-white transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(225,29,46,0.5)] sm:p-10">
                <Rocket className="absolute -bottom-6 -right-6 h-40 w-40 text-white/10" aria-hidden />
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                  <Target className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-3xl font-bold">Our Mission</h3>
                <p className="mt-4 font-display text-lg font-semibold italic leading-snug text-gold">
                  &ldquo;Through the Education Ministry, We Commit Ourselves to Be Catalysts of Overall Societal Transformation and Facilitators of Human Empowerment.&rdquo;
                </p>
                <ul className="mt-4 space-y-2.5 text-white/90">
                  {[
                    "Achieve academic excellence through meaningful and innovative learning.",
                    "Develop strong moral values, integrity, discipline and compassion.",
                    "Recognise and respect the dignity, rights and freedom of every human person.",
                    "Cultivate creativity, critical thinking, leadership and problem-solving skills.",
                    "Develop physical fitness, emotional maturity and social responsibility.",
                    "Become confident, responsible and contributors to society.",
                  ].map((m) => (
                    <li key={m} className="flex gap-2.5">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold" /> {m}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ PHILOSOPHY & COMMITMENT ═══ */}
      <section id="philosophy" className="relative scroll-mt-28 overflow-hidden py-20 lg:py-28">
        <ButterflySwarm id="philo-s" count={2} seed={11} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-crimson"><span className="h-px w-6 bg-current" /> Our Educational Philosophy <span className="h-px w-6 bg-current" /></p>
            <h2 className="mt-4 whitespace-nowrap font-display text-3xl font-bold leading-[1.05] tracking-tight text-navy sm:text-4xl lg:text-5xl">Education of the <span className="text-gradient">Mind and Heart</span></h2>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-line transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(11,20,55,0.4)] sm:p-10">
                <Brain className="absolute -bottom-4 -right-4 h-32 w-32 text-navy/[0.04]" aria-hidden />
                <p className="relative text-lg leading-relaxed text-muted">
                  At Holy Cross High School, we believe that the true purpose of education is to form the whole person. Academic knowledge must go hand in hand with wisdom, character, compassion and service. Inspired by the legacy of Blessed Basil Moreau, we place equal importance on intellectual development and the formation of the heart. We encourage our students not only to learn but also to think, question, understand, respect, care and serve.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="relative flex h-full items-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy to-royal p-8 transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(36,69,230,0.5)] sm:p-10">
                <p className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                  &ldquo;A well-educated person is one who uses knowledge responsibly, respects human dignity and makes a positive difference in the lives of others.&rdquo;
                </p>
              </div>
            </Reveal>
          </div>

          {/* Commitment cards — matches homepage "Why Us" pattern */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <div className="group relative h-full overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-line transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(11,20,55,0.4)] hover:ring-transparent">
                  <div className={`absolute inset-0 bg-gradient-to-br opacity-0 transition duration-500 group-hover:opacity-100 ${c.color}`} />
                  <div className="relative">
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-500 group-hover:bg-none group-hover:bg-white/20 ${c.color}`}>
                      <c.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold text-navy transition group-hover:text-white">{c.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted transition group-hover:text-white/85">{c.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ LEARNING ENVIRONMENT ═══ */}
      <section className="relative bg-white py-20 lg:py-28">
        <div className="dot-grid-dark absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Learning Environment"
            title={<>Beyond the <span className="text-gradient">classroom</span></>}
            intro="We provide additional learning opportunities to help students strengthen their abilities and discover their potential."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-5">
            {/* Enrichment */}
            <Reveal className="lg:col-span-2">
              <div className="h-full rounded-[2rem] border border-line bg-cream/60 p-8 transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(11,20,55,0.4)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-gold">
                  <Award className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-navy">Enrichment Programmes</h3>
                <ul className="mt-5 space-y-3">
                  {["Abacus training for Classes 1\u20135", "IIT Foundation coaching for Classes 6\u20139", "Special preparation for SSC examinations", "Community service"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-crimson" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Facilities */}
            <Reveal delay={80} className="lg:col-span-3">
              <div className="h-full rounded-[2rem] border border-line bg-cream/60 p-8 transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(11,20,55,0.4)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-gold">
                  <Sparkles className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-navy">Facilities &amp; Learning Opportunities</h3>
                <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-3">
                  {[
                    "Smart Classrooms",
                    "Well-equipped Laboratories",
                    "Spacious Classrooms",
                    "School Library",
                    "Activity-Based Learning",
                    "Field Visits",
                    "Educational Excursions",
                    "Daily Meditation",
                    "Morning Assemblies",
                    "Student Leadership Opportunities",
                    "Awards and Recognition",
                  ].map((item) => (
                    <p key={item} className="flex items-center gap-2.5 text-muted">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-crimson" /> {item}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Well-being cards */}
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {[
              { icon: Music, title: "Sports, Arts and Cultural Activities", text: "We believe that education should develop talents beyond academics. Students are encouraged to participate in sports, cultural programmes, competitions, celebrations and other co-curricular activities. These experiences help them develop confidence, teamwork, discipline and leadership.", color: "from-crimson to-[#ff6a3d]" },
              { icon: Shield, title: "Student Well-being and Personal Development", text: "We give importance to the emotional, social and personal development of every student. Through daily meditation, school assemblies, guidance and opportunities for participation, we encourage children to develop self-discipline, confidence, respect and a sense of responsibility.", color: "from-[#059669] to-[#34d399]" },
              { icon: HandHeart, title: "Partnership with Parents", text: "We believe that parents and teachers share an important responsibility in shaping a child\u2019s future. We value open communication and cooperation with parents and encourage them to take an active interest in their children\u2019s learning, behaviour and overall development.", color: "from-[#f59e0b] to-gold" },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 80}>
                <div className="group relative h-full overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-line transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(11,20,55,0.4)] hover:ring-transparent">
                  <div className={`absolute inset-0 bg-gradient-to-br opacity-0 transition duration-500 group-hover:opacity-100 ${card.color}`} />
                  <div className="relative">
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-500 group-hover:bg-none group-hover:bg-white/20 ${card.color}`}>
                      <card.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold text-navy transition group-hover:text-white">{card.title}</h3>
                    <p className="mt-2 text-justify leading-relaxed text-muted transition group-hover:text-white/85">{card.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ OUR HISTORY ═══ */}
      <section id="history" className="relative scroll-mt-28 overflow-hidden py-20 lg:py-28">
        <ButterflySwarm id="hist-s" count={2} seed={21} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our History"
            title={<>A Journey of Faith, Education and <span className="text-gradient">Service</span></>}
          />

          {/* Bento grid */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* Large founding card */}
            <Reveal className="sm:col-span-2">
              <div className="group relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy to-royal p-8 text-white transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(11,20,55,0.5)] sm:p-10">
                <School className="absolute -bottom-6 -right-6 h-44 w-44 text-white/[0.06]" aria-hidden />
                <p className="text-sm font-bold uppercase tracking-widest text-gold">Est. 1837 &middot; France</p>
                <h3 className="mt-3 font-display text-2xl font-bold leading-snug sm:text-3xl">The Congregation of Holy Cross</h3>
                <p className="mt-4 text-justify leading-relaxed text-white/80">
                  The Congregation of Holy Cross is an international Catholic religious congregation founded by Blessed Basil Anthony Moreau in France in 1837. With a deep commitment to education and service, the Congregation has carried its mission across continents, responding to the educational and pastoral needs of people through dedicated service.
                </p>
                <p className="mt-4 text-justify leading-relaxed text-white/80">
                  The educational vision of Blessed Basil Moreau continues to inspire Holy Cross institutions throughout the world. He believed in the importance of educating the whole person and forming individuals who would contribute meaningfully to the Church and society.
                </p>
              </div>
            </Reveal>

            {/* Year highlight card */}
            <Reveal delay={80}>
              <div className="group flex h-full flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-crimson to-crimson-dark p-8 text-center text-white transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(225,29,46,0.5)]">
                <span className="font-display text-7xl font-black tracking-tight sm:text-8xl">2003</span>
                <span className="mt-2 text-lg font-semibold text-white/90">Year Established</span>
                <span className="mt-1 text-sm text-white/60">Ghanpur (Station), Telangana</span>
              </div>
            </Reveal>

            {/* Foundation story */}
            <Reveal delay={100}>
              <div className="group h-full overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-line transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(11,20,55,0.4)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-crimson to-[#ff6a3d] text-white shadow-lg">
                  <Flame className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-navy">Our Foundation</h3>
                <p className="mt-3 text-justify leading-relaxed text-muted">
                  In this rich tradition and heritage, Holy Cross High School, Ghanpur (Station), was established in 2003 under the management of the Fathers of Holy Cross (CSC), the Province of South India. The school began its journey with a vision to provide quality education and value-based formation to the children of Ghanpur (Station) and the surrounding communities.
                </p>
              </div>
            </Reveal>

            {/* Growth card */}
            <Reveal delay={140} className="sm:col-span-2">
              <div className="group h-full overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-line transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(11,20,55,0.4)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-royal to-[#7b5cff] text-white shadow-lg">
                  <Users className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-navy">Growing Together</h3>
                <div className="mt-3 space-y-3 text-justify leading-relaxed text-muted">
                  <p>
                    Since its inception, the institution has sought to create opportunities for young people to discover their abilities, develop their talents and build a strong foundation for their future. Over the years, Holy Cross High School has continued to grow through the commitment and dedicated service of its management, principals, teachers, non-teaching staff, parents and well-wishers.
                  </p>
                  <p>
                    The institution has remained faithful to its founding vision of making education a means of personal growth, human dignity and social transformation. Today, Holy Cross High School continues its journey with renewed enthusiasm, embracing new educational approaches, technological advancements and emerging opportunities while remaining firmly rooted in the timeless values of the Holy Cross tradition.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Quote — full width */}
            <Reveal className="sm:col-span-2 lg:col-span-3">
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-navy via-royal to-navy p-8 text-center transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_rgba(36,69,230,0.4)] sm:p-10">
                <Quote className="mx-auto h-8 w-8 text-gold/50" aria-hidden />
                <p className="mt-4 font-display text-lg font-bold italic leading-relaxed text-white sm:text-xl lg:text-2xl">
                  &ldquo;Our journey is not measured merely by the years that have passed, but by the lives that have been shaped, the dreams that have been encouraged and the opportunities that have been created.&rdquo;
                </p>
                <p className="mt-5 text-base leading-relaxed text-white/75">
                  As we move forward, we remain committed to the mission entrusted to us: <em className="font-semibold text-gold">to educate young people, empower communities and contribute to building a more compassionate, just and humane society.</em>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ OUR PROMISE ═══ */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-28">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] text-white shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-crimson via-crimson/95 to-navy" />
          <div className="dot-grid absolute inset-0" aria-hidden />
          <div className="relative px-8 py-14 text-center sm:px-16 sm:py-16">
            <p className="eyebrow justify-center text-gold"><span className="h-px w-6 bg-current" /> Our Promise <span className="h-px w-6 bg-current" /></p>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">
              We believe that every child is a gift, every talent is an opportunity, and every day is a new beginning. At Holy Cross High School, we endeavour to create an atmosphere where knowledge inspires, values guide, talents flourish and dreams take shape.
            </p>
            <p className="mt-6 font-display text-2xl font-bold italic leading-snug sm:text-3xl">
              We educate the mind to think, the heart to love and the hands to serve.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ═══ PRINCIPAL ═══ */}
      <section id="principal" className="relative scroll-mt-28 overflow-hidden bg-white py-20 lg:py-28">
        <div className="dot-grid-dark absolute inset-0" aria-hidden />
        <ButterflySwarm id="principal-s" count={3} seed={17} />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Principal&rsquo;s Message"
            title={<>A word from our <span className="text-gradient">Principal</span></>}
          />
          <Reveal className="mt-14">
            <div className="overflow-hidden rounded-[2.5rem] shadow-[0_40px_80px_-40px_rgba(11,20,55,0.35)] ring-1 ring-line">
              <div className="flex flex-col lg:flex-row">
                <div className="relative flex flex-col items-center justify-center gap-5 bg-navy px-10 py-12 text-center text-white lg:w-[320px] lg:shrink-0">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_60%)]" aria-hidden />
                  <Image src="/brand/logo-512.png" alt="" width={96} height={96} className="relative h-20 w-20 drop-shadow-[0_4px_24px_rgba(255,255,255,0.25)] sm:h-24 sm:w-24" />
                  <div className="relative">
                    <p className="font-display text-xl font-bold leading-tight sm:text-2xl">Fr. Siju Pappachan CSC</p>
                    <p className="mt-1 text-sm font-medium tracking-wide text-white/60">The Principal</p>
                  </div>
                  <span className="h-px w-12 bg-white/20" aria-hidden />
                  <p className="relative max-w-[240px] font-display text-sm italic leading-snug text-white/70">
                    &ldquo;Educating Heart and Mind; Empowering Lives, Transforming Society&rdquo;
                  </p>
                </div>

                <div className="relative flex-1 bg-white px-8 py-10 sm:px-12 sm:py-12">
                  <Quote className="absolute right-6 top-6 h-16 w-16 text-crimson/[0.05]" aria-hidden />
                  <h3 className="font-display text-2xl font-bold leading-tight text-navy sm:text-3xl">
                    Dear Students, Parents, and <span className="text-gradient">Well-wishers</span>,
                  </h3>

                  <div className="mt-6 max-h-[24rem] space-y-4 overflow-y-auto overscroll-contain pr-3 text-justify leading-relaxed text-muted scrollbar-thin scrollbar-track-transparent scrollbar-thumb-navy/10 hover:scrollbar-thumb-navy/20">
                    <p>
                      It gives me immense joy to welcome you to Holy Cross High School, Ghanpur (Station). Our school is proud to be part of the rich educational heritage of the <strong className="text-navy">Congregation of Holy Cross</strong>, founded by Blessed Basil Anthony Moreau in 1837. Established in 2003, we continue this tradition with a commitment to educating young people and helping them discover the best within themselves.
                    </p>
                    <p>
                      Our motto, <em className="font-semibold text-navy">&ldquo;Educating Heart and Mind,&rdquo;</em> expresses what we truly believe &mdash; knowledge must be accompanied by wisdom, success by humility, confidence by compassion and ambition by a sense of responsibility.
                    </p>
                    <p>
                      We live in a rapidly changing world, a world full of possibilities, new technologies, fresh ideas and exciting challenges. Our children deserve an education that prepares them not merely to keep pace with this world but to contribute to shaping its future. At Holy Cross, we want our students to remain curious, think independently, ask questions, discover their talents and have the courage to pursue their dreams.
                    </p>
                    <p className="font-semibold text-navy">
                      But above all, we want them to remain good human beings.
                    </p>
                    <p>
                      Dear students, never be afraid to dream, to explore or to begin again. Your marks and achievements are important, but they do not define the entirety of who you are. Your kindness, honesty, perseverance, respect for others and willingness to learn will shape the person you become. Believe in yourself, make the best use of every opportunity and remember that every small step taken with sincerity brings you closer to your dreams.
                    </p>
                    <p>
                      To our parents, thank you for placing your trust in us. The journey of education becomes meaningful when the school and family walk together. Your encouragement, support and partnership are invaluable in shaping the future of our children.
                    </p>
                    <p>
                      To our teachers and staff, I express my sincere appreciation. You are not simply imparting lessons; you are touching lives, building confidence and inspiring possibilities. The influence of a good teacher often extends far beyond the classroom.
                    </p>
                    <p>
                      As we continue our journey, may we remain faithful to the rich heritage of Holy Cross while being open to new ideas, new opportunities and new ways of learning. Let our school be a place where every child feels welcomed, every talent is encouraged, every achievement is celebrated and every individual is treated with dignity.
                    </p>
                    <p>
                      Our greatest achievement will not simply be the number of students who succeed in examinations, but the kind of human beings who leave our school and enter the world.
                    </p>
                  </div>

                  <div className="mt-6 rounded-2xl bg-gradient-to-r from-crimson to-crimson-dark px-6 py-4 text-center">
                    <p className="font-display font-bold italic leading-snug text-white">
                      &ldquo;Let us educate minds that think, form hearts that care and inspire lives that serve.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ MANAGEMENT ═══ */}
      <section id="management" className="relative scroll-mt-28 overflow-hidden bg-navy py-20 text-white lg:py-28">
        <div className="dot-grid absolute inset-0" aria-hidden />
        <div className="absolute left-1/4 top-0 h-80 w-80 rounded-full bg-royal/40 blur-[120px]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            light
            eyebrow="Management"
            title={<>The people who <span className="text-gradient-light">guide us</span></>}
            intro="A dedicated team working together so every child learns in a safe, happy and well-run school."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {management.map((m, i) => (
              <Reveal key={m.role} delay={i * 90}>
                <div className="group h-full rounded-[2rem] bg-white/[0.06] p-7 ring-1 ring-white/10 transition hover:-translate-y-1.5 hover:bg-white/10 hover:ring-gold/40">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-crimson to-[#ff6a3d] shadow-lg shadow-crimson/30 transition group-hover:rotate-[-6deg]">
                    <m.icon className="h-7 w-7" />
                  </span>
                  <p className="mt-6 font-display text-2xl font-semibold">{m.role}</p>
                  <p className="mt-2 text-white/70">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20 lg:pt-28">
        <CtaBand />
      </div>
    </>
  );
}
