const ordinalNames = [
  "First", "Second", "Third", "Fourth", "Fifth",
  "Sixth", "Seventh", "Eighth", "Ninth", "Tenth",
];
const ordinalRules = new Intl.PluralRules("en-US", { type: "ordinal" });
const ordinalSuffixes = { one: "st", two: "nd", few: "rd", other: "th", zero: "th", many: "th" };

export function getNextAnnualAnniversary(
  startYear: number,
  month: number,
  day: number,
  now: Date,
) {
  const targetDate = new Date(Math.max(now.getFullYear(), startYear + 1), month - 1, day);
  if (now >= targetDate) {
    targetDate.setFullYear(targetDate.getFullYear() + 1);
  }

  const anniversaryNumber = targetDate.getFullYear() - startYear;
  const ordinal = ordinalNames[anniversaryNumber - 1]
    ?? `${anniversaryNumber}${ordinalSuffixes[ordinalRules.select(anniversaryNumber)]}`;
  return { targetDate, ordinal };
}
