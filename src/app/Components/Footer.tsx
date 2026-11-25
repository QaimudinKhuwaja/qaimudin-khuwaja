"use client";
import Link from "next/link";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    { icon: <FaGithub size={18} />, link: "https://github.com/QaimudinKhuwaja", label: "Visit GitHub profile" },
    { icon: <FaLinkedin size={18} />, link: "https://www.linkedin.com/in/qaimudin-khuwaja-7127252b4", label: "Connect on LinkedIn" },
    { icon: <FaFacebook size={18} />, link: "https://facebook.com/QaimudinKhuwaja", label: "Follow on Facebook" },
    { icon: <FaTwitter size={18} />, link: "https://twitter.com/QaimudinKhuwaja", label: "Follow on Twitter" },
    { icon: <FaInstagram size={18} />, link: "https://www.instagram.com/faraz_khuwajaa", label: "Follow on Instagram" },
    { icon: <FaYoutube size={18} />, link: "https://youtube.com/@codewithfarazz", label: "Subscribe on YouTube" },
  ];

  return (
    <footer className="bg-background border-t border-border py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center space-y-6">
          {/* Name */}
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              Qaimudin Khuwaja
            </h2>
            <p className="text-sm text-text-secondary mt-1">
              Full Stack & Agentic AI Developer
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex flex-wrap justify-center gap-3">
            {socialLinks.map((item, i) => (
              <Link
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="flex justify-center items-center w-10 h-10 rounded-lg bg-surface border border-border text-text-secondary hover:border-accent hover:text-accent transition-colors"
              >
                {item.icon}
              </Link>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-sm text-text-muted pt-4">
            <p>© {new Date().getFullYear()} Qaimudin Khuwaja. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
