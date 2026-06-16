// data/footer.ts — no changes needed, already has `legal`

// components/Footer.tsx
import { ShieldCheck, ShoppingBag, CreditCard, Leaf, Mail, Phone, Clock,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { footerLinks } from "@/data/footer";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

const features = [
  { title: "Authentic Handicraft Products", icon: ShoppingBag },
  { title: "Secure Shopping", icon: ShieldCheck },
  { title: "100% Secure Payment", icon: CreditCard },
  { title: "Sustainable & Responsible", icon: Leaf },
];

function FooterFeatures() {
  return (
    <section className="border-y bg-[#f8f1e7]">
      <div className="max-w-7xl mx-auto px-4">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="
                  flex items-center gap-4 p-6
                  border-b lg:border-b-0
                  lg:border-r last:border-r-0
                "
              >
                <Icon
                  size={32}
                  className="shrink-0"
                />

                <h4 className="font-medium text-sm lg:text-base">
                  {feature.title}
                </h4>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

function FooterMain() {
  return (
    <footer className="bg-[#f1dfc5] py-12">
      <div className="max-w-7xl mx-auto px-4">

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-6
            gap-10
          "
        >

          {/* Logo */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Image
              src="/images/logo.svg"
              alt="Handmark logo"
              width={180}
              height={65}
              className="w-auto h-auto"
            />

            <p className="mt-2 text-base">
              An Artisanal Bazaar
            </p>

            <h4 className="font-semibold mt-6 mb-3">
              Connect With Us
            </h4>

            <div className="flex gap-4">
              <Link href="#">
                <FaFacebook size={20} />
              </Link>

              <Link href="#">
                <FaYoutube size={20} />
              </Link>

              <Link href="#">
                <FaInstagram size={20} />
              </Link>

              <Link href="#">
                <FaLinkedin size={20} />
              </Link>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              About Handmark
            </h3>

            <ul className="space-y-3 text-sm">
              {footerLinks.about.map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:underline">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Help & Support
            </h3>

            <ul className="space-y-3 text-sm">
              {footerLinks.support.map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:underline">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Business With Us
            </h3>

            <ul className="space-y-3 text-sm">
              {footerLinks.business.map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:underline">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Legal & Compliance
            </h3>

            <ul className="space-y-3 text-sm">
              {footerLinks.legal.map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:underline">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-semibold text-lg mb-5">
              Contact Info
            </h3>

            <div className="space-y-4 text-sm">

              <p className="flex items-center gap-2 break-all">
                <Mail size={15} />
                <a href="mailto:care@handmark.in">
                  care@handmark.in
                </a>
              </p>

              <p className="flex items-center gap-2">
                <Phone size={15} />
                <a href="tel:+917486059470">
                  +91 7486 059 470
                </a>
              </p>

              <div className="flex items-start gap-2">
                <Clock
                  size={15}
                  className="mt-1 shrink-0"
                />

                <div>
                  <p className="font-medium">
                    Working Hours
                  </p>

                  <p>Monday to Saturday</p>
                  <p>9:30 AM – 6:30 PM</p>
                </div>
              </div>

              <address className="not-italic leading-relaxed text-sm">
                <p className="font-medium">
                  SWARAAJ ECOSYSTEM PRIVATE LIMITED
                </p>

                <p>
                  OFFICE-1203, 1204,
                  COLONNADE,
                </p>

                <p>
                  Thaltej Road,
                  B/H ISCON TEMPLE,
                </p>

                <p>
                  Ahmedabad,
                  Gujarat 380054
                </p>
              </address>

            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}

function FooterBottom() {
  return (
    <div className="bg-[#f8f1e7] py-5 px-4 text-center text-xs sm:text-sm">
      © {new Date().getFullYear()} SWARAAJ ECOSYSTEM PRIVATE LIMITED.
      All Rights Reserved.
    </div>
  );
}

export default function Footer() {
  return (
    <>
      <FooterFeatures />
      <FooterMain />
      <FooterBottom />
    </>
  );
}