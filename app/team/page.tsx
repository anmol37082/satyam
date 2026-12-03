import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const roles = [
  {
    name: "Security Professionals",
    description:
      "Male and female security guards help protect your premises, monitor entry and exit points and manage site security requirements. Our Professional Security Services include trained guards for offices, commercial spaces and other establishments. We also provide Security Guard Services in Chandigarh and Corporate Security Services in Chandigarh.",
    href: "/services/security-services",
    Icon: ShieldCheck,
  },
  {
    name: "Housekeeping Teams",
    description:
      "Trained housekeeping staff keep workplaces and commercial spaces clean, neat and hygienic. Our Best Housekeeping Services cover daily cleaning and maintenance requirements, including House Cleaning Services and Commercial Cleaning Services, depending on site needs.",
    href: "/services/housekeeping-services",
    Icon: Sparkles,
  },
  {
    name: "Patient Care Attendants",
    description:
      "Staff assist patients and elderly people with everyday care needs, personal assistance and daily activities. Our Home Patient Care Services, Elderly Caretaker Service and Home Healthcare Services provide support and assistance at home.",
    href: "/services/patient-care-services",
    Icon: HeartHandshake,
  },
  {
    name: "Cleaning Specialists",
    description:
      "Trained cleaning staff support specific cleaning requirements in residential and commercial spaces. Services include Glass Cleaning Services, floor cleaning using single-disc machines and other specialist work, as well as Professional Home Cleaning Services and Deep Home Cleaning Services as required.",
    href: "/services",
    Icon: Users,
  },
  {
    name: "Gardening & Site Support",
    description:
      "Our gardening team maintains gardens, plants and green spaces while keeping the surroundings neat and presentable. The team supports regular care and maintenance of outdoor areas at residential, commercial and institutional sites.",
    href: "/services/gardening-landscaping",
    Icon: Users,
  },
  {
    name: "Training & Supervision",
    description:
      "Proper training and regular supervision help our staff perform their duties correctly. Housekeeping staff training covers cleaning methods, use of cleaning materials, daily work schedules and safety precautions, with a focus on staff discipline, work quality and proper site management.",
    href: "/services/housekeeping-services",
    Icon: GraduationCap,
  },
];

export default function Team() {
  return (
    <>
      <section className="page-hero page-hero-photo">
        <picture className="page-hero-picture">
          <source media="(max-width: 700px)" srcSet="/images/homeheromob(1).webp" />
          <Image src="/images/homehero1.webp" alt="Professional facility service team" fill priority sizes="100vw" />
        </picture>
        <div className="page-hero-shade" />
        <div className="container page-hero-content">
          <div className="eyebrow light">
            <span /> OUR PEOPLE
          </div>
          <h1>
            People Make
            <br />
            <em>The real difference.</em>
          </h1>
          <p>
            At SATYA FACILITY SERVICES PVT. LTD., our trained and verified
            staff include security guards, housekeeping teams, patient care
            attendants and cleaning staff. Each person understands their role
            and works responsibly to keep your spaces clean, safe and
            well-managed.
          </p>
        </div>
      </section>

      <section className="section team-page-section">
        <div className="container">
          <div className="team-intro">
            <div>
              <div className="eyebrow">
                <span /> THE PEOPLE BEHIND SATYA
              </div>
              <h2>
                Skilled people.
                <br />
                <em>Care in every task.</em>
              </h2>
              <p className="lead">
                Our team is the strength behind every service we provide.
              </p>
              <p>
                From security and housekeeping to patient care and specialised
                cleaning, our staff work with clear responsibilities and focus
                on doing their jobs well.
              </p>
              <p>
                We provide trained and verified staff, proper uniforms, regular
                supervision and staff training to maintain good service
                standards at every workplace.
              </p>
              <Link className="text-link" href="/contact">
                Talk to our team <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="team-image">
              <Image
                src="/images/abouthero.webp"
                alt="SATYA facility services professionals"
                fill
                sizes="(max-width: 700px) 100vw, 45vw"
              />
            </div>
          </div>

          <div className="section-heading team-roles-heading">
            <div>
              <div className="eyebrow">
                <span /> Our Team
              </div>
              <h2>
                Dedicated teams.
                <br />
                <em>Everyday support.</em>
              </h2>
            </div>
            <p>
              Different roles. One standard of service.
              <br />
              <br />
              Every facility has different needs. We provide trained staff for
              different responsibilities, helping businesses, hospitals,
              offices and other establishments manage their daily requirements.
            </p>
          </div>

          <div className="role-grid">
            {roles.map(({ name, description, href, Icon }, index) => (
              <article key={name}>
                <span className="team-role-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="team-role-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{name}</h3>
                <p>{description}</p>
                <Link href={href} className="team-role-link">
                  Explore service <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>


        </div>
      </section>


    </>
  );
}
