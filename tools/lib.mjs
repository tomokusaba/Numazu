// 共通ヘルパー: 多言語文字列、HTMLエスケープ、距離、会期の開館目安の計算
// このファイルは静的サイトの生成にだけ使います（配信物ではありません）。

/** 日本語・英語の文字列ペアを作る */
export const L = (ja, en) => ({ ja, en });

/** 言語に応じて文字列を選ぶ。文字列そのものが渡された場合はそのまま返す */
export const pick = (v, lang) => (v && typeof v === 'object' && 'ja' in v ? v[lang] ?? v.ja : v);

/** HTML エスケープ */
export const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** 会場（プラサ ヴェルデ）と沼津駅の座標。会場は公式サイトの地図埋め込み、駅は概略値 */
export const VENUE = { lat: 35.10402, lon: 138.86077 };
export const STATION = { lat: 35.1003, lon: 138.8608 };

/** 2点間の直線距離（km）。ハーサイン公式 */
export function haversineKm(a, b) {
  const R = 6371;
  const rad = (d) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** 会期の日付。曜日は 0=日 … 6=土 */
export const DAYS = [
  { key: 'd24', iso: '2027-09-24', dow: 5, ja: '金', en: 'Fri', day: 24 },
  { key: 'd25', iso: '2027-09-25', dow: 6, ja: '土', en: 'Sat', day: 25 },
  { key: 'd26', iso: '2027-09-26', dow: 0, ja: '日', en: 'Sun', day: 26 },
];

/** 内閣府の「国民の祝日」2027年（9/20 敬老の日、9/23 秋分の日）に基づく */
const HOLIDAYS = new Set(['2027-09-20', '2027-09-23']);

const toDate = (iso) => new Date(`${iso}T00:00:00Z`);
const prevIso = (iso) => new Date(toDate(iso).getTime() - 86400000).toISOString().slice(0, 10);
const isHoliday = (iso) => HOLIDAYS.has(iso);
const isLastWeekday = (iso) => {
  // 当月の最終平日かどうか（祝日は考慮しない簡易判定）
  const d = toDate(iso);
  let last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0));
  while ([0, 6].includes(last.getUTCDay())) last = new Date(last.getTime() - 86400000);
  return last.toISOString().slice(0, 10) === iso;
};
const nthWeekdayOfMonth = (iso) => Math.ceil(toDate(iso).getUTCDate() / 7);

/**
 * 公表されている定休日ルールから、会期3日の営業目安を返す。
 * 'o' = 定休日に当たらない / 'x' = 定休日・休館日に当たる / 'q' = 不定休など要確認
 * sched の例: { closed:[2], afterHoliday:true, lastWeekday:true, nth:{dow:2,n:[2,4]}, weekendHolidayOnly:true, maybeDow:[0], maybe:true, unknown:true }
 * maybeDow は、その曜日だけ「要確認」にする（例: 日曜は持ち帰りのみ）。
 */
export function openStatus(sched) {
  const out = {};
  for (const d of DAYS) {
    if (!sched || sched.unknown) { out[d.key] = 'q'; continue; }
    let status = 'o';
    if (sched.closed?.includes(d.dow)) status = 'x';
    if (sched.afterHoliday && isHoliday(prevIso(d.iso))) status = 'x';
    if (sched.lastWeekday && isLastWeekday(d.iso)) status = 'x';
    if (sched.nth && d.dow === sched.nth.dow && sched.nth.n.includes(nthWeekdayOfMonth(d.iso))) status = 'x';
    if (sched.weekendHolidayOnly && !([0, 6].includes(d.dow) || isHoliday(d.iso))) status = 'x';
    if (sched.maybeDow?.includes(d.dow) && status === 'o') status = 'q';
    if (sched.maybe && status === 'o') status = 'q';
    out[d.key] = status;
  }
  return out;
}

/** 距離表示（会場から直線） */
export const kmLabel = (km, lang) =>
  lang === 'ja' ? `会場から直線で約${km.toFixed(1)} km` : `${km.toFixed(1)} km from the venue (straight line)`;
