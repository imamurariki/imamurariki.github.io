/*
 * 作品データ
 * ------------------------------------------------------------
 * ここに書いた作品が、トップページの一覧と詳細ページ（work.html?id=...）に
 * 自動で表示されます。並び順 ＝ 一覧の表示順です。
 * 詳細ページはすべて同じ形式で、次の順に表示されます（データがない項目は表示されません）。
 *   作品名 → 制作年 → メイン画像 → 概要 → クレジット → 受賞・選考歴 → 展示歴 → リンク → その他の作品画像
 *
 * ■ 作品を追加する手順
 *   1. photo/<フォルダ>/ に写真を 01.jpg, 02.jpg ... の名前で入れる（01 がメイン画像・一覧のサムネイル）
 *   2. 下の作品ブロックを1つコピーして貼り付け、内容を書き換える
 *   3. id は半角英小文字・数字・ハイフンのみ（URLになります。公開後は変えない）
 *   4. node tools/build.mjs を実行（写真を images/works/<id>/photos/ にコピーし、一覧を data/photos.js に書き出します）
 *
 * ■ 日本語・英語
 *   文章は { en: "英語", ja: "日本語" } の形で書きます。段落が複数ある項目は
 *   { en: ["段落1", "段落2"], ja: ["段落1", "段落2"] } です。
 *   作品名は翻訳しません。"LEATHER CELL VEST" のように英語表記の文字列で書きます。
 *
 * ■ 項目（必須は id / title / year / photoDir）
 *   id          URL用ID
 *   title       作品名。固有名詞なので翻訳せず、英語表記の文字列で書く
 *               （日本語表示でも同じ表記。{ en, ja } で書いても英語が使われます）
 *   localizeTitle true の作品だけ title: { en, ja } を表示言語に合わせて切り替える（任意）
 *   year        制作年（作品名の下に表示）
 *   category    カテゴリー（現在は画面に表示していません。将来の再表示用に残しています）
 *   tags        将来のカテゴリー絞り込み用（design / technology / research）。現在は表示に使っていません
 *   summary     一行説明（検索結果・SNSシェア用。画面には表示されません）
 *   photoDir    写真の元フォルダ。01 がメイン画像と一覧のサムネイル、02 以降がページ下部の作品画像
 *               （ファイル名の順。jpg / png / webp / gif）。元フォルダのファイルは変更されません
 *   coverPosition 一覧の正方形サムネイルで切り抜く位置（CSS の object-position。例 "50% 30%" で上寄り）。省略時 "50% 50%"
 *   overviewLead 概要の冒頭に置く実績など（任意、日英対応）
 *   portfolio   概要の冒頭と本文の間に表示するPDFリンク { title, file }（任意）
 *   overview    概要
 *   credits     クレジット [{ label: 役割, value: 名前 }]（複数可。人名は英語表記の文字列）
 *   awards      受賞・選考歴。profile.js の awards の id を参照します（ABOUT と同じ表記・状況で表示）
 *                 [{ id: "japan-leather-award-2026" }]
 *                 関連作品の実績のときは { id: "...", relatedWork: "作品名" }
 *   exhibitions 展示歴。profile.js の exhibitions の id を参照（任意。未設定・空なら非表示）
 *                 [{ id: "ykk-fastening-creation-2027" }]
 *   links       リンク（設定したカテゴリーだけ表示。明示的な空配列は公開準備中などを表示）
 *                 data      3Dデータ [{ title, url, file, description, license, licenseUrl }]
 *                             url = 外部の公開ページ / file = このサイト内のファイル（例 "files/leather-cell-vest/vest.stl"）
 *                             空 [] のときは「公開準備中 / Coming soon」と表示
 *                 articles  掲載歴（掲載記事・外部リンク） [{ title, source, url }]
 *                             空 [] のとき、または url がないときは「追加予定 / To be added」と表示
 *                 software  専用コンフィギュレーターソフトウェア [{ title, url, description }]
 *                             空 [] のとき、または url がないときは「公開準備中 / Coming soon」と表示
 *   draft       true にすると非公開（一覧・詳細に出ません）
 */
window.WORKS = [
  {
    id: "kirigami-bag",
    title: "KIRIGAMI BAG",
    year: "2026",
    category: { en: "Structure / 3D Printing", ja: "構造 / 3Dプリント" },
    tags: ["design", "technology"],
    summary: {
      en: "KIRIGAMI BAG by Riki Imamura is a 3D-printed sheet that opens into a bag when lifted. A custom configurator generates STL files for different shapes and slit patterns.",
      ja: "今村吏希による KIRIGAMI BAG。切り紙に着想を得た、持ち上げると平面から立体へ変形する3Dプリントバッグ。専用ソフトウェアで外形やスリットの配置を調整し、STLデータを生成できる。",
    },
    photoDir: "photo/kirigami-bag",
    overview: {
      en: [
        "A 3D-printed bag inspired by the structure of kirigami, transforming from a flat sheet into a three-dimensional form.",
        "A flat structure incorporating slits is fabricated as a single piece and expands into a three-dimensional bag when lifted. It requires no cutting, sewing, or assembly and can be stored flat when not in use.",
        "Dedicated configurator software has also been developed to generate STL files for 3D printing by parametrically adjusting the bag’s outline, slit arrangement, thickness, and other design parameters. This enables users to design and fabricate bags tailored to their individual needs and preferences.",
      ],
      ja: [
        "切り紙の構造に着想を得た、平面から立体へと変形する3Dプリントバッグ。",
        "スリットを設けた平面形状を一体造形し、持ち上げることで立体的なバッグへと展開する。裁断・縫製・組立工程を一切必要とせず、使用しない際には平面状に収納することができる。",
        "さらに、バッグの外形やスリットの配置、厚みなどをパラメータとして調整し、3Dプリントに使用するSTLデータを生成する専用のコンフィギュレーターソフトウェアを開発。用途や好みに応じたバッグの設計・制作を可能にしている。",
      ],
    },
    credits: [
      { label: { en: "Design", ja: "デザイン" }, value: "Riki Imamura" },
      { label: { en: "Software", ja: "ソフトウェア" }, value: "Riki Imamura" },
    ],
  },

  {
    id: "nuishiru",
    title: { en: "NUISHIRU", ja: "ぬいしる" },
    localizeTitle: true,
    year: "2026",
    summary: {
      en: "NUISHIRU by Riki Imamura: a system for creating flexible, sew-on tactile tags with braille and raised patterns using NUISHIRU CAD and 3D printing, tailored to individual tactile perception and uses.",
      ja: "今村吏希による「ぬいしる」。ぬいしる CADと3Dプリンタを用い、触知のしやすさの個人差や用途に応じて、点字や凹凸の模様を備えた柔軟な縫いつけ式触知タグを制作するシステム。",
    },
    photoDir: "photo/nuishiru",
    portfolio: {
      title: { en: "View full portfolio (PDF)", ja: "ポートフォリオはこちら（PDF）" },
      file: "files/nuishiru_portfolio.pdf",
    },
    overview: {
      en: [
        "NUISHIRU is a system for creating tactile tags that convey information through braille and raised patterns, designed primarily for people who are blind or have low vision. The tags can be sewn onto fabric items such as clothing and bags.",
        "Using dedicated configurator software called “NUISHIRU CAD,” users can freely customize the size, outline, braille content, and pattern structure of a tag to generate a 3D model. The resulting model can then be 3D printed to produce a flexible “NUISHIRU TAG.”",
        "The project aims to establish a universal fabrication system that enables anyone, anywhere, at any time, to create soft tactile markers tailored to individual differences in tactile perception and intended uses.",
      ],
      ja: [
        "主に視覚障害のある人を対象とした、点字や凹凸の模様によって情報を伝える触知タグの制作システム。制作したタグは、衣服やバッグなどの布地に縫いつけることができる。",
        "専用のコンフィギュレーターソフトウェア「ぬいしる CAD」を用いて、タグの大きさや外形、点字の内容、模様の構造などを自由に調整し、3Dモデルを生成する。生成した3Dモデルを3Dプリンタで造形することで、柔軟性のある「ぬいしるタグ」を制作することができる。",
        "いつでも、誰でも、どこでも、触知のしやすさの個人差や用途に応じた、柔らかな「触って分かる目印」を制作できるユニバーサルな仕組みを目指す。",
      ],
    },
    credits: [
      { label: { en: "Design", ja: "デザイン" }, value: "Riki Imamura" },
      { label: { en: "Software", ja: "ソフトウェア" }, value: "Riki Imamura" },
    ],
    links: {
      software: [
        {
          title: { en: "NUISHIRU CAD", ja: "ぬいしるCAD" },
          url: "https://nuishiru-cad.vercel.app",
          description: {
            en: "A dedicated web application for generating 3D models of NUISHIRU tags in STL format. The generated data can be used to produce NUISHIRU tags with a 3D printer.",
            ja: "ぬいしるタグの3Dデータ（STL形式）を生成するための専用Webアプリです。生成したデータを使って、3Dプリンタでぬいしるタグを制作できます。",
          },
        },
      ],
    },
  },

  {
    id: "curve-cell",
    title: "CURVE CELL BAG (HEXA)",
    year: "2026",
    category: { en: "Structure / 3D Printing", ja: "構造 / 3Dプリント" },
    tags: ["design", "technology"],
    summary: {
      en: "CURVE CELL BAG (HEXA) by Riki Imamura: a modular bag of “CURVE CELL” units made with 3D-printed components and YKK’s PLANCER® snap fasteners, joined without adhesives.",
      ja: "今村吏希による CURVE CELL BAG (HEXA)。3DプリントパーツとYKKのスナップボタン「PLANCER®」によるユニット「CURVE CELL」を、接着剤を使わずに組み合わせたモジュール式のバッグ。",
    },
    photoDir: "photo/C",
    overviewLead: {
      en: "Selected work in the Fashion Goods Category of the 26th YKK FASTENING AWARDS.",
      ja: "第26回YKKファスニングアワードファッショングッズ部門入選作品。",
    },
    portfolio: {
      title: { en: "View full portfolio (PDF)", ja: "ポートフォリオはこちら（PDF）" },
      file: "files/ykk_portfolio.pdf",
    },
    overview: {
      en: [
        "CURVE CELL BAG (HEXA) is a modular bag constructed from individual “CURVE CELL” units made with 3D-printed components and YKK’s PLANCER® snap fasteners.",
        "Inspired by the interlacing structure of plain-woven fabric, the units are connected without the use of adhesives.",
        "By rearranging the CURVE CELL units, the bag can be adapted in size and color to suit different uses and preferences. Its modular construction also allows individual units to be replaced or repaired.",
      ],
      ja: [
        "3DプリントパーツとYKKのスナップボタン「PLANCER®」から構成される独自のユニット「CURVE CELL」を組み合わせた、モジュール式のバッグ。",
        "布地の平織りに着想を得た独特の構造により、接着剤を一切使用せずに各ユニットを接合している。",
        "CURVE CELLを組み替えることで、用途や好みに応じたサイズやカラーへの変更が可能であり、個々のユニットの交換・修理にも対応している。",
      ],
    },
    credits: [
      { label: { en: "Design", ja: "デザイン" }, value: "Riki Imamura" },
      {
        label: { en: "Intellectual Property Rights", ja: "知的財産権" },
        value: {
          en: "Assigned to YKK Corporation or its designated company under the entry rules of the 26th YKK FASTENING AWARDS (2026).",
          ja: "第26回YKKファスニングアワード（2026年度）の募集要項に基づき、YKK株式会社またはその指定会社に譲渡。",
        },
      },
    ],
    awards: [{ id: "ykk-fastening-awards-26" }],
    exhibitions: [
      { id: "ykk-fastening-creation-2027" },
    ],
    links: {
      data: [
        {
          title: { en: "3D Model & Printing Guide (ZIP)", ja: "3Dモデル・プリントガイド(ZIP)" },
          url: "https://github.com/imamurariki/curve-cell-bag/releases/download/v1.0.0/curve-cell-bag.zip",
          description: {
            en: "Includes 3D-printable CURVE CELL components and a printing guide. This is not a complete 3D model of the assembled bag.",
            ja: "CURVE CELL BAG (HEXA)に使用した3Dプリント用セルパーツとプリントガイドを収録しています。完成したバッグ全体の3Dモデルではありません。",
          },
          license: {
            en: "3D model (STL): CC BY-NC 4.0. Non-commercial use, modification and redistribution are permitted with attribution, a license link and an indication of changes.",
            ja: "3Dモデル（STL）：CC BY-NC 4.0。作者表記・ライセンスへのリンク・改変の明示を条件に、非営利での利用・改変・再配布が可能です。",
          },
          licenseUrl: "https://github.com/imamurariki/curve-cell-bag/blob/main/LICENSE.md",
        },
      ],
    },
  },

  {
    id: "extended-skin",
    title: "EXTENDED SKIN",
    year: "2026",
    category: { en: "Fashion Design / 3D Printing", ja: "ファッションデザイン / 3Dプリント" },
    tags: ["design", "technology"],
    summary: {
      en: "EXTENDED SKIN by Riki Imamura explores clothing as an extension of the skin. Textiles are 3D printed directly in garment pattern shapes with distinct properties for each part.",
      ja: "今村吏希による EXTENDED SKIN。肌の拡張による身体表現を探求し、パーツごとに構造を変えたテキスタイルを衣服の型紙形状に直接3Dプリントすることで、裁断時の端材をなくした作品。",
    },
    photoDir: "photo/extended-skin",
    overviewLead: {
      en: "A work that passed the first screening of Next Fashion Designer of Tokyo 2027 (Free Category).",
      ja: "Next Fashion Designer of Tokyo 2027（フリー部門） 一次審査通過作品。",
    },
    overview: {
      en: [
        "Today, it has become common to select clothing based on physical characteristics, including skin tone and body shape, through approaches such as personal color analysis and body shape analysis.",
        "EXTENDED SKIN questions this relationship and explores new forms of bodily expression by extending the skin itself.",
        "Garment pattern pieces are directly fabricated using 3D printing to express the extension of the skin. Eliminating the cutting process also eliminates material offcuts generated during cutting.",
        "By employing different structures of custom-developed 3D-printed textiles, individual garment components can exhibit distinct functional properties while using the same material.",
      ],
      ja: [
        "現代では、パーソナルカラー診断や骨格診断など、肌をはじめとする身体的特徴を基準に衣服を選ぶことが一般的になっている。",
        "EXTENDED SKINは、こうした関係性を問い直し、肌そのものを拡張することで、新たな身体表現を追求する試みである。",
        "3Dプリンタを用いて衣服の型紙形状を直接造形することで、皮膚の拡張を表現する。また、裁断工程を省くことで、裁断時に発生する端材をなくしている。",
        "独自に開発した3Dプリントテキスタイルの構造を使い分けることで、同一の素材を用いながらも、パーツごとに異なる機能性を持たせている。",
      ],
    },
    credits: [{ label: { en: "Design", ja: "デザイン" }, value: "Riki Imamura" }],
    awards: [{ id: "nfdt-2027" }],
  },

  {
    id: "leather-cell-vest",
    title: "LEATHER CELL VEST",
    year: "2026",
    category: { en: "Fashion Design / 3D Printing", ja: "ファッションデザイン / 3Dプリント" },
    tags: ["design", "technology"],
    summary: {
      en: "LEATHER CELL VEST by Riki Imamura: a modular vest assembled from “LEATHER CELL” units made of 3D-printed components and 0.3 mm-thick sheepskin leather.",
      ja: "今村吏希による LEATHER CELL VEST。3Dプリントパーツと0.3mm厚のシープレザーによるユニット「LEATHER CELL」を組み合わせたモジュール式のベスト。",
    },
    photoDir: "photo/L",
    overviewLead: {
      en: "Grand Prix-winning work of the Japan Leather Award 2026.",
      ja: "ジャパンレザーアワード2026グランプリ作品。",
    },
    overview: {
      en: [
        "Conventional leather garments are made by cutting materials according to patterns and assembling them through sewing, making localized repairs and significant changes to the silhouette difficult.",
        "LEATHER CELL VEST proposes an alternative approach to garment construction through a modular system.",
        "Individual units called “LEATHER CELL,” made from 3D-printed components and 0.3 mm-thick sheepskin leather, are assembled to follow the contours of the body. This structure allows individual units to be replaced or repaired, while also enabling the silhouette to be reconfigured.",
      ],
      ja: [
        "従来のレザー衣服は、型紙に沿って素材を裁断し、縫製によって仕立てられるため、部分的な修理や大幅なシルエットの変更が難しい。",
        "LEATHER CELL VESTは、こうした課題に対してモジュール構造による新たな衣服のあり方を提案する作品である。",
        "3Dプリントパーツと0.3mm厚のシープレザーから構成される独自のユニット「LEATHER CELL」を、身体の形状に沿って組み合わせることで、個々のユニットの交換・修理や、組み替えによるシルエットの変更を可能にしている。",
      ],
    },
    credits: [{ label: { en: "Design", ja: "デザイン" }, value: "Riki Imamura" }],
    awards: [{ id: "japan-leather-award-2026" }],
    exhibitions: [{ id: "japan-leather-award-2026-exhibition" }],
    links: {
      data: [
        {
          title: { en: "3D Model & Printing Guide (ZIP)", ja: "3Dモデル・プリントガイド(ZIP)" },
          url: "https://github.com/imamurariki/leather-cell-vest/releases/download/v1.0.0/leather-cell-vest.zip",
          description: {
            en: "Includes 3D-printable LEATHER CELL components and a printing guide. This is not a complete 3D model of the assembled vest.",
            ja: "LEATHER CELL VESTに使用した3Dプリント用セルパーツとプリントガイドを収録しています。完成したベスト全体の3Dモデルではありません。",
          },
          license: {
            en: "3D model (STL): CC BY-NC 4.0. Non-commercial use, modification and redistribution are permitted with attribution, a license link and an indication of changes.",
            ja: "3Dモデル（STL）：CC BY-NC 4.0。作者表記・ライセンスへのリンク・改変の明示を条件に、非営利での利用・改変・再配布が可能です。",
          },
          licenseUrl: "https://github.com/imamurariki/leather-cell-vest/blob/main/LICENSE.md",
        },
      ],
      articles: [
        {
          title: { en: "Japan Leather Award 2026 — Project Page", ja: "ジャパンレザーアワード2026 作品掲載ページ" },
          url: "https://award.jlia.or.jp/2026/list/detail.php?no=J26A-0494",
        },
        {
          title: { en: "Japan Leather Award 2026 — Winner Interview", ja: "ジャパンレザーアワード2026 受賞者インタビュー" },
          url: "https://award.jlia.or.jp/interview/2026/imamura/",
        },
      ],
    },
  },

  {
    id: "3d-printed-textiles",
    title: "3D PRINTED TEXTILE FASHION",
    year: "2026",
    category: { en: "Textile / 3D Printing", ja: "テキスタイル / 3Dプリント" },
    tags: ["research", "technology"],
    summary: {
      en: "3D PRINTED TEXTILE FASHION by Riki Imamura: directly 3D-printed garment-pattern textiles and custom DXF-to-STL software for efficient, sustainable garment production.",
      ja: "今村吏希による 3D PRINTED TEXTILE FASHION。衣服の型紙形状にテキスタイルを直接3Dプリントし、独自のDXF・STL変換ソフトウェアとともに、効率的でサステナブルな衣服制作を目指す。",
    },
    photoDir: "photo/3",
    overview: {
      en: [
        "A new approach to garment manufacturing that uses 3D printing to fabricate textiles directly in the shapes of garment patterns.",
        "By directly fabricating textiles in the shapes of garment patterns and eliminating the cutting process, material offcuts generated during cutting can be significantly reduced. Controlling the textile structure and thickness also enables properties such as strength, flexibility, and stretchability to be tailored to specific applications.",
        "Custom software has also been developed to import garment pattern data in DXF format and generate STL files for 3D printing. The textile structure and thickness can be parametrically adjusted to generate fabrication data suited to specific applications.",
        "By integrating pattern design and textile fabrication into a single digital workflow, this project aims to enable more efficient and sustainable garment production.",
      ],
      ja: [
        "3Dプリンタを用いて衣服の型紙形状を直接造形する、新たな衣服の製造方法。",
        "型紙の形状に合わせてテキスタイルを直接造形し、裁断工程を省くことで、裁断時に発生する端材を大幅に削減できる。また、テキスタイルの構造や厚みを制御することで、強度や柔軟性、伸縮性など、用途に応じた特性を持たせることができる。",
        "さらに、衣服の型紙のDXFデータを読み込み、3Dプリントに使用するSTLデータを生成する独自のソフトウェアを開発。テキスタイルの構造や厚みをパラメータとして調整することで、用途に応じた造形データを生成できる。",
        "これにより、パターン設計からテキスタイルの造形までをデジタル上で一体化し、より効率的でサステナブルな衣服制作の実現を目指す。",
      ],
    },
    credits: [
      { label: { en: "Design", ja: "デザイン" }, value: "Riki Imamura" },
      { label: { en: "Software", ja: "ソフトウェア" }, value: "Riki Imamura" },
    ],
    // 関連作品（ZERO CUT PATTERN / EXTENDED SKIN）での実績。テキスタイル研究そのものの受賞ではない
    awards: [
      { id: "nippori-2026", relatedWork: "ZERO CUT PATTERN" },
      { id: "nfdt-2027", relatedWork: "EXTENDED SKIN" },
    ],
    exhibitions: [
      { id: "nippori-fashion-design-contest-2026-exhibition" },
    ],
    // links: { data: [], articles: [] },  // 追加すると LINKS が表示されます
  },
];
