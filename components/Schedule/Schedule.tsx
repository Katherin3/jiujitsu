import React from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { dayOrder, programs, type ScheduleClass } from '@/lib/schedule';

const ScheduleTable: React.FC = () => {

  const t = useTranslations('Schedule');

  const className = ({ name, classKeys }: ScheduleClass) =>
    name ?? classKeys?.map((key) => t(key)).join(' / ');

  const details = ({ group, note }: ScheduleClass) =>
    group ? t('group', { name: group }) : note && t(note);

  return (
    <section className="bg-black py-8 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight mb-4">
          {t("title")}
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
          {t("intro")}
        </p>
      </div>
      <div className="max-w-5xl mx-auto flex flex-col gap-16">
        {programs.map(({ titleKey, image, width, height, days }) => (
          <section key={titleKey}>
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-6">{t(titleKey)}</h2>
            <Image
              src={image}
              width={width}
              height={height}
              sizes="(max-width: 1024px) 100vw, 1024px"
              alt={`${t('schedule')}: ${t(titleKey)}`}
              className="w-full h-auto rounded"
            />
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dayOrder.map((day) => days[day] && (
                <div key={day} className="rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-800 p-5">
                  <h3 className="text-lg font-semibold text-white border-b border-red-500 pb-2 mb-3">{t(day)}</h3>
                  <ul className="space-y-2">
                    {days[day].map((item, index) => (
                      <li key={index} className="flex gap-3 text-sm text-gray-300">
                        {item.time && <span className="w-12 shrink-0 font-semibold text-white">{item.time}</span>}
                        <span>
                          {className(item)}
                          {details(item) && <span className="block text-gray-400">{details(item)}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
};

export default ScheduleTable;
