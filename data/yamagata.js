const YAMAGATA_DATA = {
  "city": "山形市",
  "facilities": [
    {
      "id": "energy-tateyagawa",
      "name": "エネルギー回収施設（立谷川）",
      "type": "可燃ごみ処理施設",
      "address": "山形市大字漆山字中川原4019番地7",
      "phone": "023-686-6025",
      "businessDays": {
        "monday": true,
        "tuesday": true,
        "wednesday": true,
        "thursday": true,
        "friday": true,
        "saturday": true,
        "sunday": false
      },
      "holidays": "open",
      "closedPeriod": "1/1〜1/3",
      "openTime": "09:00",
      "closeTime": "16:00",
      "saturdayCloseTime": "12:00",
      "feePerUnit": {
        "price": 140,
        "unit": "10kg"
      },
      "notes": "可燃粗大ごみは1辺の長さ1.8m以下、重量80kg以下。自己搬入（持ち込み）の場合、粗大ごみ用証紙は不要です（証紙は収集依頼時のみ必要）。",
      "accepts": [
        "もやせるごみ",
        "プラスチック類",
        "可燃性粗大ごみ",
        "ふとん類"
      ],
      "items": [
        {
          "name": "生ごみ",
          "category": "もやせるごみ",
          "preparation": "水をよく切ってから出す",
          "notes": "",
          "reading": "なまごみ"
        },
        {
          "name": "紙くず",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かみくず"
        },
        {
          "name": "木くず",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "きくず"
        },
        {
          "name": "落ち葉・草",
          "category": "もやせるごみ",
          "preparation": "土を落として指定ごみ袋に入れる",
          "notes": "",
          "reading": "おちば・くさ"
        },
        {
          "name": "衣類・古布",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "いるい・ふるぬの"
        },
        {
          "name": "ゴム・革製品",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ごむ・かわせいひん"
        },
        {
          "name": "食用油",
          "category": "もやせるごみ",
          "preparation": "布や紙に染み込ませるか凝固剤で固める",
          "notes": "",
          "reading": "しょくようあぶら"
        },
        {
          "name": "紙おむつ",
          "category": "もやせるごみ",
          "preparation": "汚物を取り除いてから出す",
          "notes": "",
          "reading": "かみおむつ"
        },
        {
          "name": "ぬいぐるみ",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぬいぐるみ"
        },
        {
          "name": "木製品（まな板、はし等）",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "もくせいひん（まないた、はしとう）"
        },
        {
          "name": "カーペット（布製）",
          "category": "もやせるごみ",
          "preparation": "1m以内に切る。切れない場合は可燃性粗大ごみ",
          "notes": "",
          "reading": "かーぺっと（ぬのせい）"
        },
        {
          "name": "ウレタンマットレス",
          "category": "もやせるごみ",
          "preparation": "1m以内に切る",
          "notes": "",
          "reading": "うれたんまっとれす"
        },
        {
          "name": "シーツ",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる。ふとん類とは別",
          "notes": "",
          "reading": "しーつ"
        },
        {
          "name": "靴・スリッパ",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "くつ・すりっぱ"
        },
        {
          "name": "カバン・バッグ",
          "category": "もやせるごみ",
          "preparation": "金属部品は外して雑貨品へ。指定ごみ袋に入れる",
          "notes": "",
          "reading": "かばん・ばっぐ"
        },
        {
          "name": "ベルト（革・布）",
          "category": "もやせるごみ",
          "preparation": "金属バックルは外して雑貨品へ",
          "notes": "",
          "reading": "べると（かわ・ぬの）"
        },
        {
          "name": "ぞうきん・タオル",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぞうきん・たおる"
        },
        {
          "name": "紙パック（内側が白いもの）",
          "category": "もやせるごみ",
          "preparation": "洗って切り開いて乾かす。リサイクル推奨",
          "notes": "内側が銀色のものはもやせるごみ",
          "reading": "かみぱっく（うちがわがしろいもの）"
        },
        {
          "name": "写真・アルバム",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "しゃしん・あるばむ"
        },
        {
          "name": "保冷剤",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ほれいざい"
        },
        {
          "name": "使い捨てカイロ",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "つかいすてかいろ"
        },
        {
          "name": "線香・ろうそく",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "せんこう・ろうそく"
        },
        {
          "name": "乾燥剤",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かんそうざい"
        },
        {
          "name": "花火（使用済み）",
          "category": "もやせるごみ",
          "preparation": "水に浸してから指定ごみ袋に入れる",
          "notes": "",
          "reading": "はなび（しようずみ）"
        },
        {
          "name": "マッチ",
          "category": "もやせるごみ",
          "preparation": "水に浸してから指定ごみ袋に入れる",
          "notes": "",
          "reading": "まっち"
        },
        {
          "name": "貝殻",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かいがら"
        },
        {
          "name": "猫砂",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ねこすな"
        },
        {
          "name": "ペットのふん",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぺっとのふん"
        },
        {
          "name": "紙コップ・紙皿",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かみこっぷ・かみざら"
        },
        {
          "name": "ティッシュペーパー",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "てぃっしゅぺーぱー"
        },
        {
          "name": "湿布",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "しっぷ"
        },
        {
          "name": "竹製品",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "たけせいひん"
        },
        {
          "name": "わら製品（しめ縄等）",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "わらせいひん（しめなわとう）"
        },
        {
          "name": "プラスチック製品",
          "category": "プラスチック類",
          "preparation": "汚れを落として指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぷらすちっくせいひん"
        },
        {
          "name": "発泡スチロール",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "はっぽうすちろーる"
        },
        {
          "name": "ビニール袋",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "びにーるぶくろ"
        },
        {
          "name": "バケツ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ばけつ"
        },
        {
          "name": "ハンガー（プラスチック製）",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "はんがー（ぷらすちっくせい）"
        },
        {
          "name": "CDケース",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "しーでぃーけーす"
        },
        {
          "name": "ビデオテープ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "びでおてーぷ"
        },
        {
          "name": "レコード盤",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "れこーどばん"
        },
        {
          "name": "クリアファイル",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "くりあふぁいる"
        },
        {
          "name": "食品トレー",
          "category": "プラスチック類",
          "preparation": "洗って指定ごみ袋に入れる。スーパー店頭回収も可",
          "notes": "",
          "reading": "しょくひんとれー"
        },
        {
          "name": "ペットボトルキャップ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぺっとぼとるきゃっぷ"
        },
        {
          "name": "スポンジ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "すぽんじ"
        },
        {
          "name": "歯ブラシ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "はぶらし"
        },
        {
          "name": "ストロー",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "すとろー"
        },
        {
          "name": "プランター（プラスチック製）",
          "category": "プラスチック類",
          "preparation": "土を落として指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぷらんたー（ぷらすちっくせい）"
        },
        {
          "name": "洗面器（プラスチック製）",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "せんめんき（ぷらすちっくせい）"
        },
        {
          "name": "タッパー",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "たっぱー"
        },
        {
          "name": "ふとん（綿布団）",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "エネルギー回収施設へ搬入。自己搬入の場合は収集シール不要",
          "reading": "ふとん（めんぶとん）"
        },
        {
          "name": "羽毛布団",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "うもうぶとん"
        },
        {
          "name": "こたつ布団",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "こたつぶとん"
        },
        {
          "name": "毛布",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "もうふ"
        },
        {
          "name": "タオルケット",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "たおるけっと"
        },
        {
          "name": "座布団",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "ざぶとん"
        },
        {
          "name": "枕",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "まくら"
        },
        {
          "name": "クッション",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "くっしょん"
        },
        {
          "name": "たんす（木製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る。1辺1.8m以下、80kg以下",
          "notes": "粗大ごみ用証紙500円。自己搬入の場合は証紙不要（重量に応じた処理手数料がかかります）",
          "reading": "たんす（もくせい）"
        },
        {
          "name": "本棚（木製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "ほんだな（もくせい）"
        },
        {
          "name": "テーブル（木製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "てーぶる（もくせい）"
        },
        {
          "name": "食卓テーブル",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "しょくたくてーぶる"
        },
        {
          "name": "ソファー（布・木製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る。スプリング入りは不可",
          "notes": "スプリング入りは立谷川リサイクルセンターへ。自己搬入の場合は証紙不要",
          "reading": "そふぁー（ぬの・もくせい）"
        },
        {
          "name": "学習机",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "がくしゅうづくえ"
        },
        {
          "name": "サイドボード",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "さいどぼーど"
        },
        {
          "name": "木製ベッド",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る。パイプベッドは立谷川リサイクルセンターへ",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "もくせいべっど"
        },
        {
          "name": "ステレオ（木製キャビネット）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "すてれお（もくせいきゃびねっと）"
        },
        {
          "name": "カーペット（大型）",
          "category": "可燃性粗大ごみ",
          "preparation": "袋に入らないもの。粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "かーぺっと（おおがた）"
        },
        {
          "name": "ミシン台（木製部分）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "みしんだい（もくせいぶぶん）"
        },
        {
          "name": "じゅうたん",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "じゅうたん"
        },
        {
          "name": "洗面台",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "せんめんだい"
        },
        {
          "name": "オルガン",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "おるがん"
        },
        {
          "name": "エレクトーン",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "えれくとーん"
        },
        {
          "name": "衣装ケース（プラスチック製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "袋に入るものはプラスチック類。自己搬入の場合は証紙不要",
          "reading": "いしょうけーす（ぷらすちっくせい）"
        },
        {
          "name": "こたつ机",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "こたつづくえ"
        },
        {
          "name": "食器棚",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "しょっきだな"
        },
        {
          "name": "すだれ",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "すだれ"
        },
        {
          "name": "畳",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "たたみ"
        },
        {
          "name": "障子・ふすま",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "しょうじ・ふすま"
        },
        {
          "name": "ブルーシート",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "袋に入るものはプラスチック類。自己搬入の場合は証紙不要",
          "reading": "ぶるーしーと"
        },
        {
          "name": "アコーディオンカーテン",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "あこーでぃおんかーてん"
        },
        {
          "name": "カーテン",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る。袋に入るものはもやせるごみ",
          "notes": "金属フックは外して雑貨品へ。自己搬入の場合は証紙不要",
          "reading": "かーてん"
        },
        {
          "name": "ゴルフバッグ",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "ごるふばっぐ"
        }
      ]
    },
    {
      "id": "energy-kawaguchi",
      "name": "エネルギー回収施設（川口）",
      "type": "可燃ごみ処理施設",
      "address": "上山市川口字五反田854番1",
      "phone": "023-672-2711",
      "businessDays": {
        "monday": true,
        "tuesday": true,
        "wednesday": true,
        "thursday": true,
        "friday": true,
        "saturday": true,
        "sunday": false
      },
      "holidays": "open",
      "closedPeriod": "1/1〜1/3",
      "openTime": "09:00",
      "closeTime": "16:00",
      "saturdayCloseTime": "12:00",
      "feePerUnit": {
        "price": 140,
        "unit": "10kg"
      },
      "notes": "可燃粗大ごみは1辺の長さ1.8m以下、重量80kg以下。自己搬入（持ち込み）の場合、粗大ごみ用証紙は不要です（証紙は収集依頼時のみ必要）。",
      "accepts": [
        "もやせるごみ",
        "プラスチック類",
        "可燃性粗大ごみ",
        "ふとん類"
      ],
      "items": [
        {
          "name": "生ごみ",
          "category": "もやせるごみ",
          "preparation": "水をよく切ってから出す",
          "notes": "",
          "reading": "なまごみ"
        },
        {
          "name": "紙くず",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かみくず"
        },
        {
          "name": "木くず",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "きくず"
        },
        {
          "name": "落ち葉・草",
          "category": "もやせるごみ",
          "preparation": "土を落として指定ごみ袋に入れる",
          "notes": "",
          "reading": "おちば・くさ"
        },
        {
          "name": "衣類・古布",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "いるい・ふるぬの"
        },
        {
          "name": "ゴム・革製品",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ごむ・かわせいひん"
        },
        {
          "name": "食用油",
          "category": "もやせるごみ",
          "preparation": "布や紙に染み込ませるか凝固剤で固める",
          "notes": "",
          "reading": "しょくようあぶら"
        },
        {
          "name": "紙おむつ",
          "category": "もやせるごみ",
          "preparation": "汚物を取り除いてから出す",
          "notes": "",
          "reading": "かみおむつ"
        },
        {
          "name": "ぬいぐるみ",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぬいぐるみ"
        },
        {
          "name": "木製品（まな板、はし等）",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "もくせいひん（まないた、はしとう）"
        },
        {
          "name": "カーペット（布製）",
          "category": "もやせるごみ",
          "preparation": "1m以内に切る。切れない場合は可燃性粗大ごみ",
          "notes": "",
          "reading": "かーぺっと（ぬのせい）"
        },
        {
          "name": "ウレタンマットレス",
          "category": "もやせるごみ",
          "preparation": "1m以内に切る",
          "notes": "",
          "reading": "うれたんまっとれす"
        },
        {
          "name": "シーツ",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる。ふとん類とは別",
          "notes": "",
          "reading": "しーつ"
        },
        {
          "name": "靴・スリッパ",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "くつ・すりっぱ"
        },
        {
          "name": "カバン・バッグ",
          "category": "もやせるごみ",
          "preparation": "金属部品は外して雑貨品へ。指定ごみ袋に入れる",
          "notes": "",
          "reading": "かばん・ばっぐ"
        },
        {
          "name": "ベルト（革・布）",
          "category": "もやせるごみ",
          "preparation": "金属バックルは外して雑貨品へ",
          "notes": "",
          "reading": "べると（かわ・ぬの）"
        },
        {
          "name": "ぞうきん・タオル",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぞうきん・たおる"
        },
        {
          "name": "紙パック（内側が白いもの）",
          "category": "もやせるごみ",
          "preparation": "洗って切り開いて乾かす。リサイクル推奨",
          "notes": "内側が銀色のものはもやせるごみ",
          "reading": "かみぱっく（うちがわがしろいもの）"
        },
        {
          "name": "写真・アルバム",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "しゃしん・あるばむ"
        },
        {
          "name": "保冷剤",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ほれいざい"
        },
        {
          "name": "使い捨てカイロ",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "つかいすてかいろ"
        },
        {
          "name": "線香・ろうそく",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "せんこう・ろうそく"
        },
        {
          "name": "乾燥剤",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かんそうざい"
        },
        {
          "name": "花火（使用済み）",
          "category": "もやせるごみ",
          "preparation": "水に浸してから指定ごみ袋に入れる",
          "notes": "",
          "reading": "はなび（しようずみ）"
        },
        {
          "name": "マッチ",
          "category": "もやせるごみ",
          "preparation": "水に浸してから指定ごみ袋に入れる",
          "notes": "",
          "reading": "まっち"
        },
        {
          "name": "貝殻",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かいがら"
        },
        {
          "name": "猫砂",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ねこすな"
        },
        {
          "name": "ペットのふん",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぺっとのふん"
        },
        {
          "name": "紙コップ・紙皿",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かみこっぷ・かみざら"
        },
        {
          "name": "ティッシュペーパー",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "てぃっしゅぺーぱー"
        },
        {
          "name": "湿布",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "しっぷ"
        },
        {
          "name": "竹製品",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "たけせいひん"
        },
        {
          "name": "わら製品（しめ縄等）",
          "category": "もやせるごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "わらせいひん（しめなわとう）"
        },
        {
          "name": "プラスチック製品",
          "category": "プラスチック類",
          "preparation": "汚れを落として指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぷらすちっくせいひん"
        },
        {
          "name": "発泡スチロール",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "はっぽうすちろーる"
        },
        {
          "name": "ビニール袋",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "びにーるぶくろ"
        },
        {
          "name": "バケツ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ばけつ"
        },
        {
          "name": "ハンガー（プラスチック製）",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "はんがー（ぷらすちっくせい）"
        },
        {
          "name": "CDケース",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "しーでぃーけーす"
        },
        {
          "name": "ビデオテープ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "びでおてーぷ"
        },
        {
          "name": "レコード盤",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "れこーどばん"
        },
        {
          "name": "クリアファイル",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "くりあふぁいる"
        },
        {
          "name": "食品トレー",
          "category": "プラスチック類",
          "preparation": "洗って指定ごみ袋に入れる。スーパー店頭回収も可",
          "notes": "",
          "reading": "しょくひんとれー"
        },
        {
          "name": "ペットボトルキャップ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぺっとぼとるきゃっぷ"
        },
        {
          "name": "スポンジ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "すぽんじ"
        },
        {
          "name": "歯ブラシ",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "はぶらし"
        },
        {
          "name": "ストロー",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "すとろー"
        },
        {
          "name": "プランター（プラスチック製）",
          "category": "プラスチック類",
          "preparation": "土を落として指定ごみ袋に入れる",
          "notes": "",
          "reading": "ぷらんたー（ぷらすちっくせい）"
        },
        {
          "name": "洗面器（プラスチック製）",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "せんめんき（ぷらすちっくせい）"
        },
        {
          "name": "タッパー",
          "category": "プラスチック類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "たっぱー"
        },
        {
          "name": "ふとん（綿布団）",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "エネルギー回収施設へ搬入。自己搬入の場合は収集シール不要",
          "reading": "ふとん（めんぶとん）"
        },
        {
          "name": "羽毛布団",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "うもうぶとん"
        },
        {
          "name": "こたつ布団",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "こたつぶとん"
        },
        {
          "name": "毛布",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "もうふ"
        },
        {
          "name": "タオルケット",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "たおるけっと"
        },
        {
          "name": "座布団",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "ざぶとん"
        },
        {
          "name": "枕",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "まくら"
        },
        {
          "name": "クッション",
          "category": "ふとん類",
          "preparation": "1点につき1枚共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "くっしょん"
        },
        {
          "name": "たんす（木製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る。1辺1.8m以下、80kg以下",
          "notes": "粗大ごみ用証紙500円。自己搬入の場合は証紙不要（重量に応じた処理手数料がかかります）",
          "reading": "たんす（もくせい）"
        },
        {
          "name": "本棚（木製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "ほんだな（もくせい）"
        },
        {
          "name": "テーブル（木製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "てーぶる（もくせい）"
        },
        {
          "name": "食卓テーブル",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "しょくたくてーぶる"
        },
        {
          "name": "ソファー（布・木製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る。スプリング入りは不可",
          "notes": "スプリング入りは立谷川リサイクルセンターへ。自己搬入の場合は証紙不要",
          "reading": "そふぁー（ぬの・もくせい）"
        },
        {
          "name": "学習机",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "がくしゅうづくえ"
        },
        {
          "name": "サイドボード",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "さいどぼーど"
        },
        {
          "name": "木製ベッド",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る。パイプベッドは立谷川リサイクルセンターへ",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "もくせいべっど"
        },
        {
          "name": "ステレオ（木製キャビネット）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "すてれお（もくせいきゃびねっと）"
        },
        {
          "name": "カーペット（大型）",
          "category": "可燃性粗大ごみ",
          "preparation": "袋に入らないもの。粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "かーぺっと（おおがた）"
        },
        {
          "name": "ミシン台（木製部分）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "みしんだい（もくせいぶぶん）"
        },
        {
          "name": "じゅうたん",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "じゅうたん"
        },
        {
          "name": "洗面台",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "せんめんだい"
        },
        {
          "name": "オルガン",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "おるがん"
        },
        {
          "name": "エレクトーン",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "えれくとーん"
        },
        {
          "name": "衣装ケース（プラスチック製）",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "袋に入るものはプラスチック類。自己搬入の場合は証紙不要",
          "reading": "いしょうけーす（ぷらすちっくせい）"
        },
        {
          "name": "こたつ机",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "こたつづくえ"
        },
        {
          "name": "食器棚",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "しょっきだな"
        },
        {
          "name": "すだれ",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "すだれ"
        },
        {
          "name": "畳",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "たたみ"
        },
        {
          "name": "障子・ふすま",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "しょうじ・ふすま"
        },
        {
          "name": "ブルーシート",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "袋に入るものはプラスチック類。自己搬入の場合は証紙不要",
          "reading": "ぶるーしーと"
        },
        {
          "name": "アコーディオンカーテン",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "あこーでぃおんかーてん"
        },
        {
          "name": "カーテン",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る。袋に入るものはもやせるごみ",
          "notes": "金属フックは外して雑貨品へ。自己搬入の場合は証紙不要",
          "reading": "かーてん"
        },
        {
          "name": "ゴルフバッグ",
          "category": "可燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "ごるふばっぐ"
        }
      ]
    },
    {
      "id": "recycle-tateyagawa",
      "name": "立谷川リサイクルセンター",
      "type": "不燃ごみ・資源物処理施設",
      "address": "山形市大字漆山字中川原3372",
      "phone": "023-687-2040",
      "businessDays": {
        "monday": true,
        "tuesday": true,
        "wednesday": true,
        "thursday": true,
        "friday": true,
        "saturday": true,
        "sunday": false
      },
      "holidays": "open",
      "closedPeriod": "1/1〜1/3",
      "openTime": "09:00",
      "closeTime": "16:00",
      "saturdayCloseTime": "12:00",
      "feePerUnit": {
        "price": 140,
        "unit": "10kg"
      },
      "notes": "不燃粗大ごみは1辺の長さ1.8m以下、重量80kg以下。水銀含有ごみは1kgにつき250円。自己搬入（持ち込み）の場合、粗大ごみ用証紙は不要です（証紙は収集依頼時のみ必要）。",
      "accepts": [
        "ビン・カン",
        "ペットボトル",
        "雑貨品・小型廃家電類",
        "水銀含有ごみ",
        "不燃性粗大ごみ",
        "埋立ごみ"
      ],
      "items": [
        {
          "name": "小型家電製品（ドライヤー、アイロン等）",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "こがたかでんせいひん（どらいやー、あいろんとう）"
        },
        {
          "name": "鍋・やかん",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "なべ・やかん"
        },
        {
          "name": "フライパン",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ふらいぱん"
        },
        {
          "name": "包丁・ナイフ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "紙で刃を包んで「キケン」と表示",
          "notes": "",
          "reading": "ほうちょう・ないふ"
        },
        {
          "name": "傘",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かさ"
        },
        {
          "name": "ハサミ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "紙で刃を包んで「キケン」と表示",
          "notes": "",
          "reading": "はさみ"
        },
        {
          "name": "おもちゃ（金属・電子部品入り）",
          "category": "雑貨品・小型廃家電類",
          "preparation": "電池を外して指定ごみ袋に入れる",
          "notes": "",
          "reading": "おもちゃ（きんぞく・でんしぶひんいり）"
        },
        {
          "name": "時計",
          "category": "雑貨品・小型廃家電類",
          "preparation": "電池を外す",
          "notes": "",
          "reading": "とけい"
        },
        {
          "name": "電気ポット",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "でんきぽっと"
        },
        {
          "name": "炊飯器",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "すいはんき"
        },
        {
          "name": "電子レンジ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る。袋に入らない場合",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "でんしれんじ"
        },
        {
          "name": "トースター",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "とーすたー"
        },
        {
          "name": "扇風機",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "せんぷうき"
        },
        {
          "name": "掃除機",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "そうじき"
        },
        {
          "name": "ミシン（金属製）",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "みしん（きんぞくせい）"
        },
        {
          "name": "電気ストーブ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "でんきすとーぶ"
        },
        {
          "name": "石油ストーブ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "灯油を抜いて電池を外す。共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "せきゆすとーぶ"
        },
        {
          "name": "ガスコンロ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "電池を外して共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "がすこんろ"
        },
        {
          "name": "ガスファンヒーター",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "がすふぁんひーたー"
        },
        {
          "name": "石油ファンヒーター",
          "category": "雑貨品・小型廃家電類",
          "preparation": "灯油を抜いて電池を外す。共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "せきゆふぁんひーたー"
        },
        {
          "name": "自転車",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "じてんしゃ"
        },
        {
          "name": "一輪車（遊具）",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "いちりんしゃ（ゆうぐ）"
        },
        {
          "name": "電気毛布",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "でんきもうふ"
        },
        {
          "name": "電気カーペット（ホットカーペット）",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "でんきかーぺっと（ほっとかーぺっと）"
        },
        {
          "name": "電話機",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "でんわき"
        },
        {
          "name": "プリンター",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "インクカートリッジは外す。自己搬入の場合は収集シール不要",
          "reading": "ぷりんたー"
        },
        {
          "name": "DVDプレーヤー",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "でぃーぶいでぃーぷれーやー"
        },
        {
          "name": "ビデオデッキ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "びでおでっき"
        },
        {
          "name": "ラジカセ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "電池を外して指定ごみ袋に入れる",
          "notes": "",
          "reading": "らじかせ"
        },
        {
          "name": "電気スタンド",
          "category": "雑貨品・小型廃家電類",
          "preparation": "蛍光管・電球は外す。指定ごみ袋に入れる",
          "notes": "",
          "reading": "でんきすたんど"
        },
        {
          "name": "ヘルスメーター（体重計）",
          "category": "雑貨品・小型廃家電類",
          "preparation": "電池を外す。指定ごみ袋に入れる",
          "notes": "",
          "reading": "へるすめーたー（たいじゅうけい）"
        },
        {
          "name": "ミキサー",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "みきさー"
        },
        {
          "name": "ホットプレート",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "ほっとぷれーと"
        },
        {
          "name": "IH調理器",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "あいえいちちょうりき"
        },
        {
          "name": "食器洗い乾燥機",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "しょっきあらいかんそうき"
        },
        {
          "name": "加湿器",
          "category": "雑貨品・小型廃家電類",
          "preparation": "水を抜いて指定ごみ袋に入れる",
          "notes": "",
          "reading": "かしつき"
        },
        {
          "name": "除湿機",
          "category": "雑貨品・小型廃家電類",
          "preparation": "水を抜く。共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "じょしつき"
        },
        {
          "name": "空気清浄機",
          "category": "雑貨品・小型廃家電類",
          "preparation": "共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "くうきせいじょうき"
        },
        {
          "name": "照明器具",
          "category": "雑貨品・小型廃家電類",
          "preparation": "蛍光管・電球は外す。共通収集シールを貼る",
          "notes": "自己搬入の場合は収集シール不要",
          "reading": "しょうめいきぐ"
        },
        {
          "name": "電動工具",
          "category": "雑貨品・小型廃家電類",
          "preparation": "バッテリーは外す。指定ごみ袋に入れる",
          "notes": "",
          "reading": "でんどうこうぐ"
        },
        {
          "name": "ゲーム機",
          "category": "雑貨品・小型廃家電類",
          "preparation": "電池を外して指定ごみ袋に入れる",
          "notes": "",
          "reading": "げーむき"
        },
        {
          "name": "デジタルカメラ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "電池を外す。指定ごみ袋に入れる",
          "notes": "",
          "reading": "でじたるかめら"
        },
        {
          "name": "電動歯ブラシ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "充電池内蔵のものは透明袋に入れて「電池類」へ",
          "notes": "",
          "reading": "でんどうはぶらし"
        },
        {
          "name": "電気シェーバー",
          "category": "雑貨品・小型廃家電類",
          "preparation": "充電池内蔵のものは透明袋に入れて「電池類」へ",
          "notes": "",
          "reading": "でんきしぇーばー"
        },
        {
          "name": "針金・ワイヤー",
          "category": "雑貨品・小型廃家電類",
          "preparation": "束ねて指定ごみ袋に入れる",
          "notes": "",
          "reading": "はりがね・わいやー"
        },
        {
          "name": "金属製ハンガー",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "きんぞくせいはんがー"
        },
        {
          "name": "スプレー缶・カセットボンベ",
          "category": "雑貨品・小型廃家電類",
          "preparation": "中身を使い切り、穴を開けずに透明袋に入れる",
          "notes": "",
          "reading": "すぷれーかん・かせっとぼんべ"
        },
        {
          "name": "ライター",
          "category": "雑貨品・小型廃家電類",
          "preparation": "中のガスを使い切ってから透明袋に入れる",
          "notes": "",
          "reading": "らいたー"
        },
        {
          "name": "鏡",
          "category": "雑貨品・小型廃家電類",
          "preparation": "割れた場合は紙で覆う。指定ごみ袋に入れる",
          "notes": "",
          "reading": "かがみ"
        },
        {
          "name": "水筒（金属製）",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "すいとう（きんぞくせい）"
        },
        {
          "name": "アルミホイル",
          "category": "雑貨品・小型廃家電類",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "あるみほいる"
        },
        {
          "name": "空きびん（ジュース、酒など）",
          "category": "ビン・カン（資源物）",
          "preparation": "中をすすいで水色コンテナへ",
          "notes": "",
          "reading": "あきびん（じゅーす、さけなど）"
        },
        {
          "name": "空き缶（アルミ缶、スチール缶）",
          "category": "ビン・カン（資源物）",
          "preparation": "中をすすいで水色コンテナへ",
          "notes": "",
          "reading": "あきかん（あるみかん、すちーるかん）"
        },
        {
          "name": "ペットボトル",
          "category": "ペットボトル（資源物）",
          "preparation": "キャップとラベルを外し、中をすすいでつぶす",
          "notes": "",
          "reading": "ぺっとぼとる"
        },
        {
          "name": "蛍光管",
          "category": "水銀含有ごみ",
          "preparation": "購入時の紙ケースに入れるか新聞紙で包む",
          "notes": "水銀含有ごみは1kgにつき250円",
          "reading": "けいこうかん"
        },
        {
          "name": "体温計（水銀）",
          "category": "水銀含有ごみ",
          "preparation": "透明袋に入れる",
          "notes": "水銀含有ごみは1kgにつき250円",
          "reading": "たいおんけい（すいぎん）"
        },
        {
          "name": "乾電池",
          "category": "水銀含有ごみ",
          "preparation": "透明袋に入れる",
          "notes": "水銀含有ごみは1kgにつき250円",
          "reading": "かんでんち"
        },
        {
          "name": "ボタン電池",
          "category": "水銀含有ごみ",
          "preparation": "端子をテープで絶縁して透明袋に入れる",
          "notes": "水銀含有ごみは1kgにつき250円",
          "reading": "ぼたんでんち"
        },
        {
          "name": "スプリング入りマットレス",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "指定品目2,000円。自己搬入の場合は証紙不要（重量に応じた処理手数料がかかります）",
          "reading": "すぷりんぐいりまっとれす"
        },
        {
          "name": "パイプベッド",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "ぱいぷべっど"
        },
        {
          "name": "物置（金属製、解体済み）",
          "category": "不燃性粗大ごみ",
          "preparation": "解体して粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "ものおき（きんぞくせい、かいたいずみ）"
        },
        {
          "name": "スキー板",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る。1.8m超OK",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "すきーいた"
        },
        {
          "name": "スノーボード",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "すのーぼーど"
        },
        {
          "name": "介護用車椅子",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "かいごようくるまいす"
        },
        {
          "name": "スノーダンプ",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "すのーだんぷ"
        },
        {
          "name": "電子ピアノ",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "指定品目1,000円。自己搬入の場合は証紙不要",
          "reading": "でんしぴあの"
        },
        {
          "name": "25型以上のテレビ受像器（ブラウン管以外）",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "指定品目1,000円。家電リサイクル法対象のテレビは受入不可。自己搬入の場合は証紙不要",
          "reading": "にじゅうごがたいじょうのてれびじゅぞうき（ぶらうんかんいがい）"
        },
        {
          "name": "電気マッサージチェア",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "指定品目2,000円。自己搬入の場合は証紙不要",
          "reading": "でんきまっさーじちぇあ"
        },
        {
          "name": "ベビーカー",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "べびーかー"
        },
        {
          "name": "エアロバイク（健康器具）",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "えあろばいく（けんこうきぐ）"
        },
        {
          "name": "作業用一輪車（ねこ車）",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "さぎょうよういちりんしゃ（ねこぐるま）"
        },
        {
          "name": "ゴルフクラブ",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "ごるふくらぶ"
        },
        {
          "name": "トタン板",
          "category": "不燃性粗大ごみ",
          "preparation": "粗大ごみ用証紙を貼る",
          "notes": "自己搬入の場合は証紙不要",
          "reading": "とたんいた"
        },
        {
          "name": "ガラスくず",
          "category": "埋立ごみ",
          "preparation": "紙で包んで「キケン」と表示",
          "notes": "",
          "reading": "がらすくず"
        },
        {
          "name": "陶器くず・茶碗",
          "category": "埋立ごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "とうきくず・ちゃわん"
        },
        {
          "name": "花瓶（陶器・ガラス）",
          "category": "埋立ごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かびん（とうき・がらす）"
        },
        {
          "name": "コンクリートブロック",
          "category": "埋立ごみ",
          "preparation": "少量ずつ指定ごみ袋に入れる",
          "notes": "",
          "reading": "こんくりーとぶろっく"
        },
        {
          "name": "レンガ",
          "category": "埋立ごみ",
          "preparation": "少量ずつ指定ごみ袋に入れる",
          "notes": "",
          "reading": "れんが"
        },
        {
          "name": "植木鉢（陶器）",
          "category": "埋立ごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "うえきばち（とうき）"
        },
        {
          "name": "耐熱ガラス",
          "category": "埋立ごみ",
          "preparation": "紙で包んで「キケン」と表示",
          "notes": "",
          "reading": "たいねつがらす"
        },
        {
          "name": "珪藻土マット",
          "category": "埋立ごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "けいそうどまっと"
        },
        {
          "name": "石・砂利",
          "category": "埋立ごみ",
          "preparation": "少量ずつ指定ごみ袋に入れる",
          "notes": "",
          "reading": "いし・じゃり"
        },
        {
          "name": "灰（薪ストーブ等）",
          "category": "埋立ごみ",
          "preparation": "完全に冷ましてから指定ごみ袋に入れる",
          "notes": "",
          "reading": "はい（まきすとーぶとう）"
        }
      ]
    },
    {
      "id": "ueno-landfill",
      "name": "上野最終処分場",
      "type": "埋立ごみ処分場",
      "address": "山形市大字漆山字中川原3372",
      "phone": "023-688-5727",
      "businessDays": {
        "monday": true,
        "tuesday": true,
        "wednesday": true,
        "thursday": true,
        "friday": true,
        "saturday": false,
        "sunday": false
      },
      "holidays": "closed",
      "closedPeriod": "1/1〜1/3",
      "openTime": "09:00",
      "closeTime": "16:00",
      "feePerUnit": {
        "price": 200,
        "unit": "20kg"
      },
      "notes": "昼休み12:00〜13:00あり。土曜・日曜・祝日は休業。自己搬入（持ち込み）のみ。",
      "accepts": [
        "埋立ごみ"
      ],
      "items": [
        {
          "name": "ガラスくず",
          "category": "埋立ごみ",
          "preparation": "紙で包んで「キケン」と表示",
          "notes": "",
          "reading": "がらすくず"
        },
        {
          "name": "陶器くず・茶碗",
          "category": "埋立ごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "とうきくず・ちゃわん"
        },
        {
          "name": "花瓶（陶器・ガラス）",
          "category": "埋立ごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "かびん（とうき・がらす）"
        },
        {
          "name": "コンクリートブロック",
          "category": "埋立ごみ",
          "preparation": "少量ずつ指定ごみ袋に入れる",
          "notes": "",
          "reading": "こんくりーとぶろっく"
        },
        {
          "name": "レンガ",
          "category": "埋立ごみ",
          "preparation": "少量ずつ指定ごみ袋に入れる",
          "notes": "",
          "reading": "れんが"
        },
        {
          "name": "植木鉢（陶器）",
          "category": "埋立ごみ",
          "preparation": "指定ごみ袋に入れる",
          "notes": "",
          "reading": "うえきばち（とうき）"
        },
        {
          "name": "耐熱ガラス",
          "category": "埋立ごみ",
          "preparation": "紙で包んで「キケン」と表示",
          "notes": "",
          "reading": "たいねつがらす"
        }
      ]
    }
  ],
  "cannotAccept": [
    {
      "name": "テレビ（ブラウン管・液晶・プラズマ）",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店か指定引取場所（日本通運（株）山形市大字十文字字天神東777）へ。リサイクル料金が必要",
      "reading": "てれび（ぶらうんかん・えきしょう・ぷらずま）"
    },
    {
      "name": "エアコン",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店か指定引取場所へ。リサイクル料金が必要",
      "reading": "えあこん"
    },
    {
      "name": "冷蔵庫・冷凍庫",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店か指定引取場所へ。リサイクル料金が必要",
      "reading": "れいぞうこ・れいとうこ"
    },
    {
      "name": "洗濯機・衣類乾燥機",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店か指定引取場所へ。リサイクル料金が必要",
      "reading": "せんたくき・いるいかんそうき"
    },
    {
      "name": "パソコン",
      "reason": "パソコンリサイクル対象",
      "alternative": "メーカー回収または小型家電回収ボックス（こでん回収プロジェクト）",
      "reading": "ぱそこん"
    },
    {
      "name": "タイヤ",
      "reason": "市で処理できないごみ",
      "alternative": "自動車販売店・タイヤ販売店に相談",
      "reading": "たいや"
    },
    {
      "name": "バッテリー（車用）",
      "reason": "市で処理できないごみ（危険性あり）",
      "alternative": "自動車販売店・ガソリンスタンドに相談",
      "reading": "ばってりー（くるまよう）"
    },
    {
      "name": "ガスボンベ（プロパンガス）",
      "reason": "市で処理できないごみ（引火性）",
      "alternative": "ガス販売店に相談",
      "reading": "がすぼんべ（ぷろぱんがす）"
    },
    {
      "name": "消火器",
      "reason": "市で処理できないごみ",
      "alternative": "購入店または消火器リサイクル推進センターに相談",
      "reading": "しょうかき"
    },
    {
      "name": "農薬・劇薬",
      "reason": "市で処理できないごみ（危険性あり）",
      "alternative": "購入店・薬局に相談",
      "reading": "のうやく・げきやく"
    },
    {
      "name": "注射針・医療系のもの",
      "reason": "市で処理できないごみ（感染性）",
      "alternative": "病院・薬局に相談",
      "reading": "ちゅうしゃばり・いりょうけいのもの"
    },
    {
      "name": "建築廃材（柱、壁材など）",
      "reason": "事業系のごみ・建設廃材",
      "alternative": "産業廃棄物処理業者に依頼",
      "reading": "けんちくはいざい（はしら、かべざいなど）"
    },
    {
      "name": "ピアノ",
      "reason": "市で処理できないごみ",
      "alternative": "専門の買取・引取業者に相談",
      "reading": "ぴあの"
    },
    {
      "name": "オートバイ・バイク",
      "reason": "市で処理できないごみ",
      "alternative": "二輪車リサイクルコールセンターまたは販売店に相談",
      "reading": "おーとばい・ばいく"
    },
    {
      "name": "塗料・ペンキ（液状）",
      "reason": "市で処理できないごみ（引火性）",
      "alternative": "購入店に相談。固まったものはもやせるごみ",
      "reading": "とりょう・ぺんき（えきじょう）"
    },
    {
      "name": "灯油・ガソリン・軽油",
      "reason": "市で処理できないごみ（引火性）",
      "alternative": "ガソリンスタンドに相談",
      "reading": "とうゆ・がそりん・けいゆ"
    },
    {
      "name": "火薬類（花火の未使用品等）",
      "reason": "市で処理できないごみ（危険性あり）",
      "alternative": "購入店に相談",
      "reading": "かやくるい（はなびのみしようひんとう）"
    },
    {
      "name": "土・砂（大量）",
      "reason": "市で処理できないごみ",
      "alternative": "少量は埋立ごみ。大量の場合は専門業者に相談",
      "reading": "つち・すな（たいりょう）"
    },
    {
      "name": "ボウリングの球",
      "reason": "市で処理できないごみ",
      "alternative": "購入店・専門業者に相談",
      "reading": "ぼうりんぐのたま"
    },
    {
      "name": "耐火金庫",
      "reason": "市で処理できないごみ",
      "alternative": "販売店・専門業者に相談",
      "reading": "たいかきんこ"
    }
  ]
};
