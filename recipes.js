const RECIPES = [
    {
        name: "初雪松針",
        image: "images/drink/IMG_5248.PNG",
        orderText: "老闆，我想喝點清爽的！有杜松子香氣、帶點甜味跟氣泡的那種。",
        ingredients: {
            "琴酒": { min: 1, max: 3 },
            "雪碧": { min: 1, max: 3 }
        },
        description: "杜松子草本香氣被雪碧甜感與氣泡放大，清爽帶森林氣息。"
    },
    {
        name: "酸甜白霧",
        image: "images/drink/IMG_5249.PNG",
        orderText: "老闆，我要一杯顏色霧白帶點乳酸的酒。",
        ingredients: {
            "琴酒": { min: 1, max: 2 },
            "多多": { min: 1, max: 2 },
            "檸檬水": { min: 1, max: 2 }
        },
        description: "呈現霧白色澤，草本味與乳酸菌意外契合。"
    },
    {
        name: "極地冰晶",
        image: "images/drink/IMG_5250.PNG",
        orderText: "大哥，我要一杯高冷冰涼的酒，帶點酸味。",
        ingredients: {
            "伏特加": { min: 1, max: 2 },
            "檸檬水": { min: 1, max: 3 }
        },
        description: "純粹提供酒精溫熱感，凸顯檸檬的銳利酸度。"
    },
    {
        name: "三色稜鏡",
        image: "images/drink/IMG_5251.PNG",
        orderText: "老樣子，我要一杯有三色味道有層次的酒。",
        ingredients: {
            "伏特加": { min: 1, max: 1 },
            "雪碧": { min: 1, max: 1 },
            "檸檬水": { min: 1, max: 1 },
            "多多": { min: 1, max: 1 }
        },
        description: "三種調料等比例交織，氣泡、乳酸與果酸層層遞進。"
    },
    {
        name: "銀白雪色",
        image: "images/drink/IMG_5252.PNG",
        orderText: "你好，我要一杯銀白色澤冷冽俐落的酒。",
        ingredients: {
            "琴酒": { min: 1, max: 1 },
            "伏特加": { min: 2, max: 3 },
            "雪碧": { min: 2, max: 2 },
            "檸檬水": { min: 1, max: 1 }
        },
        description: "伏特加純粹酒感為主軸，琴酒僅作微弱草本點綴，口感冷冽俐落。"
    },
    {
        name: "翡翠風暴",
        image: "images/drink/IMG_5253.PNG",
        orderText: "好累阿，來一杯最強烈的。",
        ingredients: {
            "琴酒": { min: 2, max: 3 },
            "伏特加": { min: 1, max: 1 },
            "雪碧": { min: 2, max: 2 },
            "檸檬水": { min: 1, max: 1 }
        },
        description: "琴酒植物香氣佔主導，伏特加拉高整體酒精度與衝擊力。"
    },
    {
        name: "迷霧森林",
        image: "images/drink/IMG_5254.PNG",
        orderText: "來那麼多次了，請我一杯迷霧般的酒。",
        ingredients: {
            "琴酒": { min: 3, max: 3 },
            "威士忌": { min: 2, max: 2 },
            "檸檬水": { min: 2, max: 2 }
        },
        description: "前調是柑橘與杜松子香，尾韻浮現威士忌煙燻木質調。"
    },
    {
        name: "烈焰藥草",
        image: "images/drink/IMG_5255.PNG",
        orderText: "今天心情不錯，來一波最烈的酒。",
        ingredients: {
            "琴酒": { min: 2, max: 2 },
            "威士忌": { min: 3, max: 3 },
            "檸檬水": { min: 2, max: 2 }
        },
        description: "厚實的威士忌酒感直衝味蕾，尾韻散發淡淡藥草香。"
    },
    {
        name: "白夜幽靈",
        image: "images/drink/IMG_5256.PNG",
        orderText: "我又來了，給我一杯最經典的幽靈酒。",
        ingredients: {
            "威士忌": { min: 1, max: 1 },
            "伏特加": { min: 3, max: 3 },
            "多多": { min: 2, max: 2 },
            "雪碧": { min: 1, max: 1 }
        },
        description: "外觀淡雅乳白，幾乎無威士忌厚重感，吞嚥後留淡淡橡木桶餘韻。"
    },
    {
        name: "初戀微醺",
        image: "images/drink/IMG_5257.PNG",
        orderText: "單身20年我終於談戀愛了，來一杯初戀般的酒。",
        ingredients: {
            "琴酒": { min: 2, max: 2 },
            "伏特加": { min: 2, max: 2 },
            "多多": { min: 3, max: 3 },
            "檸檬水": { min: 1, max: 2 }
        },
        description: "甜潤乳酸味主導，微量檸檬水提味解膩，適合喜歡甜酒的人。"
    },
    {
        name: "酸澀告白",
        image: "images/drink/IMG_5258.PNG",
        orderText: "哥們，給好兄弟來一杯酸澀酒，就跟我們一樣。",
        ingredients: {
            "琴酒": { min: 2, max: 2 },
            "伏特加": { min: 2, max: 2 },
            "多多": { min: 1, max: 2 },
            "檸檬水": { min: 3, max: 3 }
        },
        description: "強烈檸檬酸度貫穿味蕾，少量多多帶來絲滑感與淡淡奶香。"
    },
    {
        name: "濃醇氣泡",
        image: "images/drink/IMG_5259.PNG",
        orderText: "我要一杯媽媽的味道，有股乳香的濃醇氣泡。",
        ingredients: {
            "威士忌": { min: 3, max: 3 },
            "琴酒": { min: 2, max: 2 },
            "雪碧": { min: 1, max: 1 },
            "多多": { min: 2, max: 3 }
        },
        description: "濃稠乳酸中帶細微碳酸刺痛感，琴酒草本味在奶香中若隱若現。"
    },
    {
        name: "微光海霧",
        image: "images/drink/IMG_5260.PNG",
        orderText: "今天去海邊了，給我一杯像海霧一樣清爽的酒。",
        ingredients: {
            "威士忌": { min: 2, max: 2 },
            "伏特加": { min: 2, max: 2 },
            "雪碧": { min: 3, max: 3 },
            "檸檬水": { min: 2, max: 2 },
            "多多": { min: 1, max: 1 }
        },
        description: "清爽氣泡與檸檬酸為主，微量多多讓酒體呈半透明晨霧感。"
    },
    {
        name: "白夜迷蹤",
        image: "images/drink/IMG_5261.PNG",
        orderText: "今天有夠衰的一直迷路，給我一杯白夜迷蹤。",
        ingredients: {
            "伏特加": { min: 3, max: 3 },
            "威士忌": { min: 2, max: 2 },
            "多多": { min: 3, max: 3 }
        },
        description: "伏特加拉高俐落酒力與後勁，威士忌只留一點淡淡木質底韻；高比例多多提供溫潤奶香與乳白視覺。"
    },
    {
        name: "黃金酸雨",
        image: "images/drink/IMG_5262.PNG",
        orderText: "我齁!有一個賺大錢夢想，給我幾杯黃金。",
        ingredients: {
            "威士忌": { min: 2, max: 2 },
            "檸檬水": { min: 2, max: 2 },
            "雪碧": { min: 1, max: 1 }
        },
        description: "高酸度壓制了威士忌的辛辣感，氣泡帶來輕盈的口感，適合大口暢飲。"
    }
];