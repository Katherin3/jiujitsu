import { useTranslations } from "next-intl";
import { Link } from '@/i18n/navigation';
import { classList } from "./Classes";

// Direct links from the home page to every program page.
const ProgramLinks = () => {
    const t = useTranslations("Classes");

    return (
        <section className="bg-black pt-8 pb-12 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-white uppercase text-2xl sm:text-3xl font-bold text-center mb-6">
                    {t("programs")}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {classList.map(({ titleKey, link }) => (
                        <li key={link}>
                            <Link href={link} className="flex h-full items-center justify-center text-center bg-zinc-900 text-white font-semibold px-5 py-4 rounded-2xl border border-white/10 hover:bg-red-500 transition">
                                {t(titleKey)}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default ProgramLinks;
