// 「観る」ページ: 項目データ（日本語・英語）。出典は沼津市公式観光サイト・沼津観光協会・各施設の公式サイト
import { L } from '../lib.mjs';
import { NK, NT, CITY, S } from './src.mjs';

export const see = {
  title: L('観る', 'See'),
  h1: L('富士山と駿河湾、そして街歩き', 'Mt. Fuji, Suruga Bay, and a walk through town'),
  lead: L(
    '沼津は、日本一高い富士山と、日本一深いとも説明される駿河湾の両方を見られる街。市街地は駅から歩ける範囲に川と史跡があり、港や海岸へはバスで10〜15分、内浦や西伊豆側は1時間前後かかる。',
    'Numazu faces Japan\'s tallest mountain and a bay often described as Japan\'s deepest. The town center has a river and historic sites within walking distance of the station; the port and shore are 10–15 minutes by bus; Uchiura and the west Izu side take an hour or so.',
  ),
  fig: {
    no: 3,
    caption: L(
      '富士山（3,776 m）と駿河湾（最深部は約2,500 mとされる）の高さ・深さの比較（模式図）。縦方向だけ縮尺を合わせ、横方向は縮めてある。駿河湾の深さは、施設によって「日本一深い」「日本の沿岸で最も深い」と表現が異なる。',
      'Mt. Fuji (3,776 m) against the depth of Suruga Bay (said to reach about 2,500 m), as a schematic. Only the vertical scale is consistent; the horizontal is compressed. Facilities word the bay\'s depth differently: "Japan\'s deepest" or "the deepest of Japan\'s coastal waters".',
    ),
    legend: [
      [302, L('富士山 3,776 m', 'Mt. Fuji, 3,776 m')],
      [304, L('海面', 'Sea level')],
      [306, L('駿河湾 最深部 約2,500 m', 'Suruga Bay, deepest part about 2,500 m')],
    ],
  },
  filters: true,
  notes: [
    {
      title: L('先に知っておくこと', 'Things to know first'),
      items: [
        L('沼津御用邸記念公園は、西附属邸が2026年9月25日から耐震補強工事中で、一部の部屋に入れない。東附属邸の庭園は、倒木・落枝の危険のため「当面の間」立入と散策を制限している。2027年9月に解除されているかは分からないので、公園公式のお知らせを確認してほしい。', 'At the Numazu Imperial Villa Memorial Park, the West Annex has been under seismic work since 25 September 2026 and some rooms are closed. The East Annex garden is restricted "for the time being" because of falling-tree risk. We cannot tell whether this will be lifted by September 2027, so check the park\'s official notice.'),
        L('千本浜海水浴場は、2026年度は開設されていない（急に深くなる地形のため、市の報道発表）。9月下旬はどの海水浴場も開設期間外なので、海は眺めて楽しむ前提で考える。', 'Senbonhama beach did not open for swimming in fiscal 2026 (the seabed deepens abruptly, per a city press release). No beach is open for swimming in late September, so plan to enjoy the sea by looking.'),
        L('9月は台風の時期。びゅうおの臨時休館や短縮、遊覧船や渡し船の欠航は天候で起こる。公式サイトが「警報などで臨時休館・時間短縮がある」と案内している。', 'September is typhoon season. The Byuo observatory can close or shorten hours, and cruises or ferries can be cancelled for weather. The official pages say closures and shortened hours happen with warnings.'),
        L('9月24日（金）は秋分の日（23日）の翌日。「祝日の翌日が休み」の施設は、この日に閉まることがある。各項目の曜日別の目安はそれで計算している。', '24 September (Fri) is the day after the 23rd national holiday. Facilities that close "the day after a holiday" may be shut on that day, and the weekday hints below take that into account.'),
        L('日没は17時半前後と見込まれる（天文知識からの見積もりで、公式の記載ではない）。夕景や夜景を見るなら、会期中の夕方の時間を逆算して計画する。', 'Sunset is expected around 17:30 (our estimate from general astronomy, not an official figure). Plan evening views by working back from your conference schedule.'),
      ],
    },
  ],
  groups: [
    {
      id: 'town',
      title: L('駅周辺と市街地', 'Station area and the town center'),
      lead: L('会場から歩ける範囲。', 'Within walking distance of the venue.'),
      items: [
        {
          id: 'kano', reach: 'walk', ll: [35.09602, 138.85909], sched: {}, conf: 'ok',
          name: L('狩野川河畔（御成橋・あゆみ橋）', 'Kano River bank (Onari Bridge and Ayumi Bridge)'), kana: 'かのがわ',
          body: L('御成橋は夕暮れに淡い青でライトアップされ、あゆみ橋とともに夜景をつくる。川岸では手ぶらBBQ（指定事業者の運営）ができ、リバーカヤック体験もある（小3以上が目安、予約必須）。', 'Onari Bridge is lit pale blue at dusk and forms a night view with Ayumi Bridge. Hands-free BBQ (run by designated operators) is available on the bank, and so is river kayaking (roughly for 3rd graders and up; reservation required).'),
          facts: [[L('注意', 'Note'), L('BBQやカヤックの料金・実施日は要確認。', 'Check prices and operating days for BBQ and kayaking.')]],
          src: [NK('/spot/40186'), NK('/spot/10033'), NK('/spot/10018'), NK('/feature/kayak/top')],
        },
        {
          id: 'sanmaibashi', reach: 'walk', ll: [35.098972, 138.859488], sched: {}, conf: 'ok',
          name: L('三枚橋城・沼津城跡', 'Sanmaibashi Castle and Numazu Castle sites'), kana: 'さんまいばしじょう・ぬまづじょうあと',
          body: L('沼津東急ホテル前に石垣跡がある。駅周辺は、沼津兵学校や沼津城の跡地でもある。歴史の詳細は「歴史」の章。', 'Stone-wall remains stand in front of the Numazu Tokyu Hotel. The station area also covers the sites of the Numazu Military Academy and Numazu Castle. See the History sheet for details.'),
          src: [NK('/spot/10078'), NK('/spot/10067'), NK('/spot/10052')],
        },
        {
          id: 'hebimatsu', reach: 'walk', ll: [35.1016946, 138.8532818], sched: {}, conf: 'ok',
          name: L('蛇松緑道', 'Hebimatsu Ryokudo'), kana: 'へびまつりょくどう',
          body: L('旧貨物線の跡につくられた、約1.8 kmの緑道。', 'A green walkway of about 1.8 km on the old freight line.'),
          src: [NK('/spot/40187')],
        },
        {
          id: 'asaichi', reach: 'walk', sched: { unknown: true }, conf: 'check',
          name: L('朝イチ・あげつち商店街', 'Asaichi at Agetsuchi shopping street'), kana: 'あさいち',
          body: L('毎月1日（1月を除く）の8:00〜12:00にアーケード商店街で開かれる市で、約50店が出る。', 'A market held on the 1st of each month (except January), 8:00–12:00, under the arcade, with about 50 stalls.'),
          facts: [[L('2027年9月', 'September 2027'), L('1日の開催なので、会期（24〜26日）とは重ならない。2027年の開催は要確認。', 'It falls on the 1st, so it does not overlap the conference dates (24–26). Check the 2027 schedule.')]],
          src: [NK('/spot/50023')],
        },
        {
          id: 'ganyudo', reach: 'walk', ll: [35.08001, 138.862093], sched: { weekendHolidayOnly: true, maybe: true }, conf: 'check',
          name: L('我入道の渡し船', 'Ganyudo ferry'), kana: 'がにゅうどうのわたしぶね',
          body: L('我入道、沼津港（蓼原町）、あゆみ橋（市街地）を結ぶ小さな渡し船（定員12名）。料金は中学生以上100円、小学生50円。天候で運休する。', 'A small ferry (12 passengers) linking Ganyudo, Numazu Port (Tadehara-cho), and Ayumi Bridge in town. 100 yen for junior high and up, 50 yen for elementary school. Cancelled in bad weather.'),
          facts: [
            [L('運航日', 'Operating days'), L('秋季（9月中旬〜11月下旬）は土日祝のみ。会期中は24日（金）が運航日にあたらない見込み。', 'In autumn (mid-September to late November) only on Saturdays, Sundays, and holidays, so Friday the 24th is likely not a sailing day.')],
            [L('2026年度の時刻', 'FY2026 times'), L('我入道発 9:00／10:30／13:30／15:00、あゆみ橋発 9:25／10:55／13:55／15:25。2027年の予定は未確認。', 'From Ganyudo 9:00, 10:30, 13:30, 15:00; from Ayumi Bridge 9:25, 10:55, 13:55, 15:25. The 2027 schedule is unconfirmed.')],
            [L('問い合わせ', 'Contact'), L('沼津観光協会 055-964-1300', 'Numazu Tourism Association +81-55-964-1300')],
          ],
          src: [NK('/spot/10027'), NT('/experience/')],
        },
      ],
    },
    {
      id: 'port',
      title: L('沼津港', 'Numazu Port'),
      lead: L('駅南口から路線バスで約10〜15分。食事は「港と名物」の章。', 'About 10–15 minutes by bus from the south exit. For food, see the Port and specialties sheet.'),
      items: [
        {
          id: 'byuo', reach: 'bus', ll: [35.081188, 138.854715], sched: {}, conf: 'check',
          name: L('沼津港大型展望水門 びゅうお', 'Numazu Port Large Observation Floodgate "Byuo"'), kana: 'びゅうお',
          body: L('津波対策の水門として2004年に完成した。地上30 mの展望施設から、富士山・箱根連山・沼津アルプス・大瀬崎が見える。夜はライトアップされ、平日・週末・休日で演出が変わる。2025年12月に「日本夜景遺産」に認定されたと市観光サイトにある。', 'Completed in 2004 as a tsunami floodgate. The observation deck, 30 m above ground, looks over Mt. Fuji, the Hakone range, the Numazu Alps, and Osezaki. It is lit at night with different shows for weekdays, weekends, and holidays. The city tourism site says it was certified a "Japan Night View Heritage" in December 2025.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜20:00（木曜のみ〜14:00）。定休日なし。警報やメンテナンスで臨時休館・時間短縮', '10:00–20:00 (Thursdays only to 14:00). No regular closing day; closures or shortened hours for warnings and maintenance')],
            [L('料金', 'Admission'), L('大人300円、小中学生150円（要確認）', 'Adults 300 yen, children 150 yen (check)')],
            [L('連絡先', 'Contact'), L('千本1905-27、TEL 055-963-3200', 'Senbon 1905-27, +81-55-963-3200')],
          ],
          src: [NK('/spot/10020'), NK('/feature/byuo-lightup/top'), NK('/feature/numazunight/numazunight')],
        },
        {
          id: 'deepsea', reach: 'bus', ll: [35.084061, 138.858207], sched: {}, conf: 'check',
          name: L('沼津港深海水族館 〜シーラカンス・ミュージアム〜', 'Numazu Port Deep Sea Aquarium (Coelacanth Museum)'), kana: 'ぬまづこう しんかいすいぞくかん',
          body: L('公式サイトによれば、深海生物に特化した水族館は世界で唯一。駿河湾を中心に常時100種類以上を展示する。冷凍シーラカンス2体とはく製3体の展示がある。', 'Per its official site, the only aquarium in the world specializing in deep-sea life, with more than 100 species always on view, centered on Suruga Bay. It shows two frozen coelacanths and three mounted specimens.'),
          facts: [
            [L('時間', 'Hours'), L('10:00〜18:00（最終入館17:30）。2026年12月13日時点の公式表示。2027年9月は要確認', '10:00–18:00 (last entry 17:30), as shown on 13 December 2026. Check for September 2027')],
            [L('料金', 'Admission'), L('市観光サイトの掲載は大人2,200円・小人1,200円・幼児600円（自社の料金ページは未確認）', 'The city tourism site lists adults 2,200, children 1,200, toddlers 600 yen (the aquarium\'s own price page was not checked)')],
            [L('連絡先', 'Contact'), L('千本港町83、TEL 055-954-0606', 'Senbon-minatocho 83, +81-55-954-0606')],
          ],
          src: [S('沼津港深海水族館 公式', 'Deep Sea Aquarium (official)', 'https://www.numazu-deepsea.com/'), NK('/spot/10022')],
        },
        {
          id: 'ino', reach: 'bus', ll: [35.081295, 138.856579], sched: { closed: [6], maybe: true }, conf: 'check',
          name: L('沼津魚市場 INO', 'Numazu Fish Market INO'), kana: 'ぬまづうおいちば いーの',
          body: L('見学通路から、市場の様子を見られる。デッキからは、びゅうお・富士・箱根も見える。', 'A viewing walkway lets you watch the market. From the deck you can see the Byuo gate, Mt. Fuji, and Hakone.'),
          facts: [
            [L('時間', 'Hours'), L('見学通路 5:00〜17:00、セリ見学 5:45〜7:00。土曜と月2〜3日が休み', 'Walkway 5:00–17:00; auction viewing 5:45–7:00. Closed Saturdays and two or three days a month')],
            [L('2027年9月', 'September 2027'), L('25日（土）は休みの見込み。', 'Saturday the 25th is expected to be closed.')],
          ],
          src: [NK('/spot/10021')],
        },
        {
          id: 'cruise', reach: 'bus', sched: { maybe: true }, conf: 'check',
          name: L('沼津港遊覧クルーズ', 'Numazu Port cruise'), kana: 'ぬまづこう ゆうらんくるーず',
          body: L('千鳥観光汽船の遊覧船（約30分、大人1,300円・小人650円）。船上から富士山・駿河湾・びゅうおという「3つの日本一」が楽しめると案内している。', 'A cruise by Chidori Kanko Kisen (about 30 minutes; adults 1,300 yen, children 650 yen). It advertises "three Japan-bests" from the deck: Mt. Fuji, Suruga Bay, and the Byuo gate.'),
          facts: [
            [L('時間', 'Hours'), L('11:00〜15:00の1日5便（状況により10時・16時の臨時便）。悪天候で欠航', 'Five sailings a day from 11:00 to 15:00 (extra 10:00 and 16:00 sailings depending on conditions). Cancelled in bad weather')],
            [L('連絡先', 'Contact'), L('千本港町128、TEL 055-962-7537', 'Senbon-minatocho 128, +81-55-962-7537')],
          ],
          src: [NT('/experience/chidori-kanko/')],
        },
        {
          id: 'shinsenkan-see', reach: 'bus', ll: [35.083647, 138.857391], sched: { nth: { dow: 2, n: [2, 4] } }, conf: 'check',
          name: L('沼津みなと新鮮館・港飲食店街', 'Numazu Minato Shinsenkan and the port restaurant street'), kana: 'ぬまづみなとしんせんかん',
          body: L('買い物と食事ができる市場型の施設。市観光サイトのモデルコース（約5時間）は、駅南口からバスで約15分、港飲食店街、INO、びゅうお、深海水族館、新鮮館の順に歩く。', 'A market-style complex for shopping and eating. The city\'s model course (about 5 hours) goes from the south exit by bus (about 15 min) to the restaurant street, INO, Byuo, the aquarium, and Shinsenkan, on foot.'),
          facts: [[L('時間', 'Hours'), L('新鮮館は9:00〜17:00、第2・第4火曜休み。店舗により15〜16時に閉まる。TEL 055-941-7001', 'Shinsenkan 9:00–17:00, closed the 2nd and 4th Tuesdays; some shops close at 15:00–16:00. +81-55-941-7001')]],
          src: [NK('/spot/10057'), NK('/spot/10061'), NK('/course')],
        },
      ],
    },
    {
      id: 'shore',
      title: L('千本浜から御用邸、香貫山', 'Senbonhama to the Imperial Villa and Mt. Kanuki'),
      lead: L('駅からバスで約7〜15分。', 'About 7–15 minutes by bus from the station.'),
      items: [
        {
          id: 'senbonhama', reach: 'bus', ll: [35.094153, 138.845687], sched: {}, conf: 'ok',
          name: L('千本浜・千本松原', 'Senbonhama and Senbon Matsubara'), kana: 'せんぼんはま・せんぼんまつばら',
          body: L('千本浜は約300 mの礫浜で、夕景が市内でも最高と案内されている。松越しに富士山が見える。千本松原は「白砂青松100選」に選ばれた松林で、ジオサイトのひとつ。トビが食べ物を狙うとの注意書きがある。', 'Senbonhama is a pebble beach of about 300 m, billed as the best sunset spot in the city, with Mt. Fuji beyond the pines. Senbon Matsubara is a pine grove chosen for the "100 Famous White Sands and Green Pines" and is a geosite. A notice warns that kites snatch food.'),
          facts: [
            [L('行き方', 'Getting there'), L('駅からバス約10分、「千本浜公園」または「千本入口」下車', 'About 10 min by bus, get off at Senbonhama Koen or Senbon Iriguchi')],
            [L('注意', 'Note'), L('急深の海岸。遊泳できる海水浴場ではない。', 'The seabed deepens suddenly. It is not an open swimming beach.')],
          ],
          src: [NK('/spot/10001'), NK('/spot/10056'), NK('/feature/geopark/top')],
        },
        {
          id: 'shionone', reach: 'bus', sched: {}, conf: 'ok',
          name: L('潮の音プロムナード', 'Shionone Promenade'), kana: 'しおのねぷろむなーど',
          body: L('千本松原から志下海岸までの海沿い約6 kmの遊歩道。散歩やサイクリングに向く。', 'A seaside promenade of about 6 km from Senbon Matsubara to Shige coast, good for walking or cycling.'),
          src: [NK('/spot/10030'), NK('/hayawakari')],
        },
        {
          id: 'bokusui', reach: 'bus', ll: [35.087079, 138.851623], sched: { closed: [1] }, conf: 'check',
          name: L('若山牧水記念館', 'Wakayama Bokusui Memorial Museum'), kana: 'わかやま ぼくすい きねんかん',
          body: L('歌人・若山牧水の記念館。牧水と千本松原のかかわりは「歴史」の章。', 'A museum for the poet Wakayama Bokusui. For his link to Senbon Matsubara, see the History sheet.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜16:30（市の施設ページ）。観光サイトは9:00〜17:00（入館16:30まで）と書き、閉館時刻の掲載が異なる。月曜（祝日の場合は翌日）と12/29〜1/3は休み', '9:00–16:30 on the city facility page; the tourism site says 9:00–17:00 (last entry 16:30), so the closing time differs between pages. Closed Mondays (the next day if a holiday) and 29 Dec–3 Jan')],
            [L('料金', 'Admission'), L('大人200円、子ども100円（千本郷林1907-11）', 'Adults 200 yen, children 100 yen (Senbon-gorin 1907-11)')],
          ],
          src: [NK('/spot/10029')],
        },
        {
          id: 'goyotei', reach: 'bus', ll: [35.071039, 138.873328], sched: {}, conf: 'check',
          name: L('沼津御用邸記念公園', 'Numazu Imperial Villa Memorial Park'), kana: 'ぬまづ ごようてい きねんこうえん',
          body: L('1893年に皇太子（後の大正天皇）の静養地として造営され、1969年12月に御用邸が廃止されたのち、1970年7月に記念公園として開園した（観光サイトは開園を1969年と書く）。旧沼津御用邸苑地は2016年に国の名勝に指定された。', 'Built in 1893 as a retreat for the Crown Prince (later Emperor Taisho). The villa was abolished in December 1969 and opened as a memorial park in July 1970 (the tourism site gives 1969 for the opening). The former villa grounds were designated a national place of scenic beauty in 2016.'),
          facts: [
            [L('制限', 'Restrictions'), L('西附属邸は耐震補強工事中、東附属邸の庭園は立入制限中（上の「先に知っておくこと」）。', 'The West Annex is under seismic work and the East Annex garden is restricted (see "Things to know first").')],
            [L('時間', 'Hours'), L('9:00〜16:30（最終入園16:00）／12/29〜1/3休園。駅からバス約15分「御用邸前」', '9:00–16:30 (last entry 16:00); closed 29 Dec–3 Jan. About 15 min by bus, stop Goyotei-mae')],
            [L('料金', 'Admission'), L('掲載ページにより金額が異なるため、公式で確認。', 'Pages list different amounts, so check the official site.')],
          ],
          src: [S('沼津御用邸記念公園 公式', 'Imperial Villa Memorial Park (official)', 'https://numazu-goyotei.com/'), S('公園公式 お知らせ', 'Park notices', 'https://numazu-goyotei.com/news-2/'), NK('/spot/10025')],
        },
        {
          id: 'ushibuse', reach: 'bus', ll: [35.073809, 138.8655069], sched: {}, conf: 'ok',
          name: L('牛臥山公園', 'Ushibuseyama Park'), kana: 'うしぶせやま こうえん',
          body: L('2008年開園の海浜公園。標高70 mの山は海底火山の名残で、駿河湾と伊豆の山々が見える。ジオサイトのひとつ。', 'A seaside park opened in 2008. The 70 m hill is a remnant of an undersea volcano with views of Suruga Bay and the Izu mountains. A geosite.'),
          src: [NK('/spot/40161'), NK('/feature/geopark/top')],
        },
        {
          id: 'kanuki', reach: 'bus', ll: [35.094533, 138.877491], sched: {}, conf: 'ok',
          name: L('香貫山', 'Mt. Kanuki'), kana: 'かぬきやま',
          body: L('標高193 m。市街地・駿河湾・富士山（愛鷹山越し）・南アルプスが見え、夜景スポットでもある。', 'At 193 m, with views of the town, Suruga Bay, Mt. Fuji (past Mt. Ashitaka), and the Southern Alps; also a night-view spot.'),
          facts: [
            [L('行き方', 'Getting there'), L('駅からバス約7分「黒瀬」または約8分「霊山寺」で下車し、山頂まで徒歩約50分。香陵台まで約800 m、そこから山頂まで約1 km', 'Bus about 7 min to Kurose or 8 min to Reizanji, then about 50 min on foot to the summit; Koryodai is about 800 m, and the summit another 1 km')],
            [L('注意', 'Note'), L('夏から秋はスズメバチの活動が活発になるため、白系統の服を着る注意書きがある。', 'Hornets are active from summer to autumn; a notice advises wearing light-colored clothing.')],
          ],
          src: [NK('/spot/10050'), NK('/feature/numazunight/numazunight')],
        },
        {
          id: 'alps', reach: 'far', sched: {}, conf: 'ok',
          name: L('沼津アルプス', 'Numazu Alps'), kana: 'ぬまづ あるぷす',
          body: L('香貫山から大平山まで続く稜線で、最高点は鷲頭山（392 m）。全縦走は約6時間30分、鎖場があり登山装備が必要。会期の合間には向かない。', 'A ridge running from Mt. Kanuki to Mt. Ohira; the highest point is Mt. Washizu (392 m). The full traverse takes about 6.5 hours, has chain sections, and needs hiking gear. Not suited to a break between sessions.'),
          src: [NK('/spot/10049')],
        },
      ],
    },
    {
      id: 'uchiura',
      title: L('内浦・西浦（海と水族館）', 'Uchiura and Nishiura (sea and aquariums)'),
      lead: L('駅からバスで約35〜90分。半日以上かかる。', 'About 35–90 minutes by bus from the station. Needs half a day or more.'),
      items: [
        {
          id: 'awashima', reach: 'far', ll: [35.039414, 138.890676], sched: {}, conf: 'check',
          name: L('あわしまマリンパーク（淡島）', 'Awashima Marine Park'), kana: 'あわしままりんぱーく',
          body: L('島と陸を結ぶ船の往復代とショーの観覧料が、入園料に含まれる。', 'The round-trip boat between the island and shore and the show tickets are included in the admission fee.'),
          facts: [
            [L('料金', 'Admission'), L('一般3,000円、小人1,500円（4歳〜小学生）。年中無休、天候により臨時休園', 'Adults 3,000 yen; children 1,500 yen (age 4 to elementary school). Open all year; temporary closures for weather')],
            [L('時間', 'Hours'), L('夏時間（3〜10月）9:30〜17:00。受付9:20〜15:30、船は9:30〜15:45発（最終便16:50）。9月は夏時間にあたる', 'Summer schedule (March–October) 9:30–17:00; check-in 9:20–15:30; boats 9:30–15:45 (last at 16:50). September falls in the summer schedule')],
          ],
          src: [S('あわしまマリンパーク 公式', 'Awashima Marine Park (official)', 'https://www.marinepark.jp/'), NK('/spot/10042')],
        },
        {
          id: 'mitosea', reach: 'far', ll: [35.01948, 138.895965], sched: {}, conf: 'check',
          name: L('伊豆・三津シーパラダイス', 'Izu-Mito Sea Paradise'), kana: 'いず・みとしーぱらだいす',
          body: L('公式は「水深2500mにも達し、日本の沿岸で最も深い駿河湾」と書く。ショー会場から駿河湾越しに富士山が見えることがあるとも案内している。', 'The official site says the bay "reaches 2,500 m, the deepest of Japan\'s coastal waters", and notes that Mt. Fuji can sometimes be seen across the bay from the show venue.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜17:00（最終入場16:00）。基本的に無休', '9:00–17:00 (last entry 16:00). Basically open every day')],
            [L('料金', 'Admission'), L('2026年4月1日改定。おとな2,600円、4歳〜小学生1,300円、シニア2,200円（現地購入）', 'Revised 1 April 2026: adults 2,600 yen; ages 4 to elementary 1,300 yen; seniors 2,200 yen (on-site)')],
          ],
          src: [S('三津シーパラダイス 公式', 'Mito Sea Paradise (official)', 'https://www.mitosea.com/'), S('料金', 'Prices', 'https://www.mitosea.com/price/'), NK('/spot/10045')],
        },
        {
          id: 'nagahama', reach: 'far', ll: [35.018176, 138.887907], sched: {}, conf: 'check',
          name: L('三津海水浴場・長浜城跡・シーカヤック', 'Mito beach, Nagahama Castle ruins, and sea kayaking'), kana: 'みと かいすいよくじょう・ながはまじょうあと',
          body: L('長浜城跡は国の史跡。内浦湾は風やうねりの影響を受けにくく、シーカヤック（小1以上の初心者コースあり）に向くと案内されている。', 'Nagahama Castle ruins are a national historic site. Uchiura Bay is sheltered from wind and swell and is promoted for sea kayaking (a beginner course for 1st graders and up).'),
          facts: [[L('注意', 'Note'), L('三津海水浴場は「遊泳期間：通年」と掲載されているが、実際の遊泳可否は判断できない。', 'The beach is listed as "swimming season: all year", but we cannot tell whether swimming is actually possible.')]],
          src: [NK('/spot/10003'), NK('/spot/10035'), NK('/feature/kayak/top')],
        },
        {
          id: 'osezaki', reach: 'far', ll: [35.030455, 138.788524], sched: {}, conf: 'ok',
          name: L('大瀬崎', 'Osezaki'), kana: 'おせざき',
          body: L('駿河湾に突き出た約1 kmの砂嘴で、海越しの富士山が見える。淡水池の神池は海から約15 mの距離にあり、伊豆七不思議のひとつ。ビャクシン樹林は国指定の天然記念物で、自然群生地としては日本最北端とされる。', 'A sand spit of about 1 km jutting into Suruga Bay, with Mt. Fuji across the sea. The freshwater Kami-ike pond lies about 15 m from the sea and is one of the "Seven Wonders of Izu". The juniper grove is a national natural monument, the northernmost natural stand in Japan.'),
          facts: [
            [L('行き方', 'Getting there'), L('駅からバスで約80〜90分。公共交通では往復3時間前後かかり、会期の合間には向かない（筆者の見積もり）。', 'About 80–90 min by bus; round trip is around three hours by public transport, so it does not fit a conference break (our estimate).')],
          ],
          src: [NK('/spot/10009'), NK('/spot/10062'), NT('/featured/ose/')],
        },
        {
          id: 'mikan-sunday', reach: 'far', sched: { closed: [1, 2, 3, 4, 5, 6] }, conf: 'check',
          name: L('奥するが湾日曜市', 'Oku-Suruga Bay Sunday market'), kana: 'おくするがわん にちよういち',
          body: L('内浦で毎週日曜の8:00〜11:30に開かれる市。西浦みかん（内浦・西浦）の産地で、秋の盛りには甘い香りが漂うと市観光サイトにある。', 'A market in Uchiura every Sunday, 8:00–11:30, in mikan country (Uchiura and Nishiura); the city tourism site says a sweet citrus scent drifts there at the autumn peak.'),
          facts: [[L('2027年9月', 'September 2027'), L('日曜（26日）の朝は開催日にあたる。みかんの収穫が9月下旬に始まるとは書かれていない。', 'Sunday the 26th falls on a market day. Nothing says the mikan harvest starts in late September.')]],
          src: [NK('/spot/10051'), NK('/spot/50021')],
        },
      ],
    },
    {
      id: 'toda',
      title: L('戸田・井田（西伊豆側）', 'Heda and Ida (west Izu side)'),
      lead: L('遠方。1日使う計画になる。', 'Far away; plan a full day.'),
      images: [
        {
          src: 'assets/img/heda-monument.jpg',
          width: 1800,
          height: 1350,
          alt: L('戸田の海沿いに立つモニュメント。海と空を背景に、戸田の文字が見える。', 'A monument by the sea in Heda, with the word Heda visible against the sky and water.'),
          caption: L('戸田の海を望むモニュメント（写真提供：ユーザー）', 'A monument overlooking the sea in Heda (photo provided by the user).'),
        },
        {
          src: 'assets/img/heda-harbor.jpg',
          width: 1800,
          height: 1350,
          alt: L('山の斜面から見下ろす戸田の港と集落。山並みの向こうに海が広がる。', 'Heda harbor and town seen from a hillside, with the bay beyond the mountain ridge.'),
          caption: L('山側から望む戸田の港と集落（写真提供：ユーザー）', 'Heda harbor and town from the hillside (photo provided by the user).'),
        },
      ],
      items: [
        {
          id: 'ohama', reach: 'far', ll: [34.975027, 138.764423], sched: {}, conf: 'ok',
          name: L('御浜岬', 'Omisaki (Ohama)'), kana: 'みはまみさき',
          body: L('駿河湾の海流が運んだ土砂でできた砂嘴で、イヌマキ林は静岡県の天然記念物。先端に諸口神社の赤い鳥居があり、富士山が見える。観光協会は戸田の茜色の夕景を紹介している。', 'A sand spit built from sediment carried by Suruga Bay currents; the Inumaki grove is a Shizuoka prefectural natural monument. The red torii of Morokuchi Shrine stands at the tip, with Mt. Fuji beyond. The tourism association highlights Heda\'s crimson sunsets.'),
          src: [NK('/spot/10008'), NK('/spot/50018'), NK('/feature/fujisan-view/top')],
        },
        {
          id: 'heda-museum', reach: 'far', ll: [34.976836, 138.766514], sched: { closed: [3], afterHoliday: true }, conf: 'ok',
          name: L('戸田造船郷土資料博物館・駿河湾深海生物館', 'Heda Shipbuilding Museum and Suruga Bay Deep-sea Life Hall'), kana: 'へだぞうせん きょうどしりょうはくぶつかん',
          body: L('幕末の船「ヘダ号」の造船にかかわる資料の博物館（歴史の章）で、駿河湾の深海生物の標本も約300点ある。', 'A museum on the shipbuilding of the "Heda" schooner in the late Edo period (see the History sheet) and about 300 specimens of Suruga Bay deep-sea life.'),
          facts: [
            [L('時間', 'Hours'), L('9:00〜16:30／水曜・祝日の翌日・年末年始休み。大人200円、子ども100円', '9:00–16:30; closed Wednesdays, the day after a holiday, and the New Year period. Adults 200 yen, children 100 yen')],
            [L('2027年9月', 'September 2027'), L('24日（金）は秋分の日の翌日のため休館の見込み。', 'Friday the 24th is the day after a holiday, so it is expected to be closed.')],
          ],
          src: [NK('/spot/10039')],
        },
        {
          id: 'kurura', reach: 'far', sched: {}, conf: 'ok',
          name: L('道の駅くるら戸田・戸田温泉', 'Michi-no-Eki Kurura Heda and Heda Onsen'), kana: 'みちのえき くるらへだ',
          body: L('温泉施設の「壱の湯」は10:00〜21:00（最終受付20:30）、売店は10:00〜18:00で、無休。戸田温泉は天然温泉100%と市観光サイトにある。', 'The "Ichi no Yu" bath is open 10:00–21:00 (last entry 20:30) and the shop 10:00–18:00, every day. The city tourism site says Heda Onsen is 100% natural hot spring.'),
          src: [NK('/spot/10034'), NK('/spot/10036'), NK('/hayawakari')],
        },
      ],
    },
    {
      id: 'more',
      title: L('そのほか', 'More'),
      lead: L('公式の案内だけを紹介する。', 'We point only to official guidance.'),
      items: [
        {
          id: 'lovelive', reach: 'far', conf: 'ok',
          name: L('「ラブライブ！サンシャイン!!」ゆかりの地', 'Places linked to "Love Live! Sunshine!!"'), kana: 'らぶらいぶ さんしゃいん',
          body: L('市は、作品の舞台が内浦地区であると説明し、出演ユニットAqoursが「燦々ぬまづ大使」を務めている。作品公式の「沼津まちあるきスタンプ」や、車・バイク／公共交通／サイクリングの3つのモデルコースを市が紹介している。作品名・キャラクター・画像には著作権があるため、このサイトでは市の案内へのリンクだけにとどめる。', 'The city explains that the work is set in the Uchiura district and that the featured unit Aqours serves as "Sansan Numazu Ambassador". It introduces an official town-walk stamp rally and three model courses (car or motorbike, public transport, cycling). Because the title, characters, and images are copyrighted, this site only links to the city\'s guidance.'),
          src: [NK('/feature/proudnumazu-lovelivesunshine/proudnumazu-lovelivesunshine'), NK('/feature/lovelive-course/page1')],
        },
        {
          id: 'cycling', reach: 'town', sched: {}, conf: 'ok',
          name: L('シェアサイクルと自転車の休憩所', 'Shared bikes and bicycle pit stops'), kana: 'しぇあさいくる',
          body: L('ハレノヒサイクルは電動アシスト自転車のシェアサイクルで、プラサ ヴェルデ、沼津駅北口駐輪場、沼津港（新鮮館前）、沼津御用邸記念公園、淡島マリンパークなどにポートがある。料金は15分120円、12時間2,500円で、専用アプリのインストールと会員登録が必要。沼津市のバイシクルピットは、店舗などが空気入れ・工具の貸出・休憩場所を提供する登録制度で、登録先に御用邸、道の駅くるら戸田、びゅうおなどがある。', 'Harenohi Cycle is a shared e-assist bike service with ports at Plaza Verde, the Numazu Station north-exit bike park, Numazu Port (in front of Shinsenkan), the Imperial Villa Memorial Park, Awashima Marine Park, and more. It costs 120 yen per 15 minutes or 2,500 yen for 12 hours, and needs the dedicated app and a membership registration. Numazu\'s "Bicycle Pit" scheme registers shops that offer pumps, tools, and rest stops; registered sites include the Imperial Villa, Kurura Heda, and Byuo.'),
          facts: [[L('注意', 'Note'), L('ポートの数や料金は変わりうる。使う前に市の案内で確認する。', 'Ports and prices can change; check the city page before you ride.')]],
          src: [CITY('/kurashi/access/cycle/sharecycle.htm', '沼津市 シェアサイクル', 'Numazu City: shared bikes'), S('プラサ ヴェルデ フロアガイド', 'Plaza Verde floor guide', 'https://www.plazaverde.jp/visitor/facility_guide/'), CITY('/cyclist/cycling/bicycle_pit/', '沼津市 バイシクルピット', 'Numazu City: Bicycle Pit')],
        },
        {
          id: 'fujiview', reach: 'far', conf: 'ok',
          name: L('富士山を眺める場所', 'Places to see Mt. Fuji'), kana: 'ふじさんをながめるばしょ',
          body: L('市の特集ページは、大瀬崎・千本浜・浮島ヶ原・発端丈山・煌めきの丘などを富士山の眺めの名所に挙げている。狩野川の港大橋付近では「逆さ富士」が見えるとも書く。びゅうおの特集は、富士山を見るなら秋と冬がおすすめと述べている。9月は雲で隠れることもあるため、見られたら運がよいくらいに考えておく。', 'The city\'s feature page lists Osezaki, Senbonhama, Ukishimagahara, Hottanjodake, and Kirameki-no-Oka, among others, as Fuji viewpoints, and says an "upside-down Fuji" can be seen on the Kano River near Minato Ohashi bridge. The Byuo feature recommends autumn and winter for viewing Fuji. Clouds can hide it in September, so treat a clear view as a bonus.'),
          src: [NK('/feature/fujisan-view/top'), NK('/hayawakari'), NK('/feature/byuo-lightup/top')],
        },
        {
          id: 'onsen', reach: 'town', conf: 'check',
          name: L('市内の温泉（駿河の湯 坂口屋・万葉の湯・天然温泉ざぶ〜ん）', 'Hot springs in the city (Suruga no Yu Sakaguchiya, Manyo no Yu, Zabun)'), kana: 'おんせん',
          body: L('3軒とも市観光サイトにスポットページがあり、万葉の湯は沼津ICから約1 kmと案内されている。営業時間と料金は確認できていないので、各ページで確かめてほしい。', 'All three have spot pages on the city tourism site, and Manyo no Yu is said to be about 1 km from the Numazu IC. We could not confirm hours or prices; please check each page.'),
          src: [NK('/spot/10043'), NK('/spot/10047'), NK('/spot/10044')],
        },
      ],
    },
  ],
};

