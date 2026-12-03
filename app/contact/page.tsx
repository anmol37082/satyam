"use client";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  ArrowUpRight,
  Send,
} from "lucide-react";
import { contact } from "@/lib/data";
export default function Contact() {
  return (
    <>
      <section className="page-hero page-hero-photo">
        <picture className="page-hero-picture">
          <source media="(max-width: 700px)" srcSet="/images/homeheromob(3).webp" />
          <Image src="/images/homehero3.webp" alt="SATYA facility services team" fill priority sizes="100vw" />
        </picture>
        <div className="page-hero-shade" />
        <div className="container page-hero-content">
          <div className="eyebrow light">
            <span /> CONTACT SATYA
          </div>
          <h1>
            Let’s understand
            <br />
            <em>your requirements.</em>
          </h1>
          <p>
            Every facility has different needs. Whether you need security,
            housekeeping, patient care, gardening or specialist cleaning
            services, share your requirements with us. Our team will help you
            find the right support for your facility.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div>
            <div className="eyebrow">
              <span /> LET’S GET IN TOUCH
            </div>
            <h2>
              We’re just a<br />
              <em>conversation away.</em>
            </h2>
            <p className="lead">
              Have a service enquiry or need facility support for your site?
              Get in touch with our team. We’ll be happy to understand your
              requirements and discuss how we can help.
            </p>
            <div className="contact-cards">
              <a href={`tel:+91${contact.phone1}`}>
                <Phone />
                <span>
                  <small>CALL US</small>
                  <b>+91 {contact.phone1}</b>
                </span>
              </a>
              <a href={`tel:+91${contact.phone2}`}>
                <Phone />
                <span>
                  <small>ALTERNATE NUMBER</small>
                  <b>+91 {contact.phone2}</b>
                </span>
              </a>
              <a href={`tel:+91${contact.landline}`}>
                <Phone />
                <span>
                  <small>LANDLINE</small>
                  <b>+91 172 434 3826</b>
                </span>
              </a>
              <a href={`mailto:${contact.email}`}>
                <Mail />
                <span>
                  <small>EMAIL US</small>
                  <b>{contact.email}</b>
                </span>
              </a>
              <div>
                <MapPin />
                <span>
                  <small>VISIT US</small>
                  <b>{contact.address}</b>
                </span>
              </div>
            </div>
            <div className="contact-area">
              <b>OUR SERVICE AREAS</b>
              <div>
                <span>Mohali</span>
                <span>Kharar</span>
                <span>Zirakpur</span>
                <span>Panchkula</span>
              </div>
            </div>
            <div className="hours-note">
              <Clock3 />
              <span>Call or email us to discuss your requirement.</span>
            </div>
          </div>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const message = [
                "Hello SATYA, I would like to enquire about your services.",
                `Name: ${formData.get("name")}`,
                `Phone: ${formData.get("phone")}`,
                `Email: ${formData.get("email") || "Not provided"}`,
                `Service: ${formData.get("service")}`,
                `Requirement: ${formData.get("requirement") || "Not provided"}`,
              ].join("\n");
              window.open(
                `https://wa.me/919815088606?text=${encodeURIComponent(message)}`,
                "_blank",
                "noopener,noreferrer",
              );
            }}
          >
            <span className="form-kicker">START A CONVERSATION</span>
            <h3>Tell us what you need.</h3>
            <p>
              Share a few details about your facility and the service you’re
              looking for.
            </p>
            <div className="form-row">
              <label>
                Your name
                <input required name="name" placeholder="Full name" />
              </label>
              <label>
                Phone number
                <input required name="phone" type="tel" placeholder="+91" />
              </label>
            </div>
            <label>
              Email address
              <input name="email" type="email" placeholder="you@example.com" />
            </label>
            <label>
              Service you’re interested in
              <select required name="service" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option>Security Services</option>
                <option>Housekeeping &amp; Cleaning Services</option>
                <option>Gardening &amp; Landscaping Services</option>
                <option>Driver Services</option>
                <option>Pantry Services</option>
                <option>General Duty Assistant (GDA) Services</option>
                <option>Patient Care Services</option>
              </select>
            </label>
            <label>
              How can we help?
              <textarea
                name="requirement"
                rows={5}
                placeholder="Tell us about your facility or requirement..."
              />
            </label>
            <button className="btn btn-dark" type="submit">
              Submit enquiry <Send size={16} />
            </button>
            <small className="form-footnote">
              Frontend form preview — no backend or database connected.
            </small>
          </form>
        </div>
      </section>
      <section className="map-section">
        <div className="container map-card">
          <div>
            <div className="eyebrow">
              <span /> FIND US
            </div>
            <h2>
              Visit our office
              <br />
              <em>in Mohali.</em>
            </h2>
            <p>{contact.address}</p>
            <a
              className="text-link"
              target="_blank"
              rel="noreferrer"
              href="https://www.google.com/maps/search/?api=1&query=Plot+No+775+JLPL+Sector+82+Mohali+Punjab"
            >
              Open in Google Maps <ArrowUpRight size={16} />
            </a>
          </div>
          <a
            className="map-visual"
            target="_blank"
            rel="noreferrer"
            href="https://www.google.com/maps/search/?api=1&query=Plot+No+775+JLPL+Sector+82+Mohali+Punjab"
          >
            <MapPin size={38} />
            <b>SATYA Facility Services</b>
            <span>Plot No. 775 · JLPL · Sector 82 · Mohali</span>
            <small>
              VIEW LOCATION <ArrowUpRight size={13} />
            </small>
          </a>
        </div>
      </section>
    </>
  );
}
