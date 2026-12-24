'use client';
import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { FaTimes, FaVideo, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import {SocialNetworks} from "@/components";
import { contacts } from "@/lib/contacts";
//import mapImage from "@/assets/images/map.png";

const Contacts = () => {
    const t = useTranslations('Contacts');
    const [showVideo, setShowVideo] = useState(false);

    return (
        <section className="bg-black py-8 px-4 text-white relative mb-16">
            <div className="max-w-7xl mx-auto text-center mb-10">
                <h1 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-tight mb-4">
                    {t('title')}
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
                    {t('intro')}
                </p>
            </div>

            <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-2 items-start">
                {/* Map Image */}
                <div className="flex flex-col items-center gap-6">
                    <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-white/10">
                        <a href="https://maps.app.goo.gl/rv7UvDRUg6bKnkhd8" target="_blank" title={t('mapLink')} rel="noopener noreferrer">
                            <Image
                                src="/image (1).png"
                                alt={t('mapAlt')}
                                width={800}
                                height={600}
                                className="w-full h-auto object-cover"
                            />
                        </a>
                    </div>
                    <button
                        onClick={() => setShowVideo(true)}
                        className="inline-flex items-center gap-2 bg-white text-black font-semibold px-5 py-2 rounded-full  hover:bg-red-500 hover:text-white transition"
                    >
                        <FaVideo className="text-xl align-middle" />
                        <span className="text-base">{t('howToGetThere')}</span>
                    </button>
                </div>


                {/* Contact Info */}
                <div className="space-y-6">
                    <div className="flex items-start gap-4 border-t border-white/10 pt-4.5">
                        <FaMapMarkerAlt className="text-xl mt-1 text-white/80 hover:text-red-500 transition-transform group-hover:scale-105" />
                        <address>
                            <h3 className="text-xl font-semibold mb-2">{t('addressLabel')}</h3>
                            <p className="text-gray-300">{t('address')}</p>
                        </address>
                    </div>

                    <div className="flex items-start gap-4 border-t border-white/10 pt-4.5">
                        <FaPhoneAlt className="text-xl mt-1 text-white/80 hover:text-red-500 transition-transform group-hover:scale-105" />
                        <div>
                            <h3 className="text-xl font-semibold mb-2">{t('phoneLabel')}</h3>
                            <a href={contacts.phoneHref} className="text-gray-300 hover:underline">
                                {contacts.phoneDisplay}
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 border-t border-white/10 pt-4.5">
                        <FaEnvelope className="text-xl mt-1 text-white/80 hover:text-red-500 transition-transform group-hover:scale-105" />
                        <div>
                            <h3 className="text-xl font-semibold mb-2">{t('emailLabel')}</h3>
                            <a href={contacts.emailHref} className="text-gray-300 hover:underline">
                                {contacts.email}
                            </a>
                        </div>
                    </div>
                    {/* Social Networks */}
                   <SocialNetworks />
                </div>
            </div>

            {showVideo && (
                <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6">
                    <button
                        type="button"
                        onClick={() => setShowVideo(false)}
                        aria-label={t('closeVideo')}
                        className="absolute top-6 right-6 text-white hover:text-red-500"
                    >
                        <FaTimes size={32} />
                    </button>

                    <div className="w-full max-w-xs sm:max-w-md md:max-w-lg aspect-[9/16] rounded-xl overflow-hidden shadow-2xl flex items-center justify-center">
                        <video
                            src="/videos/location.mp4"
                            title={t('videoTitle')}
                            className="w-full h-full object-cover"
                            controls
                            autoPlay
                            playsInline
                        />
                    </div>
                </div>
            )}
        </section>
    );
};

export default Contacts;