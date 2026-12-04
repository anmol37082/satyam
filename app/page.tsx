import Image from "next/image";
import Link from "next/link";
import { reviews } from "./review-data";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  HeartHandshake,
  CheckCircle2,
  Users,
  ClipboardCheck,
  Clock3,
  MapPin,
  Building2,
  Leaf,
  Star,
} from "lucide-react";
import { services, gallery } from "@/lib/data";
import ServiceCard from "@/components/ServiceCard";
import HeroSlider from "@/components/HeroSlider";
import ScrollReveal from "@/components/ScrollReveal";

const trustedBrands = [
  { name: "Tata Motors", logo: "/trustedbrands/Tata_Motors_logo_transparent.webp" },
  { name: "Kia", logo: "/trustedbrands/Kia_logo_transparent_HD.webp" },
  { name: "Mayo Healthcare", logo: "/trustedbrands/Mayo_Healthcare_logo_transparent.webp" },
  { name: "Mahindra", logo: "/trustedbrands/Mahindra_logo_transparent.webp" },
  { name: "Kaushal Hospital Kharar", logo: "/trustedbrands/Kaushal_Hospital_Kharar_transparent.webp" },
  { name: "INDUS", logo: "/trustedbrands/INDUS_logo_transparent.webp" },
  { name: "Grecian Hospital", logo: "/trustedbrands/Grecian_Hospital_logo_transparent.webp" },
];

export default function Home() {
  return (
    <>
      <HeroSlider />
      <section className="service-ribbon">
        <div className="container ribbon-inner">
          <div className="ribbon-track">
            {[0, 1].map((copy) => (
              <div
                className="ribbon-group"
                aria-hidden={copy === 1 ? "true" : undefined}
                key={copy}
              >
                <span>SECURITY</span><i />
                <span>HOUSEKEEPING</span><i />
                <span>PATIENT CARE</span><i />
                <span>DEEP CLEANING</span><i />
                <span>LANDSCAPING</span><i />
                <span>MANPOWER</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    
<section className="section intro-section">
  <div className="container intro-grid">

    {/* LEFT IMAGE */}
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

    {/* RIGHT CONTENT */}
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
        SATYA FACILITY SERVICES PVT. LTD. provides housekeeping, cleaning,
        security, patient care, gardening, driver and manpower services under
        one roof.
      </p>

      <p>
        We help offices, hospitals, commercial buildings and other workplaces
        with their daily cleaning, safety and staff needs.
      </p>

      <p>
        Our aim is simple: to make your daily work easier by taking care of
        these important tasks.
      </p>

      <div className="intro-points">
        <span>
          <CheckCircle2 /> Trained staff
        </span>
        <span>
          <CheckCircle2 /> Services based on your needs
        </span>
        <span>
          <CheckCircle2 /> Careful and responsible work
        </span>
        <span>
          <CheckCircle2 /> One team for multiple services
        </span>
      </div>

      <div className="intro-bottom">
        <Link className="text-link" href="/about">
          Get to know SATYA <ArrowUpRight size={18} />
        </Link>
        <span className="intro-bottom-note">
          Our story, people & promise
        </span>
      </div>

    </div>
  </div>
</section>

      <section className="difference-section">
        <div className="container difference-grid">
          <div>
            <div className="eyebrow light">
              <span /> THE SATYA DIFFERENCE
            </div>
            <h2>
              Why Choose SATYA
              <br />
              <em>FACILITY SERVICES PVT. LTD.?</em>
            </h2>
            <p>
              Taking care of a building or workplace needs the right people
              and regular attention. We make sure our staff understands their
              duties and completes their work properly.
            </p>
            <Link className="btn btn-lime" href="/about">
              Discover the SATYA Difference <ArrowUpRight size={17} />
            </Link>
          </div>
          <ScrollReveal className="difference-cards reveal-stagger">
            <article>
              <span>01</span>
              <ShieldCheck />
              <h3>Trained People for Every Job</h3>
              <p>
                Trained staff for security, housekeeping and other roles based
                on your needs.
              </p>
            </article>
            <article>
              <span>02</span>
              <ClipboardCheck />
              <h3>Clean Spaces Every Day</h3>
              <p>
                Regular cleaning schedules keep floors, glass and workspaces
                clean.
              </p>
            </article>
            <article>
              <span>03</span>
              <Sparkles />
              <h3>Work Done the Right Way</h3>
              <p>
                We regularly check our team's work across cleaning, security
                and other services.
              </p>
            </article>
            <article>
              <span>04</span>
              <HeartHandshake />
              <h3>All Important Services in One Place</h3>
              <p>
                Security, housekeeping, patient care, gardening, driver and
                manpower services under one roof.
              </p>
            </article>
          </ScrollReveal>
        </div>
      </section>
      <section className="section services-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> OUR SERVICES
              </div>
              <h2>
                Complete Facility Services.
                <br />
                <em>One Team.</em>
              </h2>
            </div>
            <p>
              From keeping your workplace clean to providing security guards,
              patient care staff and other workers, SATYA FACILITY SERVICES
              PVT. LTD. helps you manage your daily facility needs.
            </p>
          </div>
          <div className="services-grid">
            <ServiceCard
              service={services[0]}
              index={0}
              tagline="Trusted Security. Greater Confidence."
              description={<>Our <strong>professional security services</strong> provide trained guards to help keep your premises secure.</>}
              cta="Explore Security Services"
            />
            <ServiceCard
              service={services[1]}
              index={1}
              title="Housekeeping & Cleaning Services"
              tagline="Clean Spaces. Consistent Standards."
              description={<>Our <strong>professional housekeeping</strong> and <strong>commercial cleaning services</strong> keep workplaces clean and presentable.</>}
              cta="Explore Cleaning Services"
            />
            <ServiceCard
              service={services[2]}
              index={2}
              title="Gardening & Landscaping Services"
              tagline="Green Spaces Need Regular Care."
              description="Our gardening and landscaping team cares for lawns and outdoor green spaces."
              cta="Explore Gardening Services"
            />
          </div>
          <div className="services-explore">
            <Link className="btn btn-dark" href="/services">
              Explore more <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="trusted-brands-section" aria-label="Trusted brands">
        <div className="container trusted-brands-heading">
          <h2 className="trusted-brands-title">
            Trusted <span>Brands</span>
          </h2>
        </div>
        <div className="trusted-brands-viewport">
          <div className="trusted-brands-track">
            {[0, 1].map((copy) => (
              <div
                className="trusted-brands-group"
                aria-hidden={copy === 1 ? "true" : undefined}
                key={copy}
              >
                {trustedBrands.map(({ name, logo }) => (
                  <div className="trusted-brand-logo" key={name}>
                    <Image src={logo} alt={name} width={200} height={120} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="process-section section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> HOW WE WORK
              </div>
              <h2>
                Simple Steps.
                <br />
                <em>Proper Service.</em>
              </h2>
            </div>
            <p>
              At SATYA FACILITY SERVICES PVT. LTD., we first understand what
              you need and then plan the right services and staff for your
              workplace.
            </p>
          </div>
          <div className="process-grid">
            <article>
              <MapPin />
              <h3>We Understand Your Needs</h3>
              <p>
                We learn about your workplace, the work that needs to be done
                and the type of staff you require.
              </p>
            </article>
            <article>
              <Users />
              <h3>We Plan the Services</h3>
              <p>
                We select the right staff and services for your needs, whether
                you require cleaning, security or patient care support.
              </p>
            </article>
            <article>
              <ClipboardCheck />
              <h3>We Set the Work Schedule</h3>
              <p>
                We set staff duties, working hours and daily tasks so everyone
                knows what they need to do.
              </p>
            </article>
            <article>
              <Star />
              <h3>We Check the Work Regularly</h3>
              <p>
                We check services regularly to make sure the work is done
                properly and your requirements are met.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="visual-banner">
        <picture className="visual-banner-image">
          <source
            media="(max-width: 700px)"
            srcSet="/images/visualbannermob.webp"
          />
          <Image
            src="/images/satya-team-hero.webp"
            alt="Professional facility team"
            fill
            sizes="100vw"
          />
        </picture>
        <div className="visual-banner-overlay" />
        <div className="container visual-banner-content">
          <span className="eyebrow light">OUR TEAM</span>
          <h2>
            Good Work Starts with
            <br />
            <em>Good People.</em>
          </h2>
          <p>
            Our team is the most important part of our services. From
            housekeeping and security to patient care, every staff member plays
            an important role in keeping your workplace clean, safe and
            comfortable. We make sure our staff understands their duties and
            treats every workplace and person with care and respect.
          </p>
          <Link className="btn btn-lime" href="/team">
            Meet Our Team <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="section gallery-preview">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> FROM OUR BROCHURES
              </div>
              <h2>
                A closer look at
                <br />
                <em>the SATYA portfolio.</em>
              </h2>
            </div>
            <Link className="text-link" href="/gallery">
              View all 50 visuals <ArrowRight size={17} />
            </Link>
          </div>
          <div className="preview-grid">
            <Link href="/gallery" className="preview-main">
              <Image
                src="/gallery/004.webp"
                alt="SATYA facility services gallery image"
                fill
                sizes="60vw"
              />
            </Link>
            <Link href="/gallery" className="preview-tile">
              <Image
                src="/gallery/005.webp"
                alt="SATYA facility services gallery image"
                fill
                sizes="30vw"
              />
            </Link>
            <Link href="/gallery" className="preview-tile">
              <Image
                src="/gallery/013.webp"
                alt="SATYA facility services gallery image"
                fill
                sizes="30vw"
              />
            </Link>
          </div>
        </div>
      </section>
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> CLIENT REVIEWS
              </div>
              <h2>
                What Our Clients
                <br />
                <em>Say About Us.</em>
              </h2>
            </div>
            <p className="testimonials-intro">
              We value the people and businesses we work with. Their feedback
              helps us understand what we are doing well and where we can
              improve.
            </p>
            <Link className="btn btn-dark testimonials-read-all" href="/reviews">
              Read all <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="testimonials-grid">
            {reviews.slice(0, 3).map((review, index) => (
              <article className="testimonial-card" key={review.organization}>
                <span className="testimonial-mark" aria-hidden="true">&ldquo;</span>
                <span className="testimonial-label">{review.service}</span>
                <p>{review.quote}</p>
                <div className="testimonial-author">
                  <span className="testimonial-avatar" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <strong>{review.organization}</strong>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="coverage-section">
        <div className="container coverage-inner">
          <div>
            <div className="eyebrow light">
              <span /> SERVICE LOCATIONS
            </div>
            <h2>
              Our Services
              <br />
              <em>Across the Tricity.</em>
            </h2>
            <p>
              SATYA FACILITY SERVICES PVT. LTD. provides cleaning, security,
              housekeeping and care services across the Tricity and nearby
              areas. We work with businesses, offices, hospitals and other
              workplaces to meet their daily service needs.
            </p>
          </div>
          <div className="coverage-places">
            <span>
              <MapPin /> Derabassi
            </span>
            <span>
              <MapPin /> Zirakpur
            </span>
            <span>
              <MapPin /> Panchkula
            </span>
            <span>
              <MapPin /> Mohali
            </span>
          </div>
        </div>
      </section>

    </>
  );
}
