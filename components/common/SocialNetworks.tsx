import { memo } from "react";
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { contacts } from "@/lib/contacts";

const socialLinks = [
    { href: contacts.facebookUrl, icon: FaFacebookF, title: "Facebook" },
    { href: contacts.instagramUrl, icon: FaInstagram, title: "Instagram" },
    { href: contacts.telegramUrl, icon: FaTelegramPlane, title: "Telegram" },
    { href: contacts.whatsappUrl, icon: FaWhatsapp, title: "WhatsApp" },
    { href: contacts.emailHref, icon: FaEnvelope, title: "Email" },
];

const SocialNetworks = memo(() => {
    return (<div className="flex space-x-4 text-gray-300">
        {socialLinks.map(({ href, icon: Icon, title }) => href && (
            <a key={title} href={href} target="_blank" rel="noopener noreferrer" className="text-2xl mt-1  text-white/80 hover:text-red-500 transition-transform group-hover:scale-105" title={title}>
                <Icon />
            </a>
        ))}
    </div>)
});

SocialNetworks.displayName = "SocialNetworks";
export default SocialNetworks;