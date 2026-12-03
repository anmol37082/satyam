import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { contact, serviceImages, services } from "@/lib/data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

const planningSteps = [
  {
    title: "Understand your site",
    text: "Share your location, daily activity and the service support you need.",
    Icon: MapPin,
  },
  {
    title: "Plan the right support",
    text: "Discuss the service scope and manpower that fit your requirement.",
    Icon: Users,
  },
  {
    title: "Agree on clear routines",
    text: "Set expectations for schedules, responsibilities and site needs.",
    Icon: ClipboardCheck,
  },
];

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const otherServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);
  const homeHeroBanners = [
    "/images/homehero1.webp",
    "/images/homehero2.webp",
    "/images/homehero3.webp",
    "/images/homehero4.webp",
  ];
  const mobileHeroBanners = [
    "/images/homeheromob(1).webp",
    "/images/homeheromob(2).webp",
    "/images/homeheromob(3).webp",
    "/images/homeheromob(4).webp",
  ];
  const serviceIndex = services.findIndex((item) => item.slug === service.slug);
  const servicePlanningSteps =
    service.slug === "security-services"
      ? [
          {
            title: "Tell Us What You Need",
            text: "Share your location, workplace details and security requirements with our team.",
            Icon: MapPin,
          },
          {
            title: "Choose the Right Security Staff",
            text: "We help you decide the number and type of security guards needed for your premises.",
            Icon: Users,
          },
          {
            title: "Plan the Duties and Timings",
            text: "We discuss staff responsibilities, working hours and duty schedules so everything is clear from the beginning.",
            Icon: ClipboardCheck,
          },
        ]
      : service.slug === "gardening-landscaping"
        ? [
            {
              title: "Tell Us About Your Location",
              text: "Share details about your garden, outdoor area and the type of maintenance you need.",
              Icon: MapPin,
            },
            {
              title: "Decide the Services You Need",
              text: "Discuss the gardening work, number of staff and maintenance required for your location.",
              Icon: ClipboardCheck,
            },
            {
              title: "Set a Regular Schedule",
              text: "Decide the working hours, daily tasks and responsibilities to keep your outdoor areas well-maintained.",
              Icon: Users,
            },
          ]
        : service.slug === "patient-care-services"
          ? [
              {
                title: "Tell us what you need",
                text: "Share your location, number of patients and the type of help required.",
                Icon: MapPin,
              },
              {
                title: "Choose the right staff",
                text: "Discuss the type of patient care staff and support needed for your facility.",
                Icon: Users,
              },
              {
                title: "Set the daily routine",
                text: "Decide the working hours, daily duties and responsibilities with our team.",
                Icon: ClipboardCheck,
              },
            ]
          : service.slug === "driver-services"
            ? [
                {
                  title: "Tell Us Your Requirements",
                  text: "Share your location, vehicle details and the type of driving support you need.",
                  Icon: MapPin,
                },
                {
                  title: "Decide the Right Support",
                  text: "Discuss the number of drivers, working hours and travel requirements.",
                  Icon: Users,
                },
                {
                  title: "Set the Work Schedule",
                  text: "Decide the daily timings, routes and responsibilities of the drivers.",
                  Icon: ClipboardCheck,
                },
              ]
            : service.slug === "housekeeping-services"
              ? [
                  {
                    title: "Tell Us About Your Workplace",
                    text: "Share your location, workplace size and the areas that need regular cleaning.",
                    Icon: MapPin,
                  },
                  {
                    title: "Choose the Required Services",
                    text: "Discuss the cleaning work, number of housekeeping staff and daily tasks.",
                    Icon: Users,
                  },
                  {
                    title: "Set a Cleaning Schedule",
                    text: "Decide the working hours, cleaning timings and responsibilities of the housekeeping team.",
                    Icon: ClipboardCheck,
                  },
                ]
              : service.slug === "gda-services"
                ? [
                    {
                      title: "Share your requirements",
                      text: "Tell us about your hospital, number of patients and staff needed.",
                      Icon: MapPin,
                    },
                    {
                      title: "Plan the staff requirement",
                      text: "Discuss the number of staff, working hours and duties with our team.",
                      Icon: Users,
                    },
                    {
                      title: "Set the work schedule",
                      text: "Decide the daily tasks, shifts and responsibilities for the staff.",
                      Icon: ClipboardCheck,
                    },
                  ]
              : service.slug === "pantry-services"
                ? [
                    {
                      title: "Share your requirements",
                      text: "Tell us about your office, pantry size and the number of staff you need.",
                      Icon: MapPin,
                    },
                    {
                      title: "Plan the pantry work",
                      text: "Discuss the daily tasks, working hours and staff responsibilities.",
                      Icon: Users,
                    },
                    {
                      title: "Set the daily schedule",
                      text: "Decide the timings, duties and daily work routine with our team.",
                      Icon: ClipboardCheck,
                    },
                  ]
        : planningSteps;
  const gardeningServiceDescriptions = [
    "Regular cleaning and maintenance of gardens to keep them neat and tidy.",
    "Taking care of plants through regular watering, trimming and basic maintenance.",
    "Keeping lawns, pathways and other outdoor spaces clean and free from unwanted waste.",
    "Providing regular staff to look after gardens and maintain outdoor areas as needed.",
  ];
  const patientCareServiceDescriptions = [
    "Help with bathing, hygiene and keeping patients clean.",
    "Assistance with walking, eating, dressing and moving around.",
    "Reminding patients to take their medicines on time, as advised.",
    "Spending time with patients and helping them feel comfortable.",
    "Helping older patients and those recovering after surgery with their daily needs.",
  ];
  const driverServiceDescriptions = [
    "Drivers for daily office travel, meetings and other official work.",
    "Drivers to help employees travel between their homes and workplace.",
    "Driving support for daily travel and regular transportation needs.",
    "Drivers as per your requirements for different work schedules and travel needs.",
  ];
  const housekeepingServiceDescriptions = [
    "Cleaning desks, floors, furniture and other office areas to keep the workplace neat.",
    "Regular cleaning of washrooms, sinks and other bathroom areas to maintain cleanliness.",
    "Cleaning hallways, staircases, reception areas and shared spaces.",
    "Cleaning glass doors, windows, tables and other surfaces to remove dust and marks.",
  ];
  const gdaServicePoints = [
    "Help with patient movement",
    "Taking patients for check-ups",
    "Help with food and daily needs",
    "Keeping patient areas clean",
    "Helping hospital staff",
  ];
  const gdaServiceDescriptions = [
    "Helping patients walk, sit, stand and move from one place to another.",
    "Helping patients reach different hospital departments, tests and check-ups.",
    "Assisting patients with meals and other basic daily activities.",
    "Helping keep beds and patient areas neat and ready for use.",
    "Supporting nurses and other hospital staff with basic patient care duties.",
  ];
  const pantryServicePoints = [
    "Tea and coffee preparation",
    "Serving refreshments",
    "Washing cups and utensils",
    "Keeping the pantry clean",
    "Managing pantry supplies",
  ];
  const pantryServiceDescriptions = [
    "Preparing and serving tea, coffee and other drinks for employees and visitors.",
    "Serving water, snacks and refreshments during meetings and office hours.",
    "Cleaning cups, plates and other kitchen items after use.",
    "Keeping kitchen counters, tables and pantry areas neat and clean.",
    "Checking tea, coffee, sugar, milk and other daily-use items and informing the concerned person when supplies are running low.",
  ];

  return (
    <>
      <section className="page-hero service-detail-hero">
        <picture className="page-hero-picture">
          <source
            media="(max-width: 700px)"
            srcSet={mobileHeroBanners[serviceIndex % mobileHeroBanners.length]}
          />
          <Image
            className="service-detail-hero-image"
            src={homeHeroBanners[serviceIndex % homeHeroBanners.length]}
            alt=""
            fill
            priority
            sizes="100vw"
          />
        </picture>
        <div className="service-detail-hero-shade" aria-hidden="true" />
        <div className="container">
          <Link className="back-link" href="/services">
            <ArrowLeft size={15} /> All services
          </Link>
          <div className="eyebrow light">
            <span />
            {service.slug === "security-services"
              ? "Your Safety Is Our Priority."
              : service.slug === "gardening-landscaping"
                ? "GREEN SPACES, BETTER SURROUNDINGS"
                : service.slug === "patient-care-services"
                  ? "CARE AND SUPPORT FOR EVERY PATIENT"
                : service.slug === "driver-services"
                  ? "SAFE AND EASY TRAVEL"
                : service.slug === "housekeeping-services"
                  ? "CLEAN SPACES, BETTER WORKPLACES"
                : service.slug === "gda-services"
                  ? "CARE AND HELP WHEN NEEDED"
                : service.slug === "pantry-services"
                  ? "KEEP YOUR WORKPLACE READY"
                : service.eyebrow}
          </div>
          <h1>
            {service.slug === "pantry-services"
              ? "Pantry Staff Services"
              : service.slug === "housekeeping-services"
              ? "Housekeeping Services"
              : service.name}
          </h1>
          <p>
            {service.slug === "security-services"
              ? "SATYA FACILITY SERVICES PVT. LTD. provides trained security guards for offices, hospitals and other workplaces. They monitor your premises, help protect people and property, and follow clearly managed duties and schedules."
              : service.slug === "gardening-landscaping"
                ? "We provide gardening and landscaping services to keep your outdoor areas clean, green and well-maintained. Our team takes care of plants, gardens and open spaces through regular maintenance and proper care."
                : service.slug === "patient-care-services"
                  ? "SATYA FACILITY SERVICES PVT. LTD. provides trained staff to help patients with their daily needs. Our team helps with personal care, eating, walking, dressing and other daily activities to make patients feel comfortable and cared for."
                : service.slug === "driver-services"
                  ? "SATYA FACILITY SERVICES PVT. LTD. provides trained drivers for offices, hospitals, commercial buildings and other organisations. Our drivers help with daily travel, staff transportation and other driving needs."
                : service.slug === "housekeeping-services"
                  ? "SATYA FACILITY SERVICES PVT. LTD. provides housekeeping staff to keep offices, hospitals, commercial buildings and other workplaces clean and organised. Our team takes care of daily cleaning and general maintenance to keep your space neat and fresh."
              : service.slug === "gda-services"
                ? "SATYA FACILITY SERVICES PVT. LTD. provides trained staff to help patients with their daily needs in hospitals and healthcare centres. Our GDA staff assist with moving patients, taking them for check-ups, keeping them comfortable and helping hospital staff with daily patient care activities."
              : service.slug === "pantry-services"
                ? "SATYA FACILITY SERVICES PVT. LTD. provides pantry staff to help manage everyday kitchen and refreshment needs at workplaces. Our staff help prepare tea and coffee, serve refreshments, keep the pantry clean and make sure everything is ready for employees and visitors."
              : `${service.name} from SATYA brings trained and verified staff, clear daily routines, strict supervision and dependable support, helping your workplace, healthcare facility or shared space stay safe, clean and running smoothly every day.`}
          </p>
          <a className="btn btn-lime service-hero-cta" href="#service-overview">
            {service.slug === "gardening-landscaping"
              ? "Know More About Our Services"
              : service.slug === "patient-care-services"
                ? "Know More About Our Service"
              : service.slug === "driver-services"
                ? "Know More About Our Services"
              : service.slug === "housekeeping-services"
                ? "Know More About Our Services"
              : service.slug === "gda-services"
                ? "Know More About Our Service"
              : service.slug === "pantry-services"
                ? "Know More About Our Service"
              : "Explore this service"}{" "}
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section className="section service-overview-section" id="service-overview">
        <div className="container detail-grid service-overview-grid">
          <div className="detail-copy service-overview-copy">
            <div className="eyebrow">
              <span />
              {service.slug === "gardening-landscaping"
                || service.slug === "patient-care-services"
                || service.slug === "driver-services"
                || service.slug === "gda-services"
                || service.slug === "pantry-services"
                ? "ABOUT OUR SERVICE"
                : "SERVICE OVERVIEW"}
            </div>
            <h2>
              {service.slug === "gardening-landscaping" ? (
                <>
                  Keeping Your Outdoor Spaces
                  <br />
                  <em>Green and Clean</em>
                </>
              ) : service.slug === "housekeeping-services" ? (
                <>
                  Clean and Tidy Spaces
                  <br />
                  <em>Every Day</em>
                </>
              ) : service.slug === "driver-services" ? (
                <>
                  Drivers for Your
                  <br />
                  <em>Daily Travel Needs</em>
                </>
              ) : service.slug === "patient-care-services" ? (
                <>
                  Care and support for
                  <br />
                  <em>every patient.</em>
                </>
              ) : service.slug === "gda-services" ? (
                <>
                  Helping patients with
                  <br />
                  <em>their daily needs.</em>
                </>
              ) : service.slug === "pantry-services" ? (
                <>
                  Making daily pantry
                  <br />
                  <em>work easier.</em>
                </>
              ) : service.slug === "security-services" ? (
                <>
                  Security Services
                  <br />
                  <em>Based on Your Needs.</em>
                </>
              ) : (
                <>
                  Support shaped around
                  <br />
                  <em>your site.</em>
                </>
              )}
            </h2>
            <p className="lead">
              {service.slug === "security-services"
                ? "Every workplace has different security needs. SATYA FACILITY SERVICES PVT. LTD. provides male and female security guards based on your requirements. Our services include security guard placement, 24/7 security monitoring and regular checks by supervisors. We work to make your premises safer for employees, visitors and everyone present."
                : service.slug === "gardening-landscaping"
                  ? "We help maintain gardens, plants and outdoor areas at workplaces, hospitals, commercial buildings and other facilities. Our team takes care of regular garden cleaning, plant care and outdoor maintenance to keep your surroundings neat and fresh."
                  : service.slug === "patient-care-services"
                    ? "We provide patient care staff to help people who need support with their daily activities. Our staff assist with personal care, food, walking, medicines and other everyday needs. We aim to make patients feel comfortable and help them with their daily routine."
                    : service.slug === "driver-services"
                      ? "We provide drivers to help manage the daily travel needs of your organisation. Whether you need drivers for office vehicles, staff pick-up and drop or regular transportation, we arrange driving support according to your requirements."
                      : service.slug === "gda-services"
                        ? "Our General Duty Assistants help patients with everyday activities and provide support to hospital staff. They assist patients with walking, shifting beds, eating and other basic needs. They also help keep patient areas clean and organised."
                      : service.slug === "pantry-services"
                        ? "We provide pantry staff to manage daily tasks in office kitchens and refreshment areas. From preparing tea and coffee to serving guests and keeping the pantry clean, our staff help make everyday office work easier."
                      : service.slug === "housekeeping-services"
                        ? "We provide housekeeping staff for daily cleaning and maintenance of different workplaces. From floors and washrooms to common areas and office spaces, our team helps keep every area clean and ready for daily use."
                  : service.detail}
            </p>
            <div className="service-fit-note">
              <span>
                {service.slug === "gardening-landscaping"
                  ? "GOOD FOR"
                  : service.slug === "patient-care-services"
                    ? "WHO CAN USE THIS SERVICE?"
                    : service.slug === "gda-services"
                      ? "WHO CAN USE THIS SERVICE?"
                    : service.slug === "pantry-services"
                      ? "WHO CAN USE THIS SERVICE?"
                    : service.slug === "driver-services"
                      ? "GOOD FOR"
                      : service.slug === "housekeeping-services"
                        ? "GOOD FOR"
                  : "GOOD FIT FOR"}
              </span>
                {service.slug === "security-services" ? (
                <>
                  <p>Our security services are suitable for:</p>
                  <ul>
                    <li>Offices and corporate buildings</li>
                    <li>Hospitals and healthcare centres</li>
                    <li>Shopping centres and showrooms</li>
                    <li>Commercial buildings</li>
                    <li>Other businesses and workplaces</li>
                  </ul>
                </>
              ) : service.slug === "gardening-landscaping" ? (
                <p>
                  Offices, hospitals, commercial buildings and other places
                  with gardens or outdoor spaces that need regular care.
                </p>
              ) : service.slug === "patient-care-services" ? (
                <p>
                  Our patient care services are suitable for hospitals,
                  healthcare centres and facilities that need staff to look
                  after patients and assist them with everyday activities.
                </p>
              ) : service.slug === "gda-services" ? (
                <p>
                  Hospitals, nursing homes and healthcare centres that need
                  staff to help with patient care and daily hospital activities.
                </p>
              ) : service.slug === "pantry-services" ? (
                <p>
                  Offices, corporate buildings, companies, hotels and other
                  workplaces that need staff to manage their daily pantry work.
                </p>
              ) : service.slug === "driver-services" ? (
                <p>
                  Offices, hospitals, companies and organisations that need
                  drivers for daily travel and transportation.
                </p>
              ) : service.slug === "housekeeping-services" ? (
                <p>
                  Offices, hospitals, commercial buildings, factories and
                  other workplaces that need regular cleaning and housekeeping
                  support.
                </p>
              ) : (
                <p>{service.fit}</p>
              )}
            </div>
            <Link className="text-link" href="/contact">
              {service.slug === "gardening-landscaping"
                || service.slug === "driver-services"
                || service.slug === "housekeeping-services"
                || service.slug === "gda-services"
                || service.slug === "pantry-services"
                ? "Discuss Your Requirements"
                : "Discuss your requirement"}{" "}
              <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="detail-image service-overview-image">
            <Image
              src={serviceImages[service.slug]}
              alt={`${service.name} by SATYA Facility Services`}
              fill
              priority
              sizes="(max-width: 700px) 100vw, 50vw"
            />
            <div className="detail-image-tag">
              <b>SATYA</b>
              <span>{service.name}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="service-scope-section section">
        <div className="container">
          <div className="section-heading service-detail-heading">
            <div>
              <div className="eyebrow">
                <span />
                {service.slug === "gardening-landscaping"
                  ? "OUR GARDENING SERVICES"
                  : service.slug === "patient-care-services"
                    ? "WHAT WE PROVIDE"
                    : service.slug === "driver-services"
                      ? "OUR DRIVER SERVICES"
                      : service.slug === "housekeeping-services"
                        ? "OUR HOUSEKEEPING SERVICES"
                        : service.slug === "gda-services"
                          ? "WHAT WE PROVIDE"
                        : service.slug === "pantry-services"
                          ? "WHAT WE PROVIDE"
                  : "WHAT’S INCLUDED"}
              </div>
              <h2>
                {service.slug === "patient-care-services" ? (
                  <>
                    Help with everyday
                    <br />
                    <em>patient needs.</em>
                  </>
                ) : service.slug === "gda-services" ? (
                  <>
                    Everyday help
                    <br />
                    <em>for patients.</em>
                  </>
                ) : service.slug === "pantry-services" ? (
                  <>
                    Help with everyday
                    <br />
                    <em>pantry work.</em>
                  </>
                ) : service.slug === "housekeeping-services" ? (
                  <>
                    Everyday Cleaning and Care
                    <br />
                    <em>for Your Space</em>
                  </>
                ) : service.slug === "driver-services" ? (
                  <>
                    Driving Support for
                    <br />
                    <em>Your Organisation</em>
                  </>
                ) : service.slug === "gardening-landscaping" ? (
                  <>
                    Complete Care for
                    <br />
                    <em>Your Outdoor Spaces</em>
                  </>
                ) : service.slug === "security-services" ? (
                  <>
                    Security Staff and Support
                    <br />
                    <em>for Your Workplace.</em>
                  </>
                ) : (
                  <>
                    Service support,
                    <br />
                    <em>clearly outlined.</em>
                  </>
                )}
              </h2>
            </div>
            <p>
              {service.slug === "security-services"
                ? "SATYA FACILITY SERVICES PVT. LTD. provides the main security services needed to help protect your premises."
                : service.slug === "gardening-landscaping"
                  ? "We provide different gardening and maintenance services to keep your outdoor areas clean, green and in good condition."
                  : service.slug === "patient-care-services"
                    ? "Our patient care staff can assist with the following activities:"
                    : service.slug === "driver-services"
                      ? "We provide drivers for different transportation needs to help your daily work run smoothly."
                      : service.slug === "housekeeping-services"
                        ? "We provide housekeeping support for different areas of your workplace to maintain cleanliness and hygiene."
                        : service.slug === "gda-services"
                          ? "Our GDA staff can help with the following activities:"
                        : service.slug === "pantry-services"
                          ? "Our pantry staff can help with the following activities:"
                : `Explore the key areas covered by SATYA's ${service.name.toLowerCase()} service. The final scope can be discussed around your site requirements.`}
            </p>
          </div>
          <div className="service-scope-grid">
            {(service.slug === "gda-services"
              ? gdaServicePoints
              : service.slug === "pantry-services"
                ? pantryServicePoints
                : service.points).map((point, index) => (
              <article key={point}>
                <span className="service-scope-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <CheckCircle2 aria-hidden="true" />
                <h3>{point}</h3>
                {service.slug === "gardening-landscaping" && (
                  <p>{gardeningServiceDescriptions[index]}</p>
                )}
                {service.slug === "patient-care-services" && (
                  <p>{patientCareServiceDescriptions[index]}</p>
                )}
                {service.slug === "driver-services" && (
                  <p>{driverServiceDescriptions[index]}</p>
                )}
                {service.slug === "housekeeping-services" && (
                  <p>{housekeepingServiceDescriptions[index]}</p>
                )}
                {service.slug === "gda-services" && (
                  <p>{gdaServiceDescriptions[index]}</p>
                )}
                {service.slug === "pantry-services" && (
                  <p>{pantryServiceDescriptions[index]}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-planning-section section">
        <div className="container">
          <div className="eyebrow">
            <span /> HOW TO GET STARTED
          </div>
          <div className="service-planning-heading">
            <h2>
              {service.slug === "security-services" ? (
                <>
                  Getting Started Is Easy.
                  <br />
                  <em>Let's Understand Your Needs.</em>
                </>
              ) : service.slug === "gardening-landscaping" ? (
                <>Getting Started Is Simple.</>
              ) : service.slug === "patient-care-services" ? (
                <>Getting started is simple.</>
              ) : service.slug === "driver-services" ? (
                <>Getting Started Is Simple</>
              ) : service.slug === "housekeeping-services" ? (
                <>Getting Started Is Simple</>
              ) : service.slug === "gda-services" ? (
                <>Getting the right staff is simple.</>
              ) : service.slug === "pantry-services" ? (
                <>Getting pantry staff is simple.</>
              ) : (
                <>
                  A clear plan for
                  <br />
                  <em>your facility.</em>
                </>
              )}
            </h2>
            <p>
              {service.slug === "security-services"
                ? "We first understand your workplace and the type of security support you need. After that, we plan the staff, duties and working hours."
                : service.slug === "gardening-landscaping"
                  ? "Tell us about your location and gardening needs. We will discuss the work, staff and regular maintenance required for your space."
                  : service.slug === "patient-care-services"
                    ? "Tell us what kind of patient care support you need. Our team will help you understand the service and arrange staff according to your requirements."
                    : service.slug === "driver-services"
                      ? "Tell us about your driving needs, vehicle requirements and daily travel schedule. We will discuss the right driving support for your organisation."
                      : service.slug === "housekeeping-services"
                        ? "Tell us about your workplace and cleaning needs. We will discuss the staff and cleaning support required for your location."
                        : service.slug === "gda-services"
                          ? "Tell us about your hospital or healthcare centre and the kind of GDA staff you need. Our team will help you plan the service according to your requirements."
                        : service.slug === "pantry-services"
                          ? "Tell us about your workplace and the kind of pantry support you need. Our team will help arrange staff according to your daily work requirements."
                : "Start with your site needs, then discuss the right service support and expectations with our team."}
            </p>
          </div>
          <div className="service-planning-grid">
            {servicePlanningSteps.map(({ title, text, Icon }, index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-contact-band">
        <div className="container service-contact-inner">
          <div>
            <div className="eyebrow light">
              <span />
              {service.slug === "security-services"
                ? "LET'S DISCUSS YOUR SECURITY REQUIREMENTS"
                : service.slug === "gda-services"
                  ? "NEED GDA STAFF FOR YOUR HOSPITAL?"
                : service.slug === "pantry-services"
                  ? "LET'S DISCUSS YOUR REQUIREMENTS"
                  : "LET'S DISCUSS YOUR REQUIREMENT"}
            </div>
            <h2>
              {service.slug === "security-services" ? (
                <>
                  Looking for security services?
                  <br />
                  <em>We’re here to assist.</em>
                </>
              ) : service.slug === "gda-services" ? (
                <em>Let’s discuss your requirements.</em>
              ) : service.slug === "pantry-services" ? (
                <>
                  Need pantry staff for your workplace?
                  <br />
                  <em>Let’s discuss your requirements.</em>
                </>
              ) : (
                <>
                  Need {service.name.toLowerCase()}?
                  <br />
                  <em>Let’s talk.</em>
                </>
              )}
            </h2>
            <p>
              {service.slug === "security-services"
                ? "Share your site details and let us know what type of security support you require."
                : service.slug === "gda-services"
                  ? "Tell us about your hospital and the number of General Duty Assistants you need. Our team will help you with the right staff support."
                : service.slug === "pantry-services"
                  ? "Tell us about your workplace and the pantry support you are looking for. Our team will help you arrange staff according to your needs."
                : "Tell us about your site and the support you’re looking for."}
            </p>
          </div>
          <div className="service-contact-actions">
            <Link className="btn btn-lime" href="/contact">
              Contact our team <ArrowUpRight size={17} />
            </Link>
            <a href={`tel:+91${contact.phone1}`}>
              <Phone size={16} /> +91 {contact.phone1}
            </a>
          </div>
        </div>
      </section>

      <section className="section related-services-section">
        <div className="container">
          <div className="section-heading service-detail-heading">
            <div>
              <div className="eyebrow">
                <span /> MORE FROM SATYA
              </div>
              <h2>
                Explore other
                <br />
                <em>services.</em>
              </h2>
            </div>
            <Link className="text-link" href="/services">
              View all services <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="related-services-grid">
            {otherServices.map((item) => (
              <Link href={`/services/${item.slug}`} key={item.slug}>
                <span>{item.eyebrow}</span>
                <h3>{item.name}</h3>
                <p>{item.short}</p>
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
