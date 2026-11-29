"use client";

import { DayPicker } from "react-day-picker";
import { format, isValid, parseISO } from "date-fns";
import { enUS, zhCN, zhTW } from "react-day-picker/locale";
import "react-day-picker/dist/style.css";

const locales = { "zh-CN": zhCN, "zh-TW": zhTW, en: enUS };

export default function EssayCalendar({ essays, language, searchQuery, onSelectDate }) {
  const essayDates = essays
    .map((essay) => parseISO(essay.date || ""))
    .filter(isValid)
    .sort((a, b) => a - b);
  const availableDates = new Set(essayDates.map((date) => format(date, "yyyy-MM-dd")));
  const queryDate = /^\d{4}-\d{2}(?:-\d{2})?$/.test(searchQuery) ? parseISO(searchQuery) : undefined;
  const lastDate = essayDates.at(-1);

  return (
    <DayPicker
      mode="single"
      locale={locales[language] || zhCN}
      defaultMonth={isValid(queryDate) ? queryDate : lastDate}
      startMonth={essayDates[0]}
      endMonth={lastDate}
      selected={availableDates.has(searchQuery) ? queryDate : undefined}
      autoFocus
      modifiers={{ hasEssay: essayDates }}
      modifiersClassNames={{ hasEssay: "day-has-essay" }}
      disabled={(day) => !availableDates.has(format(day, "yyyy-MM-dd"))}
      onDayClick={(day, modifiers) => {
        if (!modifiers.disabled) onSelectDate(format(day, "yyyy-MM-dd"));
      }}
    />
  );
}
