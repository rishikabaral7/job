import React from "react";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="bg-white mt-4"
      
    >
      <div className="max-w-7xl mx-auto px-5 md:px-20 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div>
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: "var(--color-accent)" }}
            >
              Finder
            </h2>

            <p
              className="text-lg max-w-md"
              style={{ color: "var(--color-para)" }}
            >
              Find jobs, apply easily, and start building your future today.
            </p>
          </div>

          <div>
            <h3
              className="text-2xl font-bold mb-8"
              style={{ color: "var(--color-primary)" }}
            >
              Contact Us
            </h3>

            <div className="flex items-center gap-4 mb-6">
              <MapPinIcon
                className="w-6 h-6"
                style={{ color: "var(--color-primary)" }}
              />
              <span
                className="text-lg"
                style={{ color: "var(--color-primary)" }}
              >
                Imadol, Lalitpur
              </span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <PhoneIcon
                className="w-6 h-6"
                style={{ color: "var(--color-primary)" }}
              />
              <span
                className="text-lg"
                style={{ color: "var(--color-primary)" }}
              >
                +977 9847554454
              </span>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <EnvelopeIcon
                className="w-6 h-6"
                style={{ color: "var(--color-primary)" }}
              />
              <span
                className="text-lg"
                style={{ color: "var(--color-primary)" }}
              >
                finder@gmail.com
              </span>
            </div>
          </div>

          <div className="flex flex-row gap-6 md:items-end">
            <a
              href="#"
              className="text-[var(--color-primary)] hover:opacity-60 transition"
            >
              <FaFacebookF size={22} />
            </a>

              <a
                href="#"
                className="text-[var(--color-primary)] hover:opacity-60 transition"
              >
                <FaInstagram size={22} />
              </a>

              <a
                href="#"
                className="text-[var(--color-primary)] hover:opacity-60 transition"
              >
                <FaLinkedinIn size={22} />
              </a>

              <a
                href="#"
                className="text-[var(--color-primary)] hover:opacity-60 transition"
              >
                <FaWhatsapp size={22} />
              </a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
