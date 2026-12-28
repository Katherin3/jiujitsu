import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { use } from "react";
import { Link } from "@/i18n/navigation";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'PageMeta' });

    return {
        title: t('grapplingTitle'),
        description: t('grapplingDescription'),
        alternates: {
            canonical: `${baseUrl}/${locale}/grappling`,
        },
    };
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default function GrapplingPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = use(params);

    // Enable static rendering
    setRequestLocale(locale);

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <GrapplingContent />
        </div>
    );
}

const sections = [
    { title: "whatTitle", text: "whatText" },
    { title: "giTitle", text: "giText" },
    { title: "whoTitle", text: "whoText" },
    { title: "placeTitle", text: "placeText" },
] as const;

const questions = [
    { q: "q1", a: "a1" },
    { q: "q2", a: "a2" },
    { q: "q3", a: "a3" },
    { q: "q4", a: "a4" },
] as const;

const links = [
    { label: "ctaTrial", href: "/contacts" },
    { label: "ctaSchedule", href: "/schedule" },
    { label: "ctaBjj", href: "/yang-adults-bjj" },
] as const;

async function GrapplingContent() {
    const t = await getTranslations("Grappling");

    return (
        <article className="text-white">
            <h1 className="text-3xl sm:text-4xl font-bold mb-6">{t("title")}</h1>
            <p className="text-gray-200 text-lg">{t("intro")}</p>

            {sections.map(({ title, text }) => (
                <section key={title} className="mt-8">
                    <h2 className="text-2xl font-semibold mb-3">{t(title)}</h2>
                    <p className="text-gray-300 whitespace-pre-line">{t(text)}</p>
                </section>
            ))}

            <section className="mt-8">
                <h2 className="text-2xl font-semibold mb-3">{t("faqTitle")}</h2>
                {questions.map(({ q, a }) => (
                    <div key={q} className="mb-4">
                        <h3 className="font-semibold">{t(q)}</h3>
                        <p className="text-gray-300">{t(a)}</p>
                    </div>
                ))}
            </section>

            <div className="mt-8 flex flex-wrap gap-3">
                {links.map(({ label, href }) => (
                    <Link key={href} href={href} className="bg-white text-black font-semibold px-5 py-2 rounded-full hover:bg-red-500 hover:text-white transition">
                        {t(label)}
                    </Link>
                ))}
            </div>
        </article>
    );
}
