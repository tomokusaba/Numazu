// 「出典」ページ: 作り方、確かさの印の見方、食べログと口コミの扱い、出典の一覧
import { L } from '../lib.mjs';
import { NOTE21, RETRIEVED, S } from './src.mjs';

export const about = {
  title: L('出典', 'Sources'),
  h1: L('このガイドの作り方', 'How this guide was made'),
  lead: L(
    '誰が、いつ、何を根拠に書いたのかを、ここに全部並べる。観光の情報は変わるので、どの情報も「取得日」と「出典」がセットになっている。',
    'Who wrote it, when, and on what basis, all in one place. Tourist information changes, so every fact here comes with a retrieval date and a source.',
  ),
  retrieved: RETRIEVED,
  sections: [
    {
      id: 'principle',
      title: L('作り方と、印の見方', 'Method, and how to read the marks'),
      blocks: [
        {
          type: 'p',
          t: [
            L('このガイドは、PyCon JP 2027に参加する人のための、ボランティアによる非公式の案内。PyCon JPの主催・運営、沼津市、会場、各店とは関係がない。', 'This is an unofficial volunteer guide for people attending PyCon JP 2027. It has no connection with the PyCon JP organizers, the City of Numazu, the venue, or any shop.'),
            L('沼津市公式観光サイト、沼津観光協会、沼津市公式サイト、会場（プラサ ヴェルデ）の公式サイト、各施設・各店の公式サイトを一次情報として当たった。食べ物の章は、筆者のnote記事と食べログも使っている。', 'We went first to the City of Numazu\'s official tourism site, the Numazu Tourism Association, the city\'s official site, the venue\'s official site, and the sites of individual facilities and shops. The food sheets also use the author\'s note article and Tabelog.'),
            L('情報の取得日は2026年12月13日。2027年9月の営業時間・料金・運行・休館はまだ決まっていないものが多いので、出発前に、各項目の出典リンクで確かめてほしい。', 'Information was retrieved on 13 December 2026. Many opening hours, prices, operations, and closures for September 2027 are not fixed yet, so check each entry\'s source link before you go.'),
          ],
        },
        {
          type: 'contacts',
          title: L('印の意味', 'What the marks mean'),
          rows: [
            { k: L('確認済み', 'Verified'), v: L('取得日に、公式ページで内容を確かめた。', 'We checked the content on an official page on the retrieval date.') },
            { k: L('要確認', 'Check'), v: L('時間・料金・休みなどが年や月で変わりやすい、二次情報による、または資料どうしが食い違っている。出典リンクで確かめる。', 'Hours, prices, or closing days change by year or month, the information is secondary, or sources disagree. Confirm at the source link.') },
            { k: L('推測', 'Guess'), v: L('公式の記載ではなく、筆者の見積りや提案。プランのページで、公式の案内と分けて印をつけた。', 'Not from an official source but the author\'s estimate or suggestion. Marked apart from official guidance on the Plan sheet.') },
            { k: L('○ △ ×（会期3日）', '○ △ × (the three days)'), v: L('公表されている定休日のルールから、2027年9月24日（金）・25日（土）・26日（日）を計算した目安。○は定休日などに当たらない、△は要確認、×は休みに当たる見込み。9月23日が秋分の日で、24日は祝日の翌日になることも織り込んでいる。実際の営業カレンダーではない。', 'A hint worked out from published closing rules for Fri 24, Sat 25, and Sun 26 September 2027: a circle means no closing rule applies, a triangle means check, and a cross means closed. It accounts for 23 September being a national holiday, which makes the 24th the day after one. It is not an actual opening calendar.') },
            { k: L('年号の併記', 'Differing years'), v: L('資料によって年号が違うものは、片方を選ばず、両方と出典を並べた。', 'Where sources give different years, we show both with their sources instead of picking one.') },
          ],
        },
      ],
    },
    {
      id: 'tabelog',
      title: L('食べログ・口コミ・note記事の扱い', 'How Tabelog, reviews, and the note article are used'),
      lead: L('グルメは、次のルールで書いた。', 'The gourmet content follows these rules.'),
      blocks: [
        {
          type: 'note',
          title: L('ルール', 'The rules'),
          items: [
            L('店選びは、草場友光のnote記事「沼津駅周辺で食べたいグルメ21選」を軸にした。店のチョイスは、筆者が実際に訪れた経験からのおすすめ。', 'Shops are chosen around 草場友光\'s note article "21 places to eat around Numazu Station", picked from the author\'s own visits.'),
            L('食べログから使ったのは、点数、口コミ件数、予算の帯、営業時間、定休日、席数、予約の可否、駅からの距離といった数字や事実だけ。取得日は2026年12月13日。', 'From Tabelog we used only numbers and facts: score, review count, budget band, hours, closing days, seats, reservation policy, and distance from the station. Retrieved on 13 December 2026.'),
            L('口コミは、読んで傾向を要約したもの。本文の引用も、写真の転載もしていない。各項目の食べログへのリンクから、元の口コミを読める。', 'Reviews were read and their tendencies summarized. We do not quote review text or reuse photos. Each entry links to its Tabelog page for the originals.'),
            L('予算は、食べログの「予算（口コミ集計）」の区分だけを載せた。口コミの本文にだけ出てくる値段は使っていない。', 'Budgets are only Tabelog\'s "budget (aggregated from reviews)" bands. Prices that appear only in review text are not used.'),
            L('食べログは利用者の投稿を含む二次情報で、誤りや古い内容がありうる。公式サイトと食い違うときは、両方を載せた（例：一富士丸の定休日）。', 'Tabelog includes user posts and can be wrong or stale. When it disagrees with an official site, we show both (for example, Ichifujimaru\'s closing day).'),
            L('「初めてなら」の料理は、公式サイトなどで確認できた料理やジャンルからの提案で、筆者が訪問時に注文したものではない。', 'The "For a first visit" dishes are suggestions from official pages and genres, not what the author ordered on a visit.'),
          ],
          src: [NOTE21],
        },
      ],
    },
    {
      id: 'media',
      title: L('写真と図について', 'About photos and figures'),
      blocks: [
        {
          type: 'p',
          t: [
            L('掲載している現地写真は、このガイドのためにご提供いただいたもの。沼津市のフォト＆ムービーライブラリーや各施設の公式サイトからの転載はしていない。', 'The on-location photographs were contributed to this guide. None were reproduced from the city photo library or the venues’ websites.'),
            L('図はすべて、このガイドのために描いた原画のSVG。地図・断面図・フローは概略で、測量図や設計図ではない。', 'All figures are original SVG drawings made for this guide. The map, section, and flow are sketches, not surveys or plans.'),
            L('提供写真には、現地の看板やキャラクターの掲示が写っている。写真内の図柄だけを切り出して素材として使ってはいない。', 'The contributed photographs include signs and character displays at the locations. We have not extracted the artwork from these photographs for use as separate assets.'),
            L('「聖地巡り」では、アニメのキャラクター画像・作中画面・公式イラストを転載せず、実在の場所への行き方、現地での行動ルール、一次情報へのリンクだけを載せる。', 'The Pilgrimage sheet does not reproduce character images, scenes, or official illustrations. It contains only directions to real places, on-site conduct, and links to primary information.'),
          ],
        },
      ],
    },
    {
      id: 'tech',
      title: L('このサイトについて', 'About this site'),
      blocks: [
        {
          type: 'p',
          t: [
            L('静的なHTML・CSS・JavaScriptだけでできている。外部サービスへの通信はなく、アクセス解析も入れていない。JavaScriptがなくても、すべての情報を読める。絞り込みと番号のハイライトだけが、JavaScriptで動く。', 'It is built only from static HTML, CSS, and JavaScript. It makes no requests to external services and has no analytics. All information can be read without JavaScript; only the filters and numeral highlighting use it.'),
            L('印刷すると、リンクのURLが文中に出る。', 'When printed, link URLs appear in the text.'),
          ],
        },
      ],
    },
    {
      id: 'sources',
      title: L('出典の一覧', 'List of sources'),
      lead: L('このガイドが引用しているページを、サイトごとにまとめた。開くと、すべてのリンクが見られる。', 'The pages cited in this guide, grouped by site. Open a group to see every link.'),
      blocks: [{ type: 'sources' }],
    },
  ],
  extra: S('PyCon JP 2027', 'PyCon JP 2027', 'https://2027.pycon.jp'),
};
