// 「港と名物」ページ: 項目データ（日本語・英語）
// 公式の情報を軸に、食べログ（利用者投稿を含む二次情報）の掲載内容と口コミの傾向を重ねる。
import { L } from '../lib.mjs';
import { NK, NT, CITY, S } from './src.mjs';

/** 食べログの掲載データ。予算は「口コミ集計」の区分で、価格の保証ではない */
const T = (id, score, n, lunch, dinner) => ({ id, score, n, lunch, dinner });
const minato83 = S('港八十三番地 公式', 'Minato 83 (official)', 'https://www.minato83.com/');

export const port = {
  title: L('港と名物', 'Port and specialties'),
  h1: L('港の海鮮と、沼津の名物', 'Port seafood and Numazu specialties'),
  lead: L(
    '沼津港は駅の南側にあり、路線バスで約10〜15分。魚市場に近い食堂や海鮮丼の店が並ぶ。多くの店は15〜16時に閉まるので、昼から夕方までの計画が合う。ここには沼津市・沼津観光協会・各店の公式情報を軸に、食べログの掲載内容と口コミの傾向を重ねた。口コミは本文を引用せず、傾向だけを要約している。',
    'Numazu Port lies south of the station, about 10–15 minutes by local bus, with eateries and rice-bowl shops near the fish market. Most close by 15:00–16:00, so plan for lunch to early evening. This page builds on official pages of the city, the tourism association, and the shops, then adds Tabelog listings and review tendencies. We summarize reviews and do not quote them.',
  ),
  fig: {
    no: 2,
    caption: L(
      '沼津あじフライたるたるサンドの断面（模式図）。アジフライを、抹茶風味のグリーンタルタルでパンに挟む。第16回みなとオアシスSea級グルメ全国大会（2025年9月）でグランプリを受賞した。',
      'Cross-section of the Numazu horse-mackerel-fry sandwich (schematic). A fried horse mackerel and matcha-flavored green tartar go between two pieces of bread. It won the grand prix at the 16th Minato Oasis "Sea-class" Gourmet national contest (September 2025).',
    ),
    legend: [
      [202, L('パン（上）', 'Bread (top)')],
      [204, L('グリーンタルタル（抹茶風味）', 'Green tartar (matcha-flavored)')],
      [206, L('アジフライ', 'Fried horse mackerel')],
      [208, L('パン（下）', 'Bread (bottom)')],
    ],
  },
  filters: true,
  notes: [
    {
      title: L('古い情報に注意', 'Watch out for outdated listings'),
      items: [
        L('沼津バーガーは、港八十三番地の公式ニュースによると2025年11月6日に閉店した。港のバーガーは、2026年9月11日に開店した「ANCHOR BURGER リパブリュー沼津港店」が後継にあたる。', 'Numazu Burger closed on 6 November 2025, according to the official news at Minato 83. The new burger shop there is ANCHOR BURGER Repubrew Numazu Port, which opened on 11 September 2026.'),
        L('ベアードの「沼津フィッシュマーケットタップルーム」は2025年11月に閉店した。後継の「ビールステーション沼津」は上土町にある。古い記事やリンクが残っているので、店の場所は公式サイトで確認してほしい。', 'Baird\'s "Numazu Fishmarket Taproom" closed in November 2025. Its successor, "Beer Station Numazu", is in Kamitsuchi-cho. Old articles and links still circulate, so check the location on the official site.'),
        L('桜えびは駿河湾で唯一漁が認められているが、静岡県の情報サイトでは主な水揚げ地は静岡市清水区の由比とされている。沼津名物と明記した公式の記述は見つからなかった。', 'Sakura shrimp may be fished only in Suruga Bay, but the Shizuoka prefectural site names Yui in Shizuoka City as the main landing place. We found no official text that calls it a Numazu specialty.'),
        L('西浦みかん寿太郎は12月に収穫して1〜2か月貯蔵し、2月上旬から3月中旬に出荷される。9月は生の果実の時期ではない。', 'Nishiura Mikan Jutaro is harvested in December, stored for one to two months, and shipped from early February to mid-March. September is not its season.'),
        L('9月23日（木）は秋分の日で祝日。24日（金）は祝日の翌日にあたるため、「祝日の翌日は休み」とする店や施設がある。各項目の営業日の目安はこの日付で計算している。', '23 September (Thu) is a national holiday, so 24 September (Fri) is the day after a holiday. Some places close on the day after a holiday. The opening-day hints below are calculated with these dates.'),
        L('食べログの店情報は、お店側または利用者の投稿で、誤りや古い内容を含みうる。同じ店でも公式と食べログで定休日が違う例がある（一富士丸: 公式は水曜、食べログは日曜）。', 'Tabelog shop data comes from the shops or from users and may be wrong or stale. Official pages and Tabelog can disagree on the same shop (Ichifujimaru: Wednesday on the official page, Sunday on Tabelog).'),
      ],
    },
  ],
  groups: [
    {
      id: 'port',
      title: L('沼津港の海鮮', 'Seafood at Numazu Port'),
      lead: L(
        '港八十三番地の店は公式サイトの情報、そのほかの店は食べログの掲載情報が中心。行列ができる店では「名前を書いて待つ」方式の店があると口コミにある。',
        'Shops inside Minato 83 follow the official site; the others rely on Tabelog listings. Reviews mention that some popular shops use a sign-in sheet for waiting.',
      ),
      items: [
        {
          id: 'minato83', reach: 'bus', side: 'S', sched: { maybe: true }, conf: 'ok',
          name: L('港八十三番地', 'Minato 83'), kana: 'みなとはちじゅうさんばんち',
          body: L('寿司、浜焼き、海鮮丼、バーガー、カフェ、ベーカリー、みやげ店、そして沼津港深海水族館が集まる複合施設。', 'A complex of sushi, grilled seafood, rice bowls, burgers, cafes, a bakery, souvenir shops, and the Numazu Port Deep Sea Aquarium.'),
          facts: [
            [L('行き方', 'Getting there'), L('沼津駅南口からバス約15分', 'About 15 min by bus from the station south exit')],
            [L('時間', 'Hours'), L('店舗ごとに異なる。年中無休とされるが、年に1回メンテナンス休業がある。', 'Varies by shop. Listed as open all year, with one maintenance closure a year.')],
          ],
          src: [minato83, NK('/gourmet/10079')],
        },
        {
          id: 'samasa', reach: 'bus', side: 'S', sched: { closed: [2] }, conf: 'ok',
          name: L('海鮮丼 佐政', 'Kaisendon Samasa'), kana: 'かいせんどん さまさ',
          body: L('港で競り落とした魚を使う海鮮丼の専門店。深海丼、伊豆金目鯛の湯引き丼、特上まぐろ丼、干物となめろうの丼などがメニューにある。', 'A rice-bowl specialist using fish bought at the Numazu auction. The menu includes a deep-sea bowl, blanched Izu golden-eye snapper, premium tuna, and a bowl of dried fish with namero.'),
          facts: [
            [L('場所', 'Where'), L('港八十三番地内', 'Inside Minato 83')],
            [L('時間', 'Hours'), L('10:00〜17:00（L.O. 16:00）／火曜定休', '10:00–17:00 (last order 16:00); closed Tuesdays')],
          ],
          src: [S('佐政 店舗ページ', 'Samasa (Minato 83 page)', 'https://www.minato83.com/store/samasa/')],
        },
        {
          id: 'ichifuji', reach: 'bus', side: 'S', sched: { closed: [3] }, conf: 'check',
          name: L('海天寿司 一富士丸', 'Kaiten Sushi Ichifujimaru'), kana: 'かいてんずし いちふじまる',
          body: L('駿河湾の魚を使う寿司店。桜海老と生しらすの組み合わせ、深海魚の手巻き、金目鯛の煮付けなどがメニューに載っている（季節で変わる可能性がある）。', 'A sushi shop using Suruga Bay fish. The menu lists sakura shrimp with raw shirasu, deep-sea hand rolls, and simmered golden-eye snapper (it may change with the season).'),
          facts: [
            [L('場所', 'Where'), L('港八十三番地内（68席）', 'Inside Minato 83 (68 seats)')],
            [L('時間', 'Hours'), L('11:00〜21:00（L.O. 20:30）／公式は水曜定休（食べログは日曜休と表示）', '11:00–21:00 (last order 20:30); closed Wednesdays on the official page (Tabelog shows Sundays)')],
          ],
          tb: T('22038802', '3.48', 222, '2,000～2,999', '2,000～2,999'),
          src: [S('一富士丸 店舗ページ', 'Ichifujimaru (Minato 83 page)', 'https://www.minato83.com/store/ichifuji/')],
        },
        {
          id: 'shinchan', reach: 'bus', side: 'S', sched: {}, conf: 'ok',
          name: L('浜焼き しんちゃん', 'Hamayaki Shinchan'), kana: 'はまやき しんちゃん',
          body: L('沼津港の魚介や駿河湾の深海魚を、卓上のコンロで焼く店。深海魚のおまかせ盛りや、沼津名産のアジの干物を使った干物茶漬けがある。あじフライたるたるサンドの認定店でもある。', 'A grill-it-yourself shop for Numazu Port seafood and Suruga Bay deep-sea fish. It offers a deep-sea assortment and a dried-horse-mackerel ochazuke, and is a certified seller of the horse-mackerel-fry sandwich.'),
          facts: [
            [L('場所', 'Where'), L('港八十三番地内（99席）', 'Inside Minato 83 (99 seats)')],
            [L('時間', 'Hours'), L('11:00〜22:00（L.O. 21:00）／無休', '11:00–22:00 (last order 21:00); open daily')],
          ],
          tb: T('22021988', '3.49', 287, '1,000～1,999', '3,000～3,999'),
          src: [S('しんちゃん 店舗ページ', 'Shinchan (Minato 83 page)', 'https://www.minato83.com/store/shinchan/')],
        },
        {
          id: 'shinsenkan', reach: 'bus', ll: [35.083647, 138.857391], side: 'S', sched: { nth: { dow: 2, n: [2, 4] } }, conf: 'check',
          name: L('沼津みなと新鮮館', 'Numazu Minato Shinsenkan'), kana: 'ぬまづみなとしんせんかん',
          body: L('干物や海産物の店、食堂、わさびの店などが入る市場型の商業施設。', 'A market-style building with dried-fish and seafood shops, eateries, and a wasabi shop.'),
          facts: [
            [L('時間', 'Hours'), L('市観光サイトでは9:00〜17:00。店ごとに異なり、15〜16時ごろ閉まる店もある。第2・第4火曜が休館日。', 'Listed as 9:00–17:00 on the city tourism site; it varies by shop and some close around 15:00–16:00. Closed on the 2nd and 4th Tuesdays.')],
          ],
          src: [S('新鮮館 公式', 'Shinsenkan (official)', 'https://nu-mshinsenkan.com/'), NK('/business/guide/10057')],
        },
        {
          id: 'iriichi', reach: 'bus', side: 'S', sched: { closed: [1, 2] }, conf: 'check',
          name: L('いりいち', 'Iriichi'), kana: 'いりいち',
          body: L('沼津魚市場の仲買人が営む海鮮丼の店（食べログの店舗説明）。丼は「上」「特上」「極」の3ランクで、その日の魚の種類で値段が変わる。', 'A rice-bowl shop run by a Numazu fish-market broker (per its Tabelog page). Bowls come in three ranks, and the price changes with the day\'s catch.'),
          facts: [
            [L('場所', 'Where'), L('千本港町122-10。沼津駅から2,262m（バス・タクシー）', 'Senbon-minatocho 122-10; 2,262 m from the station (bus or taxi)')],
            [L('時間', 'Hours'), L('水〜金 12:00〜15:00／土日 11:00〜16:00／月・火曜定休。11席、予約可', 'Wed–Fri 12:00–15:00; Sat, Sun 11:00–16:00; closed Mon and Tue. 11 seats, reservations accepted')],
          ],
          voice: L('魚を寝かせて熟成させてから出すこと、席数が少なく予約なしだと満席の日があることが、口コミによく出てくる。', 'Reviews often mention that the fish is aged before serving and that seats are few, so walk-ins sometimes find it full.'),
          tb: T('22033674', '3.65', 181, '4,000～4,999', null),
          src: [],
        },
        {
          id: 'zuu', reach: 'bus', side: 'S', sched: { closed: [6] }, conf: 'check',
          name: L('ずう', 'Zuu'), kana: 'ずう',
          body: L('沼津港の食堂。口コミでは「ふわふわのアジフライ」が最も多く挙がる。', 'A port eatery. In reviews, the fluffy horse-mackerel fry comes up most often.'),
          facts: [
            [L('場所', 'Where'), L('千本港町122-3。駅南口からバス約10分、「沼津港」バス停から徒歩2分', 'Senbon-minatocho 122-3; about 10 min by bus from the south exit, 2 min on foot from the Numazu Port stop')],
            [L('時間', 'Hours'), L('9:00〜12:00／土曜定休。19席、予約不可', '9:00–12:00; closed Saturdays. 19 seats, no reservations')],
          ],
          voice: L('夫婦で切り盛りしていて、注文を受けてから揚げるため提供まで時間がかかる、という記述が複数ある。営業が正午までと短いので、午前に行く計画にする。', 'Several reviews say it is run by a couple and food is fried to order, so it takes a while. It closes at noon, so go in the morning.'),
          tb: T('22009849', '3.63', 116, null, null),
          src: [],
        },
        {
          id: 'gotetsu', reach: 'bus', side: 'S', sched: {}, conf: 'check',
          name: L('海鮮丼専門 五鉃 沼津本店', 'Gotetsu Numazu (rice-bowl specialist)'), kana: 'かいせんどんせんもん ごてつ',
          body: L('釜炊きのご飯に、朝に仕入れた地魚をのせる海鮮丼の専門店。丼は「壱鉄」から「五鉄」までランク分けされ、最上位は「究極の五鉄」。', 'A rice-bowl specialist serving local fish over kettle-cooked rice. Bowls are ranked from "Ittetsu" to "Gotetsu"; the top one is "Kyukyoku no Gotetsu".'),
          facts: [
            [L('場所', 'Where'), L('千本港町121-1。駅から2,257m', 'Senbon-minatocho 121-1; 2,257 m from the station')],
            [L('時間', 'Hours'), L('11:00〜16:00（土日は16:30）／年中無休（店の案内）。28席。予約可だが繁忙期は受け付けない期間がある', '11:00–16:00 (16:30 on weekends); open all year per the shop. 28 seats; reservations accepted except in busy periods')],
          ],
          voice: L('昼前から行列ができる日があり、ウェイティングボードに名前を書いて待つ、という口コミが見られる。', 'Reviews mention lines before noon and a waiting board where you write your name.'),
          tb: T('22031946', '3.58', 507, '2,000～2,999', null),
          src: [],
        },
        {
          id: 'nishiyo', reach: 'bus', side: 'S', sched: { closed: [3, 4] }, conf: 'check',
          name: L('にし与', 'Nishiyo'), kana: 'にしよ',
          body: L('海鮮丼、アジフライ定食、魚河岸定食などを出す食堂。港の人気店のひとつで、口コミ件数が多い。', 'An eatery with rice bowls, horse-mackerel-fry sets, and a fish-market set. One of the port\'s popular shops, with many reviews.'),
          facts: [
            [L('場所', 'Where'), L('千本港町109。駅南口からバス約10分、バス停から徒歩約2分', 'Senbon-minatocho 109; about 10 min by bus from the south exit, then about 2 min on foot')],
            [L('時間', 'Hours'), L('6:00〜14:45（土曜のみ10:00開店）／水・木曜定休。30席、予約不可', '6:00–14:45 (Saturday opens at 10:00); closed Wed and Thu. 30 seats, no reservations')],
          ],
          voice: L('早朝から開くので朝食に使う人もいる。昼前は行列になり、30分以上待ったという口コミがある。待つ場所には屋根と椅子があるという記述も。', 'It opens very early, so some people use it for breakfast. Reviews report lines of 30 minutes or more near noon, with a covered waiting area and chairs.'),
          tb: T('22000754', '3.57', 983, '2,000～2,999', null),
          src: [],
        },
        {
          id: 'maruten', reach: 'bus', side: 'S', sched: { closed: [4] }, conf: 'check',
          name: L('魚河岸 丸天 みなと店', 'Uogashi Maruten (Minato branch)'), kana: 'うおがし まるてん みなとてん',
          body: L('刺身、寿司、揚げ物まで揃う大型店（114席）。名物は丼からはみ出すほどのかき揚げ丼とされ、口コミでは金目鯛の煮付けやマグロのテールステーキも挙がる。', 'A large shop (114 seats) with sashimi, sushi, and fried dishes. Its signature is a towering kakiage rice bowl; reviews also mention simmered golden-eye snapper and tuna tail steak.'),
          facts: [
            [L('場所', 'Where'), L('千本港町100-1 1F。駅から2,138m', 'Senbon-minatocho 100-1, 1F; 2,138 m from the station')],
            [L('時間', 'Hours'), L('11:00〜20:00（土日は10:00開店）／木曜定休。予約可', '11:00–20:00 (opens 10:00 on weekends); closed Thursdays. Reservations accepted')],
          ],
          voice: L('港の店では夜8時まで開いているのが珍しい。平日の昼でも混むという口コミが多い。', 'Open until 20:00, which is unusual at the port. Many reviews report crowds even on weekday lunch.'),
          tb: T('22031906', '3.49', 657, '2,000～2,999', '3,000～3,999'),
          src: [],
        },
        {
          id: 'kamome', reach: 'bus', side: 'S', sched: {}, conf: 'check',
          name: L('浜焼き かもめ丸', 'Hamayaki Kamomemaru'), kana: 'はまやき かもめまる',
          body: L('海鮮丼、網焼き、揚げ物を出す広い店（店内90席、テラス48席）。注文はタッチパネルやQRコードで、配膳をロボットが行うこともあると口コミにある。', 'A big shop (90 seats inside, 48 on the terrace) with rice bowls, grilled seafood, and fried food. Reviews say orders go through a touch panel or QR code, and a robot sometimes serves.'),
          facts: [
            [L('場所', 'Where'), L('千本港町101 1F。駅から2,218m', 'Senbon-minatocho 101, 1F; 2,218 m from the station')],
            [L('時間', 'Hours'), L('11:00〜15:00（L.O. 14:30、土日祝は10:30開店）／定休日なし。予約不可', '11:00–15:00 (last order 14:30; opens 10:30 on weekends and holidays); no regular closing day. No reservations')],
          ],
          voice: L('店が広いので、ほかの店が混む時間でも席に着きやすい、という口コミがある。', 'Reviews say the size helps you get a seat even when other shops have long waits.'),
          tb: T('22000992', '3.49', 537, '2,000～2,999', null),
          src: [],
        },
        {
          id: 'sekino', reach: 'bus', side: 'S', sched: { closed: [4] }, conf: 'check',
          name: L('せきの', 'Sekino'), kana: 'せきの',
          body: L('地アジ丼、アジフライ、刺身盛り定食などの食堂（13席）。', 'An eatery (13 seats) with local horse-mackerel bowls, fried horse mackerel, and sashimi sets.'),
          facts: [
            [L('場所', 'Where'), L('千本港町122。駅から2,270m', 'Senbon-minatocho 122; 2,270 m from the station')],
            [L('時間', 'Hours'), L('6:00〜14:00（金は8:00〜、土日は〜15:00）／木曜定休。予約不可。状況により営業時間が変わる', '6:00–14:00 (Fri from 8:00; to 15:00 on weekends); closed Thursdays. No reservations. Hours can change')],
          ],
          voice: L('アジフライはふっくらしている一方、「観光地価格」という感想もある。刺身盛りは種類が多い、という口コミ。', 'Reviews call the fried horse mackerel soft and moist, though some find it tourist-priced. The sashimi set is said to have many kinds.'),
          tb: T('22000788', '3.49', 348, '1,000～1,999', '1,000～1,999'),
          src: [],
        },
        {
          id: 'kanehachi', reach: 'bus', side: 'S', sched: { maybe: true }, conf: 'check',
          name: L('沼津かねはち', 'Numazu Kanehachi'), kana: 'ぬまづ かねはち',
          body: L('寿司と海鮮丼の店（70席）。駿河丼、かねはちまぐろ丼、海鮮ひつまぶしなどがメニューにある。', 'A sushi and rice-bowl shop (70 seats). Menu items include the Suruga bowl, the Kanehachi tuna bowl, and a seafood hitsumabushi.'),
          facts: [
            [L('場所', 'Where'), L('千本港町109 ダイノブセンター1F。駅から2,174m', 'Senbon-minatocho 109, Dainobu Center 1F; 2,174 m from the station')],
            [L('時間', 'Hours'), L('11:00〜16:00（L.O. 15:30）／不定休。土日祝は予約不可、平日のみ予約可', '11:00–16:00 (last order 15:30); irregular closing days. Reservations on weekdays only')],
          ],
          tb: T('22027646', '3.49', 333, '1,000～1,999', '2,000～2,999'),
          src: [],
        },
        {
          id: 'saito', reach: 'bus', side: 'S', sched: { closed: [4] }, conf: 'check',
          name: L('鮨庵さいとう 本店', 'Sushian Saito (main shop)'), kana: 'すしあん さいとう',
          body: L('地魚を使う寿司店（22席）。「うに入りいか鉄砲」が名物とされる。', 'A sushi shop (22 seats) using local fish. Its signature is "uni-iri ika teppo" (squid stuffed with sea urchin).'),
          facts: [
            [L('場所', 'Where'), L('春日町47-2。駅から2,141m。「沼津港」バス停から徒歩5分', 'Kasuga-cho 47-2; 2,141 m from the station; 5 min on foot from the Numazu Port stop')],
            [L('時間', 'Hours'), L('昼 11:30〜14:00（土日祝は〜15:00）、夜 17:00〜21:00／木曜と第3水曜定休。予約可', 'Lunch 11:30–14:00 (to 15:00 on weekends and holidays), dinner 17:00–21:00; closed Thursdays and the 3rd Wednesday. Reservations accepted')],
          ],
          voice: L('名物のいか鉄砲を目当てに訪れる人が多い。評価は分かれ、期待ほどではなかったという感想もある。', 'Many come for the squid dish. Opinions split; some say it did not match expectations.'),
          tb: T('22007587', '3.52', 358, '4,000～4,999', '10,000～14,999'),
          src: [],
        },
        {
          id: 'inshoku', reach: 'bus', ll: [35.0826, 138.8565], side: 'S', conf: 'ok',
          name: L('沼津港飲食店街', 'Numazu Port restaurant street'), kana: 'ぬまづこう いんしょくてんがい',
          body: L('港に並ぶ飲食店とみやげ店のエリア。市観光サイトは、駿河湾の最大水深は約2,500m、魚の種類は約1,000種と説明している。', 'The row of restaurants and souvenir shops at the port. The city tourism site says Suruga Bay reaches about 2,500 m deep and holds around 1,000 species of fish.'),
          facts: [[L('時間', 'Hours'), L('営業時間・定休日は店ごとに異なる。', 'Hours and closing days vary by shop.')]],
          src: [NK('/gourmet/10061')],
        },
        {
          id: 'senbonichi', reach: 'bus', ll: [35.0817, 138.8546], side: 'S', sched: { unknown: true }, conf: 'check',
          name: L('さかなや千本一', 'Sakanaya Senbonichi'), kana: 'さかなや せんぼんいち',
          body: L('アジ・しらす・桜えびを使った「ぬまづ三色丼」が人気メニューと、沼津観光協会が紹介している。', 'The Numazu Tourism Association presents its "Numazu three-color bowl" of horse mackerel, shirasu, and sakura shrimp as a popular dish.'),
          facts: [[L('時間', 'Hours'), L('平日11:00〜15:00（L.O. 14:30）、土日祝10:30〜15:00。不定休。', 'Weekdays 11:00–15:00 (last order 14:30); weekends and holidays 10:30–15:00. Irregular closing days.')]],
          tb: T('22000079', '3.46', 173, '2,000～2,999', null),
          src: [NT('/eat/senbonichi/')],
        },
      ],
    },
    {
      id: 'himono',
      title: L('干物', 'Dried fish (himono)'),
      lead: L('干物は沼津の水産加工を象徴する品で、おみやげにも向く。', 'Himono is the signature of Numazu\'s seafood processing and makes an easy souvenir.'),
      items: [
        {
          id: 'himono', reach: 'town', conf: 'ok',
          name: L('沼津の干物', 'Numazu himono'), kana: 'ぬまづのひもの',
          body: L('沼津市の水産業ページは、あじの干物など多様な加工品を作る全国屈指の産地だと述べる。市観光サイトは、駿河湾の魚、富士山の伏流水、低温・少雨・強い季節風という気候が背景にあると説明し、魚を塩汁に漬ける製法で味は生産者ごとに違うとしている。', 'The city\'s fisheries page calls Numazu one of Japan\'s leading producers of processed fish such as dried horse mackerel. The tourism site credits Suruga Bay fish, Mt. Fuji groundwater, and a cool, dry, windy climate, and says each producer\'s taste differs because the fish soak in brine.'),
          facts: [[L('買える場所', 'Where to buy'), L('沼津みなと新鮮館、沼津駅南口側の駅直結ビル・アントレ1階（沼津みやげの売り場）など', 'Numazu Minato Shinsenkan; the first floor of Antre, directly connected to Numazu Station on the south side')]],
          src: [CITY('/business/sangyo/suisan/index.htm'), NK('/gourmet/20015'), NT('/eat/antre/')],
        },
        {
          id: 'suginaga', reach: 'town', ll: [35.0884, 138.8498], side: 'S', sched: { closed: [2, 6] }, conf: 'check',
          name: L('杉長水産', 'Sugicho Suisan'), kana: 'すぎちょうすいさん',
          body: L('千本中町の干物店。市観光サイトに、干物の詰合せなどが載っている。', 'A dried-fish shop in Senbon-nakamachi. The city tourism site lists assortment sets.'),
          facts: [[L('時間', 'Hours'), L('8:30〜16:30／火曜・土曜・祝日前日が休み（掲載時期は不明）', '8:30–16:30; closed Tuesdays, Saturdays, and the day before a holiday (listing date unknown)')]],
          src: [NK('/gourmet/20015')],
        },
      ],
    },
    {
      id: 'brand',
      title: L('地元ブランドの食材', 'Local brand ingredients'),
      lead: L('公式サイトで確認できる沼津の食材。会期の9月に、すぐ食べられるものばかりではない。', 'Local ingredients confirmed on official pages. Not all are available in late September.'),
      items: [
        {
          id: 'mikan', reach: 'bus', conf: 'ok',
          name: L('西浦みかん寿太郎', 'Nishiura Mikan Jutaro'), kana: 'にしうらみかん じゅたろう',
          body: L('農林水産省の地理的表示（GI）に登録されたみかん（登録第103号、2020年11月18日）。産地は沼津市の三浦地区（静浦・内浦・西浦）。青島温州より小ぶりで皮がやや薄く、糖度と酸度が高いとされる。沼津みかんを使うクラフトビール「内浦セゾン」もある。', 'A mandarin registered under the Geographical Indication system (No. 103, 18 November 2020) by the Ministry of Agriculture. It is grown in the Miura district of Numazu (Shizuura, Uchiura, Nishiura). It is smaller than Aoshima unshu, with slightly thinner skin and higher sugar and acid. Numazu mandarins also go into the craft beer "Uchiura Saison".'),
          facts: [[L('旬', 'Season'), L('12月に収穫、1〜2か月貯蔵、2月上旬〜3月中旬に出荷。9月は生果の時期ではない。', 'Harvested in December, stored one to two months, shipped early February to mid-March. Not in season in September.')]],
          src: [S('農林水産省 GI登録', 'MAFF GI register', 'https://www.maff.go.jp/j/shokusan/gi_act/register/0103/index.html'), NK('/gourmet/20018')],
        },
        {
          id: 'ashitaka', reach: 'town', conf: 'ok',
          name: L('あしたか牛', 'Ashitaka beef'), kana: 'あしたかぎゅう',
          body: L('愛鷹山麓で育てられるブランド牛。静岡県の食の情報サイトによると、沼津市の生産者が約120頭を育てている。駅で買える入口は、桃中軒の駅弁「富嶽あしたか牛すき弁当」。', 'A brand beef raised on the foot of Mt. Ashitaka. According to a Shizuoka prefectural food site, Numazu producers raise about 120 head. The easiest way to try it is Tochuken\'s station bento "Fugaku Ashitaka-beef sukiyaki bento".'),
          facts: [[L('価格', 'Price'), L('弁当は1,500円（桃中軒の公式駅弁一覧、令和8年2月19日改定）', 'Bento: 1,500 yen (Tochuken official list; prices revised 19 February 2026)')]],
          src: [S('しずおか食の情報センター', 'Shizuoka food information center', 'https://fujinokuni.shokunomiyako-shizuoka.pref.shizuoka.jp/culture/article/2742'), S('桃中軒 駅弁', 'Tochuken ekiben', 'https://www.tochuken.co.jp/ekiben01.html')],
        },
        {
          id: 'yumeaji', reach: 'bus', ll: [35.0443, 138.8929], sched: { closed: [3, 4] }, conf: 'check',
          name: L('夢あじと、いけすや', 'Yume-aji and Ikesuya'), kana: 'ゆめあじ／いけすや',
          body: L('夢あじは、カイワリとマアジを掛け合わせた養殖魚で、内浦・西浦で育てられている。2026年5月に本格出荷の試食会が内浦漁協直営の「いけすや」で開かれた。いけすやは、養殖マアジの活あじ丼などを出す食堂。', 'Yume-aji is a farmed fish crossed from kaiwari and horse mackerel, raised in Uchiura and Nishiura. A tasting for full-scale shipping was held in May 2026 at "Ikesuya", the Uchiura fishing cooperative\'s own restaurant, which serves live-caught farmed horse mackerel bowls.'),
          facts: [
            [L('食堂', 'Restaurant'), L('11:00〜14:30（L.O.）／水・木曜定休（県サイトの記載。要確認）', '11:00–14:30 (last order); closed Wed and Thu (per the prefectural site; check)')],
            [L('注意', 'Note'), L('夢あじを9月に食べられるかは、公式の情報からは分からない。駅からはバスで行く。', 'Whether yume-aji is served in September is not stated. It is a bus trip from the station.')],
          ],
          src: [CITY('/shisei/office/ichiran/sangyo/suisan/yumeaji.htm', '沼津市 夢あじ', 'Numazu City: Yume-aji'), S('魚ッチングしずおか（静岡県）', 'Shizuoka Prefecture fish guide', 'https://www.pref.shizuoka.jp/sangyoshigoto/suisan/suisangyo/uocching/1003397/1043925/1070331.html')],
        },
      ],
    },
    {
      id: 'local',
      title: L('ご当地メニューと駅弁', 'Local dishes and station bento'),
      lead: L('駅で買える、港で食べる、どちらも短い時間で試せるものを選んだ。', 'These can be tried in a short time, either at the station or at the port.'),
      items: [
        {
          id: 'tarutaru', reach: 'walk', conf: 'ok',
          name: L('沼津あじフライたるたるサンド', 'Numazu aji-fry tartar sandwich'), kana: 'ぬまづ あじふらい たるたるさんど',
          body: L('アジフライを抹茶風味のグリーンタルタルでパンに挟む、新しいご当地グルメ。2025年9月のみなとオアシスSea級グルメ全国大会でグランプリを受賞した。市が認定店のマップを公開している。', 'A new local dish: a fried horse mackerel and matcha-flavored green tartar in bread. It won the grand prix at the Minato Oasis Sea-class Gourmet contest in September 2025. The city publishes a map of certified sellers.'),
          facts: [
            [L('認定店の例', 'Certified sellers'), L('桃中軒の沼津駅改札売店（850円）、港食堂（新鮮館内）、浜焼きしんちゃん、マスターズブリューイング 2階のビアパブ など', 'Tochuken\'s station gate kiosk (850 yen), Minato Shokudo (in Shinsenkan), Hamayaki Shinchan, the Masters Brewing second-floor beer pub, and others')],
            [L('注意', 'Note'), L('最新の認定店は、市のページのマップで確認すること。', 'Check the city\'s map for the current list of certified sellers.')],
          ],
          src: [CITY('/shisei/office/ichiran/sangyo/suisan/ajiatru_map.htm', '沼津市 認定店マップ', 'Numazu City: certified seller map'), S('桃中軒 駅弁', 'Tochuken ekiben', 'https://www.tochuken.co.jp/ekiben01.html')],
        },
        {
          id: 'ekiben', reach: 'walk', side: 'S', conf: 'check', sched: {},
          name: L('桃中軒の駅弁', 'Tochuken station bento'), kana: 'とうちゅうけんのえきべん',
          body: L('沼津の駅弁の老舗。港あじ鮨（伊豆天城産のわさびを使う）が1,180円。沼津あじたるサンドは850円、富嶽あしたか牛すき弁当は1,500円。', 'The long-established Numazu station bento maker. Minato Aji Sushi (with Izu-Amagi wasabi) is 1,180 yen, the aji tartar sandwich 850 yen, and the Ashitaka-beef sukiyaki bento 1,500 yen.'),
          facts: [
            [L('売店', 'Kiosk'), L('沼津駅南口の改札付近。通常営業は10:00〜13:30／14:30〜17:30。取扱品は要確認。', 'Near the south gate. Normal hours 10:00–13:30 and 14:30–17:30. Check which items are stocked.')],
          ],
          src: [S('桃中軒 駅弁', 'Tochuken ekiben', 'https://www.tochuken.co.jp/ekiben01.html'), NK('/gourmet/20004')],
        },
        {
          id: 'anchor', reach: 'bus', ll: [35.083972, 138.857974], side: 'S', sched: { closed: [2] }, conf: 'ok',
          name: L('ANCHOR BURGER リパブリュー沼津港店', 'ANCHOR BURGER Repubrew Numazu Port'), kana: 'アンカーバーガー',
          body: L('2026年9月11日に港八十三番地で開店した、クラフトビール醸造所Repubrewの3店舗目。沼津港で水揚げされた深海魚を使う「深海魚ディルタルタルバーガー」などを出し、自社醸造ビールを4種類置く。', 'The third Repubrew location, opened at Minato 83 on 11 September 2026. It serves burgers such as a deep-sea-fish dill tartar burger using fish landed at Numazu Port, plus four of its own beers on tap.'),
          facts: [[L('時間', 'Hours'), L('平日・日・祝 10:00〜18:00（L.O. 17:30）／金・土 10:00〜20:00（L.O. 19:30）／火曜定休', 'Weekdays, Sun, holidays 10:00–18:00 (last order 17:30); Fri and Sat 10:00–20:00 (last order 19:30); closed Tuesdays')]],
          src: [S('港八十三番地 店舗ページ', 'Minato 83 shop page', 'https://www.minato83.com/store/anchor-burger/'), S('Repubrew 公式', 'Repubrew (official)', 'https://www.repubrew.com/f/restraunt')],
        },
      ],
    },
    {
      id: 'souvenir',
      title: L('おみやげと甘いもの', 'Souvenirs and sweets'),
      lead: L('帰りの電車の前に寄れる駅直結の施設から、市街地の菓子店まで。日曜に休む店が多い。', 'From the station building to confectioners in town. Many are closed on Sundays.'),
      items: [
        {
          id: 'antre', reach: 'walk', ll: [35.1005, 138.8606], conf: 'ok', sched: {},
          name: L('沼津駅ビル アントレ', 'Antre (station building)'), kana: 'ぬまづえきびる あんとれ',
          body: L('JR沼津駅南口側の駅直結ビル。1階は干物やお茶などの沼津みやげ、弁当、総菜。2階に沼津観光案内所があり、手ぶら観光サービス（1個700円、10:00〜17:30、当日限り）で荷物を預けられる。', 'A shopping building connected directly to JR Numazu Station on the south side. The first floor sells Numazu souvenirs such as dried fish and tea, bento, and deli items. The Numazu tourist information office is on the second floor and offers a hands-free service to store luggage (700 yen per item, 10:00–17:30, same day only).'),
          facts: [[L('時間', 'Hours'), L('1階 9:00〜20:00、2階 10:00〜20:00。観光案内所は10:00〜18:00（TEL 055-964-1300）', '1F 9:00–20:00, 2F 10:00–20:00. Tourist information 10:00–18:00 (TEL +81-55-964-1300)')]],
          src: [S('アントレ 公式', 'Antre (official)', 'http://www.parche.co.jp/antre/'), S('アントレ アクセス（2026-12-14確認）', 'Antre access (checked 14 December 2026)', 'https://www.parche.co.jp/antre/access/'), NT('/eat/antre/')],
        },
        {
          id: 'hosaka', reach: 'walk', ll: [35.0997, 138.8616], side: 'S', sched: { closed: [0, 3], maybe: true }, conf: 'check',
          name: L('ほさかの栗せん', 'Hosaka no Kurisen'), kana: 'ほさかのくりせん',
          body: L('白いんげん豆（手亡豆）を原料にした栗せん。発売から80年と紹介され、箱入り14枚入が630円。戸田塩の羊かんやあめもある（大手町5-2-9）。', 'A sweet made from white kidney beans (tebo), billed as 80 years old. A box of 14 is 630 yen. The shop also sells Heda-salt yokan and candy (Otemachi 5-2-9).'),
          facts: [[L('時間', 'Hours'), L('8:00〜17:00／日曜・祝日・水曜（不定休）が休み', '8:00–17:00; closed Sundays, holidays, and Wednesdays (irregular)')]],
          src: [NK('/gourmet/20033')],
        },
        {
          id: 'fukuya', reach: 'town', ll: [35.0946, 138.8583], sched: { closed: [0, 1] }, conf: 'check',
          name: L('冨久屋 イタリアンロール', 'Fukuya Italian Roll'), kana: 'ふくや いたりあんろーる',
          body: L('カステラ、シュー皮、生クリームの三層を巻いた、店オリジナルのロールケーキ（1,280円、御幸町17-17）。', 'The shop\'s original roll cake of sponge, choux pastry, and fresh cream in three layers (1,280 yen, Miyuki-cho 17-17).'),
          facts: [[L('時間', 'Hours'), L('月〜金 10:00〜18:00、土 10:00〜17:30／日曜・月曜定休（不定休）', 'Mon–Fri 10:00–18:00, Sat 10:00–17:30; closed Sundays and Mondays (irregular)')]],
          src: [NK('/gourmet/20042')],
        },
        {
          id: 'genji', reach: 'town', sched: { closed: [1] }, conf: 'check',
          name: L('源氏双柿（きせ川 光来堂）', 'Genji Futagaki (Kiseikawa Koraido)'), kana: 'げんじふたつがき',
          body: L('昭和8年創業の菓子店の代表銘菓で、1個130円。全国菓子大博覧会で金賞を受けた菓子とされる。', 'The signature sweet of a confectioner founded in 1933, 130 yen each. Said to have won a gold medal at the national confectionery exposition.'),
          facts: [[L('時間', 'Hours'), L('9:00〜18:00／月曜定休', '9:00–18:00; closed Mondays')]],
          src: [NK('/gourmet/20037')],
        },
        {
          id: 'noppo', reach: 'town', sched: { unknown: true }, conf: 'check',
          name: L('のっぽパン（バンデロール）', 'Noppo Pan (Bandelole)'), kana: 'のっぽぱん',
          body: L('1978年に発売された、長さ34cmのミルククリーム入りの菓子パン。本社工場の直売市は、毎月第1・第3日曜の9:30〜13:00。', 'A 34 cm milk-cream sweet bun, on sale since 1978. The head-office factory holds a direct-sales market on the 1st and 3rd Sundays, 9:30–13:00.'),
          facts: [
            [L('2027年9月', 'September 2027'), L('第1・第3日曜は5日と19日で、会期の日曜（26日）は第4日曜のため、直売市は開かれない。', 'The 1st and 3rd Sundays are 5 and 19 September, so there is no market on conference-weekend Sunday (the 26th is the 4th Sunday).')],
            [L('注意', 'Note'), L('駅の売店での取り扱いは、市観光サイトの2020年4月時点の記載のみ。要確認。', 'Station kiosk sales appear only in a city tourism listing from April 2020. Check.')],
          ],
          src: [NK('/gourmet/20039')],
        },
      ],
    },
  ],
};
