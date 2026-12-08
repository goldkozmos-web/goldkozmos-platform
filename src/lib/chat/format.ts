const CHAT_TZ = "Europe/Istanbul";

export function formatChatTime(value: string) {
  return new Intl.DateTimeFormat("tr-TR", { timeZone: CHAT_TZ, hour: "2-digit", minute: "2-digit" }).format(new Date(value));
}

export function chatDayKey(value: string) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: CHAT_TZ, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(value));
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function formatChatDay(value: string, now = new Date()) {
  const today = chatDayKey(now.toISOString());
  const yesterdayDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const yesterday = chatDayKey(yesterdayDate.toISOString());
  const date = new Intl.DateTimeFormat("tr-TR", { timeZone: CHAT_TZ, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
  if (chatDayKey(value) === today) return `Bugün · ${date}`;
  if (chatDayKey(value) === yesterday) return `Dün · ${date}`;
  return date;
}

export function formatChatListDate(value: string) {
  const date = new Date(value);
  const now = new Date();
  if (chatDayKey(value) === chatDayKey(now.toISOString())) return formatChatTime(value);
  return new Intl.DateTimeFormat("tr-TR", { timeZone: CHAT_TZ, day: "numeric", month: "short" }).format(date);
}
