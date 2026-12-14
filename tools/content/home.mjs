// ホーム: タイトルブロック、Fig.1（位置関係図）の部品、各シートの案内
import { L } from '../lib.mjs';

export const home = {
  title: L('沼津', 'Numazu'),
  h1: { main: L('沼津', 'Numazu'), sub: L('PyCon JP 2027 参加者のための観光案内', 'A visitor\'s guide for PyCon JP 2027 attendees') },
  lead: L(
    'PyCon JP 2027の会場は、静岡県沼津市。日本一高い富士山と、日本一深いとも説明される駿河湾のあいだにある港町だ。会議の合間や前後に歩ける範囲から、半日で行ける港や海岸まで、沼津の良いところを「食べる」「観る」「歴史」の三つの面から案内する。食べ物の章が、このガイドの中心になる。',
    'PyCon JP 2027 takes place in Numazu, Shizuoka, a port town between Japan\'s tallest mountain and a bay often described as Japan\'s deepest. This guide covers the good things of Numazu from three sides, eating, seeing, and history, from places you can walk to between sessions to the port and coast a half-day away. The food sheets are the heart of it.',
  ),
  dl: [
    [L('会期', 'Dates'), L('2027年9月24日（金）・25日（土）。26日（日）はスプリント。', '24 (Fri) and 25 (Sat) September 2027, with a sprint on 26 (Sun).')],
    [L('会場', 'Venue'), L('プラサ ヴェルデ（沼津市大手町1-1-4）', 'Plaza Verde (Otemachi 1-1-4, Numazu)')],
    [L('駅から', 'From the station'), L('JR沼津駅の北口から徒歩約3分', 'About a 3-minute walk from the JR Numazu Station north exit')],
    [L('東京から', 'From Tokyo'), L('約70分（新幹線こだま＋東海道線）', 'About 70 minutes (Kodama shinkansen plus the Tokaido Line)')],
    [L('観光案内所', 'Tourist office'), L('沼津駅南口側・駅ビル アントレ2階、10:00〜18:00、TEL 055-964-1300', 'Antre station building, 2nd floor, Numazu Station south side, 10:00–18:00, +81-55-964-1300')],
  ],
  stamp: L(
    'PyCon JP 非公式の、ボランティアによる案内。会議の公式情報は PyCon JP 2027 の公式サイトで確認してください。',
    'An unofficial volunteer guide, not run by PyCon JP. For conference information, see the official PyCon JP 2027 site.',
  ),
  map: {
    title: L('Fig.1 沼津中心部の位置関係図', 'Fig.1 Positional map of central Numazu'),
    desc: L(
      '会場（番号10）を中心に、1 kmと3 kmの円を引いた略図。北は上。駅は会場の南側にあり、狩野川が南へ流れて沼津港に出る。番号は下の符号の説明に対応する。',
      'A sketch centered on the venue (numeral 10), with circles at 1 km and 3 km. North is up. The station is just south of the venue, and the Kano River runs south to Numazu Port. Numerals match the index below.',
    ),
    rail: L('JR東海道線', 'JR Tokaido Line'),
    bay: L('駿河湾', 'Suruga Bay'),
    mishima: L('三島 →', 'Mishima →'),
    caption: L(
      '海岸線・川・線路は位置を示すための略図で、測量図ではない。番号は、符号の説明と各シートの項目にそろえてある。円は会場からの直線距離。',
      'Coastline, river, and railway are sketches for orientation, not a survey. The numerals match the index and the entries on each sheet. Circles show straight-line distance from the venue.',
    ),
  },
  parts: {
    venue: { name: L('プラサ ヴェルデ（会場）', 'Plaza Verde (venue)'), sub: L('PyCon JP 2027の会場。', 'The PyCon JP 2027 venue.'), href: 'access/#venue' },
    station: { name: L('JR沼津駅', 'JR Numazu Station'), sub: L('北口と南口は、改札の外ではつながっていない。', 'The north and south exits are not connected outside the gates.'), href: 'access/#station' },
    kano: { name: L('狩野川河畔・御成橋', 'Kano River bank and Onari Bridge'), sub: L('夕暮れにライトアップされる橋と川岸。', 'A bridge lit at dusk, and the river bank.'), href: 'see/#kano' },
    senbon: { name: L('千本浜・千本松原', 'Senbonhama and Senbon Matsubara'), sub: L('松越しの富士山と夕景。', 'Mt. Fuji through the pines, and sunsets.'), href: 'see/#senbonhama' },
    bokusui: { name: L('若山牧水記念館', 'Wakayama Bokusui Memorial Museum'), sub: L('歌人・牧水と沼津。', 'The poet Bokusui and Numazu.'), href: 'see/#bokusui' },
    port: { name: L('沼津港', 'Numazu Port'), sub: L('びゅうお、深海水族館、魚市場、海鮮。', 'Byuo gate, deep sea aquarium, fish market, and seafood.'), href: 'see/#port' },
    kanuki: { name: L('香貫山', 'Mt. Kanuki'), sub: L('市街地と駿河湾を見下ろす標高193 mの山。', 'A 193 m hill overlooking the town and the bay.'), href: 'see/#kanuki' },
    goyotei: { name: L('沼津御用邸記念公園', 'Numazu Imperial Villa Memorial Park'), sub: L('旧御用邸の庭園。工事・立入制限あり。', 'The former villa grounds; works and restrictions apply.'), href: 'see/#goyotei' },
    awashima: { name: L('あわしまマリンパーク（淡島）', 'Awashima Marine Park'), sub: L('船で渡る島の水族館。', 'An aquarium on an island reached by boat.'), href: 'see/#awashima' },
    mitosea: { name: L('伊豆・三津シーパラダイス', 'Izu-Mito Sea Paradise'), sub: L('内浦の水族館。', 'An aquarium at Uchiura.'), href: 'see/#mitosea' },
    ose: { name: L('大瀬崎', 'Osezaki'), sub: L('海へ突き出た砂嘴と、海越しの富士山。', 'A sand spit with Mt. Fuji across the sea.'), href: 'see/#osezaki' },
    heda: { name: L('戸田（図の外、南西）', 'Heda (off the sheet, southwest)'), sub: L('ヘダ号を造った西伊豆側の港。', 'The west Izu port where the Heda was built.'), href: 'see/#heda-museum' },
    fuji: { name: L('富士山（図の外、北）', 'Mt. Fuji (off the sheet, north)'), sub: L('標高3,776 m。', 'Elevation 3,776 m.'), href: 'see/#fujiview' },
  },
  sheets: {
    eat: {
      head: L('会場の中から北口・南口、夜のクラフトビールまで', 'From inside the venue to both exits, and craft beer at night'),
      body: L('筆者のnote記事「沼津駅周辺で食べたいグルメ21選」の店を軸に、食べログの掲載内容と公式サイトで営業日や予算を確かめた。会期の金・土・日に開いているかが、一目で分かる。', 'Built around the shops in the author\'s note article "21 places to eat around Numazu Station", with hours and budgets checked against Tabelog and official sites. A glance shows whether each place is open on the conference Friday, Saturday, and Sunday.'),
      go: [['venue', L('会場内', 'In the venue')], ['north', L('北口方面', 'North exit')], ['south', L('南口方面', 'South exit')], ['night', L('夜', 'Night')]],
    },
    port: {
      head: L('港の海鮮丼と寿司、あじフライたるたるサンド、干物、おみやげ', 'Port rice bowls and sushi, the horse-mackerel sandwich, dried fish, and souvenirs'),
      body: L('沼津港は駅から路線バスで約10〜15分。多くの店が15〜16時に閉まるので、昼向きの章。古くなった情報（閉店した店など）の訂正も載せた。', 'The port is about 10–15 minutes by bus from the station. Most shops close by 15:00–16:00, so this is a lunch chapter. It also corrects outdated information such as closed shops.'),
      go: [['port', L('港の海鮮', 'Port seafood')], ['himono', L('干物', 'Dried fish')], ['brand', L('ブランド', 'Local brands')], ['souvenir', L('おみやげ', 'Souvenirs')]],
    },
    see: {
      head: L('富士山と駿河湾、夕景と夜景、水族館', 'Mt. Fuji and Suruga Bay, sunsets and night views, aquariums'),
      body: L('会場から歩ける狩野川から、港のびゅうお、千本浜、内浦の水族館まで。休館日と、会期3日の曜日ごとの目安つき。', 'From the Kano River within walking distance to the Byuo gate, Senbonhama, and the aquariums of Uchiura. With closing days and a day-by-day hint for the three conference days.'),
      go: [['town', L('駅周辺', 'Station area')], ['port', L('沼津港', 'Port')], ['shore', L('千本浜〜香貫山', 'Senbonhama to Kanuki')], ['uchiura', L('内浦', 'Uchiura')]],
    },
    history: {
      head: L('城、兵学校、東海道、御用邸、ヘダ号', 'Castle, military academy, Tokaido, Imperial Villa, and the Heda'),
      body: L('沼津市の年表と各史跡のページに基づく年表つき。資料で年号が違うものは併記し、9月24日に休館しそうな資料館も示した。', 'With a timeline from the city\'s chronology and the pages of each site. Differing years are shown side by side, and museums likely to be closed on 24 September are flagged.'),
      go: [['station', L('駅の周り', 'Around the station')], ['kaido', L('東海道', 'Tokaido')], ['goyotei', L('御用邸', 'Imperial Villa')], ['lit', L('文学と建築', 'Literature')]],
    },
    pilgrimage: {
      head: L('会場から内浦まで、ラブライブ！サンシャイン!!の舞台を歩く', 'Walk the Love Live! Sunshine!! settings from the venue to Uchiura'),
      body: L('沼津市公式のロケ地案内と公共交通コースを基に、会場隣のBiVi沼津プレミアムショップ、短時間・半日・内浦1日の回り方を整理。学校・住宅地・道路でのルールと、公式まちあるきスタンプの確認先も載せた。', 'Based on the city\'s official location and public-transport courses, with the BiVi Numazu Premium Shop next to the venue, plus short, half-day, and Uchiura itineraries. Also covers etiquette around schools, homes, and roads, and where to check the official walking stamps.'),
      go: [['route-map', L('距離の目安', 'Distances')], ['locations', L('場所', 'Locations')], ['plans', L('回り方', 'Routes')], ['manners', L('マナー', 'Etiquette')], ['stamps', L('スタンプ', 'Stamps')]],
    },
    plan: {
      head: L('会期の日ごとの目安と、時間別のモデルプラン', 'A day-by-day outline and model plans by available time'),
      body: L('昼休みの1時間、夕方の3時間、日曜の午前など、使える時間に合わせた過ごし方。公式の案内によるものと、筆者の推測を分けて示した。', 'Ways to spend a lunch hour, an evening, or a Sunday morning. Official suggestions and the author\'s guesses are kept apart.'),
      go: [['timing', L('会期の目安', 'Conference days')], ['plans', L('モデルプラン', 'Model plans')]],
    },
    access: {
      head: L('東京から約70分。駅の北口と南口の使い分け', 'About 70 minutes from Tokyo, and how to use the two exits'),
      body: L('行き方、駅と会場、バスと自転車、9月の天気と台風、津波の備え、連絡先。会場の施設情報も。', 'Routes, the station and the venue, buses and bikes, September weather and typhoons, tsunami preparedness, and contacts, plus venue facilities.'),
      go: [['route', L('行き方', 'Routes')], ['station', L('駅と会場', 'Station and venue')], ['move', L('市内の移動', 'Getting around')], ['weather', L('天気', 'Weather')]],
    },
    about: {
      head: L('このガイドの作り方と、出典の一覧', 'How this guide was made, and its sources'),
      body: L('取得日、確かさの印の見方、食べログや口コミの扱い、写真と図の方針、すべての出典リンク。', 'The retrieval date, confidence marks, how Tabelog and reviews are treated, the approach to photos and figures, and every source link.'),
      go: [['principle', L('作り方', 'Method')], ['tabelog', L('食べログ', 'Tabelog')], ['sources', L('出典', 'Sources')]],
    },
  },
};
