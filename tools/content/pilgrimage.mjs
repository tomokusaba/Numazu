// 「聖地巡り」ページ: 沼津市公式観光サイト、作品公式スタンプサイト、東海バス公式資料を基にした案内
import { L } from '../lib.mjs';
import { CITY, NK, S } from './src.mjs';

const OFFICIAL_ROUTE = NK('/course/50030');
const PUBLIC_TRANSPORT_ROUTE = NK('/feature/lovelive-course2/page1');
const STAMP = S(
  '沼津まちあるきスタンプ公式',
  'Official Numazu walking-stamp site',
  'https://www.llsunshine-numazu.jp/',
);
const STAMP_EN = S(
  '沼津まちあるきスタンプ公式（英語）',
  'Official Numazu walking-stamp site (English)',
  'https://www.llsunshine-numazu.jp/worldwide/index.html',
);
const TOKAI_BUS = S(
  '東海バス 沼津駅発時刻表',
  'Tokai Bus timetable from Numazu Station',
  'https://www.tokaibus.jp/images/6145.pdf',
);
const BIVI = S(
  'BiVi沼津 店舗ページ',
  'BiVi Numazu shop page',
  'https://www.e-bivi.com/numazu/shop/index.jsp?bf=1&fmt=1&shopid=3028',
);
const PREMIUM_SHOP = S(
  'プレミアムショップ BiVi沼津店 公式',
  'BiVi Numazu Premium Shop (official)',
  'https://premiumshop.tokyo/lovelive_BiVinumazu/',
);

export const pilgrimage = {
  title: L('聖地巡り', 'Pilgrimage'),
  h1: L('ラブライブ！サンシャイン!!の舞台を歩く', 'Walk through the settings of Love Live! Sunshine!!'),
  lead: L(
    '沼津では、会場・駅周辺、市街地と沼津港、そして作品の主な舞台である内浦がつながっている。沼津市公式観光サイトのロケ地案と公共交通コース、作品の公式まちあるきスタンプを基に、PyCon JP 2027の会議前後に動きやすい順番をまとめた。このページの一次情報は2026年12月15日に追加確認し、2027年9月のバス時刻は未公表なので、出発前に確認が必要。',
    'In Numazu, the venue and station, the city and port, and Uchiura—the main setting of the series—form one connected area. This guide arranges those places for the days around PyCon JP 2027 using the city tourism office\'s official location and public-transport courses, plus the official walking-stamp site. The primary sources on this sheet were additionally checked on 15 December 2026; September 2027 bus timetables are not yet published and must be checked before departure.',
  ),
  sections: [
    {
      id: 'route-map',
      title: L('まず、距離を3段階で考える', 'First, think in three distances'),
      lead: L('会議の合間なら会場・駅周辺、半日なら市街地と港、一日なら内浦へ。内浦は往復だけで約1時間半を見ておく。', 'For a break, stay near the venue and station; for half a day, add the city and port; for a day, go to Uchiura. Allow roughly an hour and a half for the Uchiura round trip alone.'),
      blocks: [
        {
          type: 'flow',
          no: 6,
          steps: [
            { t: L('プラサ ヴェルデ', 'Plaza Verde'), s: L('会場。北口側の出発点', 'The venue, starting on the north side'), subject: true },
            { t: L('BiVi沼津 1階のプレミアムショップ', 'BiVi Numazu Premium Shop, 1F'), s: L('会場の隣。グッズ販売の必須スポット', 'Next to the venue; an essential stop for merchandise') },
            { t: L('沼津駅南口', 'Numazu Station south exit'), s: L('改札外で北口側へ行き来せず、地上を回る', 'Go around at street level; the exits are not connected outside the gates') },
            { t: L('東海バス 3番のりば', 'Tokai Bus stand 3'), s: L('内浦方面。行先・系統は当日の案内で確認', 'For Uchiura; check the destination and route number on the day') },
            { t: L('長井崎小中一貫学校入口周辺', 'Around Nagaizaki school entrance'), s: L('公共の待合所・バス停周辺だけを見る', 'View only the public bus stop and waiting area') },
            { t: L('三津・三の浦', 'Mito and Sannoura'), s: L('三津海水浴場、三の浦総合案内所など', 'Mito Beach and Sannoura Information Center, among others'), end: true },
          ],
        },
        {
          type: 'contacts',
          title: L('使える時間の目安', 'Rough time needed'),
          rows: [
            { k: L('60〜90分', '60–90 minutes'), v: L('会場、BiVi沼津のプレミアムショップ、沼津駅北口・南口、仲見世通り。会議の合間・前後向き。', 'The venue, the BiVi Numazu Premium Shop, both station exits, and Nakamise Street—suitable around conference sessions.') },
            { k: L('3〜5時間', '3–5 hours'), v: L('中央公園・狩野川・沼津港・びゅうお。バスの待ち時間を含める。', 'Central Park, the Kano River, Numazu Port, and Byuo, including bus waiting time.') },
            { k: L('5〜7時間', '5–7 hours'), v: L('内浦のバス停、三の浦、三津海水浴場、水族館。会議外の日に。', 'Uchiura bus stops, Sannoura, Mito Beach, and the aquarium—best on a day outside the conference.') },
          ],
        },
        { type: 'p', t: L('沼津市公式の公共交通コースは、沼津駅南口3番のりばから東海バスN21〜N25で内浦へ向かう案を示している。便数、道路工事、運行会社のダイヤ変更の影響を受けるため、2026年の時刻表から2027年9月を断定しない。', 'The city\'s official public-transport course uses Tokai Bus routes N21–N25 from stand 3 at the station south exit toward Uchiura. Services, road works, and timetable revisions can change the plan, so the 2026 timetable is not treated as a guarantee for September 2027.') },
        { type: 'src', src: [PUBLIC_TRANSPORT_ROUTE, OFFICIAL_ROUTE, TOKAI_BUS] },
      ],
    },
    {
      id: 'locations',
      title: L('公式案内に出てくる主な場所', 'Main places listed in the official guides'),
      lead: L('作品名や場面の細かな対応より、実際に安全に訪ねられる場所と移動のしやすさを優先した。', 'This prioritizes places visitors can safely reach and move between, rather than reproducing every scene match.'),
      blocks: [
        {
          type: 'table',
          caption: L('場所と巡り方', 'Places and how to visit'),
          head: [L('範囲', 'Area'), L('場所', 'Place'), L('見どころ・使い方', 'What to look for and how to use it')],
          rows: [
            [
              L('会場周辺', 'Near the venue'),
              L('プラサ ヴェルデ／BiVi沼津／沼津駅', 'Plaza Verde / BiVi Numazu / Numazu Station'),
              L('BiVi沼津はプラサ ヴェルデの隣にあり、1階に「ラブライブ！サンシャイン!!＆幻日のヨハネ プレミアムショップ」がある。会場の外へ出たら最初に確認したい場所。営業日・時間は公式サイトで要確認。', 'BiVi Numazu is next to Plaza Verde, with the “Love Live! Sunshine!! & Yohane of the Parhelion Premium Shop” on the first floor. Check this first after leaving the venue; verify opening days and hours on the official site.'),
            ],
            [
              L('市街地', 'City center'),
              L('中央公園・あゆみ橋・狩野川', 'Central Park, Ayumi Bridge, and the Kano River'),
              L('公園から川へ下りる景観と、夜景が公式コースに含まれる。駅・会場から南へ歩いてつなぐ。', 'The official course includes the park-to-river landscape and its night view. Connect them on foot south of the station and venue.'),
            ],
            [
              L('港', 'Port'),
              L('沼津港・びゅうお', 'Numazu Port and Byuo'),
              L('港の景色、飲食店街、大型展望水門「びゅうお」。入館時間や休館は個別に確認する。', 'The port views, restaurant street, and large observation floodgate, Byuo. Check opening hours and closures separately.'),
            ],
            [
              L('内浦', 'Uchiura'),
              L('長井崎小中一貫学校入口バス停周辺', 'Around the Nagaizaki school entrance bus stop'),
              L('公式コースが待合所、階段、坂道を紹介するが、学校は現役で生徒が通う。敷地に入らず、公共の場所からも住民・生徒を写さない。', 'The official course identifies the shelter, steps, and slopes, but this is an active school. Do not enter the grounds or photograph students or residents, even from public areas.'),
            ],
            [
              L('内浦', 'Uchiura'),
              L('三の浦総合案内所', 'Sannoura Information Center'),
              L('作中に登場し、国内外のファンが訪れる案内拠点。バスや地域情報、公式スタンプの最新案内を確かめる。', 'A setting in the series and a visitor base for fans from Japan and abroad. Check bus information, local guidance, and the latest official stamp information here.'),
            ],
            [
              L('内浦', 'Uchiura'),
              L('三津海水浴場・伊豆・三津シーパラダイス', 'Mito Beach and Izu-Mito Sea Paradise'),
              L('作品で何度も登場する海岸と水族館。海岸から海を眺め、水族館は入館日・料金・船を含む周辺交通を別に確認する。', 'A shore and aquarium that recur in the series. Enjoy the shore view and check the aquarium\'s admission day, price, and surrounding transport, including boats, separately.'),
            ],
            [
              L('内浦', 'Uchiura'),
              L('淡島・あわしまマリンパーク', 'Awashima Island and Awashima Marine Park'),
              L('公式コースが案内する島の施設。渡船の運航と最終便に余裕を持たせ、同じ日に他の場所へ詰めすぎない。', 'An island facility included in the official course. Leave room around ferry operations and the last sailing, and do not overpack the same day.'),
            ],
          ],
          note: L('各場所の最新の営業時間・休業日・入館条件は、「観る」「行き方」と、表の出典リンクで確認する。', 'Check current hours, closures, and admission conditions on the See and Access sheets and at the table\'s source links.'),
          src: [BIVI, PREMIUM_SHOP, OFFICIAL_ROUTE, PUBLIC_TRANSPORT_ROUTE, CITY('/takara100/category/nigiwai/092.htm', 'ぬまづの宝100選「ラブライブ！サンシャイン!!の聖地」', 'Numazu 100 Treasures: Love Live! Sunshine!! pilgrimage sites')],
        },
        {
          type: 'contacts',
          title: L('会場の隣：BiVi沼津プレミアムショップ', 'Next to the venue: BiVi Numazu Premium Shop'),
          rows: [
            { k: L('場所', 'Where'), v: L('BiVi沼津1階（大手町1-1-5）。プラサ ヴェルデ（1-1-4）の隣。', 'BiVi Numazu, 1st floor (1-1-5 Otemachi), next to Plaza Verde (1-1-4).') },
            { k: L('現行営業時間', 'Current hours'), v: L('2026年12月15日確認：月〜金11:00〜19:00、土日祝11:00〜20:00。カプセルトイもこの営業時間。臨時休業・変更あり。', 'Checked 15 December 2026: 11:00–19:00 Monday–Friday and 11:00–20:00 weekends/holidays. Capsule-toy machines follow these hours; temporary closures and changes may apply.') },
            { k: L('会期で確認', 'For the conference'), v: L('2027年9月の営業は未公表。金曜24日・土曜25日だけでなく、スプリントの26日も公式サイトの最新案内を確認する。', 'Hours for September 2027 are not yet announced. Check the official page for Friday 24th, Saturday 25th, and sprint day, Sunday 26th.') },
          ],
          src: [BIVI, PREMIUM_SHOP],
        },
      ],
    },
    {
      id: 'plans',
      title: L('会場参加者向けの3つの回り方', 'Three ways to visit from the conference'),
      lead: L('時間は筆者の見積りで、公式の固定コースではない。交通の待ち時間や館内の滞在時間は含めた目安。', 'Times are author estimates, not fixed official itineraries, and include rough allowances for transit waits and time at each place.'),
      blocks: [
        {
          type: 'plan',
          id: 'break-route',
          title: L('会議の合間：会場から駅周辺', 'Between sessions: venue and station area'),
          dur: L('約60〜90分・推測', 'About 60–90 minutes, estimate'),
          steps: [
            { tm: '0:00', t: L('プラサ ヴェルデの公開されている通路・外観から始める。施設の指示や催事の動線を優先する。', 'Start with the public passages and exterior of Plaza Verde. Follow facility instructions and event routes.'), href: 'access/#venue', guess: true },
            { tm: '0:10', t: L('隣のBiVi沼津1階へ。ラブライブ！サンシャイン!!のプレミアムショップを先に回る。営業時間はその日確認する。', 'Go next door to BiVi Numazu, 1st floor. Visit the Love Live! Sunshine!! Premium Shop first, after confirming that day\'s opening hours.'), guess: true },
            { tm: '0:30', t: L('沼津駅北口へ。南口へ行くなら改札内の乗客用通路には入らず、地上を三ツ目ガード方面へ回る。', 'Go to the station north exit. For the south side, do not use the passenger-only through route; go around at street level via the Mitsume underpass.'), href: 'access/#station', guess: true },
            { tm: '0:55', t: L('南口・アントレ周辺と仲見世通りを確認し、会場へ戻る。', 'Visit the south exit, Antre, and Nakamise Street, then return to the venue.'), href: 'access/#station', guess: true },
          ],
          note: L('会期中は時間が読みにくい。中央公園や狩野川まで足を延ばす案は、昼休みではなく会議前後に回す。', 'Conference-time breaks are hard to predict. Save a walk to Central Park or the Kano River for before or after the conference, not a lunch break.'),
          src: [BIVI, PREMIUM_SHOP, OFFICIAL_ROUTE],
        },
        {
          type: 'plan',
          id: 'city-port-route',
          title: L('半日：市街地と沼津港', 'Half a day: city center and Numazu Port'),
          dur: L('約3〜5時間・推測', 'About 3–5 hours, estimate'),
          steps: [
            { tm: '0:00', t: L('会場から駅南口へ移動。', 'Go from the venue to the station south exit.'), guess: true },
            { tm: '0:20', t: L('中央公園・あゆみ橋・狩野川を歩く。夜景狙いなら終了時刻に寄せる。', 'Walk Central Park, Ayumi Bridge, and the Kano River. If you want the night view, place this later in the route.'), href: 'see/#kano', guess: true },
            { tm: '1:30', t: L('駅南口から沼津港へバス。港とびゅうおを中心に回り、食事は閉店時刻を先に確認する。', 'Take the bus from the south exit to Numazu Port. Focus on the port and Byuo, and check restaurant closing times first.'), href: 'plan/#port-course', guess: true },
            { tm: '3:30', t: L('駅へ戻る。終バスを使わず、余裕のある便を選ぶ。', 'Return to the station on an early-enough bus rather than the final service.'), href: 'access/#move', guess: true },
          ],
          note: L('沼津港の飲食店は、夕方まで開いていない店が多い。「港と名物」の各項目で時間を確認する。', 'Many port restaurants do not stay open into the evening. Check the Port and Food entries for hours.'),
          src: [OFFICIAL_ROUTE],
        },
        {
          type: 'plan',
          id: 'uchiura-route',
          title: L('内浦を1日で：バスと徒歩', 'One day in Uchiura: bus and walking'),
          dur: L('約5〜7時間・推測', 'About 5–7 hours, estimate'),
          steps: [
            { tm: '0:00', t: L('沼津駅南口3番のりばから内浦方面へ。長井崎小中一貫学校入口周辺を降車地にする。', 'Use stand 3 at the station south exit toward Uchiura, and plan for the Nagaizaki school entrance area.'), href: 'access/#move', guess: true },
            { tm: '0:45', t: L('公共のバス停・待合所・道路の端に限って見学。道路や学校敷地には出ない。', 'Visit only the public bus stop, shelter, and roadside areas. Do not enter the road or school grounds.'), guess: true },
            { tm: '1:30', t: L('三の浦総合案内所で、その日のバスとスタンプ情報を確かめる。', 'At Sannoura Information Center, check that day\'s bus and stamp information.'), guess: true },
            { tm: '2:30', t: L('三津海水浴場周辺を歩き、伊豆・三津シーパラダイスへ。', 'Walk the Mito Beach area and continue to Izu-Mito Sea Paradise.'), href: 'see/#mitosea', guess: true },
            { tm: '4:30', t: L('淡島まで行くか、余裕のある復路バスで駅へ戻るかを選ぶ。両方を無理に詰め込まない。', 'Choose either Awashima or an early-enough return bus; do not try to force both.'), href: 'see/#awashima', guess: true },
          ],
          note: L('片道約30〜40分の案内があるが、目的地・渋滞・曜日で変わる。現地へ着いたら、最初に帰りのバス停と時刻を確認する。', 'Official material indicates about 30–40 minutes one way, but this varies with destination, traffic, and day. On arrival, check the return stop and departure time first.'),
          src: [PUBLIC_TRANSPORT_ROUTE, TOKAI_BUS],
        },
      ],
    },
    {
      id: 'manners',
      title: L('住民・生徒・交通を優先する巡礼ルール', 'Put residents, students, and traffic first'),
      lead: L('実在の住宅地・学校・商店・道路を訪ねる。作品の世界と同じくらい、日常の暮らしを大切にする。', 'You are visiting real homes, schools, shops, and roads. Protect daily life as carefully as the world of the series.'),
      blocks: [
        {
          type: 'note',
          title: L('現地で守ること', 'On site'),
          items: [
            L('学校、私有地、ホテルや旅館の客室・裏口、工事区域には入らない。入場禁止や撮影禁止の表示に従う。', 'Do not enter school grounds, private property, hotel or inn guest/back areas, or construction zones. Follow no-entry and no-photography signs.'),
            L('生徒・住民・宿泊客を写真や動画の主題にしない。道やバス停で人を特定できる構図を避ける。', 'Do not make students, residents, or guests the subject of photos or video, and avoid identifiable framing at roads and bus stops.'),
            L('道路に出ない。狭い道や入口、バス停、店先をふさがない。撮影は安全な待避場所へ移ってから。', 'Stay out of the roadway. Do not block narrow streets, entrances, bus stops, or shop fronts; take photos from a safe place out of the flow.'),
            L('大きな声、長時間の立ち止まり、三脚・衣装・再現演技は、場所に合わないことがある。管理者の案内があればその場を変える。', 'Loud voices, long stops, tripods, costumes, or staged reenactments may not fit a location. Move elsewhere if staff or managers ask.'),
            L('店や案内所のコラボ企画を使うときは、営業時間内に利用し、買い物や移動の邪魔にならないようにする。', 'Use shop and information-center collaborations during opening hours, and do not obstruct customers or operations.'),
            L('ごみは持ち帰る。天候や海況が悪いときは、無理に海岸・島・山へ行かない。', 'Take all rubbish away, and do not push on to the shore, islands, or hills in poor weather or sea conditions.'),
          ],
          src: [OFFICIAL_ROUTE, CITY('/takara100/category/nigiwai/092.htm', 'ぬまづの宝100選「ラブライブ！サンシャイン!!の聖地」', 'Numazu 100 Treasures: Love Live! Sunshine!! pilgrimage sites')],
        },
        { type: 'p', t: L('沼津駅周辺や内浦では、同じ風景がファンの目的地であると同時に、毎日の通勤・通学・買い物の場でもある。公道から見られるか、学校や私有地ではないかが分からないときは、三の浦総合案内所や各施設へ聞く。', 'Around the station and in Uchiura, the same scene can be both a visitor destination and a place for everyday commuting, school, and shopping. If it is unclear whether a view is from a public road or outside school/private property, ask at Sannoura Information Center or the relevant facility.') },
      ],
    },
    {
      id: 'stamps',
      title: L('公式のまちあるきスタンプを使う', 'Use the official walking stamps'),
      lead: L('沼津市内の協力店舗を巡る公式企画。キャラクター画像をこのサイトに転載せず、公式ページと店舗情報へリンクする。', 'This is an official project for visiting participating shops across Numazu. This guide does not reproduce character images; it links to the official page and shop information.'),
      blocks: [
        {
          type: 'contacts',
          title: L('確認してから動く', 'Check before you go'),
          rows: [
            { k: L('設置場所', 'Stamp locations'), v: L('店舗・施設が変わる。公式サイトの一覧と最新情報で、2027年9月に使える場所を確認する。', 'Stores and facilities can change. Use the official list and latest notices to check which locations are available in September 2027.') },
            { k: L('利用時間', 'Use during opening hours'), v: L('スタンプは各店舗の営業時間内。店に寄るだけでなく、その店の営業を尊重する。', 'Stamps are available during each participating shop\'s opening hours. Respect the business, not just the stamp.') },
            { k: L('三の浦の問い合わせ', 'Sannoura inquiries'), v: L('三の浦総合案内所 TEL 055-941-3448。すぐに応対できない場合があるという公式案内あり。', 'Sannoura Information Center, +81-55-941-3448. The official notice says an immediate response may not always be possible.') },
            { k: L('英語', 'English'), v: L('スタンプ公式サイトに英語版がある。ページ末の各店情報も変更の可能性がある。', 'The official stamp site has an English version, but each shop listing can change.') },
          ],
        },
        {
          type: 'p',
          t: L('期間限定スタンプや缶バッジは、開催期間・販売場所・価格が変わる。PyCon JP 2027会期に同じ企画があるとは限らないため、「ある前提」で計画せず、行けるなら追加の楽しみにする。', 'Limited stamps and badges can change their dates, sales locations, and prices. Do not assume the same campaign will run during PyCon JP 2027; treat it as a bonus if available.'),
        },
        { type: 'src', src: [STAMP, STAMP_EN, S('ラブライブ！サンシャイン!! 公式サイト', 'Love Live! Sunshine!! official site', 'https://www.lovelive-anime.jp/uranohoshi/')] },
      ],
    },
  ],
};
