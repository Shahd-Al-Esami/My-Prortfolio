
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Shahd-Al-Esami",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:shahdalesami@gmail.com",
    icon: Mail,
  },
];

function SocialLinks({ className = "" }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target={label === "Email" ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={label}
          className="text-white transition-colors duration-300 hover:text-burgundy-800!"
        >
          <Icon size={20} />
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
