// 「行き方」ページ: 経路、駅と会場、市内の移動、天気、防災、連絡先
// 取得日は原則 2026-12-13。アントレの南口側の位置は 2026-12-14 に公式地図で再確認。
// 時刻・運賃・営業時間は変わるので、公式で確認する前提で書く。
import { L } from '../lib.mjs';
import { NK, NT, CITY, S, PV } from './src.mjs';
import { eat } from './eat.mjs';

const TOKAI = (p, ja, en) => S(ja, en, `https://www.tokaibus.jp${p}`);
const JR = (p, ja, en) => S(ja, en, `https://railway.jr-central.co.jp${p}`);

export const access = {
  title: L('行き方', 'Access'),
  h1: L('東京から約70分、駅の北口から徒歩3分', 'About 70 minutes from Tokyo, 3 minutes on foot from the north exit'),
  lead: L(
    '会場の公式サイトは、東京から沼津まで約70分と案内している。新幹線こだまで三島まで行き、東海道線に乗り換えて沼津へ。駅の北口を出てすぐが会場だが、駅の南口とは改札の外でつながっていない。ここは、迷わないための章だ。',
    'The venue\'s official site says it takes about 70 minutes from Tokyo to Numazu: a Kodama shinkansen to Mishima, then the Tokaido Line to Numazu. The venue is right outside the north exit, but the north and south exits are not connected outside the ticket gates. This sheet is meant to keep you from getting lost.',
  ),
  sections: [
    {
      id: 'route',
      title: L('東京から会場まで', 'From Tokyo to the venue'),
      lead: L('所要時間は会場公式の目安。実際のダイヤ・本数・運賃は、JR東海の乗換案内で確認する。', 'Times are the venue\'s own guidance. Check actual timetables and fares with JR Central.'),
      blocks: [
        {
          type: 'split',
          wide: true,
          left: [
            {
              type: 'flow',
              no: 5,
              steps: [
                { t: L('東京駅', 'Tokyo Station'), s: L('新幹線こだま 約55分', 'Kodama shinkansen, about 55 min'), end: true },
                { t: L('三島駅で降りる', 'Get off at Mishima'), s: L('JR東海道線に乗り換え 約6分', 'Change to the JR Tokaido Line, about 6 min') },
                { t: L('沼津駅の北口を出る', 'Leave Numazu Station by the north exit'), s: L('南口ではない', 'Not the south exit') },
                { t: L('プラサ ヴェルデ', 'Plaza Verde'), s: L('徒歩約3分', 'About a 3-minute walk'), end: true, subject: true },
              ],
            },
          ],
          right: [
            {
              type: 'note',
              title: L('新幹線の停車', 'Which shinkansen stop'),
              items: [
                L('「のぞみ」は三島に停まらない。「ひかり」は一部だけで、「こだま」は停まる（JR東海ツアーズの停車駅表）。', 'Nozomi does not stop at Mishima, Hikari only partly, and Kodama does (JR Central Tours stop table).'),
                L('荷物が多いときは、熱海で新幹線から在来線に乗り換える方法も会場公式が案内している。', 'With heavy luggage, the venue also describes changing at Atami from the shinkansen to a local line.'),
              ],
              src: [PV('/access/', 'プラサ ヴェルデ アクセス', 'Plaza Verde access'), S('JR東海ツアーズ 新幹線の停車駅', 'JR Central Tours: shinkansen stops', 'https://travel.jr-central.co.jp/plan/tokushu/shinkansen/station/')],
            },
          ],
        },
        {
          type: 'table',
          text: true,
          caption: L('出発地ごとの目安', 'Rough guide by origin'),
          head: [L('出発地', 'From'), L('経路', 'Route'), L('所要の目安', 'Time')],
          rows: [
            [L('東京', 'Tokyo'), L('こだまで三島、東海道線で沼津', 'Kodama to Mishima, Tokaido Line to Numazu'), L('約70分', 'about 70 min')],
            [L('名古屋', 'Nagoya'), L('ひかりで三島、東海道線で沼津', 'Hikari to Mishima, Tokaido Line to Numazu'), L('約85分', 'about 85 min')],
            [L('大阪', 'Osaka'), L('公式の所要時間は確認できなかった。「のぞみ」は三島に停まらないため、乗り換えが必要なことがある。', 'No official time found. Nozomi skips Mishima, so a change may be needed.'), L('要確認', 'check')],
            [L('羽田空港', 'Haneda Airport'), L('京急で品川、新幹線で三島、JRで沼津（ホテル公式の案内では、品川まで約20分、三島まで約50分、沼津まで約6分）。または「三島羽田シャトル」（三島駅発着・要予約・約2〜3時間・大人2,600円。沼津駅には停まらず、PASMO・Suicaは使えない）', 'Keikyu to Shinagawa, shinkansen to Mishima, JR to Numazu (the hotel\'s guide gives about 20, 50, and 6 minutes). Or the "Mishima Haneda Shuttle" (to and from Mishima Station, reservation required, about 2–3 hours, 2,600 yen for adults; it does not stop at Numazu and PASMO and Suica cannot be used)'), L('鉄道は約80分＋乗り換え', 'about 80 min by rail, plus changes')],
            [L('新宿', 'Shinjuku'), L('「三島エクスプレス」（東海バス）でバスタ新宿から三島駅へ、JRで沼津。最速110分で、道路状況で遅れる。大人は平日2,500円、土休日2,700円（予約割引あり）。富士急シティバスの沼津行きは土休日のみで、24日（金）は運行なしの記載がある。', '"Mishima Express" (Tokai Bus) from Busta Shinjuku to Mishima Station, then JR to Numazu. Fastest 110 minutes, longer in traffic. Adults 2,500 yen on weekdays and 2,700 yen on weekends and holidays (reservation discounts available). Fujikyu City Bus runs to Numazu only on weekends and holidays, and the 24th (Fri) is listed as no service.'), L('約2時間＋JR 6分', 'about 2 h plus 6 min by JR')],
            [L('成田空港', 'Narita Airport'), L('公式の経路・所要時間は確認できなかった。', 'No official route or time found.'), L('要確認', 'check')],
            [L('富士山静岡空港', 'Mt. Fuji Shizuoka Airport'), L('沼津・三島への直通バスはなく、静岡駅へ出てJRに乗り継ぐ形になる（公式の所要時間は未確認）。', 'There is no direct bus to Numazu or Mishima; you go to Shizuoka Station and change to JR (no official time found).'), L('要確認', 'check')],
            [L('車', 'By car'), L('東名沼津ICから約15分、新東名長泉沼津ICから約25分（会場公式）。', 'About 15 minutes from the Tomei Numazu IC and about 25 minutes from the Shin-Tomei Nagaizumi-Numazu IC (venue official).'), L('約15〜25分（IC から）', '15–25 min from the IC')],
          ],
          src: [PV('/access/', 'プラサ ヴェルデ アクセス', 'Plaza Verde access'), S('東海バス 三島羽田シャトル', 'Tokai Bus: Mishima Haneda Shuttle', 'https://www.tokaibus.jp/kousoku/mishima_haneda.html'), S('東海バス 三島エクスプレス', 'Tokai Bus: Mishima Express', 'https://www.tokaibus.jp/kousoku/mishima_express.html'), CITY('/kurashi/access/bus/teikiken_kosoku/hwbus.htm', '沼津市 富士急シティバス', 'Numazu City: Fujikyu City Bus'), S('ダイワロイネットホテルぬまづ', 'Daiwa Roynet Hotel Numazu', 'https://www.daiwaroynet.jp/numazu/'), S('富士山静岡空港 バス・電車', 'Mt. Fuji Shizuoka Airport: bus and train', 'https://www.mtfuji-shizuokaairport.jp/access/bus-train/')],
        },
      ],
    },
    {
      id: 'station',
      title: L('沼津駅の北口と南口', 'Numazu Station: north and south exits'),
      lead: L('駅は東海道本線と御殿場線が乗り入れ、住所は大手町1-1-1。', 'The station is served by the Tokaido Main Line and the Gotemba Line; its address is Otemachi 1-1-1.'),
      images: [
        {
          src: 'assets/img/numazu-north-exit-sign.jpg', width: 1800, height: 1350,
          alt: L('「沼津駅」「北口 North Side」の看板と、その下にあるキャラクターの壁面装飾。', 'The Numazu Station and North Side signs above a wall display of illustrated characters.'),
          caption: L('沼津駅北口の駅名看板と壁面装飾（2026年10月11日撮影）', 'Station signs and wall display at the north exit, photographed on 11 October 2026.'),
        },
        {
          src: 'assets/img/numazu-north-exit-entrance.jpg', width: 1800, height: 1350,
          alt: L('沼津駅北口の入口と、その横に続く屋根付きの歩道。', 'The entrance to Numazu Station on the north side, beside a covered walkway.'),
          caption: L('沼津駅北口の入口（2026年11月14日撮影）', 'Numazu Station north entrance, photographed on 14 November 2026.'),
        },
        {
          src: 'assets/img/numazu-north-exit-square.jpg', width: 1800, height: 1350,
          alt: L('沼津駅北口の駅前広場。白い屋根のある歩道、バス、周辺の建物が見える。', 'The square outside Numazu Station north exit, with white walkway canopies, a bus, and surrounding buildings.'),
          caption: L('北口を出た先の駅前広場（2026年11月14日撮影）', 'The square outside the north exit, photographed on 14 November 2026.'),
        },
      ],
      blocks: [
        eat.notes[0],
        {
          type: 'split',
          left: [
            {
              type: 'contacts',
              title: L('北口側', 'North side'),
              rows: [
                { k: L('プラサ ヴェルデ（会場）', 'Plaza Verde (venue)'), v: L('徒歩約3分。', 'About a 3-minute walk.') },
                { k: L('コインロッカー', 'Coin lockers'), v: L('会場のキラメッセ1階（施設利用者向け）。', 'On the 1st floor of Kirameisse at the venue (for facility users).') },
              ],
              src: [PV('/visitor/facility_guide/', 'プラサ ヴェルデ フロアガイド', 'Plaza Verde floor guide')],
            },
          ],
          right: [
            {
              type: 'contacts',
              title: L('南口側', 'South side'),
              rows: [
                { k: L('アントレ（駅ビル）', 'Antre (station building)'), v: L('JR沼津駅南口側の駅直結ビル。1階9:00〜20:00、2階10:00〜20:00。', 'Directly connected to JR Numazu Station on the south side. 1st floor 9:00–20:00, 2nd floor 10:00–20:00.') },
                { k: L('沼津観光案内所', 'Numazu Tourist Information'), v: L('アントレ2階。10:00〜18:00、TEL 055-964-1300。定休日は公式に記載なし。', 'Antre 2nd floor. 10:00–18:00, +81-55-964-1300. No closing day is stated officially.') },
                { k: L('手ぶら観光サービス', 'Hands-free luggage service'), v: L('アントレ2階の沼津観光案内所で受付。1個700円、預かりは10:00〜17:30、当日限り。縦・横・高さの合計200 cm以内。貴重品・精密機器・壊れ物は不可。', 'At Numazu Tourist Information on Antre\'s 2nd floor. 700 yen per item, accepted 10:00–17:30, same-day only. Length plus width plus height up to 200 cm. No valuables, precision devices, or fragile items.') },
                { k: L('コインロッカー', 'Coin lockers'), v: L('アントレ1階の東側生鮮入口の外。', 'Outside the east fresh-food entrance on Antre\'s 1st floor.') },
                { k: L('バスターミナル', 'Bus terminal'), v: L('東海バス・伊豆箱根バス・富士急シティバスが使う。市は発車案内のデジタルサイネージを設置している（英語表示あり）。スマホ版は numazu-station-signage.web.app', 'Used by Tokai Bus, Izuhakone Bus, and Fujikyu City Bus. The city runs digital departure signage with English display; the smartphone version is at numazu-station-signage.web.app') },
                { k: L('仲見世商店街', 'Nakamise shopping street'), v: L('商店街の公式サイトでは、南口から徒歩2分。南北約250 mの全蓋アーケード。', 'The street\'s own site says 2 minutes from the south exit: a roofed arcade about 250 m long, north to south.') },
                { k: L('南口のきっぷうりばほか', 'South-exit ticket office'), v: L('きっぷうりばは南口、5:50〜22:00。サポートつき指定席券売機は南北両口、6:00〜22:30。', 'The ticket office is at the south exit, 5:50–22:00. Assisted reserved-seat machines at both exits, 6:00–22:30.') },
                { k: L('エレベーター', 'Elevators'), v: L('1・2番線（下り）、3・4番線（上り）、3・5・6番線（御殿場線・上り）にある。', 'On platforms 1 and 2 (down), 3 and 4 (up), and 3, 5, and 6 (Gotemba Line, up).') },
              ],
              src: [S('アントレ（パルシェ）', 'Antre (Parche)', 'https://www.parche.co.jp/antre/'), S('アントレ アクセス（2026-12-14確認）', 'Antre access (checked 14 December 2026)', 'https://www.parche.co.jp/antre/access/'), S('アントレ 観光案内所', 'Antre: tourist information', 'https://www.parche.co.jp/antre/tenants/34'), S('アントレ インフォメーション', 'Antre: information', 'https://www.parche.co.jp/antre/information/'), S('沼津市 バスターミナル', 'Numazu City: bus terminal', 'https://www.city.numazu.shizuoka.jp/kurashi/access/bus/shinai/terminal.htm'), S('沼津仲見世商店街', 'Numazu Nakamise shopping street', 'https://www.numazu-nakamise.jp/'), JR('/station-guide/shizuoka/numazu/index.html', 'JR東海 沼津駅', 'JR Central: Numazu Station'), JR('/station-guide/shizuoka/numazu/barrier-free.html', 'JR東海 沼津駅 バリアフリー', 'JR Central: Numazu Station accessibility')],
            },
          ],
        },
      ],
    },
    {
      id: 'venue',
      title: L('プラサ ヴェルデ（会場）', 'Plaza Verde (the venue)'),
      lead: L('正式名称は「ふじのくに千本松フォーラム」。会議場施設の「コンベンションぬまづ」（県）と、展示イベント施設の「キラメッセぬまづ」（市）でできている。', 'Its formal name is "Fujinokuni Senbon-matsu Forum", made up of the conference facility Convention Numazu (prefecture) and the exhibition facility Kirameisse Numazu (city).'),
      images: [
        {
          src: 'assets/img/plaza-verde-entrance.jpg', width: 1800, height: 1350,
          alt: L('ガラス張りの建物の入口。自動ドアの上に「Plaza Verde」と書かれた看板がある。', 'A glass-fronted building with a “Plaza Verde” sign above the sliding entrance doors.'),
          caption: L('プラサ ヴェルデの入口（2026年11月14日撮影）', 'Entrance to Plaza Verde, photographed on 14 November 2026.'),
        },
        {
          src: 'assets/img/plaza-verde-streetside.jpg', width: 1800, height: 1350,
          alt: L('歩道沿いに「コンベンションぬまづ」の縦看板が立ち、白い外壁に沿ってつる植物が並ぶ。', 'A vertical “Convention Numazu” sign beside the sidewalk, with rows of climbing plants against the white facade.'),
          caption: L('通りから見た会議棟「コンベンションぬまづ」', 'Street view of Convention Numazu, the conference building.'),
        },
      ],
      blocks: [
        {
          type: 'contacts',
          rows: [
            { k: L('住所・連絡先', 'Address and contact'), v: L('〒410-0801 沼津市大手町1-1-4。TEL 055-920-4100。info@plazaverde.jp', '1-1-4 Otemachi, Numazu 410-0801. +81-55-920-4100. info@plazaverde.jp') },
            { k: L('館内', 'Inside'), v: L('館内禁煙（会議場施設に喫煙室が1か所）。身体障害者補助犬を除き、ペットは不可。共用部に無料Wi-Fi、会議室にはLANコンセントがある。', 'No smoking inside (one smoking room in the conference facility). No pets except assistance dogs. Free Wi-Fi in common areas and LAN outlets in meeting rooms.') },
            { k: L('飲食', 'Food and drink'), v: L('静岡屋台（会議場施設1階）とCafé Verde（同2階）。詳しくは「駅周辺で食べる」の章。', 'Shizuoka Yatai (1st floor of the conference facility) and Café Verde (2nd floor). See the Eat sheet.') },
            { k: L('屋上庭園', 'Rooftop garden'), v: L('会議場施設の5階。4〜9月は9:00〜17:00（フロアガイド）。', 'On the 5th floor of the conference facility. 9:00–17:00 from April to September (floor guide).') },
            { k: L('コインロッカー', 'Coin lockers'), v: L('展示イベント施設（キラメッセ）1階。施設利用者向け。', 'On the 1st floor of the exhibition facility (Kirameisse), for facility users.') },
            { k: L('コピー機', 'Copier'), v: L('会議場施設1階と展示イベント施設1階。USBメモリで、PDF・JPEG・TIFFを印刷できる。', 'On the 1st floor of each building. Prints PDF, JPEG, and TIFF from a USB drive.') },
            { k: L('貸出サービス', 'Shared services'), v: L('ハレノヒサイクル（電動アシスト自転車、有料、専用アプリと会員登録が必要）、タイムズカー（カーシェア、有料、要会員登録）、PowerNow（モバイルバッテリー、有料、専用アプリと会員登録が必要）。', 'Harenohi Cycle (e-assist bikes, paid, app and membership needed), Times Car (car sharing, paid, membership needed), and PowerNow (mobile batteries, paid, app and membership needed).') },
            { k: L('駐車場', 'Parking'), v: L('ナンバー認識式のチケットレス駐車場。事前精算機で、車のナンバー4桁を入力して精算する。料金は会場の駐車場ページで確認する。', 'A ticketless license-plate parking lot. Pay at an advance-payment machine by entering four digits of the plate. Check fees on the venue\'s parking page.') },
            { k: L('駐輪場', 'Bicycle parking'), v: L('会場のFAQは「東駐車場の隣に駐輪場がある」と案内する一方、沼津市の観光ポータルのQ&Aは「キラメッセには駐輪場がなく、北口第2駐輪場を利用」と案内していて、食い違っている。', 'The venue FAQ says there is bike parking next to the east car park, while the city tourism portal says Kirameisse has none and you should use the North Exit No. 2 bike park. The two disagree.') },
            { k: L('ホテル', 'Hotel'), v: L('会場に直結のダイワロイネットホテルぬまづ（150室）。ほかに駅周辺のホテルが、会場公式の宿泊ページに電話番号と徒歩分数つきで載っている。特定の宿はここでは勧めない。', 'The Daiwa Roynet Hotel Numazu (150 rooms) is directly connected. The venue\'s lodging page also lists hotels around the station with phone numbers and walking times. We do not recommend a particular hotel.') },
          ],
          src: [PV('/access/', 'プラサ ヴェルデ アクセス', 'Plaza Verde access'), PV('/faq/', 'プラサ ヴェルデ FAQ', 'Plaza Verde FAQ'), PV('/visitor/facility_guide/', 'プラサ ヴェルデ フロアガイド', 'Plaza Verde floor guide'), PV('/visitor/hotel/', 'プラサ ヴェルデ 宿泊', 'Plaza Verde lodging'), NK('/qa')],
        },
      ],
    },
    {
      id: 'move',
      title: L('市内の移動', 'Getting around the city'),
      lead: L('路線バスは南口のバスターミナルから出る。運賃と本数は公式の検索画面で確認する。', 'Local buses leave from the south-exit terminal. Check fares and frequencies on the official search pages.'),
      blocks: [
        {
          type: 'table',
          text: true,
          caption: L('東海バスの沼津駅のりば（公式「主なバスのりば」）', 'Tokai Bus stands at Numazu Station (official "main bus stands")'),
          head: [L('のりば', 'Stand'), L('主な行き先', 'Main destinations')],
          rows: [
            ['1', L('沼津港／明電舎', 'Numazu Port / Meidensha')],
            ['2', L('我入道／木の宮／下香貫／東桃郷／外原', 'Ganyudo / Kinomiya / Shimo-Kanuki / Higashi-Tokyo / Tonohara')],
            ['3', L('マリンパーク・三津・シーパラダイス・木負／江梨／戸田', 'Marine Park, Mito, Sea Paradise, Kioi / Eri / Heda')],
            ['4', L('沼津商業高校・大平車庫／大平', 'Numazu Commercial HS, Ohira depot / Ohira')],
            ['5', L('三島駅（下石田・八幡経由）／静岡医療センター', 'Mishima Station (via Shimo-Ishida and Hachiman) / Shizuoka Medical Center')],
          ],
          note: L('沼津港へは、東海バスN45（1番のりば発）で約10分。伊豆・三津シーパラダイスへは、N21・22・24・25（3番のりば発）で約35分。伊豆箱根バスにも沼津港線があるが、のりばは確認できていない。', 'To Numazu Port: Tokai Bus N45 from stand 1, about 10 minutes. To Izu-Mito Sea Paradise: N21, 22, 24, or 25 from stand 3, about 35 minutes. Izuhakone Bus also runs to the port, but we could not confirm its stand.'),
          src: [TOKAI('/rosen/bus_stop.html', '東海バス 主なバスのりば', 'Tokai Bus: main bus stands'), TOKAI('/rosen/sightseeing_tokaibus.html', '東海バス 観光路線', 'Tokai Bus: sightseeing routes'), S('伊豆箱根バス 沼津港線', 'Izuhakone Bus: Numazu Port line', 'https://www.izuhakone.co.jp/bus/bus-info/info_20260401_numazuko.html')],
        },
        {
          type: 'contacts',
          rows: [
            { k: L('ICカード', 'IC cards'), v: L('東海バス（高速・定期観光を除く）は、Suica、PASMO、TOICA、ICOCAなどの全国相互利用カードが使える（現金でのチャージは1,000円札のみ）。伊豆箱根バスも主要なICカードに対応する。', 'Tokai Bus (excluding express and sightseeing routes) accepts nationwide cards such as Suica, PASMO, TOICA, and ICOCA (cash top-ups with 1,000-yen notes only). Izuhakone Bus also takes the major IC cards.') },
            { k: L('シェアサイクル', 'Shared bikes'), v: L('ハレノヒサイクルは15分120円、12時間2,500円。ポートは会場、駅北口駐輪場、大手町自転車駐輪場、ららぽーと沼津、沼津港（新鮮館前）、御用邸、淡島マリンパーク、市役所など。', 'Harenohi Cycle costs 120 yen per 15 minutes or 2,500 yen for 12 hours. Ports include the venue, the north-exit bike park, Otemachi bike park, LaLaport Numazu, the port (in front of Shinsenkan), the Imperial Villa, Awashima Marine Park, and City Hall.') },
            { k: L('レンタサイクル', 'Bike rental'), v: L('市の「ぬまクル」。顔写真つきの身分証が必要で、18歳未満は保護者の書面がいる。貸出拠点ごとに営業日が違う（ウィズスポーツ課 TEL 055-934-4843）。', 'The city\'s "Numakuru". A photo ID is required, and under-18s need written consent. Opening days differ by rental point (With Sports Division, +81-55-934-4843).') },
            { k: L('乗合タクシーなど', 'Shared taxis'), v: L('市のバス情報ページに、乗合タクシー（片浜・柳沢線、戸田・江梨の「ふじみgo！」、戸田・土肥線）と、アプリ「沼津市モード」が載っている。', 'The city\'s bus page lists shared taxis (Katahama-Yanagisawa line, "Fujimi Go!" at Heda and Eri, Heda-Toi line) and the "Numazu City Mode" app.') },
            { k: L('タクシー', 'Taxis'), v: L('事業者名と料金は確認できていない。', 'We could not confirm operators or fares.') },
          ],
          src: [TOKAI('/rosen/ic_card.html', '東海バス ICカード', 'Tokai Bus: IC cards'), CITY('/kurashi/access/cycle/sharecycle.htm', '沼津市 シェアサイクル', 'Numazu City: shared bikes'), CITY('/cyclist/cycling/rental/', '沼津市 ぬまクル', 'Numazu City: Numakuru rental'), CITY('/kurashi/access/bus/index.htm', '沼津市 バス情報', 'Numazu City: bus information')],
        },
      ],
    },
    {
      id: 'weather',
      title: L('9月下旬の天気と台風', 'Late-September weather and typhoons'),
      lead: L('台風の最盛期にあたる。会期の予報は、直前に気象庁で確認する。', 'This is the height of typhoon season. Check the Japan Meteorological Agency forecast just before the conference.'),
      blocks: [
        {
          type: 'table',
          caption: L('三島の平年値（1991〜2020年、気象庁）', 'Mishima normals, 1991–2020 (JMA)'),
          head: [L('項目', 'Item'), L('9月', 'September'), L('10月（参考）', 'October (ref.)')],
          rows: [
            [L('平均気温', 'Mean temperature'), '24.0 ℃', '18.5 ℃'],
            [L('日最高気温（平均）', 'Daily high (mean)'), '28.6 ℃', '23.5 ℃'],
            [L('日最低気温（平均）', 'Daily low (mean)'), '20.1 ℃', '14.2 ℃'],
            [L('月降水量', 'Monthly precipitation'), '241.8 mm', '215.7 mm'],
            [L('日照時間（月合計）', 'Sunshine (monthly)'), L('151.2 時間', '151.2 h'), L('149.4 時間', '149.4 h')],
            [L('相対湿度', 'Relative humidity'), '75 %', '74 %'],
          ],
          note: L('沼津市内の観測所の平年値は確認できていないため、隣の三島を目安にした。', 'We could not confirm normals for an observation point inside Numazu, so neighboring Mishima is used as a guide.'),
          src: [S('気象庁 三島の平年値', 'JMA: Mishima normals', 'https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=50&block_no=47657')],
        },
        {
          type: 'note',
          title: L('台風', 'Typhoons'),
          items: [
            L('気象庁の台風の平年値（1991〜2020年）で、台風の中心が気象官署から300 km以内に入ることを「接近」と数える。東海地方（静岡・愛知・岐阜・三重）への接近は、9月が1.2個で、8月の0.8個、10月の0.7個より多く、年間3.5個。', 'In the JMA typhoon normals (1991–2020), a typhoon "approaches" when its center comes within 300 km of a weather station. Approaches to the Tokai region (Shizuoka, Aichi, Gifu, and Mie) average 1.2 in September, against 0.8 in August and 0.7 in October, with 3.5 a year.'),
            L('台風や警報のとき、びゅうおは臨時休館・時間短縮、遊覧船や渡し船は欠航することがある。会場の屋上庭園には屋根がなく、雨の日は使えない（PyCon JPの会場下見ブログ）。', 'In typhoons or under warnings, the Byuo gate may close or shorten its hours and cruises and ferries may be cancelled. The venue\'s rooftop garden has no roof and is not usable in rain (PyCon JP venue-visit blog).'),
            L('気象警報や津波注意報は、気象庁とJNTOの Safety tips（アプリ・サイト）で確認できる。', 'Weather warnings and tsunami advisories can be checked at the JMA and in the JNTO Safety tips app and site.'),
          ],
          src: [S('気象庁 台風の平年値', 'JMA: typhoon statistics', 'https://www.data.jma.go.jp/typhoon/statistics/average/average.html'), S('JNTO Safety tips', 'JNTO Safety tips', 'https://www.jnto.go.jp/safety-tips/eng/index.html'), S('PyCon JP 2027 会場下見ブログ', 'PyCon JP 2027 venue-visit blog', 'https://2027.pycon.jp/blog/2026-10-venue-visit.html')],
        },
      ],
    },
    {
      id: 'safety',
      title: L('地震と津波への備え', 'Earthquakes and tsunami'),
      lead: L('海に近い街なので、観光客も知っておきたいこと。沼津市の地震・津波ハザードマップのページ（2025年4月4日更新）による。', 'This is a coastal town, so visitors should know the basics. From the city\'s earthquake and tsunami hazard map page (updated 4 April 2025).'),
      blocks: [
        {
          type: 'note',
          title: L('大きな揺れを感じたら', 'If you feel a strong shake'),
          items: [
            L('静岡県の第4次地震被害想定では、海岸部に津波が地震発生後数分で襲来すると想定されている。津波警報を待たず、すぐに避難する。', 'Shizuoka\'s fourth earthquake damage assessment expects a tsunami to reach the coast within minutes of a quake. Do not wait for a tsunami warning; evacuate at once.'),
            L('海と反対の方向へ、より高い場所へ逃げる。車での避難は原則禁止。', 'Move away from the sea and to higher ground. Evacuating by car is in principle prohibited.'),
            L('警報・注意報が解除されるまで避難場所にとどまる。津波は第2波以降が最大のこともあり、波が引いてもすぐに戻らない。', 'Stay at the shelter until the warning or advisory is lifted. Later waves can be the largest, so do not return when the water recedes.'),
            L('津波避難ビルは、緊急時以外は無断で立ち入れない。', 'Tsunami evacuation buildings may not be entered without permission except in an emergency.'),
            L('会場周辺の浸水想定と最寄りの津波避難ビルは、ここでは示せない。市の全市版・地区版のハザードマップで確認する。', 'We cannot show the flood estimate or the nearest evacuation building around the venue here. Check the city\'s citywide and district hazard maps.'),
          ],
          src: [CITY('/kurashi/anshin/bousai/tunamihazard/index.htm', '沼津市 地震・津波ハザードマップ', 'Numazu City: earthquake and tsunami hazard maps'), CITY('/kurashi/anshin/bousai/portal/index.htm', '沼津市 防災ポータルサイト', 'Numazu City: disaster-prevention portal')],
        },
      ],
    },
    {
      id: 'misc',
      title: L('言語、食の配慮、Wi-Fi', 'Language, dietary needs, and Wi-Fi'),
      blocks: [
        {
          type: 'contacts',
          rows: [
            { k: L('英語の観光サイト', 'English tourism site'), v: L('trip.numazukanko.jp（沼津市）。観光ポータル numazukanko.jp は多言語切り替えを持つが、多言語版が機械翻訳かどうかは確認できていない。', 'trip.numazukanko.jp (Numazu City). The tourism portal numazukanko.jp has a language switch, but we could not confirm whether the other languages are machine-translated.') },
            { k: L('ベジタリアン・ハラール・アレルギー', 'Vegetarian, halal, allergies'), v: L('市の公式情報は確認できなかった。静岡県の「しずおか食の情報センター ハラール・ポータル」に東部エリアの登録がある。各店への直接の確認をすすめる。', 'We found no official city information. Shizuoka Prefecture\'s halal portal lists places in the eastern area. We suggest asking each shop directly.') },
            { k: L('Wi-Fi', 'Wi-Fi'), v: L('会場の共用部には無料Wi-Fiがある。沼津市の無料Wi-Fiページは市庁舎が対象で、観光向けではない。', 'The venue has free Wi-Fi in common areas. The city\'s free Wi-Fi page covers City Hall, not tourism.') },
          ],
          src: [S('沼津市 観光（英語）', 'Numazu City tourism (English)', 'https://trip.numazukanko.jp/'), S('静岡県 ハラール・ポータル', 'Shizuoka Prefecture halal portal', 'https://fujinokuni.shokunomiyako-shizuoka.pref.shizuoka.jp/halal/restaurant/803')],
        },
      ],
    },
    {
      id: 'contacts',
      title: L('連絡先', 'Contacts'),
      lead: L('電話は日本語対応が基本。', 'Phone lines are generally Japanese-language.'),
      blocks: [
        {
          type: 'contacts',
          rows: [
            { k: L('沼津観光案内所（観光協会）', 'Numazu Tourist Information (tourism association)'), v: L('沼津駅南口側・アントレ2階 TEL 055-964-1300、10:00〜18:00 numazutravel.com', 'Antre 2nd floor, Numazu Station south side, +81-55-964-1300, 10:00–18:00, numazutravel.com') },
            { k: L('沼津市 観光戦略課', 'Numazu City Tourism Strategy Division'), v: L('TEL 055-934-4747 numazukanko.jp', '+81-55-934-4747, numazukanko.jp') },
            { k: L('沼津市 交通政策室', 'Numazu City Transport Policy Office'), v: L('TEL 055-934-4759', '+81-55-934-4759') },
            { k: L('沼津市 危機管理課', 'Numazu City Crisis Management Division'), v: L('TEL 055-934-4803', '+81-55-934-4803') },
            { k: L('沼津市役所（代表）', 'Numazu City Hall (main)'), v: L('TEL 055-931-2500', '+81-55-931-2500') },
            { k: L('プラサ ヴェルデ', 'Plaza Verde'), v: L('TEL 055-920-4100', '+81-55-920-4100') },
            { k: L('ダイワロイネットホテルぬまづ', 'Daiwa Roynet Hotel Numazu'), v: L('TEL 055-925-8955', '+81-55-925-8955') },
            { k: L('東海バス 沼津駅前案内所', 'Tokai Bus Numazu Station information'), v: L('TEL 055-962-7966（営業日は要確認）', '+81-55-962-7966 (check opening days)') },
            { k: L('伊豆箱根バス', 'Izuhakone Bus'), v: L('TEL 055-977-1211', '+81-55-977-1211') },
            { k: L('富士急シティバス 沼津', 'Fujikyu City Bus Numazu'), v: L('TEL 055-921-5367', '+81-55-921-5367') },
          ],
          src: [NT('/'), NK('/'), CITY('/kurashi/access/bus/index.htm', '沼津市 バス情報', 'Numazu City: bus information')],
        },
      ],
    },
  ],
};
