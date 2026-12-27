// The weekly schedule as text. Keep it the same as the pictures in public/schedule.
export type Day = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
export type NoteKey = 'girls' | 'beginners' | 'advanced' | 'ages67' | 'twoGroups';
export type ClassKey = 'kravMaga' | 'judo' | 'openMat' | 'individual';

export type ScheduleClass = {
  time?: string;
  // Class names that are the same in every language.
  name?: string;
  // Class names that come from the translation files.
  classKeys?: ClassKey[];
  group?: string;
  note?: NoteKey;
};

export type Program = {
  titleKey: 'preTitle' | 'kidsTitle' | 'adultsTitle';
  image: string;
  width: number;
  height: number;
  days: Partial<Record<Day, ScheduleClass[]>>;
};

export const dayOrder: Day[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const pre = (time: string, group: string): ScheduleClass => ({ time, name: 'Pre Jiu-Jitsu', group });
const gi = (time: string, note?: NoteKey): ScheduleClass => ({ time, name: 'BJJ GI', note });
const noGi = (time: string, note?: NoteKey): ScheduleClass => ({ time, name: 'BJJ NO GI', note });
const both = (time: string, note?: NoteKey): ScheduleClass => ({ time, name: 'BJJ GI / NO GI', note });
const krav = (time: string, note?: NoteKey): ScheduleClass => ({ time, classKeys: ['kravMaga'], note });
const kravJudo = (time: string): ScheduleClass => ({ time, classKeys: ['kravMaga', 'judo'] });
const individual: ScheduleClass = { classKeys: ['individual'] };

export const programs: Program[] = [
  {
    titleKey: 'preTitle',
    image: '/schedule/1.jpg',
    width: 1280,
    height: 853,
    days: {
      mon: [pre('10:00', 'C'), pre('15:30', 'B'), pre('17:00', 'D')],
      tue: [pre('17:00', 'E'), pre('17:00', 'A')],
      wed: [pre('10:00', 'C'), pre('15:30', 'B'), pre('17:00', 'D')],
      thu: [pre('17:00', 'E'), pre('17:00', 'A')],
      fri: [pre('10:00', 'C'), pre('15:30', 'B'), pre('16:30', 'D')],
      sat: [pre('15:30', 'E'), pre('17:00', 'A')],
    },
  },
  {
    titleKey: 'kidsTitle',
    image: '/schedule/kids-6-14.jpg',
    width: 1280,
    height: 954,
    days: {
      mon: [gi('17:00', 'ages67'), gi('18:30')],
      tue: [gi('10:00'), kravJudo('18:30')],
      wed: [krav('17:00', 'ages67'), kravJudo('18:30')],
      thu: [gi('10:00'), gi('18:30')],
      sat: [noGi('13:00'), noGi('14:00', 'twoGroups'), gi('15:00'), noGi('17:00', 'ages67')],
      sun: [gi('15:00'), individual],
    },
  },
  {
    titleKey: 'adultsTitle',
    image: '/schedule/3.jpg',
    width: 1280,
    height: 864,
    days: {
      mon: [both('10:00', 'girls'), both('20:00', 'beginners')],
      tue: [both('08:00'), both('20:00', 'advanced')],
      wed: [both('10:00', 'girls'), krav('20:00'), noGi('20:00')],
      thu: [both('08:00'), both('20:00', 'advanced')],
      fri: [both('10:00', 'girls'), krav('16:00'), both('18:00', 'beginners'), noGi('20:00')],
      sat: [{ time: '11:00', classKeys: ['openMat'] }],
      sun: [individual],
    },
  },
];
