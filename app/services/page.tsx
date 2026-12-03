import Image from "next/image";
import { services } from "@/lib/data";
import ServiceCard from "@/components/ServiceCard";
export default function Services() {
  return (
    <>
      <section className="page-hero page-hero-photo">
        <picture className="page-hero-picture">
          <source media="(max-width: 700px)" srcSet="/images/homeheromob(2).webp" />
          <Image src="/images/homehero2.webp" alt="SATYA facility service team" fill priority sizes="100vw" />
        </picture>
        <div className="page-hero-shade" />
        <div className="container page-hero-content">
          <div className="eyebrow light">
            <span /> OUR SERVICES
          </div>
          <h1>
            Complete Facility Services.
            <br />
            <em>One Team.</em>
          </h1>
          <p>
            From keeping your workplace clean to providing security guards,
            patient care staff and other workers, SATYA FACILITY SERVICES PVT.
            LTD. helps you manage your daily facility needs.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span /> OUR SERVICE PORTFOLIO
              </div>
              <h2>
                COMPLETE FACILITY SERVICES.
                <br />
                <em>ONE TEAM.</em>
              </h2>
            </div>
            <p>
              From keeping your workplace clean to providing security guards,
              patient care staff and other workers, SATYA FACILITY SERVICES
              PVT. LTD. helps you manage your daily facility needs.
            </p>
          </div>
          <div className="services-grid service-directory-grid">
            {services.map((s, i) => (
              <ServiceCard
                key={s.slug}
                service={s}
                index={i}
                title={
                  s.slug === "housekeeping-services"
                    ? "Housekeeping & Cleaning Services"
                    : undefined
                }
                cta={
                  s.slug === "security-services"
                    ? "Explore Security Services"
                    : s.slug === "housekeeping-services"
                      ? "Explore Cleaning Services"
                      : s.slug === "gardening-landscaping"
                        ? "Explore Gardening Services"
                        : s.slug === "patient-care-services"
                          ? "Explore Patient Care"
                          : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
