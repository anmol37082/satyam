import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  HeartHandshake,
  ShieldCheck,
  Target,
  Eye,
  CheckCircle2,
  Building2,
} from "lucide-react";

const clientSectors = [
  {
    title: "Hospitals & Healthcare Centres",
    description: "We provide patient care staff and General Duty Assistants (GDAs) to help patients with their daily needs and support hospital teams.",
    icon: HeartHandshake,
  },
  {
    title: "Offices & Workplaces",
    description: "We provide office cleaning, housekeeping and security guard services to help keep workplaces clean, safe and organised.",
    icon: Building2,
  },
  {
    title: "Commercial Buildings & Shared Spaces",
    description: "We provide cleaning, glass cleaning, housekeeping and security services to help maintain clean and safe common areas and commercial buildings.",
    icon: ShieldCheck,
  },
];

export default function About() {
  return (
    <>
      <section className="page-hero page-hero-photo">
        <picture className="page-hero-picture">
          <source media="(max-width: 700px)" srcSet="/images/homeheromob(1).webp" />
          <Image src="/images/homehero1.webp" alt="Facility services team" fill priority sizes="100vw" />
        </picture>
        <div className="page-hero-shade" />
        <div className="container page-hero-content">
          <div className="eyebrow light">
            <span /> ABOUT SATYA
          </div>
          <h1>
            Taking Care of Every
            <br />
            <em>Space and Every Person.</em>
          </h1>
          <p>
            Every workplace needs proper care, and every person deserves
            respect and attention. SATYA FACILITY SERVICES PVT. LTD. provides
            housekeeping, security, patient care, gardening and cleaning
            services. Our trained staff works to keep your surroundings clean,
            safe and comfortable.
          </p>
        </div>
      </section>
      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="intro-visual intro-visual-large">
            <div className="intro-image-frame">
              <Image
                src="/images/aboutintro.webp"
                alt="SATYA Facility Services team"
                fill
                priority
                sizes="(max-width: 800px) 100vw, 48vw"
              />
            </div>
            <div className="intro-trust-card">
              <div className="intro-trust-icon">
                <ShieldCheck size={29} />
              </div>
              <div>
                <span>YOUR TRUSTED FACILITY PARTNER</span>
                <strong>People First.</strong>
                <small>Excellence in Every Service</small>
              </div>
            </div>
          </div>
          <div className="intro-copy">
            <div className="eyebrow">
              <span /> INTRODUCTION
            </div>
            <h2>
              <em>Taking Care of the</em>
              <br />
              Spaces That Matter.
            </h2>
            <div className="intro-heading-line" />
            <p className="lead">
              A clean workplace, a safe environment and the right people make
              everyday work easier.
            </p>
            <p>
              SATYA FACILITY SERVICES PVT. LTD. provides housekeeping,
              cleaning, security, patient care, gardening, driver and manpower
              services under one roof.
            </p>
            <p>
              We help offices, hospitals, commercial buildings and other
              workplaces with their daily cleaning, safety and staff needs.
            </p>
            <p>
              Our aim is simple: to make your daily work easier by taking care
              of these important tasks.
            </p>
            <div className="intro-points">
              <span><CheckCircle2 /> Trained staff</span>
              <span><CheckCircle2 /> Services based on your needs</span>
              <span><CheckCircle2 /> Careful and responsible work</span>
              <span><CheckCircle2 /> One team for multiple services</span>
            </div>
            <div className="intro-bottom">
              <Link className="text-link" href="/services">
                Explore our services <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="client-list-section section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> SECTORS WE SERVE
              </div>
              <h2>
                Services for Different
                <br />
                <em>Workplaces.</em>
              </h2>
            </div>
            <p>
              Every workplace has different needs. We provide cleaning,
              security and care services to help different businesses and
              organisations manage their daily work.
            </p>
          </div>
          <div className="client-list-grid">
            {clientSectors.map(({ title, description, icon: Icon }, index) => (
              <article className="client-list-card" key={title}>
                <span className="client-list-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon aria-hidden="true" />
                <strong>{title}</strong>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="values-section section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> WHAT GUIDES US
              </div>
              <h2>
                Our purpose.
                <br />
                <em>Our principles.</em>
              </h2>
            </div>
            <p>
              The mission, vision and values that guide our work and service.
            </p>
          </div>
          <div className="values-grid">
            <article className="guide-card">
              <span className="guide-card-number">01</span>
              <span className="guide-card-icon"><Target /></span>
              <h3>Our mission</h3>
              <p>
                Our mission is to make workplaces cleaner, safer and easier to
                manage. We provide housekeeping, cleaning, security and patient
                care services with trained staff and proper attention to daily
                needs.
              </p>
            </article>
            <article className="guide-card">
              <span className="guide-card-number">02</span>
              <span className="guide-card-icon"><Eye /></span>
              <h3>Our vision</h3>
              <p>
                Our vision is to become a trusted name in facility management
                and care services. We want to help more businesses and
                organisations maintain clean, safe and comfortable spaces.
              </p>
            </article>
            <article className="guide-card">
              <span className="guide-card-number">03</span>
              <span className="guide-card-icon"><HeartHandshake /></span>
              <h3>Our values</h3>
              <p>
                We believe in doing our work honestly, treating people with
                respect and taking responsibility for every task. We want our
                clients to feel confident about the services they receive from
                us.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section about-promise">
        <div className="container promise-grid">
          <div>
            <div className="eyebrow">
              <span /> WHAT YOU CAN EXPECT
            </div>
            <h2>
              What We Bring to
              <br />
              <em>Every Workplace.</em>
            </h2>
          </div>
          <div className="promise-list">
            <p>
              <CheckCircle2 /> Trained and verified staff
            </p>
            <p>
              <CheckCircle2 /> Regular checks on work quality
            </p>
            <p>
              <CheckCircle2 /> Proper cleaning and security support
            </p>
            <p>
              <CheckCircle2 /> Staff in clean and proper uniforms
            </p>
            <p>
              <CheckCircle2 /> Services planned according to your needs
            </p>
          </div>
        </div>
      </section>


    </>
  );
}
