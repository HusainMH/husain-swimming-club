// Demo catalogue. No database yet: everything the journey offers lives here.

export type Season = {
  id: string;
  name: string;
  month: string; // tile label, e.g. "DEC"
  day: number;
  dates: string; // "6 Dec – 25 Feb · 12 weeks"
  starts: string; // "Sun 6 Dec"
  status: "open" | "low";
};

export type Period = {
  id: string;
  title: string;
  desc: string;
  price: number; // KD per child
  badge?: string;
  passLabel: string; // shown on the Swim Pass
};

export type Shift = {
  id: string;
  name: string;
  time: string;
  spots: number; // 0 = full
};

export type Group = {
  id: string;
  name: string;
  days: string;
};

export type AgeGroup = { id: "starters" | "juniors" | "teens"; name: string; range: string; min: number; max: number };

export const SEASONS: Season[] = [
  { id: "winter", name: "Winter season", month: "DEC", day: 6, dates: "6 Dec – 25 Feb · 12 weeks", starts: "Sun 6 Dec", status: "open" },
  { id: "spring", name: "Spring season", month: "MAR", day: 7, dates: "7 Mar – 28 May · 12 weeks", starts: "Sun 7 Mar", status: "low" },
  { id: "summer", name: "Summer camp", month: "JUN", day: 13, dates: "13 Jun – 26 Aug · 11 weeks", starts: "Sun 13 Jun", status: "open" },
];

export const PERIODS: Period[] = [
  { id: "month", title: "Month pass", desc: "3 classes a week · 12 a month", price: 50, passLabel: "Month pass · 12 classes" },
  { id: "season", title: "Full season", desc: "3 classes a week · 36 in all", price: 135, badge: "Save 15 KD", passLabel: "Full season · 36 classes" },
  { id: "single", title: "Single class", desc: "One class to try it out", price: 5, passLabel: "Single class" },
];

export const SHIFTS: Shift[] = [
  { id: "morning", name: "Morning", time: "10:00 AM", spots: 6 },
  { id: "afternoon", name: "Afternoon", time: "4:00 PM", spots: 2 },
  { id: "evening", name: "Evening", time: "6:00 PM", spots: 0 },
];

export const GROUPS: Group[] = [
  { id: "a", name: "Group A", days: "Sun · Tue · Thu" },
  { id: "b", name: "Group B", days: "Mon · Wed · Sat" },
];

export const AGE_GROUPS: AgeGroup[] = [
  { id: "starters", name: "Starters", range: "5–7", min: 5, max: 7 },
  { id: "juniors", name: "Juniors", range: "8–11", min: 8, max: 11 },
  { id: "teens", name: "Teens", range: "12–17", min: 12, max: 17 },
];

export const MIN_AGE = 5;
export const MAX_AGE = 17;
export const MAX_CHILDREN = 5;

export const ageGroupFor = (age: number): AgeGroup =>
  AGE_GROUPS.find((g) => age >= g.min && age <= g.max) ?? AGE_GROUPS[0];

export const byId = <T extends { id: string }>(list: T[], id: string | null) =>
  list.find((x) => x.id === id) ?? null;
