// 「プラン」ページ: 会期の日ごとの目安と、時間別のモデルプラン
// 【事実】は公式の案内による。【推測】は筆者の見積り（印: 推測）。
import { L } from '../lib.mjs';
import { NK, NT, S, PV, CITY } from './src.mjs';

export const plan = {
  title: L('プラン', 'Plan'),
  h1: L('使える時間に合わせて', 'Fit it to the time you have'),
  lead: L(
    '会議の予定は日によって違い、使える時間も人それぞれ。ここでは、会期の4日間の動かせない条件を先に並べ、そのあとに時間別のモデルプランを示す。公式の案内にあるコースと、筆者が組み立てた案（「推測」の印つき）は、はっきり分けてある。',
    'Conference schedules differ by day and so does the time you have. Here we first lay out the fixed conditions for the four days, then give model plans by available time. Courses from official guidance and plans the author assembled (marked "guess") are kept clearly apart.',
  ),
  sections: [
    {
      id: 'timing',
      title: L('会期の4日間（9月23日〜26日）', 'The four days (23–26 September)'),
      lead: L('曜日と祝日で変わることだけを抜き出した。会議の時間割は、PyCon JP 2027の公式サイトで確認する。', 'Only what changes with the weekday and the holiday. For the conference timetable, see the PyCon JP 2027 official site.'),
      blocks: [
        {
          type: 'timing',
          cols: [
            { h: L('9/23', '23 Sep'), w: L('木・祝（秋分の日）', 'Thu, national holiday'), holi: true, what: L('前日入りの人向け。祝日なので、店や施設の営業は個別に確認する。', 'For those arriving the day before. As a holiday, check each shop and facility.') },
            { h: L('9/24', '24 Sep'), w: L('金・祝日の翌日', 'Fri, day after a holiday'), what: L('会議1日目。「祝日の翌日は休み」の資料館4館（明治史料館、歴史民俗資料館、芹沢光治良記念館、戸田造船郷土資料博物館）は休館の見込み。我入道の渡し船は運航日ではない見込み。', 'Conference day 1. Four museums that close the day after a holiday (Meiji Shiryokan, History and Folklore Museum, Serizawa Memorial Museum, Heda Shipbuilding Museum) are expected to be closed. The Ganyudo ferry is likely not running.') },
            { h: L('9/25', '25 Sep'), w: L('土', 'Sat'), what: L('会議2日目。沼津魚市場INOは休み。我入道の渡し船は運航日（天候による）。', 'Conference day 2. The Numazu Fish Market INO is closed. The Ganyudo ferry sails (weather permitting).') },
            { h: L('9/26', '26 Sep'), w: L('日', 'Sun'), what: L('スプリントの日。内浦で奥するが湾日曜市（8:00〜11:30）がある。餃子の中央亭は日曜は持ち帰りのみとの情報がある。我入道の渡し船は運航日。', 'Sprint day. The Oku-Suruga Bay Sunday market in Uchiura runs 8:00–11:30. Chuo-tei gyoza is said to be takeout-only on Sundays. The Ganyudo ferry sails.') },
          ],
        },
        {
          type: 'p',
          t: L('各施設の曜日ごとの目安は、「食べる」「観る」「歴史」の各項目の右にある ○△× で見られる。○は定休日などに当たらない、△は要確認、×は休みに当たる見込み。', 'Each entry on the Eat, See, and History sheets shows a mark for the three days: a circle when no closing rule applies, a triangle for "check", and a cross when closed. These come from published closing rules, not from a calendar for 2027.'),
        },
        { type: 'src', src: [NK('/spot/10027'), NK('/spot/10021'), NK('/spot/10029'), S('PyCon JP 2027', 'PyCon JP 2027', 'https://2027.pycon.jp')] },
      ],
    },
    {
      id: 'plans',
      title: L('時間別のモデルプラン', 'Model plans by available time'),
      lead: L('時刻は目安。バスの時刻表は2027年9月のものが未公表のため、乗る前に公式で確認する。', 'Times are rough. The September 2027 bus timetables are not published, so check the official ones before you ride.'),
      blocks: [
        {
          type: 'plan',
          id: 'lunch',
          title: L('昼休みの約1時間', 'A lunch hour'),
          dur: L('推測（昼休みの長さは未確認）', 'Guess (lunch break length unconfirmed)'),
          steps: [
            { tm: '0:00', t: L('案A：会場の中で済ませる。静岡屋台（10:30〜18:00、最終注文17:00）かCafé Verde（9:00〜18:00）。', 'Plan A, stay inside: Shizuoka Yatai (10:30–18:00, last order 17:00) or Café Verde (9:00–18:00).'), href: 'eat/#venue' },
            { tm: '0:00', t: L('案B：外で食べる。北口側に餃子の店や洋食の店がある。行列や売り切れの口コミが多いので、開店直後を狙う。', 'Plan B, eat out: stay on the north side, where there are gyoza and Western-style shops. Reviews often mention lines and sell-outs, so aim for right after opening.'), href: 'eat/#north' },
            { tm: '0:50', t: L('会場へ戻る。', 'Head back to the venue.') },
          ],
          note: L('南口側の店は線路を越える必要があり、1時間では厳しいことが多い。', 'South-side shops need you to get across the tracks, which is often too much for one hour.'),
        },
        {
          type: 'plan',
          id: 'evening',
          title: L('夕方から夜の約3時間：港で夕景と夜景', 'An evening of about three hours: sunset and night view at the port'),
          dur: L('推測', 'Guess'),
          steps: [
            { tm: '0:00', t: L('会場から南口のバスターミナルへ。1番のりばから沼津港へ（約10〜15分）。', 'From the venue to the south-exit bus terminal, then from stand 1 to Numazu Port (about 10–15 min).'), href: 'access/#move', guess: true },
            { tm: '0:30', t: L('びゅうおの展望施設（10:00〜20:00、木曜のみ14:00まで）。日没は17時半前後と見込まれる。夜はライトアップされる。', 'The Byuo observation deck (10:00–20:00, Thursdays to 14:00). Sunset is expected around 17:30, and the gate is lit at night.'), href: 'see/#byuo', guess: true },
            { tm: '1:30', t: L('夕食は、港の店が閉まっていることが多いので注意。南口へ戻って駅周辺の店で食べる案が堅い。', 'Dinner: most port shops are closed by then, so the safer idea is to go back to the south exit and eat near the station.'), href: 'eat/#south', guess: true },
            { tm: '2:30', t: L('帰りのバスの最終時刻は未確認。タクシーに切り替える余裕を持っておく。', 'The last bus time is unconfirmed. Keep room to switch to a taxi.'), guess: true },
          ],
          note: L('台風や警報のときは、びゅうおが臨時休館・時間短縮になることがある。', 'In typhoons or under warnings, Byuo may close or shorten its hours.'),
        },
        {
          type: 'plan',
          id: 'port-course',
          title: L('半日（公式モデルコース）：沼津港をひと回り', 'Half a day (official model course): around Numazu Port'),
          dur: L('約5時間（市観光サイトの案内）', 'About 5 hours (city tourism site)'),
          steps: [
            { tm: '1', t: L('沼津駅南口からバス約15分で沼津港へ。', 'From the south exit, about 15 min by bus to Numazu Port.'), href: 'access/#move' },
            { tm: '2', t: L('港飲食店街で昼食。', 'Lunch on the port restaurant street.'), href: 'port/#port' },
            { tm: '3', t: L('沼津魚市場INO（土曜は休み）。', 'Numazu Fish Market INO (closed Saturdays).'), href: 'see/#ino' },
            { tm: '4', t: L('びゅうお。', 'The Byuo gate.'), href: 'see/#byuo' },
            { tm: '5', t: L('沼津港深海水族館。', 'The Numazu Port Deep Sea Aquarium.'), href: 'see/#deepsea' },
            { tm: '6', t: L('みなと新鮮館で買い物。', 'Shopping at Minato Shinsenkan.'), href: 'see/#shinsenkan-see' },
          ],
          note: L('各区間の徒歩は1〜3分ほど。約5時間なので、半日（約4時間）を少し超える。INOがある土曜は避けて、金曜か日曜に回すとよい。', 'Each walking leg is about 1–3 minutes. At about 5 hours it runs slightly over half a day. INO is closed Saturday, so use Friday or Sunday.'),
          src: [NK('/course')],
        },
        {
          type: 'plan',
          id: 'sunday',
          title: L('日曜の午前：内浦へ', 'Sunday morning: to Uchiura'),
          dur: L('推測', 'Guess'),
          steps: [
            { tm: '0:00', t: L('南口の3番のりば（東海バス）から、内浦・西浦方面へ。伊豆・三津シーパラダイスまで約35分。', 'From stand 3 (Tokai Bus) at the south exit toward Uchiura and Nishiura. About 35 min to Izu-Mito Sea Paradise.'), href: 'access/#move', guess: true },
            { tm: '1:00', t: L('奥するが湾日曜市（内浦、8:00〜11:30）。場所とバスの接続は確認できていない。', 'The Oku-Suruga Bay Sunday market in Uchiura (8:00–11:30). We could not confirm the location or the bus connection.'), href: 'see/#mikan-sunday', guess: true },
            { tm: '1:30', t: L('伊豆・三津シーパラダイス（9:00〜17:00）。または淡島（船で渡る）。', 'Izu-Mito Sea Paradise (9:00–17:00), or Awashima (reached by boat).'), href: 'see/#mitosea', guess: true },
          ],
          note: L('スプリントがある日曜に当たる。参加しない人向け。往復だけで約70分、現地を含めて4〜5時間を見ておく。', 'This is the sprint Sunday, for those not taking part. The round trip alone is about 70 minutes; allow four to five hours with the visit.'),
        },
        {
          type: 'plan',
          id: 'history',
          title: L('歴史を歩く半日', 'A half day of history'),
          dur: L('推測', 'Guess'),
          steps: [
            { tm: '0:00', t: L('北口のあたりから、旧貨物線の跡の蛇松緑道（約1.8 km）。', 'From around the north exit, the Hebimatsu Ryokudo walkway on the old freight line (about 1.8 km).'), href: 'see/#hebimatsu', guess: true },
            { tm: '1:00', t: L('駅の南側へ回り、三枚橋城跡・沼津城跡（中央公園）と城岡神社（沼津兵学校の跡）。', 'Cross to the south of the station: the Sanmaibashi and Numazu castle sites (Chuo Park) and Shirooka Shrine, the military academy\'s site.'), href: 'history/#station', guess: true },
            { tm: '2:00', t: L('バスで日枝神社と一里塚公園（東海道沼津宿）。南口から約4分＋徒歩4分。', 'By bus to Hie Shrine and Ichirizuka Park (the Tokaido post town): about 4 min plus a 4 min walk from the south exit.'), href: 'history/#kaido', guess: true },
          ],
          note: L('北口からは南側へ線路沿いに回る必要がある（要確認）。明治史料館は北口から徒歩約30分で、9月24日は休館の見込み。', 'Getting from the north to the south side means going around by the tracks (to be confirmed). The Meiji Shiryokan is about 30 minutes on foot from the north exit and is expected to be closed on 24 September.'),
          src: [CITY('/shisei/profile/rekishi/genshikara/index.htm', '沼津市 歴史年表', 'Numazu City: chronology')],
        },
        {
          type: 'plan',
          id: 'rain',
          title: L('雨の日', 'A rainy day'),
          dur: L('推測', 'Guess'),
          steps: [
            { tm: '1', t: L('会場の中のCafé Verde。屋上庭園には屋根がなく（PyCon JPの会場下見ブログ）、雨の日には向かない。開放は4〜9月が9:00〜17:00。', 'Café Verde inside the venue. The rooftop garden has no roof (per the PyCon JP venue-visit blog), so it is not for rainy days. It is open 9:00–17:00 from April to September.'), href: 'eat/#venue', guess: true },
            { tm: '2', t: L('港の屋内施設（深海水族館、新鮮館、港八十三番地）。バス移動が必要。', 'Indoor port facilities (the deep sea aquarium, Shinsenkan, Minato 83). A bus ride is needed.'), href: 'see/#port', guess: true },
            { tm: '3', t: L('観光案内所（沼津駅南口側・アントレ2階、10:00〜18:00）で、その日の営業状況を聞く。', 'Ask at the tourist office (Antre 2nd floor, Numazu Station south side, 10:00–18:00) about that day\'s opening situation.'), href: 'access/#station', guess: true },
          ],
          note: L('台風が近いときは、公式の防災情報を優先する。', 'When a typhoon is near, put official disaster information first.'),
          src: [PV('/visitor/facility_guide/', 'プラサ ヴェルデ フロアガイド', 'Plaza Verde floor guide'), NT('/osusume/'), S('PyCon JP 2027 会場下見ブログ', 'PyCon JP 2027 venue-visit blog', 'https://2027.pycon.jp/blog/2026-10-venue-visit.html')],
        },
        {
          type: 'plan',
          id: 'night',
          title: L('夜景を見る', 'Night views'),
          dur: L('推測', 'Guess'),
          steps: [
            { tm: '1', t: L('御成橋と狩野川河畔。夕暮れに橋が淡い青でライトアップされる。会場から近い。', 'Onari Bridge and the Kano River bank. The bridge is lit pale blue at dusk, close to the venue.'), href: 'see/#kano', guess: true },
            { tm: '2', t: L('びゅうお（〜20:00）。', 'The Byuo gate (to 20:00).'), href: 'see/#byuo', guess: true },
          ],
          note: L('香貫山も公式が夜景の名所に挙げているが、山頂まで徒歩約50分で、夏から秋はスズメバチが活発になる。夜の登山はここでは勧めない。', 'Mt. Kanuki is also named as a night-view spot, but it is about 50 minutes on foot to the summit and hornets are active from summer to autumn, so we do not suggest climbing at night.'),
          src: [NK('/feature/numazunight/numazunight')],
        },
      ],
    },
  ],
};
