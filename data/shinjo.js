const SHINJO_DATA = {
  "city": "新庄市",
  "facilities": [
    {
      "id": "eco-plaza",
      "name": "エコプラザもがみ",
      "type": "可燃ごみ処理施設",
      "address": "鮭川村大字川口字泉川前山2756-27",
      "phone": "0233-32-2042",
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
      "closedPeriod": "12/31〜1/2",
      "openTime": "08:30",
      "closeTime": "16:00",
      "feePerUnit": {
        "price": 180,
        "unit": "10kg"
      },
      "freeItems": [
        "段ボール",
        "新聞紙",
        "雑誌"
      ],
      "notes": "自己搬入の場合、粗大ごみステッカー（証紙）は不要。紙類は種類別に紙ひもでまとめてください。",
      "accepts": [
        "可燃ごみ",
        "可燃性粗大ごみ"
      ],
      "items": [
        {
          "name": "ふとん（綿布団）",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "ふとん（めんぶとん）"
        },
        {
          "name": "羽毛布団",
          "category": "可燃ごみ（寝具類）",
          "preparation": "切らずに搬入（羽毛が散乱するため）",
          "notes": "",
          "reading": "うもうぶとん"
        },
        {
          "name": "こたつ布団",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "こたつぶとん"
        },
        {
          "name": "毛布",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "もうふ"
        },
        {
          "name": "シーツ",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "しーつ"
        },
        {
          "name": "タオルケット",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "たおるけっと"
        },
        {
          "name": "ひざ掛け",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "ひざかけ"
        },
        {
          "name": "クッション",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "くっしょん"
        },
        {
          "name": "枕",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "まくら"
        },
        {
          "name": "座布団",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "ざぶとん"
        },
        {
          "name": "長座布団",
          "category": "可燃ごみ（寝具類）",
          "preparation": "縛らずに搬入",
          "notes": "",
          "reading": "ながざぶとん"
        },
        {
          "name": "畳",
          "category": "可燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "たたみ"
        },
        {
          "name": "ござ",
          "category": "可燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "ござ"
        },
        {
          "name": "すだれ",
          "category": "可燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "すだれ"
        },
        {
          "name": "カーペット",
          "category": "可燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "一畳以上のもの",
          "reading": "かーぺっと"
        },
        {
          "name": "絨毯",
          "category": "可燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "一畳以上のもの。耐火絨毯は処理困難物",
          "reading": "じゅうたん"
        },
        {
          "name": "布団カバー",
          "category": "可燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "ふとんかばー"
        },
        {
          "name": "紙くず",
          "category": "可燃ごみ",
          "preparation": "ファイル等の金物は取り外す",
          "notes": "取り外した金物はリサイクルプラザもがみへ",
          "reading": "かみくず"
        },
        {
          "name": "生ごみ",
          "category": "可燃ごみ",
          "preparation": "十分に水気を切って搬入",
          "notes": "",
          "reading": "なまごみ"
        },
        {
          "name": "プラスチック類",
          "category": "可燃ごみ",
          "preparation": "金物は取り外して搬入",
          "notes": "指定ごみ袋に入らないサイズは粗大ごみ（リサイクルプラザへ）。ヘルメット・灯油ポリタンク・ポリバケツはリサイクルプラザへ",
          "reading": "ぷらすちっくるい"
        },
        {
          "name": "草木・枝",
          "category": "可燃ごみ",
          "preparation": "長さ70cm・直径15cm以内に切る",
          "notes": "超えるものはリサイクルプラザもがみへ",
          "reading": "くさき・えだ"
        },
        {
          "name": "発泡スチロール",
          "category": "可燃ごみ",
          "preparation": "特大サイズの指定ごみ袋1枚分以内",
          "notes": "1日1袋分まで。入らないものは切り分けるかリサイクルプラザへ",
          "reading": "はっぽうすちろーる"
        },
        {
          "name": "敷物・長物",
          "category": "可燃ごみ",
          "preparation": "70cm以下に切り、紐で結んで搬入",
          "notes": "",
          "reading": "しきもの・ながもの"
        },
        {
          "name": "カバン・バッグ類",
          "category": "可燃ごみ",
          "preparation": "取手や金具は可能な限り取り外す",
          "notes": "金属部品はリサイクルプラザもがみへ",
          "reading": "かばん・ばっぐるい"
        },
        {
          "name": "靴類",
          "category": "可燃ごみ",
          "preparation": "金具は可能な限り取り外す",
          "notes": "金属部品はリサイクルプラザもがみへ",
          "reading": "くつるい"
        },
        {
          "name": "木製品",
          "category": "可燃ごみ",
          "preparation": "特大サイズの指定ごみ袋に入る大きさのもの",
          "notes": "入らないものはリサイクルプラザもがみへ",
          "reading": "もくせいひん"
        },
        {
          "name": "紙パック",
          "category": "資源物（無料回収）",
          "preparation": "洗って切り開いて乾かす",
          "notes": "内側が銀色の紙パックは可燃ごみ。無料回収あり",
          "reading": "かみぱっく"
        },
        {
          "name": "新聞紙",
          "category": "資源物（無料回収）",
          "preparation": "紙ひもでまとめる",
          "notes": "無料回収。綺麗なものに限る",
          "reading": "しんぶんし"
        },
        {
          "name": "雑誌",
          "category": "資源物（無料回収）",
          "preparation": "紙ひもでまとめる",
          "notes": "無料回収。綺麗なものに限る",
          "reading": "ざっし"
        },
        {
          "name": "段ボール",
          "category": "資源物（無料回収）",
          "preparation": "紙ひもでまとめる",
          "notes": "無料回収。綺麗なものに限る",
          "reading": "だんぼーる"
        },
        {
          "name": "衣類",
          "category": "可燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "いるい"
        },
        {
          "name": "古布",
          "category": "可燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "令和6年4月より可燃ごみとして回収",
          "reading": "ふるぬの"
        },
        {
          "name": "ブルーシート",
          "category": "可燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "70cm未満は可燃ごみ",
          "reading": "ぶるーしーと"
        },
        {
          "name": "ビーズクッション",
          "category": "可燃ごみ",
          "preparation": "指定ごみ袋に入らない場合は切って内部のビーズを取り出すか直接搬入",
          "notes": "",
          "reading": "びーずくっしょん"
        },
        {
          "name": "おむつ",
          "category": "可燃ごみ",
          "preparation": "汚物は可能な範囲で取り除く",
          "notes": "少量ずつ出す",
          "reading": "おむつ"
        },
        {
          "name": "食用油",
          "category": "可燃ごみ",
          "preparation": "凝固剤で固めるか、紙や布にしみ込ませる",
          "notes": "",
          "reading": "しょくようあぶら"
        },
        {
          "name": "ぬいぐるみ",
          "category": "可燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "ぬいぐるみ"
        },
        {
          "name": "塩化ビニール管",
          "category": "可燃ごみ",
          "preparation": "長さ70cm未満に切る",
          "notes": "70cm以上は粗大ごみ",
          "reading": "えんかびにーるかん"
        }
      ]
    },
    {
      "id": "recycle-plaza",
      "name": "リサイクルプラザもがみ",
      "type": "不燃ごみ処理施設",
      "address": "舟形町富田字桧原沢3471-31",
      "phone": "0233-22-3838",
      "businessDays": {
        "monday": true,
        "tuesday": true,
        "wednesday": true,
        "thursday": true,
        "friday": true,
        "saturday": false,
        "sunday": true
      },
      "holidays": "closed",
      "closedPeriod": "12/31〜1/2",
      "openTime": "08:30",
      "closeTime": "16:00",
      "feePerUnit": {
        "price": 180,
        "unit": "10kg"
      },
      "freeItems": [
        "小型家電"
      ],
      "notes": "自己搬入の場合、粗大ごみステッカー（証紙）は不要。小型家電の無料回収あり。",
      "accepts": [
        "不燃ごみ",
        "不燃性粗大ごみ"
      ],
      "items": [
        {
          "name": "自転車",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "じてんしゃ"
        },
        {
          "name": "ストーブ",
          "category": "不燃性粗大ごみ",
          "preparation": "燃料（灯油）は必ず全部抜いて搬入",
          "notes": "",
          "reading": "すとーぶ"
        },
        {
          "name": "ファンヒーター",
          "category": "不燃性粗大ごみ",
          "preparation": "灯油は必ず全部抜いて搬入",
          "notes": "",
          "reading": "ふぁんひーたー"
        },
        {
          "name": "スノーダンプ",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "すのーだんぷ"
        },
        {
          "name": "スキー板",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "すきーいた"
        },
        {
          "name": "ソファー",
          "category": "不燃性粗大ごみ（可燃性粗大ごみ）",
          "preparation": "取り外し可能な可燃物は極力取り外す",
          "notes": "",
          "reading": "そふぁー"
        },
        {
          "name": "イス（金属製）",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "いす（きんぞくせい）"
        },
        {
          "name": "ベッド",
          "category": "不燃性粗大ごみ（可燃性粗大ごみ）",
          "preparation": "取り外し可能な可燃物は極力取り外す",
          "notes": "",
          "reading": "べっど"
        },
        {
          "name": "マットレス",
          "category": "不燃性粗大ごみ",
          "preparation": "スプリングの有無に関わらず搬入可能",
          "notes": "",
          "reading": "まっとれす"
        },
        {
          "name": "スプリングマットレス",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "すぷりんぐまっとれす"
        },
        {
          "name": "ベビーカー",
          "category": "不燃性粗大ごみ",
          "preparation": "取り外し可能な部品は取り外す",
          "notes": "",
          "reading": "べびーかー"
        },
        {
          "name": "チャイルドシート",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "ちゃいるどしーと"
        },
        {
          "name": "灯油ポリタンク",
          "category": "不燃性粗大ごみ",
          "preparation": "中身を空にして搬入",
          "notes": "",
          "reading": "とうゆぽりたんく"
        },
        {
          "name": "金属類",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "鍋・やかん・金属くず・スチール製品・アルミ製品等",
          "reading": "きんぞくるい"
        },
        {
          "name": "鍋",
          "category": "不燃ごみ（金属類）",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "なべ"
        },
        {
          "name": "やかん",
          "category": "不燃ごみ（金属類）",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "やかん"
        },
        {
          "name": "フライパン",
          "category": "不燃ごみ（金属類）",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "ふらいぱん"
        },
        {
          "name": "ガラス・せともの類",
          "category": "不燃ごみ",
          "preparation": "割れたものや鋭利なものは新聞紙等で覆う",
          "notes": "耐熱ガラス製品・鏡・食器・花瓶・植木鉢等",
          "reading": "がらす・せとものるい"
        },
        {
          "name": "鏡",
          "category": "不燃ごみ",
          "preparation": "割れた場合は危険のないように紙等で覆う",
          "notes": "",
          "reading": "かがみ"
        },
        {
          "name": "姿見鏡",
          "category": "不燃性粗大ごみ",
          "preparation": "割れた場合は危険のないように紙等で覆う",
          "notes": "",
          "reading": "すがたみかがみ"
        },
        {
          "name": "傘",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "かさ"
        },
        {
          "name": "水筒",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "すいとう"
        },
        {
          "name": "電球",
          "category": "不燃ごみ",
          "preparation": "割らないで搬入",
          "notes": "",
          "reading": "でんきゅう"
        },
        {
          "name": "蛍光灯",
          "category": "不燃ごみ",
          "preparation": "割らずに搬入。割れた場合は袋に入れる",
          "notes": "",
          "reading": "けいこうとう"
        },
        {
          "name": "電気毛布",
          "category": "不燃ごみ",
          "preparation": "コードが見えるように搬入",
          "notes": "",
          "reading": "でんきもうふ"
        },
        {
          "name": "ポット（保温専用）",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "ぽっと（ほおんせんよう）"
        },
        {
          "name": "ポリバケツ",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "ぽりばけつ"
        },
        {
          "name": "ヘルメット",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "へるめっと"
        },
        {
          "name": "硬質プラスチック",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "こうしつぷらすちっく"
        },
        {
          "name": "スパイク靴",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "すぱいくくつ"
        },
        {
          "name": "スキー靴",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "すきーくつ"
        },
        {
          "name": "スーツケース",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "すーつけーす"
        },
        {
          "name": "窓ガラス",
          "category": "不燃性粗大ごみ",
          "preparation": "割らないでください。割れた場合は紙等で覆う",
          "notes": "",
          "reading": "まどがらす"
        },
        {
          "name": "ガスコンロ",
          "category": "不燃ごみ（金属類）",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "がすこんろ"
        },
        {
          "name": "ガスレンジ",
          "category": "不燃ごみ（金属類）",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "がすれんじ"
        },
        {
          "name": "電子レンジ",
          "category": "不燃ごみ（金属類）",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "でんしれんじ"
        },
        {
          "name": "家具類（金属製）",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "スチール製家具・ガラス製家具等",
          "reading": "かぐるい（きんぞくせい）"
        },
        {
          "name": "煙突",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "えんとつ"
        },
        {
          "name": "ホットカーペット",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "ほっとかーぺっと"
        },
        {
          "name": "エアロバイク",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "えあろばいく"
        },
        {
          "name": "こたつ机",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "こたつづくえ"
        },
        {
          "name": "缶",
          "category": "資源物",
          "preparation": "中身を空にして洗浄",
          "notes": "スチール缶・アルミ缶",
          "reading": "かん"
        },
        {
          "name": "ペットボトル",
          "category": "資源物",
          "preparation": "キャップとラベルを外して洗浄",
          "notes": "",
          "reading": "ぺっとぼとる"
        },
        {
          "name": "ビン",
          "category": "資源物",
          "preparation": "フタを取り外し、中身を空にして洗浄",
          "notes": "",
          "reading": "びん"
        },
        {
          "name": "スプレー缶",
          "category": "資源物",
          "preparation": "使い切って穴を開けずに搬入",
          "notes": "リサイクルプラザへの直接搬入は穴開け不要",
          "reading": "すぷれーかん"
        },
        {
          "name": "カセットボンベ",
          "category": "資源物",
          "preparation": "使い切ってガス抜きして搬入",
          "notes": "",
          "reading": "かせっとぼんべ"
        },
        {
          "name": "ライター",
          "category": "資源物",
          "preparation": "中のガスを完全に使い切ってから搬入",
          "notes": "",
          "reading": "らいたー"
        },
        {
          "name": "乾電池",
          "category": "資源物（有害物質）",
          "preparation": "他の搬入物とは分けて搬入",
          "notes": "",
          "reading": "かんでんち"
        },
        {
          "name": "蛍光灯（資源物）",
          "category": "資源物（有害物質）",
          "preparation": "割らずに搬入",
          "notes": "",
          "reading": "けいこうとう（しげんぶつ）"
        },
        {
          "name": "包丁",
          "category": "不燃ごみ（金属類）",
          "preparation": "柄付き可。刃の部分は紙等で覆う",
          "notes": "",
          "reading": "ほうちょう"
        },
        {
          "name": "トタン板（金属製）",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "とたんいた（きんぞくせい）"
        },
        {
          "name": "洗面台（上部の棚・鏡部分のみ）",
          "category": "不燃性粗大ごみ",
          "preparation": "個人施工のもののみ。下部の流し台部分は回収不可",
          "notes": "",
          "reading": "せんめんだい（じょうぶのたな・かがみぶぶんのみ）"
        },
        {
          "name": "水槽（ガラス製）",
          "category": "不燃ごみ",
          "preparation": "割れた場合は紙等で覆う",
          "notes": "",
          "reading": "すいそう（がらすせい）"
        },
        {
          "name": "クーラーボックス",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "くーらーぼっくす"
        },
        {
          "name": "珪藻土バスマット",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "けいそうどばすまっと"
        },
        {
          "name": "ヘルスメーター",
          "category": "不燃ごみ",
          "preparation": "乾電池は取り外す。ガラス製は割らない",
          "notes": "",
          "reading": "へるすめーたー"
        },
        {
          "name": "魔法瓶",
          "category": "不燃ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "まほうびん"
        },
        {
          "name": "オルガン",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "おるがん"
        },
        {
          "name": "キャリーバッグ",
          "category": "不燃性粗大ごみ",
          "preparation": "そのまま搬入",
          "notes": "",
          "reading": "きゃりーばっぐ"
        }
      ]
    }
  ],
  "cannotAccept": [
    {
      "name": "エアコン",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店または指定引取場所（東北三八五流通 新庄駐在所 ☎23-0325）に自己搬入",
      "reading": "えあこん"
    },
    {
      "name": "テレビ",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店または指定引取場所に自己搬入",
      "reading": "てれび"
    },
    {
      "name": "冷蔵庫",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店または指定引取場所に自己搬入",
      "reading": "れいぞうこ"
    },
    {
      "name": "冷凍庫",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店または指定引取場所に自己搬入",
      "reading": "れいとうこ"
    },
    {
      "name": "洗濯機",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店または指定引取場所に自己搬入",
      "reading": "せんたくき"
    },
    {
      "name": "衣類乾燥機",
      "reason": "家電リサイクル法対象品目",
      "alternative": "購入店または指定引取場所に自己搬入",
      "reading": "いるいかんそうき"
    },
    {
      "name": "パソコン",
      "reason": "小型家電リサイクル",
      "alternative": "市役所廃棄物担当・シャイニー升形新庄・リサイクルプラザもがみで無料回収",
      "reading": "ぱそこん"
    },
    {
      "name": "タイヤ（自動車・バイク）",
      "reason": "処理困難物",
      "alternative": "販売店・専門業者へ",
      "reading": "たいや（じどうしゃ・ばいく）"
    },
    {
      "name": "プロパンガスボンベ",
      "reason": "処理困難物",
      "alternative": "販売店・専門業者へ",
      "reading": "ぷろぱんがすぼんべ"
    },
    {
      "name": "コンクリート",
      "reason": "処理困難物",
      "alternative": "処理不可",
      "reading": "こんくりーと"
    },
    {
      "name": "バッテリー（自動車用）",
      "reason": "処理困難物",
      "alternative": "販売店・専門業者へ",
      "reading": "ばってりー（じどうしゃよう）"
    },
    {
      "name": "消火器",
      "reason": "処理困難物",
      "alternative": "㈱消火器リサイクル推進センター ☎03-5829-6773",
      "reading": "しょうかき"
    },
    {
      "name": "仏壇",
      "reason": "処理困難物",
      "alternative": "販売店・専門業者へ",
      "reading": "ぶつだん"
    },
    {
      "name": "流し台",
      "reason": "処理困難物",
      "alternative": "販売店・専門業者へ",
      "reading": "ながしだい"
    },
    {
      "name": "浴槽",
      "reason": "処理困難物",
      "alternative": "販売店・専門業者へ",
      "reading": "よくそう"
    },
    {
      "name": "ピアノ（グランドピアノ）",
      "reason": "処理困難物",
      "alternative": "販売店・専門業者へ",
      "reading": "ぴあの（ぐらんどぴあの）"
    },
    {
      "name": "耐火金庫",
      "reason": "処理困難物",
      "alternative": "販売店・専門業者へ",
      "reading": "たいかきんこ"
    },
    {
      "name": "石膏ボード",
      "reason": "処理困難物",
      "alternative": "処理不可",
      "reading": "せっこうぼーど"
    },
    {
      "name": "ソーラーパネル",
      "reason": "処理困難物",
      "alternative": "処理不可",
      "reading": "そーらーぱねる"
    },
    {
      "name": "給湯器",
      "reason": "処理困難物",
      "alternative": "販売店・専門業者へ",
      "reading": "きゅうとうき"
    },
    {
      "name": "便器",
      "reason": "処理困難物",
      "alternative": "処理不可",
      "reading": "べんき"
    }
  ]
};
