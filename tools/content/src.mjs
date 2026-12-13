// 出典リンクの定数と短縮ヘルパー
import { L } from '../lib.mjs';

export const RETRIEVED = '2026-12-13';

export const URL = {
  nk: 'https://numazukanko.jp',
  nt: 'https://numazutravel.com',
  city: 'https://www.city.numazu.shizuoka.jp',
  pv: 'https://www.plazaverde.jp',
  pycon: 'https://2027.pycon.jp',
};

/** 出典リンク [表示名(ja/en), URL] */
export const S = (ja, en, url) => [L(ja, en), url];

export const NK = (path) => S('沼津市公式観光サイト', 'Numazu City Tourism Site', `${URL.nk}${path}`);
export const NT = (path, ja = '沼津観光協会', en = 'Numazu Tourism Association') => S(ja, en, `${URL.nt}${path}`);
export const CITY = (path, ja = '沼津市公式サイト', en = 'Numazu City') => S(ja, en, `${URL.city}${path}`);
/** 食べログ（利用者投稿を含む二次情報）。店のページへのリンク */
export const TB = (id) => S('食べログ', 'Tabelog', `https://tabelog.com/shizuoka/A2205/A220501/${id}/`);

/** 筆者（草場友光）の note 記事。店選びの出典 */
export const NOTE21 = S(
  '草場友光 note「沼津駅周辺で食べたいグルメ21選」',
  'note article by 草場友光: "21 places to eat around Numazu Station" (Japanese)',
  'https://note.com/tomokusaba/n/n9bbc39acc52a',
);

export const PV = (path, ja = 'プラサ ヴェルデ公式', en = 'Plaza Verde (official)') => S(ja, en, `${URL.pv}${path}`);
