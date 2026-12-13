// 「歴史」ページ: 年表と史跡・資料館のデータ。出典は沼津市公式サイト（文化財・歴史・施設の各ページ）、公園公式、沼津市公式観光サイト
import { L } from '../lib.mjs';
import { NK, NT, CITY, S } from './src.mjs';
import { eat } from './eat.mjs';

const B = (p, ja, en) => CITY(`/shisei/profile/bunkazai/${p}`, ja, en);
const R = (p, ja, en) => CITY(`/shisei/profile/rekishi/genshikara/${p}`, ja, en);
const F = (p, ja, en) => CITY(`/kurashi/shisetsu/${p}`, ja, en);

const GOYOTEI = S('沼津御用邸記念公園 公式', 'Imperial Villa Memorial Park (official)', 'https://numazu-goyotei.com/');

export const history = {
  title: L('歴史', 'History'),
  h1: L('港町、宿場町、そして城下町', 'A port town, a post town, and a castle town'),
  lead: L(
    '市は沼津を「港町・宿場町であり、のち城下町の性格が加わった町」と説明している。会場の隣の駅から、鉄道、城、兵学校、東海道、御用邸、そして幕末のロシア船まで、沼津の歴史は駅の周りだけでも読みごたえがある。資料によって年号が違うものは、両方を並べた。',
    'The city describes Numazu as "a port town and post town that later took on the character of a castle town". From the station next to the venue, you can follow the railway, the castle, the military academy, the Tokaido road, the Imperial Villa, and the Russian ship of the late Edo period. Where sources give different years, we show both.',
  ),
  fig: {
    no: 4,
    caption: L(
      'スクーナー型の帆船の模式図。幕末に戸田で造られた「ヘダ号」はスクーナー船とされるが、これはその実際の図面ではなく、帆船の構造を示す一般的な略図である。',
      'A schematic of a schooner-type sailing ship. The "Heda" built at Heda in the late Edo period is described as a schooner, but this is not its actual plan, only a general sketch of how such a ship is built.',
    ),
    legend: [
      [402, L('後ろのマストの帆', 'Sail on the aft mast')],
      [404, L('前のマストの帆', 'Sail on the forward mast')],
      [406, L('船体', 'Hull')],
    ],
  },
  filters: true,
  notes: [
    {
      title: L('会期中の休館に注意', 'Museum closures during the conference'),
      items: [
        L('9月23日（木）は秋分の日。明治史料館・芹沢光治良記念館・歴史民俗資料館・戸田造船郷土資料博物館の公式ページには「祝日の翌日は休館」の趣旨の記載があり、会期初日の9月24日（金）は休館になる見込みである。2027年の開館日カレンダーは未確認なので、行く前に各館へ確認してほしい。', '23 September (Thu) is a national holiday. The official pages of the Meiji Shiryokan, the Serizawa Kojiro Memorial Museum, the History and Folklore Museum, and the Heda Shipbuilding Museum say they close the day after a holiday, so Friday the 24th, the first day of the conference, is expected to be closed. We have not seen the 2027 calendars; check with each museum before you go.'),
        L('若山牧水記念館は月曜休みのため、会期中は開いている見込み（千本。「観る」の章）。', 'The Wakayama Bokusui Memorial Museum closes on Mondays and is expected to be open during the conference (Senbon; see the See sheet).'),
      ],
    },
    {
      title: L('年号が資料で違うもの', 'Where sources give different years'),
      items: [
        L('「沼津」の地名の初出: 吾妻鏡の記事は1208年（市の解説ページ）。市の年表一覧は1218年。', 'First mention of "Numazu": 1208 on the city\'s explanatory page (from the Azuma Kagami); 1218 in the city\'s chronology list.'),
        L('興国寺城に北条早雲（伊勢新九郎盛時）が入った年: 1488年（城のページ）と1487年（市年表）。', 'When Hojo Soun (Ise Shinkuro Moritoki) took Kokokuji Castle: 1488 on the castle page, 1487 in the city chronology.'),
        L('沼津兵学校の開校: 明治元年（1868）12月（市の歴史ページ）、明治2年（1869）正月（城岡神社のページから読める）。', 'Opening of the Numazu Military Academy: December 1868 (city history page), or January 1869 (as read from the Shirooka Shrine page).'),
        L('沼津御用邸の造営: 1892年着工・1893年完成（公園公式）と、1899年（市年表）。', 'Building of the Numazu Imperial Villa: begun 1892 and completed 1893 (park official site), versus 1899 (city chronology).'),
        L('御用邸記念公園の開園: 1970年7月（公園公式）。観光サイトは1969年と書く。', 'Opening of the memorial park: July 1970 (park official site); the tourism site says 1969.'),
      ],
    },
    eat.notes[0],
  ],
  timeline: {
    title: L('年表', 'Timeline'),
    lead: L('沼津市の年表と各史跡のページから、おもな出来事を抜き出した。', 'Key events drawn from the city\'s chronology and the pages of each historic site.'),
    rows: [
      { y: L('約37,000年前', 'About 37,000 years ago'), t: L('愛鷹山麓で人が住み始める（旧石器時代。市年表の見出しによる）。', 'People begin to live at the foot of Mt. Ashitaka (Paleolithic; from the city chronology headings).'), src: [R('index.htm', '沼津市 歴史年表', 'Numazu City: chronology')] },
      { y: L('3世紀中ごろ', 'Mid-3rd century'), t: L('高尾山古墳（前方後方墳）の築造と埋葬。市は両者がほぼ同時期と見ている。', 'Takaosan Kofun, a keyhole-shaped-with-square-front tomb, is built and used for a burial; the city thinks both happened at about the same time.'), src: [B('kofun/takaosan.htm', '沼津市 高尾山古墳', 'Numazu City: Takaosan Kofun')] },
      { y: L('1208年（市年表は1218年）', '1208 (1218 in the city chronology)'), t: L('吾妻鏡に「沼津」の地名が初めて現れる。', 'The name "Numazu" first appears in the Azuma Kagami.'), src: [R('azuma.htm', '沼津市 吾妻鏡と沼津', 'Numazu City: Azuma Kagami')] },
      { y: L('1487年（城のページは1488年）', '1487 (1488 on the castle page)'), t: L('伊勢新九郎盛時（北条早雲）が興国寺城の城主となる。廃城は1607年。', 'Ise Shinkuro Moritoki (Hojo Soun) becomes lord of Kokokuji Castle. The castle is abandoned in 1607.'), src: [B('siro/kouk.htm', '沼津市 興国寺城跡', 'Numazu City: Kokokuji Castle ruins')] },
      { y: L('1579年', '1579'), t: L('三枚橋城が築かれる（武田勝頼によるとされ、根拠は北条氏政の書状）。翌1580年には千本浜の沖と千本付近で武田・北条両軍が戦う。', 'Sanmaibashi Castle is built (said to be by Takeda Katsuyori, based on a letter by Hojo Ujimasa). In 1580 the Takeda and Hojo armies fight off Senbonhama and around Senbon.'), src: [B('siro/sanmai.htm', '沼津市 三枚橋城跡', 'Numazu City: Sanmaibashi Castle ruins'), R('ikusa.htm', '沼津市 千本浜合戦', 'Numazu City: Battle of Senbonhama')] },
      { y: L('1601年・1614年', '1601 and 1614'), t: L('大久保忠佐が三枚橋城主となる。1614年、跡継ぎがなく廃城となる。', 'Okubo Tadasuke becomes lord of Sanmaibashi Castle. In 1614 it is abandoned for lack of an heir.'), src: [B('siro/sanmai.htm', '沼津市 三枚橋城跡', 'Numazu City: Sanmaibashi Castle ruins')] },
      { y: L('1777年〜1868年', '1777–1868'), t: L('水野忠友が沼津城地を拝領し、沼津藩が置かれる。水野氏は約90年続き、1868年に上総菊間へ移される。', 'Mizuno Tadatomo receives the Numazu castle site and the Numazu domain is established. The Mizuno family holds it for about 90 years and is moved to Kazusa-Kikuma in 1868.'), src: [R('numa_shiro.htm', '沼津市 沼津城と沼津藩', 'Numazu City: Numazu Castle and domain')] },
      { y: L('1854〜1855年', '1854–1855'), t: L('ロシアのディアナ号が遭難し、戸田で「ヘダ号」が建造される（1855年出港）。', 'The Russian ship Diana is wrecked and the "Heda" is built at Heda (it sails in 1855).'), src: [F('zosen/zosen/index.htm', '沼津市 戸田造船郷土資料博物館', 'Numazu City: Heda Shipbuilding Museum')] },
      { y: L('1868年末または1869年初〜1872年', 'Late 1868 or early 1869 to 1872'), t: L('沼津兵学校が開校する（資料により開校年が違う）。1872年5月に東京へ移る。', 'The Numazu Military Academy opens (sources differ on the year). It moves to Tokyo in May 1872.'), src: [R('numa_hei.htm', '沼津市 沼津兵学校', 'Numazu City: Numazu Military Academy'), B('toukai/sirooka.htm', '沼津市 城岡神社', 'Numazu City: Shirooka Shrine')] },
      { y: L('1889年', '1889'), t: L('沼津停車場が2月に置かれ、4月に東海道線の全線が開通する。', 'Numazu Station opens in February; the full Tokaido Line opens in April.'), src: [R('numa_eki.htm', '沼津市 沼津駅と鉄道', 'Numazu City: Numazu Station and the railway')] },
      { y: L('1892〜1893年（市年表は1899年）', '1892–1893 (1899 in the city chronology)'), t: L('沼津御用邸が造営される。', 'The Numazu Imperial Villa is built.'), src: [GOYOTEI] },
      { y: L('1945年7月17日', '17 July 1945'), t: L('沼津大空襲。米軍機130機の焼夷弾で9,523戸が焼け、274人が亡くなった（市の記述）。慰霊や展示の場所は市のページに記載がないので、ここでは年表の背景としてだけ触れる。', 'The Numazu air raid. About 130 US aircraft drop incendiaries; 9,523 homes burn and 274 people die (per the city). The city page does not name a memorial or exhibition site, so we mention it here only as background.'), src: [R('kuusyu.htm', '沼津市 沼津大空襲', 'Numazu City: Numazu air raid')] },
      { y: L('1956年', '1956'), t: L('沼津駅の北口が開設される（市年表）。会場のある側はこのときにできた。', 'The north exit of Numazu Station opens (city chronology). The side where the venue stands dates from then.'), src: [R('index.htm', '沼津市 歴史年表', 'Numazu City: chronology')] },
      { y: L('1970年', '1970'), t: L('芹沢文学館が竣工する（設計は菊竹清訓）。御用邸が7月に記念公園として開園する。', 'The Serizawa Literature Museum is completed (designed by Kikutake Kiyonori). The Imperial Villa opens as a memorial park in July.'), src: [GOYOTEI, F('serizawa/shisetsu/index.htm', '沼津市 芹沢光治良記念館', 'Numazu City: Serizawa Kojiro Memorial Museum')] },
      { y: L('2024年10月11日', '11 October 2024'), t: L('高尾山古墳が国史跡に指定される（官報告示）。市内の国史跡の指定は、興国寺城跡（1995年）以来およそ30年ぶり。', 'Takaosan Kofun is designated a national historic site (official gazette notice), the first such designation in the city since Kokokuji Castle ruins in 1995.'), src: [B('kofun/takaosan.htm', '沼津市 高尾山古墳', 'Numazu City: Takaosan Kofun')] },
    ],
  },
  groups: [
    {
      id: 'station',
      title: L('駅の周りで歴史をたどる', 'History around the station'),
      lead: L('会場から歩ける範囲か、すぐ先にあるもの。', 'Within walking distance of the venue, or just beyond.'),
      items: [
        {
          id: 'station-rail', reach: 'walk', ll: [35.1003, 138.8608], sched: {}, conf: 'ok',
          name: L('沼津駅と東海道線（蛇松線）', 'Numazu Station and the Tokaido Line (Hebimatsu line)'), kana: 'ぬまづえきととうかいどうせん',
          body: L('東海道ルートの最終決定は1886年7月。静岡県内で最初に工事されたのは、横浜から船で運んだ資材を狩野川河口から市街地へ運ぶための蛇松線だった。沼津停車場は1889年2月に置かれ、同年4月に東京〜京都の全線が完成した。当時、新橋を6:10に出た汽車は沼津に10:40に着いた。', 'The Tokaido route was finally decided in July 1886. The first work in Shizuoka Prefecture was the Hebimatsu line, to carry materials shipped from Yokohama from the Kano River mouth into town. Numazu Station opened in February 1889 and the whole Tokyo–Kyoto line was completed that April. A train leaving Shimbashi at 6:10 reached Numazu at 10:40.'),
          facts: [[L('今の見どころ', 'Today'), L('旧貨物線の跡は、蛇松緑道（約1.8 km）になっている。', 'The old freight line is now the Hebimatsu Ryokudo walkway (about 1.8 km).')]],
          src: [R('numa_eki.htm', '沼津市 沼津駅と鉄道', 'Numazu City: Numazu Station and the railway'), NK('/spot/40187')],
        },
        {
          id: 'castle', reach: 'town', ll: [35.098972, 138.859488], sched: {}, conf: 'check',
          name: L('三枚橋城跡・沼津城跡（中央公園）', 'Sanmaibashi and Numazu Castle sites (Chuo Park)'), kana: 'さんまいばしじょうあと・ぬまづじょうあと',
          body: L('三枚橋城は、武田勝頼が1579年に築いたとされる城。武田氏の滅亡後は徳川氏の城となり、1614年に廃城になった。1777年に水野忠友が荒れた跡に沼津城（観潮城とも）を築き、水野氏は約90年続いた。建物は1872年に払い下げられて解体され、1889年の東海道線開通に伴って城域を南北に貫く道が通された。いまは中央公園に本丸跡の記念碑があり、石垣がわずかに残る。', 'Sanmaibashi Castle is said to have been built by Takeda Katsuyori in 1579. After the Takeda fell it passed to the Tokugawa and was abandoned in 1614. In 1777 Mizuno Tadatomo built Numazu Castle (also called Kancho) on the ruined site, and the Mizuno held it for about 90 years. The buildings were sold off and demolished in 1872, and a road was cut through the castle area when the Tokaido Line opened in 1889. Today a monument marks the keep site in Chuo Park and a little of the stone wall survives.'),
          facts: [[L('場所', 'Location'), L('沼津駅の南側。観光協会は「沼津駅周辺」と紹介している。会場（北口）から歩く時間は公式に記載がなく、線路を越える必要がある（要確認）。', 'South of Numazu Station. The tourism association lists it under "around Numazu Station". No walking time from the venue (north exit) is given officially, and you must get across the tracks (to be confirmed).')]],
          src: [B('siro/sanmai.htm', '沼津市 三枚橋城跡', 'Numazu City: Sanmaibashi Castle ruins'), R('numa_shiro.htm', '沼津市 沼津城と沼津藩', 'Numazu City: Numazu Castle and domain'), NT('/watch/station/')],
        },
        {
          id: 'academy', reach: 'town', sched: {}, conf: 'check',
          name: L('沼津兵学校と城岡神社', 'Numazu Military Academy and Shirooka Shrine'), kana: 'ぬまづへいがっこうとしろおかじんじゃ',
          body: L('徳川氏の駿府移封にともない、阿部邦之助（潜）と江原素六の尽力で開かれた学校。校舎は旧沼津城の二の丸御殿で、頭取（校長）は西周だった。40数人の教授がいて、英語・フランス語、漢学、数学、器械学、図画、乗馬、鉄砲、操練などを教えた。1872年5月に東京へ移り、約3年あまりで沼津から姿を消した。後の陸軍士官学校の制度のもとになったと市は述べる。', 'A school opened through the efforts of Abe Kuninosuke (Sen) and Ebara Soroku when the Tokugawa were moved to Sunpu. Its building was the former Numazu Castle second-compound hall, and its head was Nishi Amane. More than forty teachers taught English and French, Chinese learning, mathematics, mechanics, drawing, riding, gunnery, and drill. It moved to Tokyo in May 1872, after a little over three years in Numazu; the city says it became the basis of the later Army Academy system.'),
          facts: [
            [L('場所', 'Location'), L('駅前通り付近の城岡神社の境内（旧沼津城二の丸付近）。北口からの距離は公式に記載がない。', 'In the grounds of Shirooka Shrine near the station-front street (near the old castle second compound). No official distance from the north exit.')],
            [L('開校年', 'Opening year'), L('1868年12月（市の歴史ページ）／1869年正月（城岡神社ページ）。', 'December 1868 (city history page) or January 1869 (Shirooka Shrine page).')],
          ],
          src: [R('numa_hei.htm', '沼津市 沼津兵学校', 'Numazu City: Numazu Military Academy'), B('toukai/sirooka.htm', '沼津市 城岡神社', 'Numazu City: Shirooka Shrine')],
        },
        {
          id: 'meiji', reach: 'bus', sched: { closed: [1], afterHoliday: true, lastWeekday: true }, conf: 'check',
          name: L('沼津市明治史料館', 'Numazu Meiji Shiryokan'), kana: 'ぬまづし めいじしりょうかん',
          body: L('1984年開館。江原素六と沼津兵学校を中心とする展示で、3階南に沼津の歴史、3階北に江原素六、4階に兵学校コーナーがある。江原素六は1842年に江戸で生まれ、1868年に沼津へ移り、沼津兵学校のほか、集成舎、沼津中学校、駿東高等女学校の設立にかかわった。', 'Opened in 1984, with exhibits centered on Ebara Soroku and the military academy: Numazu history on the 3rd floor south, Ebara Soroku on the 3rd floor north, and the academy corner on the 4th. Ebara was born in Edo in 1842, moved to Numazu in 1868, and helped found the academy, the Shuseisha school, Numazu Middle School, and the Sunto girls\' school.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜16:30／月曜（祝日の場合は開館）、祝日の翌日、毎月の最終平日、12/29〜1/3は休み。観覧料は大人200円、小人100円（市内の小中学生は無料）', '9:00–16:30; closed Mondays (open if a holiday), the day after a holiday, the last weekday of each month, and 29 Dec–3 Jan. Adults 200 yen, children 100 yen (free for city elementary and junior high students)')],
            [L('行き方', 'Getting there'), L('北口から徒歩約30分、またはバスで「明治史料館前」「江原公園」下車（南口の富士急バス8番のりば発）。西熊堂372-1、TEL 055-923-3335', 'About 30 min on foot from the north exit, or bus to Meiji Shiryokan-mae or Ebara Koen (Fujikyu City Bus stand 8 at the south exit). Nishi-Kumado 372-1, +81-55-923-3335')],
            [L('2027年9月', 'September 2027'), L('24日（金）は祝日の翌日のため休館の見込み。', 'Friday the 24th is expected to be closed as the day after a holiday.')],
          ],
          src: [F('meiji/index.htm', '沼津市 明治史料館', 'Numazu City: Meiji Shiryokan'), F('meiji/goriyou/index.htm', '沼津市 明治史料館 ご利用案内', 'Numazu City: Meiji Shiryokan visitor information'), F('meiji/ebara/index.htm', '沼津市 江原素六', 'Numazu City: Ebara Soroku')],
        },
      ],
    },
    {
      id: 'kaido',
      title: L('東海道 沼津宿', 'The Tokaido post town of Numazu'),
      lead: L('市の「東海道（沼津宿）編」が8か所を並べている。南口からバスで行く場所が多い。', 'The city\'s Tokaido (Numazu-juku) page lists eight sites. Most are reached by bus from the south exit.'),
      items: [
        {
          id: 'hie', reach: 'bus', sched: {}, conf: 'ok',
          name: L('日枝神社（山王霊験記）', 'Hie Shrine (Sanno Reigenki)'), kana: 'ひえじんじゃ',
          body: L('平安時代の創建とされ、山王社と呼ばれた。国指定重要文化財の絵巻「紙本着色山王霊験記」1巻を所蔵する。奥書は弘安11年（1288）初春で、鎌倉期の作とされる。', 'Said to date from the Heian period, once called the Sanno shrine. It owns the national important cultural property handscroll "Sanno Reigenki" (color on paper, one scroll), whose colophon is dated early spring of Koan 11 (1288), a Kamakura-period work.'),
          facts: [[L('行き方', 'Getting there'), L('南口バスターミナルから三島方面行き（東海バス・伊豆箱根バス）で約4分、「山王前」下車、徒歩4分（270 m）。平町7-24', 'Bus from the south-exit terminal toward Mishima (Tokai Bus or Izuhakone Bus) about 4 min to Sanno-mae, then 4 min on foot (270 m). Hira-machi 7-24')]],
          src: [B('toukai/hiejin.htm', '沼津市 日枝神社', 'Numazu City: Hie Shrine')],
        },
        {
          id: 'ichirizuka', reach: 'bus', sched: {}, conf: 'ok',
          name: L('一里塚公園と玉砥石', 'Ichirizuka Park and the Tamatoishi stone'), kana: 'いちりづかこうえん',
          body: L('江戸から数えて29番目の一里塚で、沼津宿の面影をよく残す唯一の一里塚。2代目のエノキが植えられている。隣に県指定有形文化財（考古資料）の「玉砥石」がある。', 'The 29th milestone mound counted from Edo, the only one that keeps much of the look of the Numazu post town, with a second-generation hackberry tree. Next to it stands the Tamatoishi stone, a prefectural tangible cultural property (archaeological material).'),
          facts: [[L('場所', 'Location'), L('日枝神社の旧参道付近のため、行き方は日枝神社と同じ。', 'It is near the old approach to Hie Shrine, so it is reached the same way.')]],
          src: [B('toukai/ichiri.htm', '沼津市 一里塚公園', 'Numazu City: Ichirizuka Park'), B('toukai/toukai_n.htm', '沼津市 東海道（沼津宿）編', 'Numazu City: Tokaido (Numazu-juku)')],
        },
        {
          id: 'kongoji-rokudai', reach: 'bus', sched: {}, conf: 'ok',
          name: L('金剛寺と六代松の碑', 'Kongoji Temple and the Rokudai Matsu monument'), kana: 'こんごうじ・ろくだいまつ',
          body: L('金剛寺は臨済宗妙心寺派の寺で、戦国期に今川義元の重臣・太原雪斎が中興した。六代松の碑は天保12年（1841）の建立で、平家物語につながる六代（平維盛の子）が千本松原で処刑されそうになったという伝承にちなむ。', 'Kongoji is a Rinzai (Myoshinji school) temple that Taigen Sessai, a senior retainer of Imagawa Yoshimoto, revived in the Sengoku period. The Rokudai Matsu monument was raised in 1841 and relates to the tradition that Rokudai, a son of Taira no Koremori from the Tale of the Heike, was nearly executed at Senbon Matsubara.'),
          facts: [
            [L('行き方（金剛寺）', 'Getting there (Kongoji)'), L('南口バスターミナルから富士急シティバスで約9分、「間門中」下車、徒歩約3分（200 m）。西間門518', 'Fujikyu City Bus from the south-exit terminal about 9 min to Magamon-naka, then about 3 min on foot (200 m). Nishi-Magamon 518')],
            [L('行き方（六代松）', 'Getting there (Rokudai Matsu)'), L('同じく約9分、「東間門」下車、徒歩約3分（210 m）。', 'About 9 min by the same bus to Higashi-Magamon, then about 3 min on foot (210 m).')],
          ],
          src: [B('toukai/kongoji.htm', '沼津市 金剛寺', 'Numazu City: Kongoji'), B('toukai/rokud.htm', '沼津市 六代松', 'Numazu City: Rokudai Matsu')],
        },
        {
          id: 'heisaku', reach: 'bus', conf: 'check',
          name: L('平作地蔵と西榜示杭', 'Heisaku Jizo and the western boundary post'), kana: 'へいさくじぞう',
          body: L('平作地蔵は、歌舞伎・人形浄瑠璃「伊賀越道中双六 沼津の段」にちなみ、子育て延命地蔵がそう呼ばれる。物語は1634年の伊賀上野鍵屋の辻の仇討ちを脚色したもの。西榜示杭は、藩主・水野忠友が1778年に藩の西の境として建てた石の杭で、下半分は欠けており「従是東」と刻まれている。八幡神社の鳥居の横にある。', 'The Heisaku Jizo is the child-rearing and longevity Jizo named after the kabuki and puppet play "Igagoe Dochu Sugoroku, Numazu scene", which dramatizes the 1634 vendetta at Kagiya no Tsuji in Iga-Ueno. The western boundary post is a stone post that the lord Mizuno Tadatomo set up in 1778 as the domain\'s western edge; the lower half is broken and it reads "east of here". It stands beside the torii of Hachiman Shrine.'),
          facts: [[L('場所', 'Location'), L('平作地蔵の所在地は市のページに記載がない。', 'The city page gives no location for the Heisaku Jizo.')]],
          src: [B('toukai/heisak.htm', '沼津市 平作地蔵', 'Numazu City: Heisaku Jizo'), B('toukai/nisib.htm', '沼津市 西榜示杭', 'Numazu City: western boundary post')],
        },
      ],
    },
    {
      id: 'sengoku',
      title: L('古代と戦国', 'Ancient times and the Sengoku period'),
      lead: L('どれも駅から離れている。年号の食い違いに注意。', 'All are away from the station. Watch for differing years.'),
      items: [
        {
          id: 'kokokuji', reach: 'far', sched: {}, conf: 'ok',
          name: L('興国寺城跡', 'Kokokuji Castle ruins'), kana: 'こうこくじじょうあと',
          body: L('1995年に国史跡に指定された。戦国期に伊勢新九郎盛時（北条早雲）が城主になったと市は述べる。廃城は1607年。2017年4月6日に「続日本100名城」に選ばれ、スタンプラリーの対象になっている。沼津城・三枚橋城ではなく、この城が選ばれた城である。', 'Designated a national historic site in 1995. The city says Ise Shinkuro Moritoki (Hojo Soun) became its lord in the Sengoku period. It was abandoned in 1607. On 6 April 2017 it was chosen as one of the "Continued 100 Famous Japanese Castles" and is part of the stamp rally. It is this castle, not Numazu or Sanmaibashi Castle, that was chosen.'),
          facts: [[L('行き方', 'Getting there'), L('南口からバスで「東根古屋」下車、徒歩5分（バスの所要時間は未確認）。JR原駅からは徒歩約30分で、駅から遠い郊外。', 'Bus from the south exit to Higashi-Neguya, then 5 min on foot (bus time unconfirmed). From JR Hara Station it is about 30 min on foot; it is a suburban site far from stations.')]],
          src: [B('siro/kouk.htm', '沼津市 興国寺城跡', 'Numazu City: Kokokuji Castle ruins')],
        },
        {
          id: 'matsubara', reach: 'bus', ll: [35.094153, 138.845687], sched: {}, conf: 'ok',
          name: L('千本浜合戦と千本松原の植樹伝承（乗運寺）', 'The Battle of Senbonhama and the Senbon Matsubara planting tradition (Joundji)'), kana: 'せんぼんはまかっせん',
          body: L('1580年、武田軍と北条軍が千本浜の沖で海戦をし、その後千本付近で地上戦になった。徳川家康が武田の背後を攻めたため、勝頼は兵を引いた。千本には戦死者を葬ったとされる首塚がある。千本松原は、戦国期の戦いで松が切られ、増誉上人が植え直したと「伝えられて」いる。乗運寺の紹介ページは、植樹に関わる合戦を1537〜1554年の河東一乱とみる見方を示しており、年代には説がある。乗運寺は増誉上人（長円）の開基で、境内に若山牧水の墓がある。', 'In 1580 the Takeda and Hojo armies fought a naval battle off Senbonhama and then a land battle near Senbon. Katsuyori withdrew when Tokugawa Ieyasu attacked his rear. A mound at Senbon is said to hold the war dead. Senbon Matsubara is "said" to have been replanted by the priest Zoyo after pines were cut down in the Sengoku wars. The Joundji page notes that the war behind the planting may be the Kato Ichiran of 1537–1554, so the dates are disputed. Joundji was founded by Zoyo (Choen), and Wakayama Bokusui\'s grave is in its grounds.'),
          facts: [[L('注意', 'Note'), L('増誉上人の植樹は伝承として扱う。', 'Treat Zoyo\'s planting as tradition, not established fact.')]],
          src: [R('ikusa.htm', '沼津市 千本浜合戦', 'Numazu City: Battle of Senbonhama'), B('jiinn/jyouun.htm', '沼津市 乗運寺', 'Numazu City: Joundji'), NK('/spot/10056')],
        },
        {
          id: 'takaosan', reach: 'far', conf: 'check',
          name: L('高尾山古墳', 'Takaosan Kofun'), kana: 'たかおさんこふん',
          body: L('全長約62 mの前方後方墳で、3世紀中ごろの築造。東日本でも最古級の前方後方墳のひとつで、奈良の箸墓古墳と同時代と市は述べる。木棺を直接埋め、朱が使われ、銅鏡（破砕鏡）・勾玉・鉄槍・鉄鏃などが出土した。2024年10月に国史跡に指定された。', 'A keyhole-shaped-with-square-front tomb about 62 m long, built in the mid-3rd century. The city says it is among the oldest of its type in eastern Japan, contemporary with Hashihaka Kofun in Nara. The coffin was set directly in the ground with cinnabar, and a broken bronze mirror, a magatama bead, iron spears, and arrowheads were found. It was designated a national historic site in October 2024.'),
          facts: [[L('見学', 'Visiting'), L('現地は開発計画のため現状保存の扱いで、表面を保護している。見学できるか、現地の案内があるかは確認できていない。', 'The site is preserved as it is because of development plans and the surface is protected. We could not confirm whether visits are possible or whether on-site guidance exists.')]],
          src: [B('kofun/takaosan.htm', '沼津市 高尾山古墳', 'Numazu City: Takaosan Kofun'), CITY('/shisei/takaosan/', '沼津市 高尾山古墳特設ページ', 'Numazu City: Takaosan Kofun special page')],
        },
      ],
    },
    {
      id: 'goyotei',
      title: L('御用邸と資料館', 'The Imperial Villa and its museum'),
      lead: L('南口からバスで約15分。見どころは「観る」の章も参照。', 'About 15 minutes by bus from the south exit. See also the See sheet.'),
      items: [
        {
          id: 'goyotei-h', reach: 'bus', ll: [35.071039, 138.873328], sched: {}, conf: 'check',
          name: L('沼津御用邸の歴史', 'History of the Numazu Imperial Villa'), kana: 'ぬまづごようていのれきし',
          body: L('1892年に本邸の造営が始まり、1893年7月に完成した。皇太子（後の大正天皇）が最初に滞在したのは同月で、約1か月。1900年に洋館を増築し、1903年に東附属邸、1905年に川村純義の別邸を買い上げて西附属邸とした。1945年7月の沼津空襲で本邸が焼失し、1969年12月に廃止、沼津市への無償貸与を経て、1970年7月に記念公園として開園した。2006年に「日本の歴史公園100選」、2016年に国の名勝「旧沼津御用邸苑地」に指定された。昭和天皇は歴代で最も滞在日数が多かったと市は書く。', 'Work on the main villa began in 1892 and finished in July 1893; the Crown Prince (later Emperor Taisho) first stayed that month for about a month. A Western-style wing was added in 1900, the East Annex in 1903, and in 1905 the former villa of Kawamura Sumiyoshi was bought as the West Annex. The main villa burned in the July 1945 air raid; the villa was abolished in December 1969, lent to the city free of charge, and opened as a memorial park in July 1970. It was chosen among the "100 Historic Parks of Japan" in 2006 and designated the national place of scenic beauty "Former Numazu Imperial Villa Grounds" in 2016. The city says Emperor Showa stayed there longer than any other emperor.'),
          facts: [
            [L('現況', 'Current status'), L('西附属邸は耐震補強工事中、東附属邸の庭園は立入制限中（2026年11月30日のお知らせ）。2027年9月の状況は不明。', 'The West Annex is under seismic work and the East Annex garden is restricted (notice of 30 November 2026). The September 2027 situation is unknown.')],
            [L('行き方', 'Getting there'), L('南口から伊豆箱根バスまたは東海バスで約15分、「御用邸」下車、徒歩3分。北口の会場から歩いて行ける距離ではない。', 'About 15 min from the south exit by Izuhakone Bus or Tokai Bus to Goyotei, then 3 min on foot. It is not within walking distance of the north-exit venue.')],
            [L('料金', 'Admission'), L('掲載が一致しないため、ここでは載せない。公園公式で確認する。', 'Published figures disagree, so we do not list one here. Check the park\'s official site.')],
          ],
          src: [GOYOTEI, S('公園公式 お知らせ', 'Park notices', 'https://numazu-goyotei.com/news-2/'), F('goyotei/enkaku/index.htm', '沼津市 御用邸の沿革', 'Numazu City: history of the villa')],
        },
        {
          id: 'rekimin', reach: 'bus', ll: [35.071039, 138.873328], sched: { closed: [1], afterHoliday: true, lastWeekday: true }, conf: 'check',
          name: L('沼津市歴史民俗資料館', 'Numazu History and Folklore Museum'), kana: 'ぬまづし れきしみんぞくしりょうかん',
          body: L('御用邸記念公園内、旧本邸の跡にある。「沼津内浦・静浦及び周辺地域の漁撈用具」2,539点が、2010年3月に国の重要有形民俗文化財に指定された。移転して整備する構想・計画が公表されているので、2027年に今の場所にあるかは確認が必要。', 'Inside the memorial park, on the former main-villa site. The 2,539 "fishing tools of Uchiura, Shizuura, and the surrounding area" were designated a national important tangible folk cultural property in March 2010. A plan to relocate and rebuild the museum has been published, so confirm that it is still at this site in 2027.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜16:00／月曜（祝日の場合は開館）、毎月の最終平日、祝日の翌日、12/29〜1/3は休み。入館は無料だが、公園の入園料が必要。', '9:00–16:00; closed Mondays (open if a holiday), the last weekday of each month, the day after a holiday, and 29 Dec–3 Jan. Admission is free but the park entrance fee applies.')],
            [L('2027年9月', 'September 2027'), L('24日（金）は祝日の翌日のため休館の見込み。', 'Friday the 24th is expected to be closed as the day after a holiday.')],
          ],
          src: [F('rekishiminzoku/index.htm', '沼津市 歴史民俗資料館', 'Numazu City: History and Folklore Museum'), F('rekishiminzoku/riyou/index.htm', '沼津市 歴史民俗資料館 ご利用案内', 'Numazu City: History and Folklore Museum visitor information'), F('rekishiminzoku/itenseibi/index.htm', '沼津市 歴史民俗資料館 移転整備', 'Numazu City: relocation plan')],
        },
      ],
    },
    {
      id: 'lit',
      title: L('文学と建築', 'Literature and architecture'),
      lead: L('千本浜公園の文学碑、芹沢光治良記念館とその建築。', 'The literary monuments at Senbonhama Park, and the Serizawa Kojiro Memorial Museum and its architecture.'),
      items: [
        {
          id: 'bokusui-monuments', reach: 'bus', ll: [35.094153, 138.845687], sched: {}, conf: 'ok',
          name: L('若山牧水と千本浜公園の文学碑', 'Wakayama Bokusui and the literary monuments of Senbonhama Park'), kana: 'わかやまぼくすいとぶんがくひ',
          body: L('牧水は1885年に宮崎で生まれ、1920年に沼津へ移り、1925年に千本松原の近くに住まいを構え、1928年に亡くなって乗運寺に葬られた。千本浜公園の歌碑は没後の1929年の建立で、富士山麓から運んだ重さ15トンの自然石に「幾山河」の歌が刻まれている。市はこれを全国に260余りある牧水歌碑の第1号と説明する。公園には沼津公園石柱、明石海人歌碑、角田竹冷句碑、昭憲皇太后歌碑、観海学人文学碑、井上靖文学碑、子守歌石碑を合わせた計8基がある。井上靖は1922年に沼津中学へ転校し、『あすなろ物語』『夏草冬濤』に沼津時代を書いた。', 'Bokusui was born in Miyazaki in 1885, moved to Numazu in 1920, settled near Senbon Matsubara in 1925, and died in 1928, buried at Joundji. The poem monument in Senbonhama Park was raised in 1929 and is a 15-tonne natural stone brought from the foot of Mt. Fuji, carved with the "Ikuyamakawa" poem; the city calls it the first of the more than 260 Bokusui poem monuments around Japan. The park has eight monuments in all, including the Numazu Park pillar and monuments to Akashi Kaijin, Tsunoda Chikurei, Empress Shoken, Kankai Gakujin, Inoue Yasushi, and a lullaby. Inoue Yasushi transferred to Numazu Middle School in 1922 and wrote about his Numazu years in "Asunaro Monogatari" and "Natsukusa Fuyunami".'),
          facts: [[L('記念館', 'Museum'), L('若山牧水記念館は1987年11月開館。開館時間などは「観る」の章。', 'The Wakayama Bokusui Memorial Museum opened in November 1987. For its hours, see the See sheet.')]],
          src: [B('bungaku/boku_kahi.htm', '沼津市 牧水歌碑', 'Numazu City: Bokusui poem monument'), B('bungaku/senbon.htm', '沼津市 千本浜公園の文学碑', 'Numazu City: monuments in Senbonhama Park'), B('bungaku/inoue.htm', '沼津市 井上靖文学碑', 'Numazu City: Inoue Yasushi monument'), F('wakayama.htm', '沼津市 若山牧水記念館', 'Numazu City: Wakayama Bokusui Memorial Museum')],
        },
        {
          id: 'serizawa', reach: 'bus', sched: { closed: [1], afterHoliday: true }, conf: 'check',
          name: L('芹沢光治良記念館（設計：菊竹清訓）', 'Serizawa Kojiro Memorial Museum (designed by Kikutake Kiyonori)'), kana: 'せりざわこうじろうきねんかん',
          body: L('芹沢光治良は1896年に我入道の網元の家に生まれた作家で、『巴里に死す』『人間の運命』などで知られる。1970年竣工の建物は菊竹清訓の設計で、四隅の塔状のコアが柱として構造を支える。階段室の十字形スリットとガラスの浮玉の照明が海中を連想させ、浮玉は芹沢の生家が網元だったことにちなむ。市の施設ページは、西洋の教会をモチーフに、地下から屋上へ光が入る設計だと説明している。', 'Serizawa Kojiro, born in 1896 into a fishing-net-owner family at Ganyudo, is known for "Pari ni Shisu" and "Ningen no Unmei". The building, completed in 1970 to a design by Kikutake Kiyonori, is held up by tower-like cores at the four corners. The cross-shaped slits in the stairwell and glass-float lamps suggest the sea, the floats recalling his family\'s trade. The city\'s facility page says it is modeled on a Western church, with light entering from the basement to the roof.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜16:30（入館16:00まで）／月曜（祝日の場合は翌日）、祝日の翌日、12/29〜1/3は休み。高校生以上100円、小人50円（市内の小中学生は無料）。我入道蔓陀ヶ原517-1、TEL 055-932-0255', '9:00–16:30 (last entry 16:00); closed Mondays (the next day if a holiday), the day after a holiday, and 29 Dec–3 Jan. High school and older 100 yen, children 50 yen (free for city elementary and junior high students). Ganyudo Mandagahara 517-1, +81-55-932-0255')],
            [L('行き方', 'Getting there'), L('南口2番のりば（東海バス）の「我入道循環」で約15分、「沼津リハビリテーション病院」下車、西へ約1分。', 'Tokai Bus "Ganyudo Junkan" from stand 2 at the south exit, about 15 min to Numazu Rehabilitation Hospital, then about 1 min west.')],
            [L('2027年9月', 'September 2027'), L('24日（金）は祝日の翌日のため休館の見込み。', 'Friday the 24th is expected to be closed as the day after a holiday.')],
            [L('菊竹建築ツアー', 'Kikutake tour'), L('観光協会は2026年12月6日に第1回を行った。2027年9月に開かれるかは分からない。', 'The tourism association held a first tour on 6 December 2026. We do not know whether one will run in September 2027.')],
          ],
          src: [F('serizawa/index.htm', '沼津市 芹沢光治良記念館', 'Numazu City: Serizawa Kojiro Memorial Museum'), F('serizawa/shisetsu/index.htm', '沼津市 芹沢光治良記念館 施設', 'Numazu City: the museum building'), S('文化庁 近現代建造物緊急重点調査（静岡県）', 'Agency for Cultural Affairs: modern architecture survey (Shizuoka)', 'https://www.bunka.go.jp/kindai/kenzoubutsu/research/shizuoka/011/index.html')],
        },
      ],
    },
    {
      id: 'russia',
      title: L('ディアナ号とヘダ号（戸田）', 'The Diana and the Heda (Heda)'),
      lead: L('遠方（バスで約70分とデマンドタクシー約30分）。ここでは話だけ。', 'Far away (about 70 minutes by bus plus about 30 minutes by demand taxi). Here, just the story.'),
      items: [
        {
          id: 'heda', reach: 'far', ll: [34.976836, 138.766514], sched: { closed: [3], afterHoliday: true }, conf: 'check',
          name: L('ディアナ号の遭難とヘダ号の建造', 'The wreck of the Diana and the building of the Heda'), kana: 'でぃあなごうとへだごう',
          body: L('1854年、プチャーチンがディアナ号で下田に来航した。11月4日の安政東海地震と津波で船が傷み、戸田へ曳航中に田子の浦沖で沈没した。乗組員約500人は陸路で戸田へ入り、戸田の船大工の協力でスクーナー船「ヘダ号」を約100日で造った。1855年3月22日に出港し、11月にペテルブルクに着いたとされる。戸田では同型の船がさらに6隻、江戸の石川島でも4隻が造られ、西洋式造船が各地に伝わったとされる。市年表は「日本初の洋式帆船」と書く。', 'In 1854 Putyatin arrived at Shimoda on the Diana. The Ansei Tokai earthquake and tsunami of 4 November damaged her, and she sank off Tagonoura while under tow to Heda. About 500 crew walked overland to Heda, where local shipwrights helped them build the schooner "Heda" in about 100 days. She sailed on 22 March 1855 and is said to have reached St. Petersburg in November. Six sister ships were built at Heda and four more at Ishikawajima in Edo, and western-style shipbuilding is said to have spread from there. The city chronology calls it Japan\'s first western-style sailing ship.'),
          facts: [
            [L('博物館', 'Museum'), L('戸田造船郷土資料博物館・駿河湾深海生物館（戸田2710-1、TEL 0558-94-2384）。9:00〜16:30／水曜、祝日の翌日、年末年始は休み。大人200円、小人100円。1969年にソ連政府が建設費として500万円を寄贈した。', 'Heda Shipbuilding Museum and Suruga Bay Deep-sea Life Hall (Heda 2710-1, +81-558-94-2384). 9:00–16:30; closed Wednesdays, the day after a holiday, and the New Year period. Adults 200 yen, children 100 yen. The Soviet government donated 5 million yen toward its construction in 1969.')],
            [L('行き方', 'Getting there'), L('沼津駅からバスで約70分で「江梨」、そこからデマンドタクシー約30分（公式）。日帰りで気軽に行ける距離ではない。', 'About 70 min by bus from Numazu Station to Eri, then about 30 min by demand taxi (official). Not a casual day trip.')],
            [L('2027年9月', 'September 2027'), L('24日（金）は祝日の翌日のため休館の見込み。', 'Friday the 24th is expected to be closed as the day after a holiday.')],
          ],
          src: [F('zosen/zosen/index.htm', '沼津市 ヘダ号の建造', 'Numazu City: building the Heda'), F('zosen/index.htm', '沼津市 戸田造船郷土資料博物館', 'Numazu City: Heda Shipbuilding Museum'), F('zosen/access/index.htm', '沼津市 博物館へのアクセス', 'Numazu City: museum access')],
        },
      ],
    },
    {
      id: 'guide',
      title: L('ガイドといっしょに歩く', 'Walk with a guide'),
      items: [
        {
          id: 'volunteer', reach: 'walk', conf: 'check',
          name: L('ぬまづ観光ボランティアガイド', 'Numazu tourist volunteer guides'), kana: 'ぬまづかんこうぼらんてぃあがいど',
          body: L('待機ガイドが、沼津港びゅうおと沼津御用邸記念公園に土日祝に常駐し、ときどき英語のガイドもある。依頼ガイドでは、モデルコースを相談できる。「沼津歴史浪漫ウオーク」は、沼津駅北口の江原素六銅像前に集まって歩く行事で、2026年11月29日にも行われた。', 'Standby guides are posted at the Byuo gate and the Imperial Villa Memorial Park on weekends and holidays, and sometimes offer English guiding. Guides can also be requested to plan a model course. The "Numazu History Romance Walk" starts from the Ebara Soroku statue at the north exit, and was held again on 29 November 2026.'),
          facts: [[L('注意', 'Note'), L('ガイドの話や行事報告にある歴史の説は、一次資料と照合できていないので、ここでは採っていない。2027年9月の予定は未確認。', 'Historical claims in guide talks and event reports could not be checked against primary sources, so we do not use them. September 2027 plans are unconfirmed.')]],
          src: [S('ぬまづ観光ボランティアガイド', 'Numazu tourist volunteer guides', 'https://numadu-boranthia-gaido.com/')],
        },
      ],
    },
  ],
};
