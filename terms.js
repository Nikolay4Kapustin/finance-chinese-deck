const curatedTerms = [
  {
    "id": "term-1",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境结算",
    "pinyin": "kuà jìng jié suàn",
    "ru": "трансграничные расчеты",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境结算的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng jié suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничные расчеты."
    }
  },
  {
    "id": "term-2",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境支付",
    "pinyin": "kuà jìng zhī fù",
    "ru": "трансграничные платежи",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境支付的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng zhī fù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничные платежи."
    }
  },
  {
    "id": "term-3",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境清算",
    "pinyin": "kuà jìng qīng suàn",
    "ru": "трансграничный клиринг",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境清算的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng qīng suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничный клиринг."
    }
  },
  {
    "id": "term-4",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币跨境支付系统",
    "pinyin": "rén mín bì kuà jìng zhī fù xì tǒng",
    "ru": "система трансграничных платежей в юанях (CIPS)",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币跨境支付系统的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì kuà jìng zhī fù xì tǒng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: система трансграничных платежей в юанях (CIPS)."
    }
  },
  {
    "id": "term-5",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算行",
    "pinyin": "qīng suàn xíng",
    "ru": "клиринговый банк",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算行的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn xíng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговый банк."
    }
  },
  {
    "id": "term-6",
    "domain": "Банкинг и расчеты",
    "hanzi": "代理行",
    "pinyin": "dài lǐ xíng",
    "ru": "банк-корреспондент",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认代理行的具体安排。",
      "py": "wǒ men xū yào què rèn dài lǐ xíng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: банк-корреспондент."
    }
  },
  {
    "id": "term-7",
    "domain": "Банкинг и расчеты",
    "hanzi": "代理行业务",
    "pinyin": "dài lǐ háng yè wù",
    "ru": "корреспондентский бизнес",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认代理行业务的具体安排。",
      "py": "wǒ men xū yào què rèn dài lǐ háng yè wù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: корреспондентский бизнес."
    }
  },
  {
    "id": "term-8",
    "domain": "Банкинг и расчеты",
    "hanzi": "往来账户",
    "pinyin": "wǎng lái zhàng hù",
    "ru": "корреспондентский счет",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认往来账户的具体安排。",
      "py": "wǒ men xū yào què rèn wǎng lái zhàng hù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: корреспондентский счет."
    }
  },
  {
    "id": "term-9",
    "domain": "Банкинг и расчеты",
    "hanzi": "同业拆借",
    "pinyin": "tóng yè chāi jiè",
    "ru": "межбанковское кредитование",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认同业拆借的具体安排。",
      "py": "wǒ men xū yào què rèn tóng yè chāi jiè de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковское кредитование."
    }
  },
  {
    "id": "term-10",
    "domain": "Банкинг и расчеты",
    "hanzi": "同业存单",
    "pinyin": "tóng yè cún dān",
    "ru": "межбанковский депозитный сертификат",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认同业存单的具体安排。",
      "py": "wǒ men xū yào què rèn tóng yè cún dān de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский депозитный сертификат."
    }
  },
  {
    "id": "term-11",
    "domain": "Банкинг и расчеты",
    "hanzi": "资金归集",
    "pinyin": "zī jīn guī jí",
    "ru": "централизация денежных средств",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认资金归集的具体安排。",
      "py": "wǒ men xū yào què rèn zī jīn guī jí de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: централизация денежных средств."
    }
  },
  {
    "id": "term-12",
    "domain": "Банкинг и расчеты",
    "hanzi": "资金池",
    "pinyin": "zī jīn chí",
    "ru": "пул ликвидности",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认资金池的具体安排。",
      "py": "wǒ men xū yào què rèn zī jīn chí de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: пул ликвидности."
    }
  },
  {
    "id": "term-13",
    "domain": "Банкинг и расчеты",
    "hanzi": "现金管理",
    "pinyin": "xiàn jīn guǎn lǐ",
    "ru": "управление денежными средствами",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认现金管理的具体安排。",
      "py": "wǒ men xū yào què rèn xiàn jīn guǎn lǐ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: управление денежными средствами."
    }
  },
  {
    "id": "term-14",
    "domain": "Банкинг и расчеты",
    "hanzi": "票据业务",
    "pinyin": "piào jù yè wù",
    "ru": "операции с векселями и траттами",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认票据业务的具体安排。",
      "py": "wǒ men xū yào què rèn piào jù yè wù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: операции с векселями и траттами."
    }
  },
  {
    "id": "term-15",
    "domain": "Банкинг и расчеты",
    "hanzi": "信用证",
    "pinyin": "xìn yòng zhèng",
    "ru": "аккредитив",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认信用证的具体安排。",
      "py": "wǒ men xū yào què rèn xìn yòng zhèng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: аккредитив."
    }
  },
  {
    "id": "term-16",
    "domain": "Банкинг и расчеты",
    "hanzi": "保函",
    "pinyin": "bǎo hán",
    "ru": "банковская гарантия",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认保函的具体安排。",
      "py": "wǒ men xū yào què rèn bǎo hán de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: банковская гарантия."
    }
  },
  {
    "id": "term-17",
    "domain": "Банкинг и расчеты",
    "hanzi": "备用信用证",
    "pinyin": "bèi yòng xìn yòng zhèng",
    "ru": "резервный аккредитив",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认备用信用证的具体安排。",
      "py": "wǒ men xū yào què rèn bèi yòng xìn yòng zhèng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: резервный аккредитив."
    }
  },
  {
    "id": "term-18",
    "domain": "Банкинг и расчеты",
    "hanzi": "托收",
    "pinyin": "tuō shōu",
    "ru": "инкассо",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认托收的具体安排。",
      "py": "wǒ men xū yào què rèn tuō shōu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: инкассо."
    }
  },
  {
    "id": "term-19",
    "domain": "Банкинг и расчеты",
    "hanzi": "汇款",
    "pinyin": "huì kuǎn",
    "ru": "денежный перевод",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认汇款的具体安排。",
      "py": "wǒ men xū yào què rèn huì kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: денежный перевод."
    }
  },
  {
    "id": "term-20",
    "domain": "Банкинг и расчеты",
    "hanzi": "即期汇率",
    "pinyin": "jí qī huì lǜ",
    "ru": "спот-курс",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认即期汇率的具体安排。",
      "py": "wǒ men xū yào què rèn jí qī huì lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: спот-курс."
    }
  },
  {
    "id": "term-21",
    "domain": "Банкинг и расчеты",
    "hanzi": "远期汇率",
    "pinyin": "yuǎn qī huì lǜ",
    "ru": "форвардный курс",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认远期汇率的具体安排。",
      "py": "wǒ men xū yào què rèn yuǎn qī huì lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: форвардный курс."
    }
  },
  {
    "id": "term-22",
    "domain": "Банкинг и расчеты",
    "hanzi": "结售汇",
    "pinyin": "jié shòu huì",
    "ru": "обмен и продажа валюты",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认结售汇的具体安排。",
      "py": "wǒ men xū yào què rèn jié shòu huì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: обмен и продажа валюты."
    }
  },
  {
    "id": "term-23",
    "domain": "Банкинг и расчеты",
    "hanzi": "购汇",
    "pinyin": "gòu huì",
    "ru": "покупка иностранной валюты",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认购汇的具体安排。",
      "py": "wǒ men xū yào què rèn gòu huì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: покупка иностранной валюты."
    }
  },
  {
    "id": "term-24",
    "domain": "Банкинг и расчеты",
    "hanzi": "售汇",
    "pinyin": "shòu huì",
    "ru": "продажа иностранной валюты",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认售汇的具体安排。",
      "py": "wǒ men xū yào què rèn shòu huì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: продажа иностранной валюты."
    }
  },
  {
    "id": "term-25",
    "domain": "Банкинг и расчеты",
    "hanzi": "头寸",
    "pinyin": "tóu cùn",
    "ru": "валютная позиция",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认头寸的具体安排。",
      "py": "wǒ men xū yào què rèn tóu cùn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютная позиция."
    }
  },
  {
    "id": "term-26",
    "domain": "Банкинг и расчеты",
    "hanzi": "敞口",
    "pinyin": "chǎng kǒu",
    "ru": "открытая позиция / экспозиция",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认敞口的具体安排。",
      "py": "wǒ men xū yào què rèn chǎng kǒu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: открытая позиция / экспозиция."
    }
  },
  {
    "id": "term-27",
    "domain": "Банкинг и расчеты",
    "hanzi": "流动性",
    "pinyin": "liú dòng xìng",
    "ru": "ликвидность",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认流动性的具体安排。",
      "py": "wǒ men xū yào què rèn liú dòng xìng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: ликвидность."
    }
  },
  {
    "id": "term-28",
    "domain": "Банкинг и расчеты",
    "hanzi": "头寸管理",
    "pinyin": "tóu cùn guǎn lǐ",
    "ru": "управление позицией",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认头寸管理的具体安排。",
      "py": "wǒ men xū yào què rèn tóu cùn guǎn lǐ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: управление позицией."
    }
  },
  {
    "id": "term-29",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信额度",
    "pinyin": "shòu xìn é dù",
    "ru": "кредитный лимит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信额度的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn é dù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: кредитный лимит."
    }
  },
  {
    "id": "term-30",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信审批",
    "pinyin": "shòu xìn shěn pī",
    "ru": "кредитное одобрение",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信审批的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn shěn pī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: кредитное одобрение."
    }
  },
  {
    "id": "term-31",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信政策",
    "pinyin": "shòu xìn zhèng cè",
    "ru": "кредитная политика",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信政策的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn zhèng cè de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: кредитная политика."
    }
  },
  {
    "id": "term-32",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信条件",
    "pinyin": "shòu xìn tiáo jiàn",
    "ru": "условия кредитования",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信条件的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn tiáo jiàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: условия кредитования."
    }
  },
  {
    "id": "term-33",
    "domain": "Банкинг и расчеты",
    "hanzi": "保证金",
    "pinyin": "bǎo zhèng jīn",
    "ru": "маржа / гарантийный депозит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认保证金的具体安排。",
      "py": "wǒ men xū yào què rèn bǎo zhèng jīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: маржа / гарантийный депозит."
    }
  },
  {
    "id": "term-34",
    "domain": "Банкинг и расчеты",
    "hanzi": "保证金账户",
    "pinyin": "bǎo zhèng jīn zhàng hù",
    "ru": "маржинальный счет",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认保证金账户的具体安排。",
      "py": "wǒ men xū yào què rèn bǎo zhèng jīn zhàng hù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: маржинальный счет."
    }
  },
  {
    "id": "term-35",
    "domain": "Банкинг и расчеты",
    "hanzi": "抵押",
    "pinyin": "dǐ yā",
    "ru": "залог",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认抵押的具体安排。",
      "py": "wǒ men xū yào què rèn dǐ yā de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: залог."
    }
  },
  {
    "id": "term-36",
    "domain": "Банкинг и расчеты",
    "hanzi": "质押",
    "pinyin": "zhì yā",
    "ru": "залог прав / pledge",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认质押的具体安排。",
      "py": "wǒ men xū yào què rèn zhì yā de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: залог прав / pledge."
    }
  },
  {
    "id": "term-37",
    "domain": "Банкинг и расчеты",
    "hanzi": "抵押品",
    "pinyin": "dǐ yā pǐn",
    "ru": "предмет залога",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认抵押品的具体安排。",
      "py": "wǒ men xū yào què rèn dǐ yā pǐn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: предмет залога."
    }
  },
  {
    "id": "term-38",
    "domain": "Банкинг и расчеты",
    "hanzi": "质押品",
    "pinyin": "zhì yā pǐn",
    "ru": "предмет pledge",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认质押品的具体安排。",
      "py": "wǒ men xū yào què rèn zhì yā pǐn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: предмет pledge."
    }
  },
  {
    "id": "term-39",
    "domain": "Банкинг и расчеты",
    "hanzi": "担保",
    "pinyin": "dān bǎo",
    "ru": "обеспечение / гарантия",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认担保的具体安排。",
      "py": "wǒ men xū yào què rèn dān bǎo de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: обеспечение / гарантия."
    }
  },
  {
    "id": "term-40",
    "domain": "Банкинг и расчеты",
    "hanzi": "连带责任担保",
    "pinyin": "lián dài zé rèn dān bǎo",
    "ru": "солидарная гарантия",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认连带责任担保的具体安排。",
      "py": "wǒ men xū yào què rèn lián dài zé rèn dān bǎo de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: солидарная гарантия."
    }
  },
  {
    "id": "term-41",
    "domain": "Банкинг и расчеты",
    "hanzi": "银团贷款",
    "pinyin": "yín tuán dài kuǎn",
    "ru": "синдицированный кредит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银团贷款的具体安排。",
      "py": "wǒ men xū yào què rèn yín tuán dài kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: синдицированный кредит."
    }
  },
  {
    "id": "term-42",
    "domain": "Банкинг и расчеты",
    "hanzi": "循环贷款",
    "pinyin": "xún huán dài kuǎn",
    "ru": "револьверный кредит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认循环贷款的具体安排。",
      "py": "wǒ men xū yào què rèn xún huán dài kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: револьверный кредит."
    }
  },
  {
    "id": "term-43",
    "domain": "Банкинг и расчеты",
    "hanzi": "过桥贷款",
    "pinyin": "guò qiáo dài kuǎn",
    "ru": "бридж-кредит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认过桥贷款的具体安排。",
      "py": "wǒ men xū yào què rèn guò qiáo dài kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: бридж-кредит."
    }
  },
  {
    "id": "term-44",
    "domain": "Банкинг и расчеты",
    "hanzi": "项目贷款",
    "pinyin": "xiàng mù dài kuǎn",
    "ru": "проектный кредит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认项目贷款的具体安排。",
      "py": "wǒ men xū yào què rèn xiàng mù dài kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: проектный кредит."
    }
  },
  {
    "id": "term-45",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易融资",
    "pinyin": "mào yì róng zī",
    "ru": "торговое финансирование",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易融资的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: торговое финансирование."
    }
  },
  {
    "id": "term-46",
    "domain": "Банкинг и расчеты",
    "hanzi": "福费廷",
    "pinyin": "fú fèi tíng",
    "ru": "форфейтинг",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认福费廷的具体安排。",
      "py": "wǒ men xū yào què rèn fú fèi tíng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: форфейтинг."
    }
  },
  {
    "id": "term-47",
    "domain": "Банкинг и расчеты",
    "hanzi": "保理",
    "pinyin": "bǎo lǐ",
    "ru": "факторинг",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认保理的具体安排。",
      "py": "wǒ men xū yào què rèn bǎo lǐ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: факторинг."
    }
  },
  {
    "id": "term-48",
    "domain": "Банкинг и расчеты",
    "hanzi": "应收账款融资",
    "pinyin": "yīng shōu zhàng kuǎn róng zī",
    "ru": "финансирование под дебиторскую задолженность",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认应收账款融资的具体安排。",
      "py": "wǒ men xū yào què rèn yīng shōu zhàng kuǎn róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: финансирование под дебиторскую задолженность."
    }
  },
  {
    "id": "term-49",
    "domain": "Банкинг и расчеты",
    "hanzi": "供应链融资",
    "pinyin": "gōng yìng liàn róng zī",
    "ru": "финансирование цепочки поставок",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认供应链融资的具体安排。",
      "py": "wǒ men xū yào què rèn gōng yìng liàn róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: финансирование цепочки поставок."
    }
  },
  {
    "id": "term-50",
    "domain": "Банкинг и расчеты",
    "hanzi": "福费廷业务",
    "pinyin": "fú fèi tíng yè wù",
    "ru": "операции форфейтинга",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认福费廷业务的具体安排。",
      "py": "wǒ men xū yào què rèn fú fèi tíng yè wù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: операции форфейтинга."
    }
  },
  {
    "id": "term-51",
    "domain": "Банкинг и расчеты",
    "hanzi": "票据贴现",
    "pinyin": "piào jù tiē xiàn",
    "ru": "учет векселей",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认票据贴现的具体安排。",
      "py": "wǒ men xū yào què rèn piào jù tiē xiàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: учет векселей."
    }
  },
  {
    "id": "term-52",
    "domain": "Банкинг и расчеты",
    "hanzi": "再贴现",
    "pinyin": "zài tiē xiàn",
    "ru": "переучет",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认再贴现的具体安排。",
      "py": "wǒ men xū yào què rèn zài tiē xiàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: переучет."
    }
  },
  {
    "id": "term-53",
    "domain": "Банкинг и расчеты",
    "hanzi": "再贷款",
    "pinyin": "zài dài kuǎn",
    "ru": "рефинансирующий кредит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认再贷款的具体安排。",
      "py": "wǒ men xū yào què rèn zài dài kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: рефинансирующий кредит."
    }
  },
  {
    "id": "term-54",
    "domain": "Банкинг и расчеты",
    "hanzi": "准备金",
    "pinyin": "zhǔn bèi jīn",
    "ru": "резерв",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认准备金的具体安排。",
      "py": "wǒ men xū yào què rèn zhǔn bèi jīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: резерв."
    }
  },
  {
    "id": "term-55",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款准备金率",
    "pinyin": "cún kuǎn zhǔn bèi jīn lǜ",
    "ru": "норма резервирования",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款准备金率的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn zhǔn bèi jīn lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: норма резервирования."
    }
  },
  {
    "id": "term-56",
    "domain": "Банкинг и расчеты",
    "hanzi": "法定准备金",
    "pinyin": "fǎ dìng zhǔn bèi jīn",
    "ru": "обязательный резерв",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认法定准备金的具体安排。",
      "py": "wǒ men xū yào què rèn fǎ dìng zhǔn bèi jīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: обязательный резерв."
    }
  },
  {
    "id": "term-57",
    "domain": "Банкинг и расчеты",
    "hanzi": "超额准备金",
    "pinyin": "chāo é zhǔn bèi jīn",
    "ru": "избыточный резерв",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认超额准备金的具体安排。",
      "py": "wǒ men xū yào què rèn chāo é zhǔn bèi jīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: избыточный резерв."
    }
  },
  {
    "id": "term-58",
    "domain": "Банкинг и расчеты",
    "hanzi": "活期存款",
    "pinyin": "huó qī cún kuǎn",
    "ru": "текущий депозит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认活期存款的具体安排。",
      "py": "wǒ men xū yào què rèn huó qī cún kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: текущий депозит."
    }
  },
  {
    "id": "term-59",
    "domain": "Банкинг и расчеты",
    "hanzi": "定期存款",
    "pinyin": "dìng qī cún kuǎn",
    "ru": "срочный депозит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认定期存款的具体安排。",
      "py": "wǒ men xū yào què rèn dìng qī cún kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: срочный депозит."
    }
  },
  {
    "id": "term-60",
    "domain": "Банкинг и расчеты",
    "hanzi": "大额存单",
    "pinyin": "dà é cún dān",
    "ru": "крупный депозитный сертификат",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认大额存单的具体安排。",
      "py": "wǒ men xū yào què rèn dà é cún dān de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: крупный депозитный сертификат."
    }
  },
  {
    "id": "term-61",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款展期",
    "pinyin": "dài kuǎn zhǎn qī",
    "ru": "продление срока кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款展期的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn zhǎn qī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: продление срока кредита."
    }
  },
  {
    "id": "term-62",
    "domain": "Банкинг и расчеты",
    "hanzi": "不良贷款",
    "pinyin": "bù liáng dài kuǎn",
    "ru": "неработающий кредит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认不良贷款的具体安排。",
      "py": "wǒ men xū yào què rèn bù liáng dài kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: неработающий кредит."
    }
  },
  {
    "id": "term-63",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款分类",
    "pinyin": "dài kuǎn fēn lèi",
    "ru": "классификация кредитов",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款分类的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn fēn lèi de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: классификация кредитов."
    }
  },
  {
    "id": "term-64",
    "domain": "Банкинг и расчеты",
    "hanzi": "风险拨备",
    "pinyin": "fēng xiǎn bō bèi",
    "ru": "резерв под риски",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认风险拨备的具体安排。",
      "py": "wǒ men xū yào què rèn fēng xiǎn bō bèi de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: резерв под риски."
    }
  },
  {
    "id": "term-65",
    "domain": "Банкинг и расчеты",
    "hanzi": "拨备覆盖率",
    "pinyin": "bō bèi fù gài lǜ",
    "ru": "коэффициент покрытия резервами",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认拨备覆盖率的具体安排。",
      "py": "wǒ men xū yào què rèn bō bèi fù gài lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: коэффициент покрытия резервами."
    }
  },
  {
    "id": "term-66",
    "domain": "Банкинг и расчеты",
    "hanzi": "资本充足率",
    "pinyin": "zī běn chōng zú lǜ",
    "ru": "коэффициент достаточности капитала",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认资本充足率的具体安排。",
      "py": "wǒ men xū yào què rèn zī běn chōng zú lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: коэффициент достаточности капитала."
    }
  },
  {
    "id": "term-67",
    "domain": "Банкинг и расчеты",
    "hanzi": "一级资本",
    "pinyin": "yī jí zī běn",
    "ru": "капитал первого уровня",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认一级资本的具体安排。",
      "py": "wǒ men xū yào què rèn yī jí zī běn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: капитал первого уровня."
    }
  },
  {
    "id": "term-68",
    "domain": "Банкинг и расчеты",
    "hanzi": "核心一级资本",
    "pinyin": "hé xīn yī jí zī běn",
    "ru": "основной капитал первого уровня",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认核心一级资本的具体安排。",
      "py": "wǒ men xū yào què rèn hé xīn yī jí zī běn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: основной капитал первого уровня."
    }
  },
  {
    "id": "term-69",
    "domain": "Банкинг и расчеты",
    "hanzi": "风险加权资产",
    "pinyin": "fēng xiǎn jiā quán zī chǎn",
    "ru": "активы, взвешенные по риску",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认风险加权资产的具体安排。",
      "py": "wǒ men xū yào què rèn fēng xiǎn jiā quán zī chǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: активы, взвешенные по риску."
    }
  },
  {
    "id": "term-70",
    "domain": "Банкинг и расчеты",
    "hanzi": "杠杆率",
    "pinyin": "gàng gǎn lǜ",
    "ru": "коэффициент левереджа",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认杠杆率的具体安排。",
      "py": "wǒ men xū yào què rèn gàng gǎn lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: коэффициент левереджа."
    }
  },
  {
    "id": "term-71",
    "domain": "Банкинг и расчеты",
    "hanzi": "净稳定资金比例",
    "pinyin": "jìng wěn dìng zī jīn bǐ lì",
    "ru": "коэффициент чистого стабильного фондирования",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认净稳定资金比例的具体安排。",
      "py": "wǒ men xū yào què rèn jìng wěn dìng zī jīn bǐ lì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: коэффициент чистого стабильного фондирования."
    }
  },
  {
    "id": "term-72",
    "domain": "Банкинг и расчеты",
    "hanzi": "流动性覆盖率",
    "pinyin": "liú dòng xìng fù gài lǜ",
    "ru": "коэффициент покрытия ликвидностью",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认流动性覆盖率的具体安排。",
      "py": "wǒ men xū yào què rèn liú dòng xìng fù gài lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: коэффициент покрытия ликвидностью."
    }
  },
  {
    "id": "term-73",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行承兑汇票",
    "pinyin": "yín háng chéng duì huì piào",
    "ru": "банковский акцептный вексель",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行承兑汇票的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng chéng duì huì piào de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: банковский акцептный вексель."
    }
  },
  {
    "id": "term-74",
    "domain": "Банкинг и расчеты",
    "hanzi": "商业承兑汇票",
    "pinyin": "shāng yè chéng duì huì piào",
    "ru": "коммерческий акцептный вексель",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认商业承兑汇票的具体安排。",
      "py": "wǒ men xū yào què rèn shāng yè chéng duì huì piào de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: коммерческий акцептный вексель."
    }
  },
  {
    "id": "term-75",
    "domain": "Банкинг и расчеты",
    "hanzi": "付款交单",
    "pinyin": "fù kuǎn jiāo dān",
    "ru": "документы против платежа",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认付款交单的具体安排。",
      "py": "wǒ men xū yào què rèn fù kuǎn jiāo dān de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: документы против платежа."
    }
  },
  {
    "id": "term-76",
    "domain": "Банкинг и расчеты",
    "hanzi": "承兑交单",
    "pinyin": "chéng duì jiāo dān",
    "ru": "документы против акцепта",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认承兑交单的具体安排。",
      "py": "wǒ men xū yào què rèn chéng duì jiāo dān de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: документы против акцепта."
    }
  },
  {
    "id": "term-77",
    "domain": "Банкинг и расчеты",
    "hanzi": "付款行",
    "pinyin": "fù kuǎn xíng",
    "ru": "банк-плательщик",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认付款行的具体安排。",
      "py": "wǒ men xū yào què rèn fù kuǎn xíng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: банк-плательщик."
    }
  },
  {
    "id": "term-78",
    "domain": "Банкинг и расчеты",
    "hanzi": "收款行",
    "pinyin": "shōu kuǎn xíng",
    "ru": "банк-получатель",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认收款行的具体安排。",
      "py": "wǒ men xū yào què rèn shōu kuǎn xíng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: банк-получатель."
    }
  },
  {
    "id": "term-79",
    "domain": "Банкинг и расчеты",
    "hanzi": "中间行",
    "pinyin": "zhōng jiān xíng",
    "ru": "банк-посредник",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认中间行的具体安排。",
      "py": "wǒ men xū yào què rèn zhōng jiān xíng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: банк-посредник."
    }
  },
  {
    "id": "term-80",
    "domain": "Банкинг и расчеты",
    "hanzi": "手续费",
    "pinyin": "shǒu xù fèi",
    "ru": "комиссия за обслуживание",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认手续费的具体安排。",
      "py": "wǒ men xū yào què rèn shǒu xù fèi de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: комиссия за обслуживание."
    }
  },
  {
    "id": "term-81",
    "domain": "Банкинг и расчеты",
    "hanzi": "到账时间",
    "pinyin": "dào zhàng shí jiān",
    "ru": "срок зачисления",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认到账时间的具体安排。",
      "py": "wǒ men xū yào què rèn dào zhàng shí jiān de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: срок зачисления."
    }
  },
  {
    "id": "term-82",
    "domain": "Банкинг и расчеты",
    "hanzi": "资金划拨",
    "pinyin": "zī jīn huà bō",
    "ru": "перевод средств",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认资金划拨的具体安排。",
      "py": "wǒ men xū yào què rèn zī jīn huà bō de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: перевод средств."
    }
  },
  {
    "id": "term-83",
    "domain": "Банкинг и расчеты",
    "hanzi": "资金清算",
    "pinyin": "zī jīn qīng suàn",
    "ru": "денежный клиринг",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认资金清算的具体安排。",
      "py": "wǒ men xū yào què rèn zī jīn qīng suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: денежный клиринг."
    }
  },
  {
    "id": "term-84",
    "domain": "Банкинг и расчеты",
    "hanzi": "头寸平盘",
    "pinyin": "tóu cùn píng pán",
    "ru": "закрытие позиции",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认头寸平盘的具体安排。",
      "py": "wǒ men xū yào què rèn tóu cùn píng pán de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: закрытие позиции."
    }
  },
  {
    "id": "term-85",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境汇款",
    "pinyin": "kuà jìng huì kuǎn",
    "ru": "трансграничный перевод",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境汇款的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng huì kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничный перевод."
    }
  },
  {
    "id": "term-86",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境收款",
    "pinyin": "kuà jìng shōu kuǎn",
    "ru": "трансграничное получение средств",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境收款的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng shōu kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничное получение средств."
    }
  },
  {
    "id": "term-87",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境付款",
    "pinyin": "kuà jìng fù kuǎn",
    "ru": "трансграничная выплата",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境付款的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng fù kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничная выплата."
    }
  },
  {
    "id": "term-88",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境融资",
    "pinyin": "kuà jìng róng zī",
    "ru": "трансграничное финансирование",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境融资的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничное финансирование."
    }
  },
  {
    "id": "term-89",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境贷款",
    "pinyin": "kuà jìng dài kuǎn",
    "ru": "трансграничный кредит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境贷款的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng dài kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничный кредит."
    }
  },
  {
    "id": "term-90",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境担保",
    "pinyin": "kuà jìng dān bǎo",
    "ru": "трансграничная гарантия",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境担保的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng dān bǎo de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничная гарантия."
    }
  },
  {
    "id": "term-91",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境资金池",
    "pinyin": "kuà jìng zī jīn chí",
    "ru": "трансграничный пул ликвидности",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境资金池的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng zī jīn chí de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничный пул ликвидности."
    }
  },
  {
    "id": "term-92",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境资金归集",
    "pinyin": "kuà jìng zī jīn guī jí",
    "ru": "трансграничная консолидация средств",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境资金归集的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng zī jīn guī jí de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничная консолидация средств."
    }
  },
  {
    "id": "term-93",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境现金管理",
    "pinyin": "kuà jìng xiàn jīn guǎn lǐ",
    "ru": "трансграничное cash management",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境现金管理的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng xiàn jīn guǎn lǐ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничное cash management."
    }
  },
  {
    "id": "term-94",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境贸易融资",
    "pinyin": "kuà jìng mào yì róng zī",
    "ru": "трансграничное торговое финансирование",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境贸易融资的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng mào yì róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничное торговое финансирование."
    }
  },
  {
    "id": "term-95",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境人民币业务",
    "pinyin": "kuà jìng rén mín bì yè wù",
    "ru": "трансграничные операции в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境人民币业务的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng rén mín bì yè wù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничные операции в юанях."
    }
  },
  {
    "id": "term-96",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境投融资",
    "pinyin": "kuà jìng tóu róng zī",
    "ru": "трансграничные инвестиции и финансирование",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境投融资的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng tóu róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничные инвестиции и финансирование."
    }
  },
  {
    "id": "term-97",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境双向资金池",
    "pinyin": "kuà jìng shuāng xiàng zī jīn chí",
    "ru": "двусторонний трансграничный cash pool",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境双向资金池的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng shuāng xiàng zī jīn chí de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: двусторонний трансграничный cash pool."
    }
  },
  {
    "id": "term-98",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境电子商务支付",
    "pinyin": "kuà jìng diàn zi shāng wù zhī fù",
    "ru": "трансграничные платежи электронной торговли",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境电子商务支付的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng diàn zi shāng wù zhī fù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничные платежи электронной торговли."
    }
  },
  {
    "id": "term-99",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境电商收款",
    "pinyin": "kuà jìng diàn shāng shōu kuǎn",
    "ru": "трансграничный e-commerce acquiring",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境电商收款的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng diàn shāng shōu kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничный e-commerce acquiring."
    }
  },
  {
    "id": "term-100",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境资本流动",
    "pinyin": "kuà jìng zī běn liú dòng",
    "ru": "трансграничное движение капитала",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境资本流动的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng zī běn liú dòng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничное движение капитала."
    }
  },
  {
    "id": "term-101",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境本币融资",
    "pinyin": "kuà jìng běn bì róng zī",
    "ru": "трансграничное финансирование в нацвалюте",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境本币融资的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng běn bì róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничное финансирование в нацвалюте."
    }
  },
  {
    "id": "term-102",
    "domain": "Банкинг и расчеты",
    "hanzi": "跨境本币结算",
    "pinyin": "kuà jìng běn bì jié suàn",
    "ru": "трансграничные расчеты в нацвалюте",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认跨境本币结算的具体安排。",
      "py": "wǒ men xū yào què rèn kuà jìng běn bì jié suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: трансграничные расчеты в нацвалюте."
    }
  },
  {
    "id": "term-103",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币国际化",
    "pinyin": "rén mín bì guó jì huà",
    "ru": "интернационализация юаня",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币国际化的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì guó jì huà de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: интернационализация юаня."
    }
  },
  {
    "id": "term-104",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币结算",
    "pinyin": "rén mín bì jié suàn",
    "ru": "расчеты в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币结算的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì jié suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: расчеты в юанях."
    }
  },
  {
    "id": "term-105",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币清算",
    "pinyin": "rén mín bì qīng suàn",
    "ru": "клиринг в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币清算的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì qīng suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринг в юанях."
    }
  },
  {
    "id": "term-106",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币融资",
    "pinyin": "rén mín bì róng zī",
    "ru": "финансирование в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币融资的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: финансирование в юанях."
    }
  },
  {
    "id": "term-107",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币贷款",
    "pinyin": "rén mín bì dài kuǎn",
    "ru": "кредитование в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币贷款的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì dài kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: кредитование в юанях."
    }
  },
  {
    "id": "term-108",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币债券",
    "pinyin": "rén mín bì zhài quàn",
    "ru": "облигации в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币债券的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì zhài quàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: облигации в юанях."
    }
  },
  {
    "id": "term-109",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币存款",
    "pinyin": "rén mín bì cún kuǎn",
    "ru": "депозиты в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币存款的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì cún kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: депозиты в юанях."
    }
  },
  {
    "id": "term-110",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币汇率",
    "pinyin": "rén mín bì huì lǜ",
    "ru": "курс юаня",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币汇率的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì huì lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: курс юаня."
    }
  },
  {
    "id": "term-111",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币汇款",
    "pinyin": "rén mín bì huì kuǎn",
    "ru": "перевод в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币汇款的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì huì kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: перевод в юанях."
    }
  },
  {
    "id": "term-112",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币收付",
    "pinyin": "rén mín bì shōu fù",
    "ru": "прием и выплата в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币收付的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì shōu fù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: прием и выплата в юанях."
    }
  },
  {
    "id": "term-113",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币流动性",
    "pinyin": "rén mín bì liú dòng xìng",
    "ru": "ликвидность в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币流动性的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì liú dòng xìng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: ликвидность в юанях."
    }
  },
  {
    "id": "term-114",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币资金池",
    "pinyin": "rén mín bì zī jīn chí",
    "ru": "пул ликвидности в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币资金池的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì zī jīn chí de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: пул ликвидности в юанях."
    }
  },
  {
    "id": "term-115",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币贸易融资",
    "pinyin": "rén mín bì mào yì róng zī",
    "ru": "торговое финансирование в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币贸易融资的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì mào yì róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: торговое финансирование в юанях."
    }
  },
  {
    "id": "term-116",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币计价",
    "pinyin": "rén mín bì jì jià",
    "ru": "ценообразование в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币计价的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì jì jià de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: ценообразование в юанях."
    }
  },
  {
    "id": "term-117",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币计息",
    "pinyin": "rén mín bì jì xī",
    "ru": "начисление процентов в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币计息的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì jì xī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: начисление процентов в юанях."
    }
  },
  {
    "id": "term-118",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币出资",
    "pinyin": "rén mín bì chū zī",
    "ru": "взнос капитала в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币出资的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì chū zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: взнос капитала в юанях."
    }
  },
  {
    "id": "term-119",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币同业拆借",
    "pinyin": "rén mín bì tóng yè chāi jiè",
    "ru": "межбанковское кредитование в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币同业拆借的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì tóng yè chāi jiè de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковское кредитование в юанях."
    }
  },
  {
    "id": "term-120",
    "domain": "Банкинг и расчеты",
    "hanzi": "人民币债券发行",
    "pinyin": "rén mín bì zhài quàn fā xíng",
    "ru": "выпуск облигаций в юанях",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认人民币债券发行的具体安排。",
      "py": "wǒ men xū yào què rèn rén mín bì zhài quàn fā xíng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: выпуск облигаций в юанях."
    }
  },
  {
    "id": "term-121",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间市场",
    "pinyin": "yín háng jiān shì chǎng",
    "ru": "межбанковский рынок",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间市场的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān shì chǎng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский рынок."
    }
  },
  {
    "id": "term-122",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间拆借",
    "pinyin": "yín háng jiān chāi jiè",
    "ru": "межбанковское заимствование",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间拆借的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān chāi jiè de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковское заимствование."
    }
  },
  {
    "id": "term-123",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间债券市场",
    "pinyin": "yín háng jiān zhài quàn shì chǎng",
    "ru": "межбанковский рынок облигаций",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间债券市场的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān zhài quàn shì chǎng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский рынок облигаций."
    }
  },
  {
    "id": "term-124",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间外汇市场",
    "pinyin": "yín háng jiān wài huì shì chǎng",
    "ru": "межбанковский валютный рынок",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间外汇市场的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān wài huì shì chǎng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский валютный рынок."
    }
  },
  {
    "id": "term-125",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间回购市场",
    "pinyin": "yín háng jiān huí gòu shì chǎng",
    "ru": "межбанковский рынок репо",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间回购市场的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān huí gòu shì chǎng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский рынок репо."
    }
  },
  {
    "id": "term-126",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间存单市场",
    "pinyin": "yín háng jiān cún dān shì chǎng",
    "ru": "рынок межбанковских депозитных сертификатов",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间存单市场的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān cún dān shì chǎng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: рынок межбанковских депозитных сертификатов."
    }
  },
  {
    "id": "term-127",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间报价",
    "pinyin": "yín háng jiān bào jià",
    "ru": "межбанковская котировка",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间报价的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān bào jià de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковская котировка."
    }
  },
  {
    "id": "term-128",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间交易",
    "pinyin": "yín háng jiān jiāo yì",
    "ru": "межбанковская сделка",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间交易的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān jiāo yì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковская сделка."
    }
  },
  {
    "id": "term-129",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间清算",
    "pinyin": "yín háng jiān qīng suàn",
    "ru": "межбанковский клиринг",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间清算的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān qīng suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский клиринг."
    }
  },
  {
    "id": "term-130",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间质押式回购",
    "pinyin": "yín háng jiān zhì yā shì huí gòu",
    "ru": "межбанковское repo с залогом",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间质押式回购的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān zhì yā shì huí gòu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковское repo с залогом."
    }
  },
  {
    "id": "term-131",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间买断式回购",
    "pinyin": "yín háng jiān mǎi duàn shì huí gòu",
    "ru": "межбанковское buyout repo",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间买断式回购的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān mǎi duàn shì huí gòu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковское buyout repo."
    }
  },
  {
    "id": "term-132",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间利率互换",
    "pinyin": "yín háng jiān lì lǜ hù huàn",
    "ru": "межбанковский swap процентной ставки",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间利率互换的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān lì lǜ hù huàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский swap процентной ставки."
    }
  },
  {
    "id": "term-133",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间同业借款",
    "pinyin": "yín háng jiān tóng yè jiè kuǎn",
    "ru": "межбанковский заем",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间同业借款的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān tóng yè jiè kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский заем."
    }
  },
  {
    "id": "term-134",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间本币市场",
    "pinyin": "yín háng jiān běn bì shì chǎng",
    "ru": "межбанковский рынок в нацвалюте",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间本币市场的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān běn bì shì chǎng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский рынок в нацвалюте."
    }
  },
  {
    "id": "term-135",
    "domain": "Банкинг и расчеты",
    "hanzi": "银行间融资中心",
    "pinyin": "yín háng jiān róng zī zhōng xīn",
    "ru": "межбанковский центр фондирования",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认银行间融资中心的具体安排。",
      "py": "wǒ men xū yào què rèn yín háng jiān róng zī zhōng xīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: межбанковский центр фондирования."
    }
  },
  {
    "id": "term-136",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇市场",
    "pinyin": "wài huì shì chǎng",
    "ru": "валютный рынок",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇市场的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì shì chǎng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютный рынок."
    }
  },
  {
    "id": "term-137",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇交易",
    "pinyin": "wài huì jiāo yì",
    "ru": "валютная сделка",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇交易的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì jiāo yì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютная сделка."
    }
  },
  {
    "id": "term-138",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇头寸",
    "pinyin": "wài huì tóu cùn",
    "ru": "валютная позиция",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇头寸的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì tóu cùn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютная позиция."
    }
  },
  {
    "id": "term-139",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇敞口",
    "pinyin": "wài huì chǎng kǒu",
    "ru": "валютная экспозиция",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇敞口的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì chǎng kǒu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютная экспозиция."
    }
  },
  {
    "id": "term-140",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇风险",
    "pinyin": "wài huì fēng xiǎn",
    "ru": "валютный риск",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇风险的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì fēng xiǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютный риск."
    }
  },
  {
    "id": "term-141",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇掉期",
    "pinyin": "wài huì diào qī",
    "ru": "валютный своп",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇掉期的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì diào qī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютный своп."
    }
  },
  {
    "id": "term-142",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇远期",
    "pinyin": "wài huì yuǎn qī",
    "ru": "валютный форвард",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇远期的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì yuǎn qī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютный форвард."
    }
  },
  {
    "id": "term-143",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇期权",
    "pinyin": "wài huì qī quán",
    "ru": "валютный опцион",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇期权的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì qī quán de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютный опцион."
    }
  },
  {
    "id": "term-144",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇结算",
    "pinyin": "wài huì jié suàn",
    "ru": "валютные расчеты",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇结算的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì jié suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютные расчеты."
    }
  },
  {
    "id": "term-145",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇收支",
    "pinyin": "wài huì shōu zhī",
    "ru": "валютные поступления и выплаты",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇收支的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì shōu zhī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютные поступления и выплаты."
    }
  },
  {
    "id": "term-146",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇管制",
    "pinyin": "wài huì guǎn zhì",
    "ru": "валютный контроль",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇管制的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì guǎn zhì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютный контроль."
    }
  },
  {
    "id": "term-147",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇申报",
    "pinyin": "wài huì shēn bào",
    "ru": "валютная отчетность",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇申报的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì shēn bào de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютная отчетность."
    }
  },
  {
    "id": "term-148",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇核销",
    "pinyin": "wài huì hé xiāo",
    "ru": "валютное закрытие / verification",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇核销的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì hé xiāo de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютное закрытие / verification."
    }
  },
  {
    "id": "term-149",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇占款",
    "pinyin": "wài huì zhàn kuǎn",
    "ru": "валютная позиция центрального банка",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇占款的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì zhàn kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: валютная позиция центрального банка."
    }
  },
  {
    "id": "term-150",
    "domain": "Банкинг и расчеты",
    "hanzi": "外汇保证金",
    "pinyin": "wài huì bǎo zhèng jīn",
    "ru": "маржа по валютной сделке",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认外汇保证金的具体安排。",
      "py": "wǒ men xū yào què rèn wài huì bǎo zhèng jīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: маржа по валютной сделке."
    }
  },
  {
    "id": "term-151",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸人民币",
    "pinyin": "lí àn rén mín bì",
    "ru": "офшорный юань",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸人民币的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn rén mín bì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорный юань."
    }
  },
  {
    "id": "term-152",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸市场",
    "pinyin": "lí àn shì chǎng",
    "ru": "офшорный рынок",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸市场的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn shì chǎng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорный рынок."
    }
  },
  {
    "id": "term-153",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸中心",
    "pinyin": "lí àn zhōng xīn",
    "ru": "офшорный центр",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸中心的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn zhōng xīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорный центр."
    }
  },
  {
    "id": "term-154",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸业务",
    "pinyin": "lí àn yè wù",
    "ru": "офшорный бизнес",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸业务的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn yè wù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорный бизнес."
    }
  },
  {
    "id": "term-155",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸账户",
    "pinyin": "lí àn zhàng hù",
    "ru": "офшорный счет",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸账户的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn zhàng hù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорный счет."
    }
  },
  {
    "id": "term-156",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸债券",
    "pinyin": "lí àn zhài quàn",
    "ru": "офшорные облигации",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸债券的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn zhài quàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорные облигации."
    }
  },
  {
    "id": "term-157",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸融资",
    "pinyin": "lí àn róng zī",
    "ru": "офшорное финансирование",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸融资的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn róng zī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорное финансирование."
    }
  },
  {
    "id": "term-158",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸清算",
    "pinyin": "lí àn qīng suàn",
    "ru": "офшорный клиринг",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸清算的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn qīng suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорный клиринг."
    }
  },
  {
    "id": "term-159",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸资金池",
    "pinyin": "lí àn zī jīn chí",
    "ru": "офшорный пул ликвидности",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸资金池的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn zī jīn chí de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорный пул ликвидности."
    }
  },
  {
    "id": "term-160",
    "domain": "Банкинг и расчеты",
    "hanzi": "离岸交易中心",
    "pinyin": "lí àn jiāo yì zhōng xīn",
    "ru": "офшорный торговый центр",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认离岸交易中心的具体安排。",
      "py": "wǒ men xū yào què rèn lí àn jiāo yì zhōng xīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: офшорный торговый центр."
    }
  },
  {
    "id": "term-161",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信管理",
    "pinyin": "shòu xìn guǎn lǐ",
    "ru": "управление кредитным лимитом",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信管理的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn guǎn lǐ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: управление кредитным лимитом."
    }
  },
  {
    "id": "term-162",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信评审",
    "pinyin": "shòu xìn píng shěn",
    "ru": "кредитная экспертиза",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信评审的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn píng shěn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: кредитная экспертиза."
    }
  },
  {
    "id": "term-163",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信复核",
    "pinyin": "shòu xìn fù hé",
    "ru": "повторная проверка кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信复核的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn fù hé de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: повторная проверка кредита."
    }
  },
  {
    "id": "term-164",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信限额",
    "pinyin": "shòu xìn xiàn é",
    "ru": "кредитный лимит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信限额的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn xiàn é de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: кредитный лимит."
    }
  },
  {
    "id": "term-165",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信展期",
    "pinyin": "shòu xìn zhǎn qī",
    "ru": "продление кредитной линии",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信展期的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn zhǎn qī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: продление кредитной линии."
    }
  },
  {
    "id": "term-166",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信续作",
    "pinyin": "shòu xìn xù zuò",
    "ru": "ролловер кредитной линии",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信续作的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn xù zuò de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: ролловер кредитной линии."
    }
  },
  {
    "id": "term-167",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信结构",
    "pinyin": "shòu xìn jié gòu",
    "ru": "структура кредитования",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信结构的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn jié gòu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: структура кредитования."
    }
  },
  {
    "id": "term-168",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信定价",
    "pinyin": "shòu xìn dìng jià",
    "ru": "ценообразование кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信定价的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn dìng jià de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: ценообразование кредита."
    }
  },
  {
    "id": "term-169",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信方案",
    "pinyin": "shòu xìn fāng àn",
    "ru": "кредитная схема",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信方案的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn fāng àn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: кредитная схема."
    }
  },
  {
    "id": "term-170",
    "domain": "Банкинг и расчеты",
    "hanzi": "授信调查",
    "pinyin": "shòu xìn diào chá",
    "ru": "кредитное обследование",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认授信调查的具体安排。",
      "py": "wǒ men xū yào què rèn shòu xìn diào chá de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: кредитное обследование."
    }
  },
  {
    "id": "term-171",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户开立",
    "pinyin": "zhàng hù kāi lì",
    "ru": "открытие счета",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户开立的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù kāi lì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: открытие счета."
    }
  },
  {
    "id": "term-172",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户管理",
    "pinyin": "zhàng hù guǎn lǐ",
    "ru": "ведение счета",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户管理的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù guǎn lǐ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: ведение счета."
    }
  },
  {
    "id": "term-173",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户核验",
    "pinyin": "zhàng hù hé yàn",
    "ru": "верификация счета",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户核验的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù hé yàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: верификация счета."
    }
  },
  {
    "id": "term-174",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户余额",
    "pinyin": "zhàng hù yú é",
    "ru": "остаток на счете",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户余额的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù yú é de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: остаток на счете."
    }
  },
  {
    "id": "term-175",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户对账",
    "pinyin": "zhàng hù duì zhàng",
    "ru": "сверка счета",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户对账的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù duì zhàng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: сверка счета."
    }
  },
  {
    "id": "term-176",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户冻结",
    "pinyin": "zhàng hù dòng jié",
    "ru": "блокировка счета",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户冻结的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù dòng jié de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: блокировка счета."
    }
  },
  {
    "id": "term-177",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户解冻",
    "pinyin": "zhàng hù jiě dòng",
    "ru": "разблокировка счета",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户解冻的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù jiě dòng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: разблокировка счета."
    }
  },
  {
    "id": "term-178",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户销户",
    "pinyin": "zhàng hù xiāo hù",
    "ru": "закрытие счета",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户销户的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù xiāo hù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: закрытие счета."
    }
  },
  {
    "id": "term-179",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户权限",
    "pinyin": "zhàng hù quán xiàn",
    "ru": "права доступа к счету",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户权限的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù quán xiàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: права доступа к счету."
    }
  },
  {
    "id": "term-180",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户控制",
    "pinyin": "zhàng hù kòng zhì",
    "ru": "контроль по счету",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户控制的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù kòng zhì de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: контроль по счету."
    }
  },
  {
    "id": "term-181",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户归集",
    "pinyin": "zhàng hù guī jí",
    "ru": "консолидация по счетам",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户归集的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù guī jí de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: консолидация по счетам."
    }
  },
  {
    "id": "term-182",
    "domain": "Банкинг и расчеты",
    "hanzi": "账户结构",
    "pinyin": "zhàng hù jié gòu",
    "ru": "структура счетов",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认账户结构的具体安排。",
      "py": "wǒ men xū yào què rèn zhàng hù jié gòu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: структура счетов."
    }
  },
  {
    "id": "term-183",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产配置",
    "pinyin": "zī chǎn pèi zhì",
    "ru": "аллокация активов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产配置。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn pèi zhì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: аллокация активов."
    }
  },
  {
    "id": "term-184",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资组合",
    "pinyin": "tóu zī zǔ hé",
    "ru": "инвестиционный портфель",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资组合。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī zǔ hé",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционный портфель."
    }
  },
  {
    "id": "term-185",
    "domain": "Инвестиции и рынки",
    "hanzi": "基准收益",
    "pinyin": "jī zhǔn shōu yì",
    "ru": "бенчмарк-доходность",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基准收益。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī zhǔn shōu yì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: бенчмарк-доходность."
    }
  },
  {
    "id": "term-186",
    "domain": "Инвестиции и рынки",
    "hanzi": "超额收益",
    "pinyin": "chāo é shōu yì",
    "ru": "избыточная доходность",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论超额收益。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn chāo é shōu yì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: избыточная доходность."
    }
  },
  {
    "id": "term-187",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益率曲线",
    "pinyin": "shōu yì lǜ qū xiàn",
    "ru": "кривая доходности",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益率曲线。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì lǜ qū xiàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: кривая доходности."
    }
  },
  {
    "id": "term-188",
    "domain": "Инвестиции и рынки",
    "hanzi": "久期",
    "pinyin": "jiǔ qī",
    "ru": "дюрация",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论久期。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jiǔ qī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: дюрация."
    }
  },
  {
    "id": "term-189",
    "domain": "Инвестиции и рынки",
    "hanzi": "凸性",
    "pinyin": "tū xìng",
    "ru": "конвексность",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论凸性。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tū xìng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: конвексность."
    }
  },
  {
    "id": "term-190",
    "domain": "Инвестиции и рынки",
    "hanzi": "票息",
    "pinyin": "piào xī",
    "ru": "купонный доход",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论票息。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn piào xī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: купонный доход."
    }
  },
  {
    "id": "term-191",
    "domain": "Инвестиции и рынки",
    "hanzi": "票面利率",
    "pinyin": "piào miàn lì lǜ",
    "ru": "купонная ставка",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论票面利率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn piào miàn lì lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: купонная ставка."
    }
  },
  {
    "id": "term-192",
    "domain": "Инвестиции и рынки",
    "hanzi": "到期收益率",
    "pinyin": "dào qī shōu yì lǜ",
    "ru": "доходность к погашению",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论到期收益率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn dào qī shōu yì lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: доходность к погашению."
    }
  },
  {
    "id": "term-193",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用利差",
    "pinyin": "xìn yòng lì chà",
    "ru": "кредитный спред",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用利差。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng lì chà",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: кредитный спред."
    }
  },
  {
    "id": "term-194",
    "domain": "Инвестиции и рынки",
    "hanzi": "利差压缩",
    "pinyin": "lì chà yā suō",
    "ru": "сужение спреда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论利差压缩。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn lì chà yā suō",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: сужение спреда."
    }
  },
  {
    "id": "term-195",
    "domain": "Инвестиции и рынки",
    "hanzi": "利差走阔",
    "pinyin": "lì chà zǒu kuò",
    "ru": "расширение спреда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论利差走阔。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn lì chà zǒu kuò",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: расширение спреда."
    }
  },
  {
    "id": "term-196",
    "domain": "Инвестиции и рынки",
    "hanzi": "簿记建档",
    "pinyin": "bù jì jiàn dàng",
    "ru": "bookbuilding / букбилдинг",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论簿记建档。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bù jì jiàn dàng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: bookbuilding / букбилдинг."
    }
  },
  {
    "id": "term-197",
    "domain": "Инвестиции и рынки",
    "hanzi": "路演",
    "pinyin": "lù yǎn",
    "ru": "роуд-шоу",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论路演。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn lù yǎn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: роуд-шоу."
    }
  },
  {
    "id": "term-198",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资者推介",
    "pinyin": "tóu zī zhě tuī jiè",
    "ru": "презентация для инвесторов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资者推介。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī zhě tuī jiè",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: презентация для инвесторов."
    }
  },
  {
    "id": "term-199",
    "domain": "Инвестиции и рынки",
    "hanzi": "认购",
    "pinyin": "rèn gòu",
    "ru": "подписка на выпуск",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论认购。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn rèn gòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: подписка на выпуск."
    }
  },
  {
    "id": "term-200",
    "domain": "Инвестиции и рынки",
    "hanzi": "配售",
    "pinyin": "pèi shòu",
    "ru": "аллокация / размещение",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论配售。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn pèi shòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: аллокация / размещение."
    }
  },
  {
    "id": "term-201",
    "domain": "Инвестиции и рынки",
    "hanzi": "承销",
    "pinyin": "chéng xiāo",
    "ru": "андеррайтинг",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论承销。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn chéng xiāo",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: андеррайтинг."
    }
  },
  {
    "id": "term-202",
    "domain": "Инвестиции и рынки",
    "hanzi": "主承销商",
    "pinyin": "zhǔ chéng xiāo shāng",
    "ru": "ведущий андеррайтер",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论主承销商。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhǔ chéng xiāo shāng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: ведущий андеррайтер."
    }
  },
  {
    "id": "term-203",
    "domain": "Инвестиции и рынки",
    "hanzi": "联席主承销商",
    "pinyin": "lián xí zhǔ chéng xiāo shāng",
    "ru": "совместный ведущий андеррайтер",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论联席主承销商。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn lián xí zhǔ chéng xiāo shāng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: совместный ведущий андеррайтер."
    }
  },
  {
    "id": "term-204",
    "domain": "Инвестиции и рынки",
    "hanzi": "簿记管理人",
    "pinyin": "bù jì guǎn lǐ rén",
    "ru": "букраннер",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论簿记管理人。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bù jì guǎn lǐ rén",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: букраннер."
    }
  },
  {
    "id": "term-205",
    "domain": "Инвестиции и рынки",
    "hanzi": "募集说明书",
    "pinyin": "mù jí shuō míng shū",
    "ru": "проспект эмиссии",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论募集说明书。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn mù jí shuō míng shū",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: проспект эмиссии."
    }
  },
  {
    "id": "term-206",
    "domain": "Инвестиции и рынки",
    "hanzi": "募集资金",
    "pinyin": "mù jí zī jīn",
    "ru": "привлеченные средства",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论募集资金。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn mù jí zī jīn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: привлеченные средства."
    }
  },
  {
    "id": "term-207",
    "domain": "Инвестиции и рынки",
    "hanzi": "资金用途",
    "pinyin": "zī jīn yòng tú",
    "ru": "использование средств",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资金用途。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī jīn yòng tú",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: использование средств."
    }
  },
  {
    "id": "term-208",
    "domain": "Инвестиции и рынки",
    "hanzi": "再融资",
    "pinyin": "zài róng zī",
    "ru": "рефинансирование / follow-on financing",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论再融资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zài róng zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рефинансирование / follow-on financing."
    }
  },
  {
    "id": "term-209",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权融资",
    "pinyin": "gǔ quán róng zī",
    "ru": "долевое финансирование",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权融资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán róng zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: долевое финансирование."
    }
  },
  {
    "id": "term-210",
    "domain": "Инвестиции и рынки",
    "hanzi": "债务融资",
    "pinyin": "zhài wù róng zī",
    "ru": "долговое финансирование",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债务融资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài wù róng zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: долговое финансирование."
    }
  },
  {
    "id": "term-211",
    "domain": "Инвестиции и рынки",
    "hanzi": "混合融资",
    "pinyin": "hùn hé róng zī",
    "ru": "смешанное финансирование",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论混合融资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn hùn hé róng zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: смешанное финансирование."
    }
  },
  {
    "id": "term-212",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权投资",
    "pinyin": "gǔ quán tóu zī",
    "ru": "инвестиция в капитал",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权投资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán tóu zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиция в капитал."
    }
  },
  {
    "id": "term-213",
    "domain": "Инвестиции и рынки",
    "hanzi": "债权投资",
    "pinyin": "zhài quán tóu zī",
    "ru": "долговая инвестиция",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债权投资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quán tóu zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: долговая инвестиция."
    }
  },
  {
    "id": "term-214",
    "domain": "Инвестиции и рынки",
    "hanzi": "夹层融资",
    "pinyin": "jiā céng róng zī",
    "ru": "мезонинное финансирование",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论夹层融资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jiā céng róng zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: мезонинное финансирование."
    }
  },
  {
    "id": "term-215",
    "domain": "Инвестиции и рынки",
    "hanzi": "夹层资本",
    "pinyin": "jiā céng zī běn",
    "ru": "мезонинный капитал",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论夹层资本。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jiā céng zī běn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: мезонинный капитал."
    }
  },
  {
    "id": "term-216",
    "domain": "Инвестиции и рынки",
    "hanzi": "私募股权",
    "pinyin": "sī mù gǔ quán",
    "ru": "private equity",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论私募股权。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn sī mù gǔ quán",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: private equity."
    }
  },
  {
    "id": "term-217",
    "domain": "Инвестиции и рынки",
    "hanzi": "风险投资",
    "pinyin": "fēng xiǎn tóu zī",
    "ru": "венчурный капитал",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论风险投资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fēng xiǎn tóu zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: венчурный капитал."
    }
  },
  {
    "id": "term-218",
    "domain": "Инвестиции и рынки",
    "hanzi": "创业投资",
    "pinyin": "chuàng yè tóu zī",
    "ru": "венчурное инвестирование",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论创业投资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn chuàng yè tóu zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: венчурное инвестирование."
    }
  },
  {
    "id": "term-219",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购基金",
    "pinyin": "bìng gòu jī jīn",
    "ru": "фонд M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购基金。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu jī jīn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: фонд M&A."
    }
  },
  {
    "id": "term-220",
    "domain": "Инвестиции и рынки",
    "hanzi": "母基金",
    "pinyin": "mǔ jī jīn",
    "ru": "фонд фондов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论母基金。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn mǔ jī jīn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: фонд фондов."
    }
  },
  {
    "id": "term-221",
    "domain": "Инвестиции и рынки",
    "hanzi": "直投",
    "pinyin": "zhí tóu",
    "ru": "прямая инвестиция",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论直投。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhí tóu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: прямая инвестиция."
    }
  },
  {
    "id": "term-222",
    "domain": "Инвестиции и рынки",
    "hanzi": "跟投",
    "pinyin": "gēn tóu",
    "ru": "соинвестирование",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论跟投。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gēn tóu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: соинвестирование."
    }
  },
  {
    "id": "term-223",
    "domain": "Инвестиции и рынки",
    "hanzi": "投前估值",
    "pinyin": "tóu qián gū zhí",
    "ru": "pre-money valuation",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投前估值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu qián gū zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: pre-money valuation."
    }
  },
  {
    "id": "term-224",
    "domain": "Инвестиции и рынки",
    "hanzi": "投后估值",
    "pinyin": "tóu hòu gū zhí",
    "ru": "post-money valuation",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投后估值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu hòu gū zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: post-money valuation."
    }
  },
  {
    "id": "term-225",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值倍数",
    "pinyin": "gū zhí bèi shù",
    "ru": "оценочный мультипликатор",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值倍数。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí bèi shù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: оценочный мультипликатор."
    }
  },
  {
    "id": "term-226",
    "domain": "Инвестиции и рынки",
    "hanzi": "可比公司",
    "pinyin": "kě bǐ gōng sī",
    "ru": "comparable companies",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论可比公司。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn kě bǐ gōng sī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: comparable companies."
    }
  },
  {
    "id": "term-227",
    "domain": "Инвестиции и рынки",
    "hanzi": "可比交易",
    "pinyin": "kě bǐ jiāo yì",
    "ru": "comparable transactions",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论可比交易。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn kě bǐ jiāo yì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: comparable transactions."
    }
  },
  {
    "id": "term-228",
    "domain": "Инвестиции и рынки",
    "hanzi": "尽职调查",
    "pinyin": "jìn zhí diào chá",
    "ru": "due diligence",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论尽职调查。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jìn zhí diào chá",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: due diligence."
    }
  },
  {
    "id": "term-229",
    "domain": "Инвестиции и рынки",
    "hanzi": "财务尽调",
    "pinyin": "cái wù jǐn diào",
    "ru": "финансовый due diligence",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论财务尽调。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn cái wù jǐn diào",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: финансовый due diligence."
    }
  },
  {
    "id": "term-230",
    "domain": "Инвестиции и рынки",
    "hanzi": "法律尽调",
    "pinyin": "fǎ lǜ jǐn diào",
    "ru": "юридический due diligence",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论法律尽调。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fǎ lǜ jǐn diào",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: юридический due diligence."
    }
  },
  {
    "id": "term-231",
    "domain": "Инвестиции и рынки",
    "hanzi": "商业尽调",
    "pinyin": "shāng yè jǐn diào",
    "ru": "коммерческий due diligence",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论商业尽调。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shāng yè jǐn diào",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: коммерческий due diligence."
    }
  },
  {
    "id": "term-232",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资备忘录",
    "pinyin": "tóu zī bèi wàng lù",
    "ru": "инвестиционный меморандум",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资备忘录。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī bèi wàng lù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционный меморандум."
    }
  },
  {
    "id": "term-233",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资建议书",
    "pinyin": "tóu zī jiàn yì shū",
    "ru": "инвестиционное заключение",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资建议书。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī jiàn yì shū",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционное заключение."
    }
  },
  {
    "id": "term-234",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资委员会",
    "pinyin": "tóu zī wěi yuán huì",
    "ru": "инвестиционный комитет",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资委员会。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī wěi yuán huì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционный комитет."
    }
  },
  {
    "id": "term-235",
    "domain": "Инвестиции и рынки",
    "hanzi": "投后管理",
    "pinyin": "tóu hòu guǎn lǐ",
    "ru": "постинвестиционное сопровождение",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投后管理。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu hòu guǎn lǐ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: постинвестиционное сопровождение."
    }
  },
  {
    "id": "term-236",
    "domain": "Инвестиции и рынки",
    "hanzi": "退出机制",
    "pinyin": "tuì chū jī zhì",
    "ru": "механизм выхода",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论退出机制。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tuì chū jī zhì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: механизм выхода."
    }
  },
  {
    "id": "term-237",
    "domain": "Инвестиции и рынки",
    "hanzi": "退出路径",
    "pinyin": "tuì chū lù jìng",
    "ru": "сценарий выхода",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论退出路径。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tuì chū lù jìng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: сценарий выхода."
    }
  },
  {
    "id": "term-238",
    "domain": "Инвестиции и рынки",
    "hanzi": "首次公开募股",
    "pinyin": "shǒu cì gōng kāi mù gǔ",
    "ru": "IPO",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论首次公开募股。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shǒu cì gōng kāi mù gǔ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: IPO."
    }
  },
  {
    "id": "term-239",
    "domain": "Инвестиции и рынки",
    "hanzi": "二级市场",
    "pinyin": "èr jí shì chǎng",
    "ru": "вторичный рынок",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论二级市场。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn èr jí shì chǎng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: вторичный рынок."
    }
  },
  {
    "id": "term-240",
    "domain": "Инвестиции и рынки",
    "hanzi": "一级市场",
    "pinyin": "yī jí shì chǎng",
    "ru": "первичный рынок",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论一级市场。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn yī jí shì chǎng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: первичный рынок."
    }
  },
  {
    "id": "term-241",
    "domain": "Инвестиции и рынки",
    "hanzi": "场内市场",
    "pinyin": "chǎng nèi shì chǎng",
    "ru": "биржевой рынок",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论场内市场。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn chǎng nèi shì chǎng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: биржевой рынок."
    }
  },
  {
    "id": "term-242",
    "domain": "Инвестиции и рынки",
    "hanzi": "场外市场",
    "pinyin": "chǎng wài shì chǎng",
    "ru": "внебиржевой рынок",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论场外市场。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn chǎng wài shì chǎng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: внебиржевой рынок."
    }
  },
  {
    "id": "term-243",
    "domain": "Инвестиции и рынки",
    "hanzi": "做市商",
    "pinyin": "zuò shì shāng",
    "ru": "маркет-мейкер",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论做市商。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zuò shì shāng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: маркет-мейкер."
    }
  },
  {
    "id": "term-244",
    "domain": "Инвестиции и рынки",
    "hanzi": "流动性溢价",
    "pinyin": "liú dòng xìng yì jià",
    "ru": "премия за ликвидность",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论流动性溢价。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn liú dòng xìng yì jià",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: премия за ликвидность."
    }
  },
  {
    "id": "term-245",
    "domain": "Инвестиции и рынки",
    "hanzi": "风险溢价",
    "pinyin": "fēng xiǎn yì jià",
    "ru": "премия за риск",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论风险溢价。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fēng xiǎn yì jià",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: премия за риск."
    }
  },
  {
    "id": "term-246",
    "domain": "Инвестиции и рынки",
    "hanzi": "跟踪误差",
    "pinyin": "gēn zōng wù chā",
    "ru": "tracking error",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论跟踪误差。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gēn zōng wù chā",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: tracking error."
    }
  },
  {
    "id": "term-247",
    "domain": "Инвестиции и рынки",
    "hanzi": "夏普比率",
    "pinyin": "xià pǔ bǐ lǜ",
    "ru": "коэффициент Шарпа",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论夏普比率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xià pǔ bǐ lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: коэффициент Шарпа."
    }
  },
  {
    "id": "term-248",
    "domain": "Инвестиции и рынки",
    "hanzi": "信息比率",
    "pinyin": "xìn xī bǐ lǜ",
    "ru": "information ratio",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信息比率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn xī bǐ lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: information ratio."
    }
  },
  {
    "id": "term-249",
    "domain": "Инвестиции и рынки",
    "hanzi": "贝塔系数",
    "pinyin": "bèi tǎ xì shù",
    "ru": "бета-коэффициент",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论贝塔系数。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bèi tǎ xì shù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: бета-коэффициент."
    }
  },
  {
    "id": "term-250",
    "domain": "Инвестиции и рынки",
    "hanzi": "阿尔法收益",
    "pinyin": "ā ěr fǎ shōu yì",
    "ru": "альфа-доходность",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论阿尔法收益。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn ā ěr fǎ shōu yì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: альфа-доходность."
    }
  },
  {
    "id": "term-251",
    "domain": "Инвестиции и рынки",
    "hanzi": "回撤",
    "pinyin": "huí chè",
    "ru": "просадка",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论回撤。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn huí chè",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: просадка."
    }
  },
  {
    "id": "term-252",
    "domain": "Инвестиции и рынки",
    "hanzi": "最大回撤",
    "pinyin": "zuì dà huí chè",
    "ru": "максимальная просадка",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论最大回撤。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zuì dà huí chè",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: максимальная просадка."
    }
  },
  {
    "id": "term-253",
    "domain": "Инвестиции и рынки",
    "hanzi": "换手率",
    "pinyin": "huàn shǒu lǜ",
    "ru": "оборот портфеля",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论换手率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn huàn shǒu lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: оборот портфеля."
    }
  },
  {
    "id": "term-254",
    "domain": "Инвестиции и рынки",
    "hanzi": "仓位",
    "pinyin": "cāng wèi",
    "ru": "позиция / доля в портфеле",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论仓位。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn cāng wèi",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: позиция / доля в портфеле."
    }
  },
  {
    "id": "term-255",
    "domain": "Инвестиции и рынки",
    "hanzi": "加仓",
    "pinyin": "jiā cāng",
    "ru": "увеличение позиции",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论加仓。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jiā cāng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: увеличение позиции."
    }
  },
  {
    "id": "term-256",
    "domain": "Инвестиции и рынки",
    "hanzi": "减仓",
    "pinyin": "jiǎn cāng",
    "ru": "сокращение позиции",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论减仓。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jiǎn cāng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: сокращение позиции."
    }
  },
  {
    "id": "term-257",
    "domain": "Инвестиции и рынки",
    "hanzi": "建仓",
    "pinyin": "jiàn cāng",
    "ru": "открытие позиции",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论建仓。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jiàn cāng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: открытие позиции."
    }
  },
  {
    "id": "term-258",
    "domain": "Инвестиции и рынки",
    "hanzi": "平仓",
    "pinyin": "píng cāng",
    "ru": "закрытие позиции",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论平仓。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn píng cāng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: закрытие позиции."
    }
  },
  {
    "id": "term-259",
    "domain": "Инвестиции и рынки",
    "hanzi": "止损",
    "pinyin": "zhǐ sǔn",
    "ru": "стоп-лосс",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论止损。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhǐ sǔn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: стоп-лосс."
    }
  },
  {
    "id": "term-260",
    "domain": "Инвестиции и рынки",
    "hanzi": "止盈",
    "pinyin": "zhǐ yíng",
    "ru": "фиксация прибыли",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论止盈。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhǐ yíng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: фиксация прибыли."
    }
  },
  {
    "id": "term-261",
    "domain": "Инвестиции и рынки",
    "hanzi": "风险预算",
    "pinyin": "fēng xiǎn yù suàn",
    "ru": "risk budget",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论风险预算。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fēng xiǎn yù suàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: risk budget."
    }
  },
  {
    "id": "term-262",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益归因",
    "pinyin": "shōu yì guī yīn",
    "ru": "атрибуция доходности",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益归因。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì guī yīn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: атрибуция доходности."
    }
  },
  {
    "id": "term-263",
    "domain": "Инвестиции и рынки",
    "hanzi": "国债",
    "pinyin": "guó zhài",
    "ru": "государственные облигации",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论国债。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn guó zhài",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: государственные облигации."
    }
  },
  {
    "id": "term-264",
    "domain": "Инвестиции и рынки",
    "hanzi": "地方债",
    "pinyin": "dì fāng zhài",
    "ru": "облигации местных властей",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论地方债。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn dì fāng zhài",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: облигации местных властей."
    }
  },
  {
    "id": "term-265",
    "domain": "Инвестиции и рынки",
    "hanzi": "政策性金融债",
    "pinyin": "zhèng cè xìng jīn róng zhài",
    "ru": "облигации политических банков",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论政策性金融债。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhèng cè xìng jīn róng zhài",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: облигации политических банков."
    }
  },
  {
    "id": "term-266",
    "domain": "Инвестиции и рынки",
    "hanzi": "金融债",
    "pinyin": "jīn róng zhài",
    "ru": "финансовые облигации",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论金融债。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jīn róng zhài",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: финансовые облигации."
    }
  },
  {
    "id": "term-267",
    "domain": "Инвестиции и рынки",
    "hanzi": "公司债",
    "pinyin": "gōng sī zhài",
    "ru": "корпоративные облигации",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论公司债。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gōng sī zhài",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: корпоративные облигации."
    }
  },
  {
    "id": "term-268",
    "domain": "Инвестиции и рынки",
    "hanzi": "企业债",
    "pinyin": "qǐ yè zhài",
    "ru": "облигации предприятий",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论企业债。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn qǐ yè zhài",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: облигации предприятий."
    }
  },
  {
    "id": "term-269",
    "domain": "Инвестиции и рынки",
    "hanzi": "中期票据",
    "pinyin": "zhōng qī piào jù",
    "ru": "среднесрочные ноты",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论中期票据。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhōng qī piào jù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: среднесрочные ноты."
    }
  },
  {
    "id": "term-270",
    "domain": "Инвестиции и рынки",
    "hanzi": "短期融资券",
    "pinyin": "duǎn qī róng zī quàn",
    "ru": "краткосрочные коммерческие бумаги",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论短期融资券。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn duǎn qī róng zī quàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: краткосрочные коммерческие бумаги."
    }
  },
  {
    "id": "term-271",
    "domain": "Инвестиции и рынки",
    "hanzi": "超短期融资券",
    "pinyin": "chāo duǎn qī róng zī quàn",
    "ru": "ультракороткие коммерческие бумаги",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论超短期融资券。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn chāo duǎn qī róng zī quàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: ультракороткие коммерческие бумаги."
    }
  },
  {
    "id": "term-272",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产支持证券",
    "pinyin": "zī chǎn zhī chí zhèng quàn",
    "ru": "asset-backed securities",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产支持证券。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn zhī chí zhèng quàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: asset-backed securities."
    }
  },
  {
    "id": "term-273",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产支持票据",
    "pinyin": "zī chǎn zhī chí piào jù",
    "ru": "asset-backed notes",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产支持票据。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn zhī chí piào jù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: asset-backed notes."
    }
  },
  {
    "id": "term-274",
    "domain": "Инвестиции и рынки",
    "hanzi": "可转换债券",
    "pinyin": "kě zhuǎn huàn zhài quàn",
    "ru": "конвертируемые облигации",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论可转换债券。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn kě zhuǎn huàn zhài quàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: конвертируемые облигации."
    }
  },
  {
    "id": "term-275",
    "domain": "Инвестиции и рынки",
    "hanzi": "可交换债券",
    "pinyin": "kě jiāo huàn zhài quàn",
    "ru": "обмениваемые облигации",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论可交换债券。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn kě jiāo huàn zhài quàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: обмениваемые облигации."
    }
  },
  {
    "id": "term-276",
    "domain": "Инвестиции и рынки",
    "hanzi": "永续债",
    "pinyin": "yǒng xù zhài",
    "ru": "бессрочные облигации",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论永续债。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn yǒng xù zhài",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: бессрочные облигации."
    }
  },
  {
    "id": "term-277",
    "domain": "Инвестиции и рынки",
    "hanzi": "绿色债券",
    "pinyin": "lǜ sè zhài quàn",
    "ru": "зеленые облигации",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论绿色债券。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn lǜ sè zhài quàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: зеленые облигации."
    }
  },
  {
    "id": "term-278",
    "domain": "Инвестиции и рынки",
    "hanzi": "可持续发展债券",
    "pinyin": "kě chí xù fā zhǎn zhài quàn",
    "ru": "облигации устойчивого развития",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论可持续发展债券。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn kě chí xù fā zhǎn zhài quàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: облигации устойчивого развития."
    }
  },
  {
    "id": "term-279",
    "domain": "Инвестиции и рынки",
    "hanzi": "社会责任债券",
    "pinyin": "shè huì zé rèn zhài quàn",
    "ru": "social bonds",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论社会责任债券。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shè huì zé rèn zhài quàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: social bonds."
    }
  },
  {
    "id": "term-280",
    "domain": "Инвестиции и рынки",
    "hanzi": "蓝色债券",
    "pinyin": "lán sè zhài quàn",
    "ru": "blue bonds",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论蓝色债券。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn lán sè zhài quàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: blue bonds."
    }
  },
  {
    "id": "term-281",
    "domain": "Инвестиции и рынки",
    "hanzi": "熊猫债",
    "pinyin": "xióng māo zhài",
    "ru": "панда-бонды",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论熊猫债。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xióng māo zhài",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: панда-бонды."
    }
  },
  {
    "id": "term-282",
    "domain": "Инвестиции и рынки",
    "hanzi": "点心债",
    "pinyin": "diǎn xīn zhài",
    "ru": "димсам-бонды",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论点心债。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn diǎn xīn zhài",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: димсам-бонды."
    }
  },
  {
    "id": "term-283",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金管理人",
    "pinyin": "jī jīn guǎn lǐ rén",
    "ru": "управляющая компания фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金管理人。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn guǎn lǐ rén",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: управляющая компания фонда."
    }
  },
  {
    "id": "term-284",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金合同",
    "pinyin": "jī jīn hé tóng",
    "ru": "договор фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金合同。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn hé tóng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: договор фонда."
    }
  },
  {
    "id": "term-285",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金份额",
    "pinyin": "jī jīn fèn é",
    "ru": "доля фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金份额。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn fèn é",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: доля фонда."
    }
  },
  {
    "id": "term-286",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金认购",
    "pinyin": "jī jīn rèn gòu",
    "ru": "подписка на фонд",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金认购。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn rèn gòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: подписка на фонд."
    }
  },
  {
    "id": "term-287",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金申购",
    "pinyin": "jī jīn shēn gòu",
    "ru": "покупка долей фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金申购。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn shēn gòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: покупка долей фонда."
    }
  },
  {
    "id": "term-288",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金赎回",
    "pinyin": "jī jīn shú huí",
    "ru": "погашение долей фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金赎回。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn shú huí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: погашение долей фонда."
    }
  },
  {
    "id": "term-289",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金清盘",
    "pinyin": "jī jīn qīng pán",
    "ru": "ликвидация фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金清盘。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn qīng pán",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: ликвидация фонда."
    }
  },
  {
    "id": "term-290",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金托管人",
    "pinyin": "jī jīn tuō guǎn rén",
    "ru": "кастодиан фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金托管人。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn tuō guǎn rén",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: кастодиан фонда."
    }
  },
  {
    "id": "term-291",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金净值",
    "pinyin": "jī jīn jìng zhí",
    "ru": "NAV фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金净值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn jìng zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: NAV фонда."
    }
  },
  {
    "id": "term-292",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金分红",
    "pinyin": "jī jīn fēn hóng",
    "ru": "дивиденды фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金分红。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn fēn hóng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: дивиденды фонда."
    }
  },
  {
    "id": "term-293",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金估值",
    "pinyin": "jī jīn gū zhí",
    "ru": "оценка фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金估值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn gū zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: оценка фонда."
    }
  },
  {
    "id": "term-294",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金费率",
    "pinyin": "jī jīn fèi lǜ",
    "ru": "комиссионная ставка фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金费率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn fèi lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: комиссионная ставка фонда."
    }
  },
  {
    "id": "term-295",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金久期",
    "pinyin": "jī jīn jiǔ qī",
    "ru": "дюрация фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金久期。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn jiǔ qī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: дюрация фонда."
    }
  },
  {
    "id": "term-296",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金经理",
    "pinyin": "jī jīn jīng lǐ",
    "ru": "управляющий фондом",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金经理。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn jīng lǐ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: управляющий фондом."
    }
  },
  {
    "id": "term-297",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金募集",
    "pinyin": "jī jīn mù jí",
    "ru": "привлечение фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金募集。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn mù jí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: привлечение фонда."
    }
  },
  {
    "id": "term-298",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金存续期",
    "pinyin": "jī jīn cún xù qī",
    "ru": "срок жизни фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金存续期。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn cún xù qī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: срок жизни фонда."
    }
  },
  {
    "id": "term-299",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金退出期",
    "pinyin": "jī jīn tuì chū qī",
    "ru": "период выхода фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金退出期。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn tuì chū qī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: период выхода фонда."
    }
  },
  {
    "id": "term-300",
    "domain": "Инвестиции и рынки",
    "hanzi": "基金投资期",
    "pinyin": "jī jīn tóu zī qī",
    "ru": "инвестиционный период фонда",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论基金投资期。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn jī jīn tóu zī qī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционный период фонда."
    }
  },
  {
    "id": "term-301",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权结构",
    "pinyin": "gǔ quán jié gòu",
    "ru": "структура капитала",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权结构。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán jié gòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: структура капитала."
    }
  },
  {
    "id": "term-302",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权比例",
    "pinyin": "gǔ quán bǐ lì",
    "ru": "доля в капитале",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权比例。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán bǐ lì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: доля в капитале."
    }
  },
  {
    "id": "term-303",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权稀释",
    "pinyin": "gǔ quán xī shì",
    "ru": "размывание доли",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权稀释。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán xī shì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: размывание доли."
    }
  },
  {
    "id": "term-304",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权转让",
    "pinyin": "gǔ quán zhuǎn ràng",
    "ru": "передача доли",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权转让。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán zhuǎn ràng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: передача доли."
    }
  },
  {
    "id": "term-305",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权回购",
    "pinyin": "gǔ quán huí gòu",
    "ru": "обратный выкуп доли",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权回购。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán huí gòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: обратный выкуп доли."
    }
  },
  {
    "id": "term-306",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权激励",
    "pinyin": "gǔ quán jī lì",
    "ru": "долевая мотивация",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权激励。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán jī lì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: долевая мотивация."
    }
  },
  {
    "id": "term-307",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权出资",
    "pinyin": "gǔ quán chū zī",
    "ru": "взнос в капитал",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权出资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán chū zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: взнос в капитал."
    }
  },
  {
    "id": "term-308",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权交割",
    "pinyin": "gǔ quán jiāo gē",
    "ru": "закрытие сделки с акциями",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权交割。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán jiāo gē",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: закрытие сделки с акциями."
    }
  },
  {
    "id": "term-309",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权对价",
    "pinyin": "gǔ quán duì jià",
    "ru": "вознаграждение в акциях",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权对价。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán duì jià",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: вознаграждение в акциях."
    }
  },
  {
    "id": "term-310",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权变更",
    "pinyin": "gǔ quán biàn gēng",
    "ru": "изменение долевого участия",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权变更。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán biàn gēng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: изменение долевого участия."
    }
  },
  {
    "id": "term-311",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权登记",
    "pinyin": "gǔ quán dēng jì",
    "ru": "регистрация доли",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权登记。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán dēng jì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: регистрация доли."
    }
  },
  {
    "id": "term-312",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权质押",
    "pinyin": "gǔ quán zhì yā",
    "ru": "залог доли",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权质押。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán zhì yā",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: залог доли."
    }
  },
  {
    "id": "term-313",
    "domain": "Инвестиции и рынки",
    "hanzi": "股权安排",
    "pinyin": "gǔ quán ān pái",
    "ru": "структурирование доли",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论股权安排。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gǔ quán ān pái",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: структурирование доли."
    }
  },
  {
    "id": "term-314",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资逻辑",
    "pinyin": "tóu zī luó jí",
    "ru": "инвестиционная логика",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资逻辑。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī luó jí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционная логика."
    }
  },
  {
    "id": "term-315",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资主题",
    "pinyin": "tóu zī zhǔ tí",
    "ru": "инвестиционная тема",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资主题。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī zhǔ tí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционная тема."
    }
  },
  {
    "id": "term-316",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资策略",
    "pinyin": "tóu zī cè lüè",
    "ru": "инвестиционная стратегия",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资策略。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī cè lüè",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционная стратегия."
    }
  },
  {
    "id": "term-317",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资框架",
    "pinyin": "tóu zī kuāng jià",
    "ru": "инвестиционная рамка",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资框架。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī kuāng jià",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционная рамка."
    }
  },
  {
    "id": "term-318",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资期限",
    "pinyin": "tóu zī qī xiàn",
    "ru": "инвестиционный горизонт",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资期限。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī qī xiàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционный горизонт."
    }
  },
  {
    "id": "term-319",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资回报",
    "pinyin": "tóu zī huí bào",
    "ru": "инвестиционная доходность",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资回报。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī huí bào",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционная доходность."
    }
  },
  {
    "id": "term-320",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资回收期",
    "pinyin": "tóu zī huí shōu qī",
    "ru": "срок окупаемости инвестиции",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资回收期。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī huí shōu qī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: срок окупаемости инвестиции."
    }
  },
  {
    "id": "term-321",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资门槛",
    "pinyin": "tóu zī mén kǎn",
    "ru": "порог инвестирования",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资门槛。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī mén kǎn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: порог инвестирования."
    }
  },
  {
    "id": "term-322",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资决策",
    "pinyin": "tóu zī jué cè",
    "ru": "инвестиционное решение",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资决策。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī jué cè",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционное решение."
    }
  },
  {
    "id": "term-323",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资纪律",
    "pinyin": "tóu zī jì lǜ",
    "ru": "инвестиционная дисциплина",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资纪律。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī jì lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционная дисциплина."
    }
  },
  {
    "id": "term-324",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资条款清单",
    "pinyin": "tóu zī tiáo kuǎn qīng dān",
    "ru": "term sheet по инвестиции",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资条款清单。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī tiáo kuǎn qīng dān",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: term sheet по инвестиции."
    }
  },
  {
    "id": "term-325",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资协议",
    "pinyin": "tóu zī xié yì",
    "ru": "инвестиционное соглашение",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资协议。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī xié yì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиционное соглашение."
    }
  },
  {
    "id": "term-326",
    "domain": "Инвестиции и рынки",
    "hanzi": "投资本金",
    "pinyin": "tóu zī běn jīn",
    "ru": "инвестированный капитал",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论投资本金。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tóu zī běn jīn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестированный капитал."
    }
  },
  {
    "id": "term-327",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购交易",
    "pinyin": "bìng gòu jiāo yì",
    "ru": "сделка M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购交易。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu jiāo yì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: сделка M&A."
    }
  },
  {
    "id": "term-328",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购贷款",
    "pinyin": "bìng gòu dài kuǎn",
    "ru": "кредит на сделку M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购贷款。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu dài kuǎn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: кредит на сделку M&A."
    }
  },
  {
    "id": "term-329",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购估值",
    "pinyin": "bìng gòu gū zhí",
    "ru": "оценка в сделке M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购估值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu gū zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: оценка в сделке M&A."
    }
  },
  {
    "id": "term-330",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购整合",
    "pinyin": "bìng gòu zhěng hé",
    "ru": "post-merger integration",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购整合。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu zhěng hé",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: post-merger integration."
    }
  },
  {
    "id": "term-331",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购协同效应",
    "pinyin": "bìng gòu xié tóng xiào yìng",
    "ru": "синергия в M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购协同效应。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu xié tóng xiào yìng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: синергия в M&A."
    }
  },
  {
    "id": "term-332",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购交割",
    "pinyin": "bìng gòu jiāo gē",
    "ru": "закрытие сделки M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购交割。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu jiāo gē",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: закрытие сделки M&A."
    }
  },
  {
    "id": "term-333",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购顾问",
    "pinyin": "bìng gòu gù wèn",
    "ru": "консультант по M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购顾问。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu gù wèn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: консультант по M&A."
    }
  },
  {
    "id": "term-334",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购重组",
    "pinyin": "bìng gòu chóng zǔ",
    "ru": "реструктуризация M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购重组。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu chóng zǔ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: реструктуризация M&A."
    }
  },
  {
    "id": "term-335",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购谈判",
    "pinyin": "bìng gòu tán pàn",
    "ru": "переговоры по M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购谈判。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu tán pàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: переговоры по M&A."
    }
  },
  {
    "id": "term-336",
    "domain": "Инвестиции и рынки",
    "hanzi": "并购审批",
    "pinyin": "bìng gòu shěn pī",
    "ru": "одобрение сделки M&A",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论并购审批。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn bìng gòu shěn pī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: одобрение сделки M&A."
    }
  },
  {
    "id": "term-337",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产证券化",
    "pinyin": "zī chǎn zhèng quàn huà",
    "ru": "секьюритизация активов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产证券化。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn zhèng quàn huà",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: секьюритизация активов."
    }
  },
  {
    "id": "term-338",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产估值",
    "pinyin": "zī chǎn gū zhí",
    "ru": "оценка активов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产估值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn gū zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: оценка активов."
    }
  },
  {
    "id": "term-339",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产轮动",
    "pinyin": "zī chǎn lún dòng",
    "ru": "ротация активов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产轮动。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn lún dòng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: ротация активов."
    }
  },
  {
    "id": "term-340",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产组合",
    "pinyin": "zī chǎn zǔ hé",
    "ru": "портфель активов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产组合。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn zǔ hé",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: портфель активов."
    }
  },
  {
    "id": "term-341",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产负债表",
    "pinyin": "zī chǎn fù zhài biǎo",
    "ru": "asset-liability statement",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产负债表。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn fù zhài biǎo",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: asset-liability statement."
    }
  },
  {
    "id": "term-342",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产收购",
    "pinyin": "zī chǎn shōu gòu",
    "ru": "приобретение активов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产收购。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn shōu gòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: приобретение активов."
    }
  },
  {
    "id": "term-343",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产剥离",
    "pinyin": "zī chǎn bō lí",
    "ru": "выделение активов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产剥离。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn bō lí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: выделение активов."
    }
  },
  {
    "id": "term-344",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产处置",
    "pinyin": "zī chǎn chǔ zhì",
    "ru": "реализация активов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产处置。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn chǔ zhì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: реализация активов."
    }
  },
  {
    "id": "term-345",
    "domain": "Инвестиции и рынки",
    "hanzi": "资产减值",
    "pinyin": "zī chǎn jiǎn zhí",
    "ru": "обесценение активов",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论资产减值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zī chǎn jiǎn zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: обесценение активов."
    }
  },
  {
    "id": "term-346",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "利润表",
    "pinyin": "lì rùn biǎo",
    "ru": "отчет о прибылях и убытках",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成利润表。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng lì rùn biǎo",
      "ru": "По этому проекту нужно завершить к концу месяца: отчет о прибылях и убытках."
    }
  },
  {
    "id": "term-347",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流量表",
    "pinyin": "xiàn jīn liú liàng biǎo",
    "ru": "отчет о движении денежных средств",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流量表。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú liàng biǎo",
      "ru": "По этому проекту нужно завершить к концу месяца: отчет о движении денежных средств."
    }
  },
  {
    "id": "term-348",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "所有者权益变动表",
    "pinyin": "suǒ yǒu zhě quán yì biàn dòng biǎo",
    "ru": "отчет об изменении капитала",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成所有者权益变动表。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng suǒ yǒu zhě quán yì biàn dòng biǎo",
      "ru": "По этому проекту нужно завершить к концу месяца: отчет об изменении капитала."
    }
  },
  {
    "id": "term-349",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "合并报表",
    "pinyin": "hé bìng bào biǎo",
    "ru": "консолидированная отчетность",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成合并报表。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng hé bìng bào biǎo",
      "ru": "По этому проекту нужно завершить к концу месяца: консолидированная отчетность."
    }
  },
  {
    "id": "term-350",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "单体报表",
    "pinyin": "dān tǐ bào biǎo",
    "ru": "отчетность отдельного юрлица",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成单体报表。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng dān tǐ bào biǎo",
      "ru": "По этому проекту нужно завершить к концу месяца: отчетность отдельного юрлица."
    }
  },
  {
    "id": "term-351",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "管理报表",
    "pinyin": "guǎn lǐ bào biǎo",
    "ru": "management reporting",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成管理报表。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng guǎn lǐ bào biǎo",
      "ru": "По этому проекту нужно завершить к концу месяца: management reporting."
    }
  },
  {
    "id": "term-352",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "月结",
    "pinyin": "yuè jié",
    "ru": "месячное закрытие",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成月结。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yuè jié",
      "ru": "По этому проекту нужно завершить к концу месяца: месячное закрытие."
    }
  },
  {
    "id": "term-353",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "季结",
    "pinyin": "jì jié",
    "ru": "квартальное закрытие",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成季结。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng jì jié",
      "ru": "По этому проекту нужно завершить к концу месяца: квартальное закрытие."
    }
  },
  {
    "id": "term-354",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "年结",
    "pinyin": "nián jié",
    "ru": "годовое закрытие",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成年结。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng nián jié",
      "ru": "По этому проекту нужно завершить к концу месяца: годовое закрытие."
    }
  },
  {
    "id": "term-355",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "关账",
    "pinyin": "guān zhàng",
    "ru": "закрытие периода",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成关账。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng guān zhàng",
      "ru": "По этому проекту нужно завершить к концу месяца: закрытие периода."
    }
  },
  {
    "id": "term-356",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "结账",
    "pinyin": "jié zhàng",
    "ru": "закрытие счетов",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成结账。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng jié zhàng",
      "ru": "По этому проекту нужно завершить к концу месяца: закрытие счетов."
    }
  },
  {
    "id": "term-357",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "对账",
    "pinyin": "duì zhàng",
    "ru": "сверка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成对账。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng duì zhàng",
      "ru": "По этому проекту нужно завершить к концу месяца: сверка."
    }
  },
  {
    "id": "term-358",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "盘点",
    "pinyin": "pán diǎn",
    "ru": "инвентаризация",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成盘点。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng pán diǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: инвентаризация."
    }
  },
  {
    "id": "term-359",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "试算平衡",
    "pinyin": "shì suàn píng héng",
    "ru": "trial balance",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成试算平衡。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shì suàn píng héng",
      "ru": "По этому проекту нужно завершить к концу месяца: trial balance."
    }
  },
  {
    "id": "term-360",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "总账",
    "pinyin": "zǒng zhàng",
    "ru": "главная книга",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成总账。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zǒng zhàng",
      "ru": "По этому проекту нужно завершить к концу месяца: главная книга."
    }
  },
  {
    "id": "term-361",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "明细账",
    "pinyin": "míng xì zhàng",
    "ru": "аналитический регистр",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成明细账。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng míng xì zhàng",
      "ru": "По этому проекту нужно завершить к концу месяца: аналитический регистр."
    }
  },
  {
    "id": "term-362",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计科目",
    "pinyin": "kuài jì kē mù",
    "ru": "бухгалтерский счет",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计科目。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì kē mù",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерский счет."
    }
  },
  {
    "id": "term-363",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "凭证",
    "pinyin": "píng zhèng",
    "ru": "бухгалтерский документ / voucher",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成凭证。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng píng zhèng",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерский документ / voucher."
    }
  },
  {
    "id": "term-364",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "记账凭证",
    "pinyin": "jì zhàng píng zhèng",
    "ru": "проводочный документ",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成记账凭证。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng jì zhàng píng zhèng",
      "ru": "По этому проекту нужно завершить к концу месяца: проводочный документ."
    }
  },
  {
    "id": "term-365",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "原始凭证",
    "pinyin": "yuán shǐ píng zhèng",
    "ru": "первичный документ",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成原始凭证。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yuán shǐ píng zhèng",
      "ru": "По этому проекту нужно завершить к концу месяца: первичный документ."
    }
  },
  {
    "id": "term-366",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计分录",
    "pinyin": "kuài jì fēn lù",
    "ru": "бухгалтерская проводка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计分录。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì fēn lù",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерская проводка."
    }
  },
  {
    "id": "term-367",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "借方",
    "pinyin": "jiè fāng",
    "ru": "дебет",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成借方。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng jiè fāng",
      "ru": "По этому проекту нужно завершить к концу месяца: дебет."
    }
  },
  {
    "id": "term-368",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "贷方",
    "pinyin": "dài fāng",
    "ru": "кредит",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成贷方。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng dài fāng",
      "ru": "По этому проекту нужно завершить к концу месяца: кредит."
    }
  },
  {
    "id": "term-369",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "期初余额",
    "pinyin": "qī chū yú é",
    "ru": "начальный остаток",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成期初余额。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng qī chū yú é",
      "ru": "По этому проекту нужно завершить к концу месяца: начальный остаток."
    }
  },
  {
    "id": "term-370",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "期末余额",
    "pinyin": "qī mò yú é",
    "ru": "конечный остаток",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成期末余额。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng qī mò yú é",
      "ru": "По этому проекту нужно завершить к концу месяца: конечный остаток."
    }
  },
  {
    "id": "term-371",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收账款",
    "pinyin": "yīng shōu zhàng kuǎn",
    "ru": "дебиторская задолженность",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收账款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu zhàng kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: дебиторская задолженность."
    }
  },
  {
    "id": "term-372",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付账款",
    "pinyin": "yìng fù zhàng kuǎn",
    "ru": "кредиторская задолженность",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付账款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù zhàng kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: кредиторская задолженность."
    }
  },
  {
    "id": "term-373",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预收账款",
    "pinyin": "yù shōu zhàng kuǎn",
    "ru": "авансы полученные",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预收账款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù shōu zhàng kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: авансы полученные."
    }
  },
  {
    "id": "term-374",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预付账款",
    "pinyin": "yù fù zhàng kuǎn",
    "ru": "авансы выданные",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预付账款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù fù zhàng kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: авансы выданные."
    }
  },
  {
    "id": "term-375",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "其他应收款",
    "pinyin": "qí tā yīng shōu kuǎn",
    "ru": "прочая дебиторская задолженность",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成其他应收款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng qí tā yīng shōu kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: прочая дебиторская задолженность."
    }
  },
  {
    "id": "term-376",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "其他应付款",
    "pinyin": "qí tā yìng fù kuǎn",
    "ru": "прочая кредиторская задолженность",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成其他应付款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng qí tā yìng fù kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: прочая кредиторская задолженность."
    }
  },
  {
    "id": "term-377",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "存货",
    "pinyin": "cún huò",
    "ru": "запасы",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成存货。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cún huò",
      "ru": "По этому проекту нужно завершить к концу месяца: запасы."
    }
  },
  {
    "id": "term-378",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "固定资产",
    "pinyin": "gù dìng zī chǎn",
    "ru": "основные средства",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成固定资产。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng gù dìng zī chǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: основные средства."
    }
  },
  {
    "id": "term-379",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "在建工程",
    "pinyin": "zài jiàn gōng chéng",
    "ru": "незавершенное строительство",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成在建工程。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zài jiàn gōng chéng",
      "ru": "По этому проекту нужно завершить к концу месяца: незавершенное строительство."
    }
  },
  {
    "id": "term-380",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "无形资产",
    "pinyin": "wú xíng zī chǎn",
    "ru": "нематериальные активы",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成无形资产。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng wú xíng zī chǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: нематериальные активы."
    }
  },
  {
    "id": "term-381",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "使用权资产",
    "pinyin": "shǐ yòng quán zī chǎn",
    "ru": "актив в форме права пользования",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成使用权资产。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shǐ yòng quán zī chǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: актив в форме права пользования."
    }
  },
  {
    "id": "term-382",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "商誉",
    "pinyin": "shāng yù",
    "ru": "гудвилл",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成商誉。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shāng yù",
      "ru": "По этому проекту нужно завершить к концу месяца: гудвилл."
    }
  },
  {
    "id": "term-383",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "长期股权投资",
    "pinyin": "cháng qī gǔ quán tóu zī",
    "ru": "долгосрочные инвестиции в капитал",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成长期股权投资。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zhǎng qī gǔ quán tóu zī",
      "ru": "По этому проекту нужно завершить к концу месяца: долгосрочные инвестиции в капитал."
    }
  },
  {
    "id": "term-384",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "短期借款",
    "pinyin": "duǎn qī jiè kuǎn",
    "ru": "краткосрочные заимствования",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成短期借款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng duǎn qī jiè kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: краткосрочные заимствования."
    }
  },
  {
    "id": "term-385",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "长期借款",
    "pinyin": "cháng qī jiè kuǎn",
    "ru": "долгосрочные заимствования",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成长期借款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zhǎng qī jiè kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: долгосрочные заимствования."
    }
  },
  {
    "id": "term-386",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付债券",
    "pinyin": "yìng fù zhài quàn",
    "ru": "облигации к оплате",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付债券。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù zhài quàn",
      "ru": "По этому проекту нужно завершить к концу месяца: облигации к оплате."
    }
  },
  {
    "id": "term-387",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "租赁负债",
    "pinyin": "zū lìn fù zhài",
    "ru": "лизинговое обязательство",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成租赁负债。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zū lìn fù zhài",
      "ru": "По этому проекту нужно завершить к концу месяца: лизинговое обязательство."
    }
  },
  {
    "id": "term-388",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "递延所得税资产",
    "pinyin": "dì yán suǒ dé shuì zī chǎn",
    "ru": "отложенный налоговый актив",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成递延所得税资产。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng dì yán suǒ dé shuì zī chǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: отложенный налоговый актив."
    }
  },
  {
    "id": "term-389",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "递延所得税负债",
    "pinyin": "dì yán suǒ dé shuì fù zhài",
    "ru": "отложенное налоговое обязательство",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成递延所得税负债。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng dì yán suǒ dé shuì fù zhài",
      "ru": "По этому проекту нужно завершить к концу месяца: отложенное налоговое обязательство."
    }
  },
  {
    "id": "term-390",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "公允价值",
    "pinyin": "gōng yǔn jià zhí",
    "ru": "справедливая стоимость",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成公允价值。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng gōng yǔn jià zhí",
      "ru": "По этому проекту нужно завершить к концу месяца: справедливая стоимость."
    }
  },
  {
    "id": "term-391",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "历史成本",
    "pinyin": "lì shǐ chéng běn",
    "ru": "историческая стоимость",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成历史成本。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng lì shǐ chéng běn",
      "ru": "По этому проекту нужно завершить к концу месяца: историческая стоимость."
    }
  },
  {
    "id": "term-392",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "摊余成本",
    "pinyin": "tān yú chéng běn",
    "ru": "амортизированная стоимость",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成摊余成本。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng tān yú chéng běn",
      "ru": "По этому проекту нужно завершить к концу месяца: амортизированная стоимость."
    }
  },
  {
    "id": "term-393",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "减值准备",
    "pinyin": "jiǎn zhí zhǔn bèi",
    "ru": "резерв под обесценение",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成减值准备。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng jiǎn zhí zhǔn bèi",
      "ru": "По этому проекту нужно завершить к концу месяца: резерв под обесценение."
    }
  },
  {
    "id": "term-394",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "坏账准备",
    "pinyin": "huài zhàng zhǔn bèi",
    "ru": "резерв по сомнительным долгам",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成坏账准备。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng huài zhàng zhǔn bèi",
      "ru": "По этому проекту нужно завершить к концу месяца: резерв по сомнительным долгам."
    }
  },
  {
    "id": "term-395",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "折旧",
    "pinyin": "zhé jiù",
    "ru": "амортизация основных средств",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成折旧。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zhé jiù",
      "ru": "По этому проекту нужно завершить к концу месяца: амортизация основных средств."
    }
  },
  {
    "id": "term-396",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "摊销",
    "pinyin": "tān xiāo",
    "ru": "амортизация нематериальных активов",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成摊销。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng tān xiāo",
      "ru": "По этому проекту нужно завершить к концу месяца: амортизация нематериальных активов."
    }
  },
  {
    "id": "term-397",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "收入确认",
    "pinyin": "shōu rù què rèn",
    "ru": "признание выручки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成收入确认。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shōu rù què rèn",
      "ru": "По этому проекту нужно завершить к концу месяца: признание выручки."
    }
  },
  {
    "id": "term-398",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本结转",
    "pinyin": "chéng běn jié zhuǎn",
    "ru": "списание себестоимости",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本结转。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn jié zhuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: списание себестоимости."
    }
  },
  {
    "id": "term-399",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "费用计提",
    "pinyin": "fèi yòng jì tí",
    "ru": "начисление расходов",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成费用计提。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng fèi yòng jì tí",
      "ru": "По этому проекту нужно завершить к концу месяца: начисление расходов."
    }
  },
  {
    "id": "term-400",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应计费用",
    "pinyin": "yīng jì fèi yòng",
    "ru": "начисленные расходы",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应计费用。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng jì fèi yòng",
      "ru": "По этому проекту нужно завершить к концу месяца: начисленные расходы."
    }
  },
  {
    "id": "term-401",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "递延收入",
    "pinyin": "dì yán shōu rù",
    "ru": "отложенный доход",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成递延收入。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng dì yán shōu rù",
      "ru": "По этому проекту нужно завершить к концу месяца: отложенный доход."
    }
  },
  {
    "id": "term-402",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "主营业务收入",
    "pinyin": "zhǔ yíng yè wù shōu rù",
    "ru": "основная выручка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成主营业务收入。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zhǔ yíng yè wù shōu rù",
      "ru": "По этому проекту нужно завершить к концу месяца: основная выручка."
    }
  },
  {
    "id": "term-403",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "营业收入",
    "pinyin": "yíng yè shōu rù",
    "ru": "операционная выручка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成营业收入。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yíng yè shōu rù",
      "ru": "По этому проекту нужно завершить к концу месяца: операционная выручка."
    }
  },
  {
    "id": "term-404",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "营业成本",
    "pinyin": "yíng yè chéng běn",
    "ru": "операционная себестоимость",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成营业成本。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yíng yè chéng běn",
      "ru": "По этому проекту нужно завершить к концу месяца: операционная себестоимость."
    }
  },
  {
    "id": "term-405",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "销售费用",
    "pinyin": "xiāo shòu fèi yòng",
    "ru": "коммерческие расходы",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成销售费用。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiāo shòu fèi yòng",
      "ru": "По этому проекту нужно завершить к концу месяца: коммерческие расходы."
    }
  },
  {
    "id": "term-406",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "管理费用",
    "pinyin": "guǎn lǐ fèi yòng",
    "ru": "административные расходы",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成管理费用。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng guǎn lǐ fèi yòng",
      "ru": "По этому проекту нужно завершить к концу месяца: административные расходы."
    }
  },
  {
    "id": "term-407",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务费用",
    "pinyin": "cái wù fèi yòng",
    "ru": "финансовые расходы",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务费用。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù fèi yòng",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовые расходы."
    }
  },
  {
    "id": "term-408",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "资产减值损失",
    "pinyin": "zī chǎn jiǎn zhí sǔn shī",
    "ru": "убыток от обесценения активов",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成资产减值损失。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zī chǎn jiǎn zhí sǔn shī",
      "ru": "По этому проекту нужно завершить к концу месяца: убыток от обесценения активов."
    }
  },
  {
    "id": "term-409",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "信用减值损失",
    "pinyin": "xìn yòng jiǎn zhí sǔn shī",
    "ru": "убыток от кредитного обесценения",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成信用减值损失。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xìn yòng jiǎn zhí sǔn shī",
      "ru": "По этому проекту нужно завершить к концу месяца: убыток от кредитного обесценения."
    }
  },
  {
    "id": "term-410",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "营业利润",
    "pinyin": "yíng yè lì rùn",
    "ru": "операционная прибыль",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成营业利润。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yíng yè lì rùn",
      "ru": "По этому проекту нужно завершить к концу месяца: операционная прибыль."
    }
  },
  {
    "id": "term-411",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "利润总额",
    "pinyin": "lì rùn zǒng é",
    "ru": "прибыль до налогообложения",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成利润总额。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng lì rùn zǒng é",
      "ru": "По этому проекту нужно завершить к концу месяца: прибыль до налогообложения."
    }
  },
  {
    "id": "term-412",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "净利润",
    "pinyin": "jìng lì rùn",
    "ru": "чистая прибыль",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成净利润。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng jìng lì rùn",
      "ru": "По этому проекту нужно завершить к концу месяца: чистая прибыль."
    }
  },
  {
    "id": "term-413",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "综合收益",
    "pinyin": "zōng hé shōu yì",
    "ru": "совокупный доход",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成综合收益。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zōng hé shōu yì",
      "ru": "По этому проекту нужно завершить к концу месяца: совокупный доход."
    }
  },
  {
    "id": "term-414",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "每股收益",
    "pinyin": "měi gǔ shōu yì",
    "ru": "прибыль на акцию",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成每股收益。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng měi gǔ shōu yì",
      "ru": "По этому проекту нужно завершить к концу месяца: прибыль на акцию."
    }
  },
  {
    "id": "term-415",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "毛利率",
    "pinyin": "máo lì lǜ",
    "ru": "валовая маржа",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成毛利率。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng máo lì lǜ",
      "ru": "По этому проекту нужно завершить к концу месяца: валовая маржа."
    }
  },
  {
    "id": "term-416",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "净利率",
    "pinyin": "jìng lì lǜ",
    "ru": "чистая маржа",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成净利率。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng jìng lì lǜ",
      "ru": "По этому проекту нужно завершить к концу месяца: чистая маржа."
    }
  },
  {
    "id": "term-417",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "资产周转率",
    "pinyin": "zī chǎn zhōu zhuǎn lǜ",
    "ru": "оборачиваемость активов",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成资产周转率。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng zī chǎn zhōu zhuǎn lǜ",
      "ru": "По этому проекту нужно завершить к концу месяца: оборачиваемость активов."
    }
  },
  {
    "id": "term-418",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收账款周转率",
    "pinyin": "yīng shōu zhàng kuǎn zhōu zhuǎn lǜ",
    "ru": "оборачиваемость дебиторской задолженности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收账款周转率。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu zhàng kuǎn zhōu zhuǎn lǜ",
      "ru": "По этому проекту нужно завершить к концу месяца: оборачиваемость дебиторской задолженности."
    }
  },
  {
    "id": "term-419",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "存货周转率",
    "pinyin": "cún huò zhōu zhuǎn lǜ",
    "ru": "оборачиваемость запасов",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成存货周转率。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cún huò zhōu zhuǎn lǜ",
      "ru": "По этому проекту нужно завершить к концу месяца: оборачиваемость запасов."
    }
  },
  {
    "id": "term-420",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金转换周期",
    "pinyin": "xiàn jīn zhuǎn huàn zhōu qī",
    "ru": "cash conversion cycle",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金转换周期。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn zhuǎn huàn zhōu qī",
      "ru": "По этому проекту нужно завершить к концу месяца: cash conversion cycle."
    }
  },
  {
    "id": "term-421",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算执行",
    "pinyin": "yù suàn zhí xíng",
    "ru": "исполнение бюджета",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算执行。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn zhí xíng",
      "ru": "По этому проекту нужно завершить к концу месяца: исполнение бюджета."
    }
  },
  {
    "id": "term-422",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "差异分析",
    "pinyin": "chā yì fēn xī",
    "ru": "variance analysis",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成差异分析。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chā yì fēn xī",
      "ru": "По этому проекту нужно завершить к концу месяца: variance analysis."
    }
  },
  {
    "id": "term-423",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "滚动预测",
    "pinyin": "gǔn dòng yù cè",
    "ru": "rolling forecast",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成滚动预测。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng gǔn dòng yù cè",
      "ru": "По этому проекту нужно завершить к концу месяца: rolling forecast."
    }
  },
  {
    "id": "term-424",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计政策",
    "pinyin": "kuài jì zhèng cè",
    "ru": "учетная политика",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计政策。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì zhèng cè",
      "ru": "По этому проекту нужно завершить к концу месяца: учетная политика."
    }
  },
  {
    "id": "term-425",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计估计",
    "pinyin": "kuài jì gū jì",
    "ru": "бухгалтерская оценка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计估计。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì gū jì",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерская оценка."
    }
  },
  {
    "id": "term-426",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计准则",
    "pinyin": "kuài jì zhǔn zé",
    "ru": "бухгалтерский стандарт",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计准则。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì zhǔn zé",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерский стандарт."
    }
  },
  {
    "id": "term-427",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计处理",
    "pinyin": "kuài jì chǔ lǐ",
    "ru": "бухгалтерская обработка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计处理。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì chǔ lǐ",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерская обработка."
    }
  },
  {
    "id": "term-428",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计口径",
    "pinyin": "kuài jì kǒu jìng",
    "ru": "учетный подход",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计口径。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì kǒu jìng",
      "ru": "По этому проекту нужно завершить к концу месяца: учетный подход."
    }
  },
  {
    "id": "term-429",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计核算",
    "pinyin": "kuài jì hé suàn",
    "ru": "бухгалтерский учет",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计核算。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì hé suàn",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерский учет."
    }
  },
  {
    "id": "term-430",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计差错",
    "pinyin": "kuài jì chā cuò",
    "ru": "бухгалтерская ошибка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计差错。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì chā cuò",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерская ошибка."
    }
  },
  {
    "id": "term-431",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计更正",
    "pinyin": "kuài jì gēng zhèng",
    "ru": "исправление бухгалтерской ошибки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计更正。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì gēng zhèng",
      "ru": "По этому проекту нужно завершить к концу месяца: исправление бухгалтерской ошибки."
    }
  },
  {
    "id": "term-432",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计档案",
    "pinyin": "kuài jì dàng àn",
    "ru": "бухгалтерский архив",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计档案。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì dàng àn",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерский архив."
    }
  },
  {
    "id": "term-433",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计报表",
    "pinyin": "kuài jì bào biǎo",
    "ru": "бухгалтерская отчетность",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计报表。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì bào biǎo",
      "ru": "По этому проекту нужно завершить к концу месяца: бухгалтерская отчетность."
    }
  },
  {
    "id": "term-434",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计期间",
    "pinyin": "kuài jì qī jiān",
    "ru": "отчетный период",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计期间。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì qī jiān",
      "ru": "По этому проекту нужно завершить к концу месяца: отчетный период."
    }
  },
  {
    "id": "term-435",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "会计主体",
    "pinyin": "kuài jì zhǔ tǐ",
    "ru": "учетная единица",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成会计主体。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng kuài jì zhǔ tǐ",
      "ru": "По этому проекту нужно завершить к концу месяца: учетная единица."
    }
  },
  {
    "id": "term-436",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务报表",
    "pinyin": "cái wù bào biǎo",
    "ru": "финансовая отчетность",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务报表。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù bào biǎo",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовая отчетность."
    }
  },
  {
    "id": "term-437",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务分析",
    "pinyin": "cái wù fēn xī",
    "ru": "финансовый анализ",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务分析。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù fēn xī",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовый анализ."
    }
  },
  {
    "id": "term-438",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务模型",
    "pinyin": "cái wù mó xíng",
    "ru": "финансовая модель",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务模型。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù mó xíng",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовая модель."
    }
  },
  {
    "id": "term-439",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务预测",
    "pinyin": "cái wù yù cè",
    "ru": "финансовый прогноз",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务预测。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù yù cè",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовый прогноз."
    }
  },
  {
    "id": "term-440",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务预算",
    "pinyin": "cái wù yù suàn",
    "ru": "финансовый бюджет",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务预算。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù yù suàn",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовый бюджет."
    }
  },
  {
    "id": "term-441",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务共享",
    "pinyin": "cái wù gòng xiǎng",
    "ru": "общий финансовый сервис",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务共享。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù gòng xiǎng",
      "ru": "По этому проекту нужно завершить к концу месяца: общий финансовый сервис."
    }
  },
  {
    "id": "term-442",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务核算",
    "pinyin": "cái wù hé suàn",
    "ru": "финансовый учет",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务核算。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù hé suàn",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовый учет."
    }
  },
  {
    "id": "term-443",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务合并",
    "pinyin": "cái wù hé bìng",
    "ru": "финансовая консолидация",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务合并。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù hé bìng",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовая консолидация."
    }
  },
  {
    "id": "term-444",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务复核",
    "pinyin": "cái wù fù hé",
    "ru": "финансовая проверка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务复核。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù fù hé",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовая проверка."
    }
  },
  {
    "id": "term-445",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务控制",
    "pinyin": "cái wù kòng zhì",
    "ru": "финансовый контроль",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务控制。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù kòng zhì",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовый контроль."
    }
  },
  {
    "id": "term-446",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务关账",
    "pinyin": "cái wù guān zhàng",
    "ru": "финансовое закрытие",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务关账。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù guān zhàng",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовое закрытие."
    }
  },
  {
    "id": "term-447",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务制度",
    "pinyin": "cái wù zhì dù",
    "ru": "финансовый регламент",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务制度。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù zhì dù",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовый регламент."
    }
  },
  {
    "id": "term-448",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务披露",
    "pinyin": "cái wù pī lù",
    "ru": "финансовое раскрытие",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务披露。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù pī lù",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовое раскрытие."
    }
  },
  {
    "id": "term-449",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务系统",
    "pinyin": "cái wù xì tǒng",
    "ru": "финансовая система",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务系统。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù xì tǒng",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовая система."
    }
  },
  {
    "id": "term-450",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务总监",
    "pinyin": "cái wù zǒng jiān",
    "ru": "финансовый директор / head of finance",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务总监。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù zǒng jiān",
      "ru": "По этому проекту нужно завершить к концу месяца: финансовый директор / head of finance."
    }
  },
  {
    "id": "term-451",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "财务共享中心",
    "pinyin": "cái wù gòng xiǎng zhōng xīn",
    "ru": "центр общего финансового сервиса",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成财务共享中心。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng cái wù gòng xiǎng zhōng xīn",
      "ru": "По этому проекту нужно завершить к концу месяца: центр общего финансового сервиса."
    }
  },
  {
    "id": "term-452",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本中心",
    "pinyin": "chéng běn zhōng xīn",
    "ru": "центр затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本中心。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn zhōng xīn",
      "ru": "По этому проекту нужно завершить к концу месяца: центр затрат."
    }
  },
  {
    "id": "term-453",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本分摊",
    "pinyin": "chéng běn fèn tān",
    "ru": "распределение затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本分摊。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn fèn tān",
      "ru": "По этому проекту нужно завершить к концу месяца: распределение затрат."
    }
  },
  {
    "id": "term-454",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本归集",
    "pinyin": "chéng běn guī jí",
    "ru": "накопление затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本归集。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn guī jí",
      "ru": "По этому проекту нужно завершить к концу месяца: накопление затрат."
    }
  },
  {
    "id": "term-455",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本核算",
    "pinyin": "chéng běn hé suàn",
    "ru": "учет затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本核算。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn hé suàn",
      "ru": "По этому проекту нужно завершить к концу месяца: учет затрат."
    }
  },
  {
    "id": "term-456",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本控制",
    "pinyin": "chéng běn kòng zhì",
    "ru": "контроль затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本控制。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn kòng zhì",
      "ru": "По этому проекту нужно завершить к концу месяца: контроль затрат."
    }
  },
  {
    "id": "term-457",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本预算",
    "pinyin": "chéng běn yù suàn",
    "ru": "бюджет затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本预算。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn yù suàn",
      "ru": "По этому проекту нужно завершить к концу месяца: бюджет затрат."
    }
  },
  {
    "id": "term-458",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本节约",
    "pinyin": "chéng běn jié yuē",
    "ru": "снижение затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本节约。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn jié yuē",
      "ru": "По этому проекту нужно завершить к концу месяца: снижение затрат."
    }
  },
  {
    "id": "term-459",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本优化",
    "pinyin": "chéng běn yōu huà",
    "ru": "оптимизация затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本优化。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn yōu huà",
      "ru": "По этому проекту нужно завершить к концу месяца: оптимизация затрат."
    }
  },
  {
    "id": "term-460",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本调整",
    "pinyin": "chéng běn tiáo zhěng",
    "ru": "корректировка затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本调整。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn tiáo zhěng",
      "ru": "По этому проекту нужно завершить к концу месяца: корректировка затрат."
    }
  },
  {
    "id": "term-461",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本结构",
    "pinyin": "chéng běn jié gòu",
    "ru": "структура затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本结构。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn jié gòu",
      "ru": "По этому проекту нужно завершить к концу месяца: структура затрат."
    }
  },
  {
    "id": "term-462",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本费用化",
    "pinyin": "chéng běn fèi yòng huà",
    "ru": "списание в расходы",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本费用化。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn fèi yòng huà",
      "ru": "По этому проекту нужно завершить к концу месяца: списание в расходы."
    }
  },
  {
    "id": "term-463",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本资本化",
    "pinyin": "chéng běn zī běn huà",
    "ru": "капитализация затрат",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本资本化。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn zī běn huà",
      "ru": "По этому проекту нужно завершить к концу месяца: капитализация затрат."
    }
  },
  {
    "id": "term-464",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务筹划",
    "pinyin": "shuì wù chóu huà",
    "ru": "налоговое планирование",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务筹划。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù chóu huà",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговое планирование."
    }
  },
  {
    "id": "term-465",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务申报",
    "pinyin": "shuì wù shēn bào",
    "ru": "налоговая отчетность",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务申报。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù shēn bào",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговая отчетность."
    }
  },
  {
    "id": "term-466",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务合规",
    "pinyin": "shuì wù hé guī",
    "ru": "налоговый комплаенс",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务合规。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù hé guī",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговый комплаенс."
    }
  },
  {
    "id": "term-467",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务居民身份",
    "pinyin": "shuì wù jū mín shēn fèn",
    "ru": "налоговое резидентство",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务居民身份。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù jū mín shēn fèn",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговое резидентство."
    }
  },
  {
    "id": "term-468",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务递延",
    "pinyin": "shuì wù dì yán",
    "ru": "налоговое отложение",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务递延。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù dì yán",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговое отложение."
    }
  },
  {
    "id": "term-469",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务影响",
    "pinyin": "shuì wù yǐng xiǎng",
    "ru": "налоговый эффект",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务影响。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù yǐng xiǎng",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговый эффект."
    }
  },
  {
    "id": "term-470",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务调整",
    "pinyin": "shuì wù tiáo zhěng",
    "ru": "налоговая корректировка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务调整。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù tiáo zhěng",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговая корректировка."
    }
  },
  {
    "id": "term-471",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务优惠",
    "pinyin": "shuì wù yōu huì",
    "ru": "налоговая льгота",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务优惠。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù yōu huì",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговая льгота."
    }
  },
  {
    "id": "term-472",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务成本",
    "pinyin": "shuì wù chéng běn",
    "ru": "налоговая стоимость",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务成本。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù chéng běn",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговая стоимость."
    }
  },
  {
    "id": "term-473",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "税务口径",
    "pinyin": "shuì wù kǒu jìng",
    "ru": "налоговый подход",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成税务口径。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shuì wù kǒu jìng",
      "ru": "По этому проекту нужно завершить к концу месяца: налоговый подход."
    }
  },
  {
    "id": "term-474",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计计划",
    "pinyin": "shěn jì jì huà",
    "ru": "аудиторский план",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计计划。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì jì huà",
      "ru": "По этому проекту нужно завершить к концу месяца: аудиторский план."
    }
  },
  {
    "id": "term-475",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计程序",
    "pinyin": "shěn jì chéng xù",
    "ru": "аудиторская процедура",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计程序。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì chéng xù",
      "ru": "По этому проекту нужно завершить к концу месяца: аудиторская процедура."
    }
  },
  {
    "id": "term-476",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计底稿",
    "pinyin": "shěn jì dǐ gǎo",
    "ru": "рабочие документы аудитора",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计底稿。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì dǐ gǎo",
      "ru": "По этому проекту нужно завершить к концу месяца: рабочие документы аудитора."
    }
  },
  {
    "id": "term-477",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计抽样",
    "pinyin": "shěn jì chōu yàng",
    "ru": "аудиторская выборка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计抽样。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì chōu yàng",
      "ru": "По этому проекту нужно завершить к концу месяца: аудиторская выборка."
    }
  },
  {
    "id": "term-478",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计证据",
    "pinyin": "shěn jì zhèng jù",
    "ru": "аудиторские доказательства",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计证据。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì zhèng jù",
      "ru": "По этому проекту нужно завершить к концу месяца: аудиторские доказательства."
    }
  },
  {
    "id": "term-479",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计意见",
    "pinyin": "shěn jì yì jiàn",
    "ru": "аудиторское мнение",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计意见。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì yì jiàn",
      "ru": "По этому проекту нужно завершить к концу месяца: аудиторское мнение."
    }
  },
  {
    "id": "term-480",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计报告",
    "pinyin": "shěn jì bào gào",
    "ru": "аудиторский отчет",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计报告。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì bào gào",
      "ru": "По этому проекту нужно завершить к концу месяца: аудиторский отчет."
    }
  },
  {
    "id": "term-481",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计调整",
    "pinyin": "shěn jì tiáo zhěng",
    "ru": "аудиторская корректировка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计调整。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì tiáo zhěng",
      "ru": "По этому проекту нужно завершить к концу месяца: аудиторская корректировка."
    }
  },
  {
    "id": "term-482",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计跟踪",
    "pinyin": "shěn jì gēn zōng",
    "ru": "follow-up аудита",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计跟踪。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì gēn zōng",
      "ru": "По этому проекту нужно завершить к концу месяца: follow-up аудита."
    }
  },
  {
    "id": "term-483",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "审计发现",
    "pinyin": "shěn jì fā xiàn",
    "ru": "аудиторское замечание",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成审计发现。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng shěn jì fā xiàn",
      "ru": "По этому проекту нужно завершить к концу месяца: аудиторское замечание."
    }
  },
  {
    "id": "term-484",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字金融",
    "pinyin": "shù zì jīn róng",
    "ru": "цифровые финансы",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字金融。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì jīn róng",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровые финансы."
    }
  },
  {
    "id": "term-485",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字人民币",
    "pinyin": "shù zì rén mín bì",
    "ru": "цифровой юань",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字人民币。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì rén mín bì",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой юань."
    }
  },
  {
    "id": "term-486",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字钱包",
    "pinyin": "shù zì qián bāo",
    "ru": "цифровой кошелек",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字钱包。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì qián bāo",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой кошелек."
    }
  },
  {
    "id": "term-487",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "软钱包",
    "pinyin": "ruǎn qián bāo",
    "ru": "программный кошелек",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核软钱包。",
      "py": "hé guī tuán duì zhèng zài fù hé ruǎn qián bāo",
      "ru": "Команда комплаенса сейчас перепроверяет: программный кошелек."
    }
  },
  {
    "id": "term-488",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "硬钱包",
    "pinyin": "yìng qián bāo",
    "ru": "аппаратный кошелек",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核硬钱包。",
      "py": "hé guī tuán duì zhèng zài fù hé yìng qián bāo",
      "ru": "Команда комплаенса сейчас перепроверяет: аппаратный кошелек."
    }
  },
  {
    "id": "term-489",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "双离线支付",
    "pinyin": "shuāng lí xiàn zhī fù",
    "ru": "двойной офлайн-платеж",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核双离线支付。",
      "py": "hé guī tuán duì zhèng zài fù hé shuāng lí xiàn zhī fù",
      "ru": "Команда комплаенса сейчас перепроверяет: двойной офлайн-платеж."
    }
  },
  {
    "id": "term-490",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "可控匿名",
    "pinyin": "kě kòng nì míng",
    "ru": "контролируемая анонимность",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核可控匿名。",
      "py": "hé guī tuán duì zhèng zài fù hé kě kòng nì míng",
      "ru": "Команда комплаенса сейчас перепроверяет: контролируемая анонимность."
    }
  },
  {
    "id": "term-491",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "钱包分层",
    "pinyin": "qián bāo fēn céng",
    "ru": "уровни кошельков",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核钱包分层。",
      "py": "hé guī tuán duì zhèng zài fù hé qián bāo fēn céng",
      "ru": "Команда комплаенса сейчас перепроверяет: уровни кошельков."
    }
  },
  {
    "id": "term-492",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "实名认证",
    "pinyin": "shí míng rèn zhèng",
    "ru": "идентификация по реальному имени",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核实名认证。",
      "py": "hé guī tuán duì zhèng zài fù hé shí míng rèn zhèng",
      "ru": "Команда комплаенса сейчас перепроверяет: идентификация по реальному имени."
    }
  },
  {
    "id": "term-493",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "电子发票",
    "pinyin": "diàn zi fā piào",
    "ru": "электронный счет-фактура",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核电子发票。",
      "py": "hé guī tuán duì zhèng zài fù hé diàn zi fā piào",
      "ru": "Команда комплаенса сейчас перепроверяет: электронный счет-фактура."
    }
  },
  {
    "id": "term-494",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "电子票据",
    "pinyin": "diàn zi piào jù",
    "ru": "электронный вексель / электронный инструмент",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核电子票据。",
      "py": "hé guī tuán duì zhèng zài fù hé diàn zi piào jù",
      "ru": "Команда комплаенса сейчас перепроверяет: электронный вексель / электронный инструмент."
    }
  },
  {
    "id": "term-495",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "电子签章",
    "pinyin": "diàn zi qiān zhāng",
    "ru": "электронная печать",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核电子签章。",
      "py": "hé guī tuán duì zhèng zài fù hé diàn zi qiān zhāng",
      "ru": "Команда комплаенса сейчас перепроверяет: электронная печать."
    }
  },
  {
    "id": "term-496",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "电子合同",
    "pinyin": "diàn zi hé tóng",
    "ru": "электронный договор",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核电子合同。",
      "py": "hé guī tuán duì zhèng zài fù hé diàn zi hé tóng",
      "ru": "Команда комплаенса сейчас перепроверяет: электронный договор."
    }
  },
  {
    "id": "term-497",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "开放银行",
    "pinyin": "kāi fàng yín háng",
    "ru": "open banking",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核开放银行。",
      "py": "hé guī tuán duì zhèng zài fù hé kāi fàng yín háng",
      "ru": "Команда комплаенса сейчас перепроверяет: open banking."
    }
  },
  {
    "id": "term-498",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "智能投顾",
    "pinyin": "zhì néng tóu gù",
    "ru": "робо-эдвайзинг",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核智能投顾。",
      "py": "hé guī tuán duì zhèng zài fù hé zhì néng tóu gù",
      "ru": "Команда комплаенса сейчас перепроверяет: робо-эдвайзинг."
    }
  },
  {
    "id": "term-499",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "供应链金融",
    "pinyin": "gōng yìng liàn jīn róng",
    "ru": "supply chain finance",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核供应链金融。",
      "py": "hé guī tuán duì zhèng zài fù hé gōng yìng liàn jīn róng",
      "ru": "Команда комплаенса сейчас перепроверяет: supply chain finance."
    }
  },
  {
    "id": "term-500",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "区块链金融",
    "pinyin": "qū kuài liàn jīn róng",
    "ru": "blockchain finance",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核区块链金融。",
      "py": "hé guī tuán duì zhèng zài fù hé qū kuài liàn jīn róng",
      "ru": "Команда комплаенса сейчас перепроверяет: blockchain finance."
    }
  },
  {
    "id": "term-501",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "场景金融",
    "pinyin": "chǎng jǐng jīn róng",
    "ru": "embedded finance / сценарные финансы",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核场景金融。",
      "py": "hé guī tuán duì zhèng zài fù hé chǎng jǐng jīn róng",
      "ru": "Команда комплаенса сейчас перепроверяет: embedded finance / сценарные финансы."
    }
  },
  {
    "id": "term-502",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "金融科技",
    "pinyin": "jīn róng kē jì",
    "ru": "финтех",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核金融科技。",
      "py": "hé guī tuán duì zhèng zài fù hé jīn róng kē jì",
      "ru": "Команда комплаенса сейчас перепроверяет: финтех."
    }
  },
  {
    "id": "term-503",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "监管科技",
    "pinyin": "jiān guǎn kē jì",
    "ru": "regtech",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核监管科技。",
      "py": "hé guī tuán duì zhèng zài fù hé jiān guǎn kē jì",
      "ru": "Команда комплаенса сейчас перепроверяет: regtech."
    }
  },
  {
    "id": "term-504",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据治理",
    "pinyin": "shù jù zhì lǐ",
    "ru": "управление данными",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据治理。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù zhì lǐ",
      "ru": "Команда комплаенса сейчас перепроверяет: управление данными."
    }
  },
  {
    "id": "term-505",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据安全",
    "pinyin": "shù jù ān quán",
    "ru": "безопасность данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据安全。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù ān quán",
      "ru": "Команда комплаенса сейчас перепроверяет: безопасность данных."
    }
  },
  {
    "id": "term-506",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据脱敏",
    "pinyin": "shù jù tuō mǐn",
    "ru": "обезличивание данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据脱敏。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù tuō mǐn",
      "ru": "Команда комплаенса сейчас перепроверяет: обезличивание данных."
    }
  },
  {
    "id": "term-507",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据加密",
    "pinyin": "shù jù jiā mì",
    "ru": "шифрование данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据加密。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù jiā mì",
      "ru": "Команда комплаенса сейчас перепроверяет: шифрование данных."
    }
  },
  {
    "id": "term-508",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据留存",
    "pinyin": "shù jù liú cún",
    "ru": "хранение данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据留存。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù liú cún",
      "ru": "Команда комплаенса сейчас перепроверяет: хранение данных."
    }
  },
  {
    "id": "term-509",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据备份",
    "pinyin": "shù jù bèi fèn",
    "ru": "резервное копирование данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据备份。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù bèi fèn",
      "ru": "Команда комплаенса сейчас перепроверяет: резервное копирование данных."
    }
  },
  {
    "id": "term-510",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据分类分级",
    "pinyin": "shù jù fēn lèi fēn jí",
    "ru": "классификация и уровни данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据分类分级。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù fēn lèi fēn jí",
      "ru": "Команда комплаенса сейчас перепроверяет: классификация и уровни данных."
    }
  },
  {
    "id": "term-511",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据出境",
    "pinyin": "shù jù chū jìng",
    "ru": "трансграничная передача данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据出境。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù chū jìng",
      "ru": "Команда комплаенса сейчас перепроверяет: трансграничная передача данных."
    }
  },
  {
    "id": "term-512",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "敏感数据",
    "pinyin": "mǐn gǎn shù jù",
    "ru": "чувствительные данные",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核敏感数据。",
      "py": "hé guī tuán duì zhèng zài fù hé mǐn gǎn shù jù",
      "ru": "Команда комплаенса сейчас перепроверяет: чувствительные данные."
    }
  },
  {
    "id": "term-513",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "主数据",
    "pinyin": "zhǔ shù jù",
    "ru": "master data",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核主数据。",
      "py": "hé guī tuán duì zhèng zài fù hé zhǔ shù jù",
      "ru": "Команда комплаенса сейчас перепроверяет: master data."
    }
  },
  {
    "id": "term-514",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "元数据",
    "pinyin": "yuán shù jù",
    "ru": "метаданные",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核元数据。",
      "py": "hé guī tuán duì zhèng zài fù hé yuán shù jù",
      "ru": "Команда комплаенса сейчас перепроверяет: метаданные."
    }
  },
  {
    "id": "term-515",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱",
    "pinyin": "fǎn xǐ qián",
    "ru": "противодействие отмыванию денег",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián",
      "ru": "Команда комплаенса сейчас перепроверяет: противодействие отмыванию денег."
    }
  },
  {
    "id": "term-516",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反恐融资",
    "pinyin": "fǎn kǒng róng zī",
    "ru": "противодействие финансированию терроризма",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反恐融资。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn kǒng róng zī",
      "ru": "Команда комплаенса сейчас перепроверяет: противодействие финансированию терроризма."
    }
  },
  {
    "id": "term-517",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "制裁筛查",
    "pinyin": "zhì cái shāi chá",
    "ru": "санкционный скрининг",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核制裁筛查。",
      "py": "hé guī tuán duì zhèng zài fù hé zhì cái shāi chá",
      "ru": "Команда комплаенса сейчас перепроверяет: санкционный скрининг."
    }
  },
  {
    "id": "term-518",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "名单筛查",
    "pinyin": "míng dān shāi chá",
    "ru": "проверка по спискам",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核名单筛查。",
      "py": "hé guī tuán duì zhèng zài fù hé míng dān shāi chá",
      "ru": "Команда комплаенса сейчас перепроверяет: проверка по спискам."
    }
  },
  {
    "id": "term-519",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "交易监测",
    "pinyin": "jiāo yì jiān cè",
    "ru": "мониторинг транзакций",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核交易监测。",
      "py": "hé guī tuán duì zhèng zài fù hé jiāo yì jiān cè",
      "ru": "Команда комплаенса сейчас перепроверяет: мониторинг транзакций."
    }
  },
  {
    "id": "term-520",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "可疑交易报告",
    "pinyin": "kě yí jiāo yì bào gào",
    "ru": "отчет о подозрительной операции",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核可疑交易报告。",
      "py": "hé guī tuán duì zhèng zài fù hé kě yí jiāo yì bào gào",
      "ru": "Команда комплаенса сейчас перепроверяет: отчет о подозрительной операции."
    }
  },
  {
    "id": "term-521",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "大额交易报告",
    "pinyin": "dà é jiāo yì bào gào",
    "ru": "отчет о крупной операции",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核大额交易报告。",
      "py": "hé guī tuán duì zhèng zài fù hé dà é jiāo yì bào gào",
      "ru": "Команда комплаенса сейчас перепроверяет: отчет о крупной операции."
    }
  },
  {
    "id": "term-522",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户尽职调查",
    "pinyin": "kè hù jìn zhí diào chá",
    "ru": "customer due diligence",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户尽职调查。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù jìn zhí diào chá",
      "ru": "Команда комплаенса сейчас перепроверяет: customer due diligence."
    }
  },
  {
    "id": "term-523",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "加强型尽职调查",
    "pinyin": "jiā qiáng xíng jìn zhí diào chá",
    "ru": "enhanced due diligence",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核加强型尽职调查。",
      "py": "hé guī tuán duì zhèng zài fù hé jiā qiáng xíng jìn zhí diào chá",
      "ru": "Команда комплаенса сейчас перепроверяет: enhanced due diligence."
    }
  },
  {
    "id": "term-524",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "持续尽调",
    "pinyin": "chí xù jǐn diào",
    "ru": "ongoing due diligence",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核持续尽调。",
      "py": "hé guī tuán duì zhèng zài fù hé chí xù jǐn diào",
      "ru": "Команда комплаенса сейчас перепроверяет: ongoing due diligence."
    }
  },
  {
    "id": "term-525",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "受益所有人",
    "pinyin": "shòu yì suǒ yǒu rén",
    "ru": "бенефициарный владелец",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核受益所有人。",
      "py": "hé guī tuán duì zhèng zài fù hé shòu yì suǒ yǒu rén",
      "ru": "Команда комплаенса сейчас перепроверяет: бенефициарный владелец."
    }
  },
  {
    "id": "term-526",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户风险评级",
    "pinyin": "kè hù fēng xiǎn píng jí",
    "ru": "рейтинг риска клиента",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户风险评级。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù fēng xiǎn píng jí",
      "ru": "Команда комплаенса сейчас перепроверяет: рейтинг риска клиента."
    }
  },
  {
    "id": "term-527",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "高风险客户",
    "pinyin": "gāo fēng xiǎn kè hù",
    "ru": "клиент высокого риска",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核高风险客户。",
      "py": "hé guī tuán duì zhèng zài fù hé gāo fēng xiǎn kè hù",
      "ru": "Команда комплаенса сейчас перепроверяет: клиент высокого риска."
    }
  },
  {
    "id": "term-528",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "政治公众人物",
    "pinyin": "zhèng zhì gōng zhòng rén wù",
    "ru": "PEP / политически значимое лицо",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核政治公众人物。",
      "py": "hé guī tuán duì zhèng zài fù hé zhèng zhì gōng zhòng rén wù",
      "ru": "Команда комплаенса сейчас перепроверяет: PEP / политически значимое лицо."
    }
  },
  {
    "id": "term-529",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "异常交易",
    "pinyin": "yì cháng jiāo yì",
    "ru": "аномальная операция",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核异常交易。",
      "py": "hé guī tuán duì zhèng zài fù hé yì cháng jiāo yì",
      "ru": "Команда комплаенса сейчас перепроверяет: аномальная операция."
    }
  },
  {
    "id": "term-530",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "内部控制",
    "pinyin": "nèi bù kòng zhì",
    "ru": "внутренний контроль",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核内部控制。",
      "py": "hé guī tuán duì zhèng zài fù hé nèi bù kòng zhì",
      "ru": "Команда комплаенса сейчас перепроверяет: внутренний контроль."
    }
  },
  {
    "id": "term-531",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "内控缺陷",
    "pinyin": "nèi kòng quē xiàn",
    "ru": "дефект внутреннего контроля",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核内控缺陷。",
      "py": "hé guī tuán duì zhèng zài fù hé nèi kòng quē xiàn",
      "ru": "Команда комплаенса сейчас перепроверяет: дефект внутреннего контроля."
    }
  },
  {
    "id": "term-532",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规审查",
    "pinyin": "hé guī shěn chá",
    "ru": "комплаенс-проверка",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规审查。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī shěn chá",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-проверка."
    }
  },
  {
    "id": "term-533",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规培训",
    "pinyin": "hé guī péi xùn",
    "ru": "комплаенс-обучение",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规培训。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī péi xùn",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-обучение."
    }
  },
  {
    "id": "term-534",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "穿透式监管",
    "pinyin": "chuān tòu shì jiān guǎn",
    "ru": "сквозной надзор",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核穿透式监管。",
      "py": "hé guī tuán duì zhèng zài fù hé chuān tòu shì jiān guǎn",
      "ru": "Команда комплаенса сейчас перепроверяет: сквозной надзор."
    }
  },
  {
    "id": "term-535",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型验证",
    "pinyin": "mó xíng yàn zhèng",
    "ru": "валидация модели",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型验证。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng yàn zhèng",
      "ru": "Команда комплаенса сейчас перепроверяет: валидация модели."
    }
  },
  {
    "id": "term-536",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "算法审计",
    "pinyin": "suàn fǎ shěn jì",
    "ru": "аудит алгоритма",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核算法审计。",
      "py": "hé guī tuán duì zhèng zài fù hé suàn fǎ shěn jì",
      "ru": "Команда комплаенса сейчас перепроверяет: аудит алгоритма."
    }
  },
  {
    "id": "term-537",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险预警",
    "pinyin": "fēng xiǎn yù jǐng",
    "ru": "предупреждение о риске",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险预警。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn yù jǐng",
      "ru": "Команда комплаенса сейчас перепроверяет: предупреждение о риске."
    }
  },
  {
    "id": "term-538",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "权限管理",
    "pinyin": "quán xiàn guǎn lǐ",
    "ru": "управление доступом",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核权限管理。",
      "py": "hé guī tuán duì zhèng zài fù hé quán xiàn guǎn lǐ",
      "ru": "Команда комплаенса сейчас перепроверяет: управление доступом."
    }
  },
  {
    "id": "term-539",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "身份认证",
    "pinyin": "shēn fèn rèn zhèng",
    "ru": "аутентификация",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核身份认证。",
      "py": "hé guī tuán duì zhèng zài fù hé shēn fèn rèn zhèng",
      "ru": "Команда комплаенса сейчас перепроверяет: аутентификация."
    }
  },
  {
    "id": "term-540",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "多因素认证",
    "pinyin": "duō yīn sù rèn zhèng",
    "ru": "многофакторная аутентификация",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核多因素认证。",
      "py": "hé guī tuán duì zhèng zài fù hé duō yīn sù rèn zhèng",
      "ru": "Команда комплаенса сейчас перепроверяет: многофакторная аутентификация."
    }
  },
  {
    "id": "term-541",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "日志留痕",
    "pinyin": "rì zhì liú hén",
    "ru": "аудиторский лог",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核日志留痕。",
      "py": "hé guī tuán duì zhèng zài fù hé rì zhì liú hén",
      "ru": "Команда комплаенса сейчас перепроверяет: аудиторский лог."
    }
  },
  {
    "id": "term-542",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "业务连续性",
    "pinyin": "yè wù lián xù xìng",
    "ru": "непрерывность бизнеса",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核业务连续性。",
      "py": "hé guī tuán duì zhèng zài fù hé yè wù lián xù xìng",
      "ru": "Команда комплаенса сейчас перепроверяет: непрерывность бизнеса."
    }
  },
  {
    "id": "term-543",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "灾难恢复",
    "pinyin": "zāi nàn huī fù",
    "ru": "аварийное восстановление",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核灾难恢复。",
      "py": "hé guī tuán duì zhèng zài fù hé zāi nàn huī fù",
      "ru": "Команда комплаенса сейчас перепроверяет: аварийное восстановление."
    }
  },
  {
    "id": "term-544",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字支付",
    "pinyin": "shù zì zhī fù",
    "ru": "цифровые платежи",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字支付。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì zhī fù",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровые платежи."
    }
  },
  {
    "id": "term-545",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字结算",
    "pinyin": "shù zì jié suàn",
    "ru": "цифровые расчеты",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字结算。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì jié suàn",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровые расчеты."
    }
  },
  {
    "id": "term-546",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字身份",
    "pinyin": "shù zì shēn fèn",
    "ru": "цифровая идентичность",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字身份。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì shēn fèn",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровая идентичность."
    }
  },
  {
    "id": "term-547",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字凭证",
    "pinyin": "shù zì píng zhèng",
    "ru": "цифровое подтверждение",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字凭证。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì píng zhèng",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровое подтверждение."
    }
  },
  {
    "id": "term-548",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字账单",
    "pinyin": "shù zì zhàng dān",
    "ru": "цифровой счет",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字账单。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì zhàng dān",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой счет."
    }
  },
  {
    "id": "term-549",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字发票",
    "pinyin": "shù zì fā piào",
    "ru": "цифровой инвойс",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字发票。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì fā piào",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой инвойс."
    }
  },
  {
    "id": "term-550",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字票据",
    "pinyin": "shù zì piào jù",
    "ru": "цифровой инструмент / e-note",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字票据。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì piào jù",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой инструмент / e-note."
    }
  },
  {
    "id": "term-551",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字供应链",
    "pinyin": "shù zì gōng yìng liàn",
    "ru": "цифровая цепочка поставок",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字供应链。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì gōng yìng liàn",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровая цепочка поставок."
    }
  },
  {
    "id": "term-552",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字信贷",
    "pinyin": "shù zì xìn dài",
    "ru": "цифровое кредитование",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字信贷。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì xìn dài",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровое кредитование."
    }
  },
  {
    "id": "term-553",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字风控",
    "pinyin": "shù zì fēng kòng",
    "ru": "цифровой risk control",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字风控。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì fēng kòng",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой risk control."
    }
  },
  {
    "id": "term-554",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字征信",
    "pinyin": "shù zì zhēng xìn",
    "ru": "цифровая кредитная история",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字征信。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì zhēng xìn",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровая кредитная история."
    }
  },
  {
    "id": "term-555",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字平台",
    "pinyin": "shù zì píng tái",
    "ru": "цифровая платформа",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字平台。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì píng tái",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровая платформа."
    }
  },
  {
    "id": "term-556",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字化转型",
    "pinyin": "shù zì huà zhuǎn xíng",
    "ru": "цифровая трансформация",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字化转型。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì huà zhuǎn xíng",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровая трансформация."
    }
  },
  {
    "id": "term-557",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字账户",
    "pinyin": "shù zì zhàng hù",
    "ru": "цифровой счет",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字账户。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì zhàng hù",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой счет."
    }
  },
  {
    "id": "term-558",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字凭证流转",
    "pinyin": "shù zì píng zhèng liú zhuǎn",
    "ru": "цифровой оборот документов",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字凭证流转。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì píng zhèng liú zhuǎn",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой оборот документов."
    }
  },
  {
    "id": "term-559",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字资产",
    "pinyin": "shù zì zī chǎn",
    "ru": "цифровой актив",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字资产。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì zī chǎn",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой актив."
    }
  },
  {
    "id": "term-560",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字合同",
    "pinyin": "shù zì hé tóng",
    "ru": "цифровой договор",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字合同。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì hé tóng",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой договор."
    }
  },
  {
    "id": "term-561",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数字监管",
    "pinyin": "shù zì jiān guǎn",
    "ru": "цифровой надзор",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数字监管。",
      "py": "hé guī tuán duì zhèng zài fù hé shù zì jiān guǎn",
      "ru": "Команда комплаенса сейчас перепроверяет: цифровой надзор."
    }
  },
  {
    "id": "term-562",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据质量",
    "pinyin": "shù jù zhì liàng",
    "ru": "качество данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据质量。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù zhì liàng",
      "ru": "Команда комплаенса сейчас перепроверяет: качество данных."
    }
  },
  {
    "id": "term-563",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据标准",
    "pinyin": "shù jù biāo zhǔn",
    "ru": "стандарт данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据标准。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù biāo zhǔn",
      "ru": "Команда комплаенса сейчас перепроверяет: стандарт данных."
    }
  },
  {
    "id": "term-564",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据共享",
    "pinyin": "shù jù gòng xiǎng",
    "ru": "обмен данными",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据共享。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù gòng xiǎng",
      "ru": "Команда комплаенса сейчас перепроверяет: обмен данными."
    }
  },
  {
    "id": "term-565",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据接口",
    "pinyin": "shù jù jiē kǒu",
    "ru": "интерфейс данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据接口。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù jiē kǒu",
      "ru": "Команда комплаенса сейчас перепроверяет: интерфейс данных."
    }
  },
  {
    "id": "term-566",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据血缘",
    "pinyin": "shù jù xuè yuán",
    "ru": "происхождение данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据血缘。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù xuè yuán",
      "ru": "Команда комплаенса сейчас перепроверяет: происхождение данных."
    }
  },
  {
    "id": "term-567",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据目录",
    "pinyin": "shù jù mù lù",
    "ru": "каталог данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据目录。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù mù lù",
      "ru": "Команда комплаенса сейчас перепроверяет: каталог данных."
    }
  },
  {
    "id": "term-568",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据标签",
    "pinyin": "shù jù biāo qiān",
    "ru": "маркировка данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据标签。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù biāo qiān",
      "ru": "Команда комплаенса сейчас перепроверяет: маркировка данных."
    }
  },
  {
    "id": "term-569",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据权限",
    "pinyin": "shù jù quán xiàn",
    "ru": "права доступа к данным",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据权限。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù quán xiàn",
      "ru": "Команда комплаенса сейчас перепроверяет: права доступа к данным."
    }
  },
  {
    "id": "term-570",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据授权",
    "pinyin": "shù jù shòu quán",
    "ru": "разрешение на данные",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据授权。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù shòu quán",
      "ru": "Команда комплаенса сейчас перепроверяет: разрешение на данные."
    }
  },
  {
    "id": "term-571",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据归档",
    "pinyin": "shù jù guī dàng",
    "ru": "архивация данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据归档。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù guī dàng",
      "ru": "Команда комплаенса сейчас перепроверяет: архивация данных."
    }
  },
  {
    "id": "term-572",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据监控",
    "pinyin": "shù jù jiān kòng",
    "ru": "мониторинг данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据监控。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù jiān kòng",
      "ru": "Команда комплаенса сейчас перепроверяет: мониторинг данных."
    }
  },
  {
    "id": "term-573",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "数据审计",
    "pinyin": "shù jù shěn jì",
    "ru": "аудит данных",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核数据审计。",
      "py": "hé guī tuán duì zhèng zài fù hé shù jù shěn jì",
      "ru": "Команда комплаенса сейчас перепроверяет: аудит данных."
    }
  },
  {
    "id": "term-574",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规管理",
    "pinyin": "hé guī guǎn lǐ",
    "ru": "управление комплаенсом",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规管理。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī guǎn lǐ",
      "ru": "Команда комплаенса сейчас перепроверяет: управление комплаенсом."
    }
  },
  {
    "id": "term-575",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规框架",
    "pinyin": "hé guī kuāng jià",
    "ru": "комплаенс-рамка",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规框架。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī kuāng jià",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-рамка."
    }
  },
  {
    "id": "term-576",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规政策",
    "pinyin": "hé guī zhèng cè",
    "ru": "комплаенс-политика",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规政策。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī zhèng cè",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-политика."
    }
  },
  {
    "id": "term-577",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规手册",
    "pinyin": "hé guī shǒu cè",
    "ru": "комплаенс-руководство",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规手册。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī shǒu cè",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-руководство."
    }
  },
  {
    "id": "term-578",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规复核",
    "pinyin": "hé guī fù hé",
    "ru": "комплаенс-перепроверка",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规复核。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī fù hé",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-перепроверка."
    }
  },
  {
    "id": "term-579",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规审批",
    "pinyin": "hé guī shěn pī",
    "ru": "комплаенс-одобрение",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规审批。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī shěn pī",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-одобрение."
    }
  },
  {
    "id": "term-580",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规意见",
    "pinyin": "hé guī yì jiàn",
    "ru": "комплаенс-заключение",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规意见。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī yì jiàn",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-заключение."
    }
  },
  {
    "id": "term-581",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规监测",
    "pinyin": "hé guī jiān cè",
    "ru": "комплаенс-мониторинг",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规监测。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī jiān cè",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-мониторинг."
    }
  },
  {
    "id": "term-582",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规报告",
    "pinyin": "hé guī bào gào",
    "ru": "комплаенс-отчет",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规报告。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī bào gào",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-отчет."
    }
  },
  {
    "id": "term-583",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规检查",
    "pinyin": "hé guī jiǎn chá",
    "ru": "комплаенс-проверка",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规检查。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī jiǎn chá",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-проверка."
    }
  },
  {
    "id": "term-584",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规整改",
    "pinyin": "hé guī zhěng gǎi",
    "ru": "комплаенс-ремедиация",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规整改。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī zhěng gǎi",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-ремедиация."
    }
  },
  {
    "id": "term-585",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "合规问责",
    "pinyin": "hé guī wèn zé",
    "ru": "комплаенс-ответственность",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核合规问责。",
      "py": "hé guī tuán duì zhèng zài fù hé hé guī wèn zé",
      "ru": "Команда комплаенса сейчас перепроверяет: комплаенс-ответственность."
    }
  },
  {
    "id": "term-586",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户识别",
    "pinyin": "kè hù shí bié",
    "ru": "идентификация клиента",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户识别。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù shí bié",
      "ru": "Команда комплаенса сейчас перепроверяет: идентификация клиента."
    }
  },
  {
    "id": "term-587",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户准入",
    "pinyin": "kè hù zhǔn rù",
    "ru": "допуск клиента",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户准入。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù zhǔn rù",
      "ru": "Команда комплаенса сейчас перепроверяет: допуск клиента."
    }
  },
  {
    "id": "term-588",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户画像",
    "pinyin": "kè hù huà xiàng",
    "ru": "клиентский профиль",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户画像。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù huà xiàng",
      "ru": "Команда комплаенса сейчас перепроверяет: клиентский профиль."
    }
  },
  {
    "id": "term-589",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户分层",
    "pinyin": "kè hù fēn céng",
    "ru": "сегментация клиентов",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户分层。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù fēn céng",
      "ru": "Команда комплаенса сейчас перепроверяет: сегментация клиентов."
    }
  },
  {
    "id": "term-590",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户尽调",
    "pinyin": "kè hù jǐn diào",
    "ru": "due diligence клиента",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户尽调。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù jǐn diào",
      "ru": "Команда комплаенса сейчас перепроверяет: due diligence клиента."
    }
  },
  {
    "id": "term-591",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户回访",
    "pinyin": "kè hù huí fǎng",
    "ru": "повторный контакт с клиентом",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户回访。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù huí fǎng",
      "ru": "Команда комплаенса сейчас перепроверяет: повторный контакт с клиентом."
    }
  },
  {
    "id": "term-592",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户信息更新",
    "pinyin": "kè hù xìn xī gēng xīn",
    "ru": "обновление данных клиента",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户信息更新。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù xìn xī gēng xīn",
      "ru": "Команда комплаенса сейчас перепроверяет: обновление данных клиента."
    }
  },
  {
    "id": "term-593",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户身份核验",
    "pinyin": "kè hù shēn fèn hé yàn",
    "ru": "проверка личности клиента",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户身份核验。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù shēn fèn hé yàn",
      "ru": "Команда комплаенса сейчас перепроверяет: проверка личности клиента."
    }
  },
  {
    "id": "term-594",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户适当性",
    "pinyin": "kè hù shì dàng xìng",
    "ru": "suitability клиента",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户适当性。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù shì dàng xìng",
      "ru": "Команда комплаенса сейчас перепроверяет: suitability клиента."
    }
  },
  {
    "id": "term-595",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户保护",
    "pinyin": "kè hù bǎo hù",
    "ru": "защита клиента",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户保护。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù bǎo hù",
      "ru": "Команда комплаенса сейчас перепроверяет: защита клиента."
    }
  },
  {
    "id": "term-596",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "客户投诉",
    "pinyin": "kè hù tóu sù",
    "ru": "жалоба клиента",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核客户投诉。",
      "py": "hé guī tuán duì zhèng zài fù hé kè hù tóu sù",
      "ru": "Команда комплаенса сейчас перепроверяет: жалоба клиента."
    }
  },
  {
    "id": "term-597",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "开发性金融机构",
    "pinyin": "kāi fā xìng jīn róng jī gòu",
    "ru": "институт финансирования развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把开发性金融机构纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kāi fā xìng jīn róng jī gòu nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: институт финансирования развития."
    }
  },
  {
    "id": "term-598",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边开发银行",
    "pinyin": "duō biān kāi fā yín háng",
    "ru": "многосторонний банк развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边开发银行纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān kāi fā yín háng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонний банк развития."
    }
  },
  {
    "id": "term-599",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "新兴经济体",
    "pinyin": "xīn xīng jīng jì tǐ",
    "ru": "развивающаяся экономика",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把新兴经济体纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xīn xīng jīng jì tǐ nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: развивающуюся экономику."
    }
  },
  {
    "id": "term-600",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "成员国",
    "pinyin": "chéng yuán guó",
    "ru": "страна-участник",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把成员国纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ chéng yuán guó nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: страна-участник."
    }
  },
  {
    "id": "term-601",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "扩员",
    "pinyin": "kuò yuán",
    "ru": "расширение членства",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把扩员纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kuò yuán nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: расширение членства."
    }
  },
  {
    "id": "term-602",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "本币融资",
    "pinyin": "běn bì róng zī",
    "ru": "финансирование в нацвалюте",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把本币融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ běn bì róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: финансирование в нацвалюте."
    }
  },
  {
    "id": "term-603",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续基础设施",
    "pinyin": "kě chí xù jī chǔ shè shī",
    "ru": "устойчивая инфраструктура",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续基础设施纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù jī chǔ shè shī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: устойчивая инфраструктура."
    }
  },
  {
    "id": "term-604",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续发展项目",
    "pinyin": "kě chí xù fā zhǎn xiàng mù",
    "ru": "проект устойчивого развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续发展项目纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù fā zhǎn xiàng mù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: проект устойчивого развития."
    }
  },
  {
    "id": "term-605",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目准备基金",
    "pinyin": "xiàng mù zhǔn bèi jī jīn",
    "ru": "фонд подготовки проектов",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目准备基金纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù zhǔn bèi jī jīn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: фонд подготовки проектов."
    }
  },
  {
    "id": "term-606",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目评估",
    "pinyin": "xiàng mù píng gū",
    "ru": "оценка проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目评估纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù píng gū nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: оценка проекта."
    }
  },
  {
    "id": "term-607",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目筛选",
    "pinyin": "xiàng mù shāi xuǎn",
    "ru": "отбор проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目筛选纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù shāi xuǎn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: отбор проекта."
    }
  },
  {
    "id": "term-608",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目准备",
    "pinyin": "xiàng mù zhǔn bèi",
    "ru": "подготовка проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目准备纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù zhǔn bèi nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: подготовка проекта."
    }
  },
  {
    "id": "term-609",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目立项",
    "pinyin": "xiàng mù lì xiàng",
    "ru": "инициирование проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目立项纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù lì xiàng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: инициирование проекта."
    }
  },
  {
    "id": "term-610",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目融资",
    "pinyin": "xiàng mù róng zī",
    "ru": "проектное финансирование",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: проектное финансирование."
    }
  },
  {
    "id": "term-611",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目执行",
    "pinyin": "xiàng mù zhí xíng",
    "ru": "исполнение проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目执行纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù zhí xíng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: исполнение проекта."
    }
  },
  {
    "id": "term-612",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目监督",
    "pinyin": "xiàng mù jiān dū",
    "ru": "надзор за проектом",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目监督纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù jiān dū nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: надзор за проектом."
    }
  },
  {
    "id": "term-613",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目完工",
    "pinyin": "xiàng mù wán gōng",
    "ru": "завершение проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目完工纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù wán gōng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: завершение проекта."
    }
  },
  {
    "id": "term-614",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目验收",
    "pinyin": "xiàng mù yàn shōu",
    "ru": "приемка проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目验收纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù yàn shōu nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: приемка проекта."
    }
  },
  {
    "id": "term-615",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "提款申请",
    "pinyin": "tí kuǎn shēn qǐng",
    "ru": "заявка на выборку средств",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把提款申请纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ tí kuǎn shēn qǐng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: заявка на выборку средств."
    }
  },
  {
    "id": "term-616",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "贷款协定",
    "pinyin": "dài kuǎn xié dìng",
    "ru": "кредитное соглашение",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把贷款协定纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ dài kuǎn xié dìng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: кредитное соглашение."
    }
  },
  {
    "id": "term-617",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "担保协定",
    "pinyin": "dān bǎo xié dìng",
    "ru": "гарантийное соглашение",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把担保协定纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ dān bǎo xié dìng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: гарантийное соглашение."
    }
  },
  {
    "id": "term-618",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目协定",
    "pinyin": "xiàng mù xié dìng",
    "ru": "проектное соглашение",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目协定纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù xié dìng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: проектное соглашение."
    }
  },
  {
    "id": "term-619",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "生效条件",
    "pinyin": "shēng xiào tiáo jiàn",
    "ru": "условия вступления в силу",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把生效条件纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shēng xiào tiáo jiàn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: условия вступления в силу."
    }
  },
  {
    "id": "term-620",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "宽限期",
    "pinyin": "kuān xiàn qī",
    "ru": "льготный период",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把宽限期纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kuān xiàn qī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: льготный период."
    }
  },
  {
    "id": "term-621",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "还款安排",
    "pinyin": "hái kuǎn ān pái",
    "ru": "график погашения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把还款安排纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ hái kuǎn ān pái nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: график погашения."
    }
  },
  {
    "id": "term-622",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "主权贷款",
    "pinyin": "zhǔ quán dài kuǎn",
    "ru": "суверенный кредит",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把主权贷款纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ zhǔ quán dài kuǎn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: суверенный кредит."
    }
  },
  {
    "id": "term-623",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "非主权贷款",
    "pinyin": "fēi zhǔ quán dài kuǎn",
    "ru": "несуверенный кредит",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把非主权贷款纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fēi zhǔ quán dài kuǎn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: несуверенный кредит."
    }
  },
  {
    "id": "term-624",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合融资",
    "pinyin": "lián hé róng zī",
    "ru": "совместное финансирование",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместное финансирование."
    }
  },
  {
    "id": "term-625",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "平行融资",
    "pinyin": "píng xíng róng zī",
    "ru": "параллельное финансирование",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把平行融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ píng xíng róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: параллельное финансирование."
    }
  },
  {
    "id": "term-626",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "股权参与",
    "pinyin": "gǔ quán cān yù",
    "ru": "долевое участие",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把股权参与纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ gǔ quán cān yù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: долевое участие."
    }
  },
  {
    "id": "term-627",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "担保工具",
    "pinyin": "dān bǎo gōng jù",
    "ru": "гарантийный инструмент",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把担保工具纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ dān bǎo gōng jù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: гарантийный инструмент."
    }
  },
  {
    "id": "term-628",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "本币债券",
    "pinyin": "běn bì zhài quàn",
    "ru": "облигации в нацвалюте",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把本币债券纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ běn bì zhài quàn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: облигации в нацвалюте."
    }
  },
  {
    "id": "term-629",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "熊猫债发行",
    "pinyin": "xióng māo zhài fā xíng",
    "ru": "выпуск панда-бондов",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把熊猫债发行纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xióng māo zhài fā xíng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: выпуск панда-бондов."
    }
  },
  {
    "id": "term-630",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "绿色融资",
    "pinyin": "lǜ sè róng zī",
    "ru": "зеленое финансирование",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把绿色融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lǜ sè róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: зеленое финансирование."
    }
  },
  {
    "id": "term-631",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "气候融资",
    "pinyin": "qì hòu róng zī",
    "ru": "климатическое финансирование",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把气候融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ qì hòu róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: климатическое финансирование."
    }
  },
  {
    "id": "term-632",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "社会融资",
    "pinyin": "shè huì róng zī",
    "ru": "социальное финансирование",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把社会融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shè huì róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: социальное финансирование."
    }
  },
  {
    "id": "term-633",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "数字基础设施",
    "pinyin": "shù zì jī chǔ shè shī",
    "ru": "цифровая инфраструктура",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把数字基础设施纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shù zì jī chǔ shè shī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: цифровая инфраструктура."
    }
  },
  {
    "id": "term-634",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "环境和社会框架",
    "pinyin": "huán jìng hé shè huì kuāng jià",
    "ru": "экологическая и социальная рамка",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把环境和社会框架纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ huán jìng hé shè huì kuāng jià nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: экологическая и социальная рамка."
    }
  },
  {
    "id": "term-635",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "环境影响评估",
    "pinyin": "huán jìng yǐng xiǎng píng gū",
    "ru": "оценка воздействия на окружающую среду",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把环境影响评估纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ huán jìng yǐng xiǎng píng gū nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: оценка воздействия на окружающую среду."
    }
  },
  {
    "id": "term-636",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "社会影响评估",
    "pinyin": "shè huì yǐng xiǎng píng gū",
    "ru": "оценка социального воздействия",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把社会影响评估纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shè huì yǐng xiǎng píng gū nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: оценка социального воздействия."
    }
  },
  {
    "id": "term-637",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购政策",
    "pinyin": "cǎi gòu zhèng cè",
    "ru": "закупочная политика",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购政策纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu zhèng cè nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: закупочная политика."
    }
  },
  {
    "id": "term-638",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购指南",
    "pinyin": "cǎi gòu zhǐ nán",
    "ru": "руководство по закупкам",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购指南纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu zhǐ nán nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: руководство по закупкам."
    }
  },
  {
    "id": "term-639",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "招标文件",
    "pinyin": "zhāo biāo wén jiàn",
    "ru": "тендерная документация",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把招标文件纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ zhāo biāo wén jiàn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: тендерная документация."
    }
  },
  {
    "id": "term-640",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "资格预审",
    "pinyin": "zī gé yù shěn",
    "ru": "предквалификация",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把资格预审纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ zī gé yù shěn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: предквалификация."
    }
  },
  {
    "id": "term-641",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "投标人",
    "pinyin": "tóu biāo rén",
    "ru": "участник тендера",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把投标人纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ tóu biāo rén nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: участник тендера."
    }
  },
  {
    "id": "term-642",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "评标",
    "pinyin": "píng biāo",
    "ru": "оценка заявок",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把评标纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ píng biāo nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: оценка заявок."
    }
  },
  {
    "id": "term-643",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "中标通知书",
    "pinyin": "zhòng biāo tōng zhī shū",
    "ru": "уведомление о присуждении контракта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把中标通知书纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ zhòng biāo tōng zhī shū nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: уведомление о присуждении контракта."
    }
  },
  {
    "id": "term-644",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "履约担保",
    "pinyin": "lǚ yuē dān bǎo",
    "ru": "исполнение контракта / performance guarantee",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把履约担保纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lǚ yuē dān bǎo nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: исполнение контракта / performance guarantee."
    }
  },
  {
    "id": "term-645",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "合同管理",
    "pinyin": "hé tóng guǎn lǐ",
    "ru": "управление контрактом",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把合同管理纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ hé tóng guǎn lǐ nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: управление контрактом."
    }
  },
  {
    "id": "term-646",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "技术援助",
    "pinyin": "jì shù yuán zhù",
    "ru": "техническая помощь",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把技术援助纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ jì shù yuán zhù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: техническая помощь."
    }
  },
  {
    "id": "term-647",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "能力建设",
    "pinyin": "néng lì jiàn shè",
    "ru": "capacity building",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把能力建设纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ néng lì jiàn shè nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: capacity building."
    }
  },
  {
    "id": "term-648",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "政策对话",
    "pinyin": "zhèng cè duì huà",
    "ru": "policy dialogue",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把政策对话纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ zhèng cè duì huà nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: policy dialogue."
    }
  },
  {
    "id": "term-649",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边磋商",
    "pinyin": "shuāng biān cuō shāng",
    "ru": "двусторонние консультации",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边磋商纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān cuō shāng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двусторонние консультации."
    }
  },
  {
    "id": "term-650",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边机制",
    "pinyin": "duō biān jī zhì",
    "ru": "многосторонний механизм",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边机制纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān jī zhì nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонний механизм."
    }
  },
  {
    "id": "term-651",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合声明",
    "pinyin": "lián hé shēng míng",
    "ru": "совместное заявление",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合声明纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé shēng míng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместное заявление."
    }
  },
  {
    "id": "term-652",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "谅解备忘录",
    "pinyin": "liàng jiě bèi wàng lù",
    "ru": "меморандум о взаимопонимании",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把谅解备忘录纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ liàng jiě bèi wàng lù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: меморандум о взаимопонимании."
    }
  },
  {
    "id": "term-653",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "执行安排",
    "pinyin": "zhí xíng ān pái",
    "ru": "исполнительный механизм",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把执行安排纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ zhí xíng ān pái nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: исполнительный механизм."
    }
  },
  {
    "id": "term-654",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "战略对接",
    "pinyin": "zhàn lüè duì jiē",
    "ru": "сопряжение стратегий",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把战略对接纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ zhàn lüè duì jiē nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: сопряжение стратегий."
    }
  },
  {
    "id": "term-655",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "互联互通",
    "pinyin": "hù lián hù tōng",
    "ru": "связанность / connectivity",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把互联互通纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ hù lián hù tōng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: связанность / connectivity."
    }
  },
  {
    "id": "term-656",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "本币合作",
    "pinyin": "běn bì hé zuò",
    "ru": "сотрудничество в нацвалютах",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把本币合作纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ běn bì hé zuò nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: сотрудничество в нацвалютах."
    }
  },
  {
    "id": "term-657",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "金融合作",
    "pinyin": "jīn róng hé zuò",
    "ru": "финансовое сотрудничество",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把金融合作纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ jīn róng hé zuò nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: финансовое сотрудничество."
    }
  },
  {
    "id": "term-658",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展融资",
    "pinyin": "fā zhǎn róng zī",
    "ru": "финансирование развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: финансирование развития."
    }
  },
  {
    "id": "term-659",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "包容性增长",
    "pinyin": "bāo róng xìng zēng zhǎng",
    "ru": "инклюзивный рост",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把包容性增长纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ bāo róng xìng zēng zhǎng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: инклюзивный рост."
    }
  },
  {
    "id": "term-660",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "南南合作",
    "pinyin": "nán nán hé zuò",
    "ru": "сотрудничество Юг-Юг",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把南南合作纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ nán nán hé zuò nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: сотрудничество Юг-Юг."
    }
  },
  {
    "id": "term-661",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "共识",
    "pinyin": "gòng shí",
    "ru": "консенсус",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把共识纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ gòng shí nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: консенсус."
    }
  },
  {
    "id": "term-662",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "议程",
    "pinyin": "yì chéng",
    "ru": "повестка",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把议程纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ yì chéng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: повестка."
    }
  },
  {
    "id": "term-663",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "立场文件",
    "pinyin": "lì chǎng wén jiàn",
    "ru": "позиционный документ",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把立场文件纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lì chǎng wén jiàn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: позиционный документ."
    }
  },
  {
    "id": "term-664",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "工作组",
    "pinyin": "gōng zuò zǔ",
    "ru": "рабочая группа",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把工作组纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ gōng zuò zǔ nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: рабочая группа."
    }
  },
  {
    "id": "term-665",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "部长级会议",
    "pinyin": "bù zhǎng jí huì yì",
    "ru": "встреча на министерском уровне",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把部长级会议纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ bù zhǎng jí huì yì nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: встреча на министерском уровне."
    }
  },
  {
    "id": "term-666",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "高级别对话",
    "pinyin": "gāo jí bié duì huà",
    "ru": "диалог высокого уровня",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把高级别对话纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ gāo jí bié duì huà nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: диалог высокого уровня."
    }
  },
  {
    "id": "term-667",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "成果文件",
    "pinyin": "chéng guǒ wén jiàn",
    "ru": "итоговый документ",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把成果文件纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ chéng guǒ wén jiàn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: итоговый документ."
    }
  },
  {
    "id": "term-668",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目识别",
    "pinyin": "xiàng mù shí bié",
    "ru": "идентификация проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目识别纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù shí bié nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: идентификация проекта."
    }
  },
  {
    "id": "term-669",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目可行性研究",
    "pinyin": "xiàng mù kě xíng xìng yán jiū",
    "ru": "технико-экономическое обоснование проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目可行性研究纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù kě xíng xìng yán jiū nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: технико-экономическое обоснование проекта."
    }
  },
  {
    "id": "term-670",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目评审",
    "pinyin": "xiàng mù píng shěn",
    "ru": "проектная экспертиза",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目评审纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù píng shěn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: проектная экспертиза."
    }
  },
  {
    "id": "term-671",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目尽调",
    "pinyin": "xiàng mù jǐn diào",
    "ru": "due diligence проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目尽调纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù jǐn diào nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: due diligence проекта."
    }
  },
  {
    "id": "term-672",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目合同",
    "pinyin": "xiàng mù hé tóng",
    "ru": "контракт по проекту",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目合同纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù hé tóng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: контракт по проекту."
    }
  },
  {
    "id": "term-673",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目现金流",
    "pinyin": "xiàng mù xiàn jīn liú",
    "ru": "денежный поток проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目现金流纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù xiàn jīn liú nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: денежный поток проекта."
    }
  },
  {
    "id": "term-674",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目进度",
    "pinyin": "xiàng mù jìn dù",
    "ru": "график проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目进度纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù jìn dù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: график проекта."
    }
  },
  {
    "id": "term-675",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目风险",
    "pinyin": "xiàng mù fēng xiǎn",
    "ru": "риск проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目风险纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù fēng xiǎn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: риск проекта."
    }
  },
  {
    "id": "term-676",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目治理",
    "pinyin": "xiàng mù zhì lǐ",
    "ru": "governance проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目治理纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù zhì lǐ nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: governance проекта."
    }
  },
  {
    "id": "term-677",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目落地",
    "pinyin": "xiàng mù luò dì",
    "ru": "реализация проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目落地纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù luò dì nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: реализация проекта."
    }
  },
  {
    "id": "term-678",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目复盘",
    "pinyin": "xiàng mù fù pán",
    "ru": "post-review проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目复盘纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù fù pán nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: post-review проекта."
    }
  },
  {
    "id": "term-679",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目储备",
    "pinyin": "xiàng mù chǔ bèi",
    "ru": "pipeline проектов",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目储备纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù chǔ bèi nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: pipeline проектов."
    }
  },
  {
    "id": "term-680",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "项目提款",
    "pinyin": "xiàng mù tí kuǎn",
    "ru": "выборка средств проекта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把项目提款纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xiàng mù tí kuǎn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: выборка средств проекта."
    }
  },
  {
    "id": "term-681",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购计划",
    "pinyin": "cǎi gòu jì huà",
    "ru": "план закупок",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购计划纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu jì huà nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: план закупок."
    }
  },
  {
    "id": "term-682",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购程序",
    "pinyin": "cǎi gòu chéng xù",
    "ru": "процедура закупки",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购程序纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu chéng xù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: процедура закупки."
    }
  },
  {
    "id": "term-683",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购文件",
    "pinyin": "cǎi gòu wén jiàn",
    "ru": "закупочная документация",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购文件纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu wén jiàn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: закупочная документация."
    }
  },
  {
    "id": "term-684",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购公告",
    "pinyin": "cǎi gòu gōng gào",
    "ru": "объявление о закупке",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购公告纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu gōng gào nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: объявление о закупке."
    }
  },
  {
    "id": "term-685",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购澄清",
    "pinyin": "cǎi gòu chéng qīng",
    "ru": "разъяснение по закупке",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购澄清纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu chéng qīng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: разъяснение по закупке."
    }
  },
  {
    "id": "term-686",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购招标",
    "pinyin": "cǎi gòu zhāo biāo",
    "ru": "тендер",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购招标纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu zhāo biāo nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: тендер."
    }
  },
  {
    "id": "term-687",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购评审",
    "pinyin": "cǎi gòu píng shěn",
    "ru": "оценка закупки",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购评审纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu píng shěn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: оценка закупки."
    }
  },
  {
    "id": "term-688",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购授标",
    "pinyin": "cǎi gòu shòu biāo",
    "ru": "присуждение контракта",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购授标纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu shòu biāo nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: присуждение контракта."
    }
  },
  {
    "id": "term-689",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购合同",
    "pinyin": "cǎi gòu hé tóng",
    "ru": "закупочный контракт",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购合同纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu hé tóng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: закупочный контракт."
    }
  },
  {
    "id": "term-690",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购投诉",
    "pinyin": "cǎi gòu tóu sù",
    "ru": "жалоба по закупке",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购投诉纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu tóu sù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: жалоба по закупке."
    }
  },
  {
    "id": "term-691",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购监督",
    "pinyin": "cǎi gòu jiān dū",
    "ru": "надзор за закупкой",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购监督纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu jiān dū nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: надзор за закупкой."
    }
  },
  {
    "id": "term-692",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "采购合规",
    "pinyin": "cǎi gòu hé guī",
    "ru": "комплаенс закупки",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把采购合规纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ cǎi gòu hé guī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: комплаенс закупки."
    }
  },
  {
    "id": "term-693",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边合作",
    "pinyin": "duō biān hé zuò",
    "ru": "многостороннее сотрудничество",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边合作纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān hé zuò nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многостороннее сотрудничество."
    }
  },
  {
    "id": "term-694",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边框架",
    "pinyin": "duō biān kuāng jià",
    "ru": "многосторонняя рамка",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边框架纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān kuāng jià nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонняя рамка."
    }
  },
  {
    "id": "term-695",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边平台",
    "pinyin": "duō biān píng tái",
    "ru": "многосторонняя платформа",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边平台纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān píng tái nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонняя платформа."
    }
  },
  {
    "id": "term-696",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边对话",
    "pinyin": "duō biān duì huà",
    "ru": "многосторонний диалог",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边对话纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān duì huà nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонний диалог."
    }
  },
  {
    "id": "term-697",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边协调",
    "pinyin": "duō biān xié tiáo",
    "ru": "многосторонняя координация",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边协调纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān xié tiáo nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонняя координация."
    }
  },
  {
    "id": "term-698",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边融资",
    "pinyin": "duō biān róng zī",
    "ru": "многостороннее финансирование",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многостороннее финансирование."
    }
  },
  {
    "id": "term-699",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边机构",
    "pinyin": "duō biān jī gòu",
    "ru": "многосторонний институт",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边机构纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān jī gòu nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонний институт."
    }
  },
  {
    "id": "term-700",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边治理",
    "pinyin": "duō biān zhì lǐ",
    "ru": "многостороннее управление",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边治理纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān zhì lǐ nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многостороннее управление."
    }
  },
  {
    "id": "term-701",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边议程",
    "pinyin": "duō biān yì chéng",
    "ru": "многосторонняя повестка",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边议程纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān yì chéng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонняя повестка."
    }
  },
  {
    "id": "term-702",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边共识",
    "pinyin": "duō biān gòng shí",
    "ru": "многосторонний консенсус",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边共识纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān gòng shí nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонний консенсус."
    }
  },
  {
    "id": "term-703",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边规则",
    "pinyin": "duō biān guī zé",
    "ru": "многосторонние правила",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边规则纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān guī zé nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многосторонние правила."
    }
  },
  {
    "id": "term-704",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "多边协作",
    "pinyin": "duō biān xié zuò",
    "ru": "многостороннее взаимодействие",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把多边协作纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ duō biān xié zuò nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: многостороннее взаимодействие."
    }
  },
  {
    "id": "term-705",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边合作",
    "pinyin": "shuāng biān hé zuò",
    "ru": "двустороннее сотрудничество",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边合作纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān hé zuò nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двустороннее сотрудничество."
    }
  },
  {
    "id": "term-706",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边关系",
    "pinyin": "shuāng biān guān xì",
    "ru": "двусторонние отношения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边关系纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān guān xì nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двусторонние отношения."
    }
  },
  {
    "id": "term-707",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边会谈",
    "pinyin": "shuāng biān huì tán",
    "ru": "двусторонние переговоры",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边会谈纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān huì tán nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двусторонние переговоры."
    }
  },
  {
    "id": "term-708",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边机制",
    "pinyin": "shuāng biān jī zhì",
    "ru": "двусторонний механизм",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边机制纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān jī zhì nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двусторонний механизм."
    }
  },
  {
    "id": "term-709",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边安排",
    "pinyin": "shuāng biān ān pái",
    "ru": "двусторонний механизм исполнения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边安排纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān ān pái nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двусторонний механизм исполнения."
    }
  },
  {
    "id": "term-710",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边贷款",
    "pinyin": "shuāng biān dài kuǎn",
    "ru": "двусторонний кредит",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边贷款纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān dài kuǎn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двусторонний кредит."
    }
  },
  {
    "id": "term-711",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边投资",
    "pinyin": "shuāng biān tóu zī",
    "ru": "двусторонняя инвестиция",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边投资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān tóu zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двусторонняя инвестиция."
    }
  },
  {
    "id": "term-712",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边项目",
    "pinyin": "shuāng biān xiàng mù",
    "ru": "двусторонний проект",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边项目纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān xiàng mù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двусторонний проект."
    }
  },
  {
    "id": "term-713",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "双边声明",
    "pinyin": "shuāng biān shēng míng",
    "ru": "двустороннее заявление",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把双边声明纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ shuāng biān shēng míng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: двустороннее заявление."
    }
  },
  {
    "id": "term-714",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款账户",
    "pinyin": "cún kuǎn zhàng hù",
    "ru": "депозитный счет",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款账户的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn zhàng hù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: депозитный счет."
    }
  },
  {
    "id": "term-715",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款产品",
    "pinyin": "cún kuǎn chǎn pǐn",
    "ru": "депозитный продукт",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款产品的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn chǎn pǐn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: депозитный продукт."
    }
  },
  {
    "id": "term-716",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款利率",
    "pinyin": "cún kuǎn lì lǜ",
    "ru": "ставка по депозиту",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款利率的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn lì lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: ставка по депозиту."
    }
  },
  {
    "id": "term-717",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款期限",
    "pinyin": "cún kuǎn qī xiàn",
    "ru": "срок депозита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款期限的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn qī xiàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: срок депозита."
    }
  },
  {
    "id": "term-718",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款结构",
    "pinyin": "cún kuǎn jié gòu",
    "ru": "структура депозитов",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款结构的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn jié gòu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: структура депозитов."
    }
  },
  {
    "id": "term-719",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款成本",
    "pinyin": "cún kuǎn chéng běn",
    "ru": "стоимость депозитов",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款成本的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn chéng běn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: стоимость депозитов."
    }
  },
  {
    "id": "term-720",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款基础",
    "pinyin": "cún kuǎn jī chǔ",
    "ru": "депозитная база",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款基础的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn jī chǔ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: депозитная база."
    }
  },
  {
    "id": "term-721",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款增长",
    "pinyin": "cún kuǎn zēng zhǎng",
    "ru": "рост депозитов",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款增长的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn zēng zhǎng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: рост депозитов."
    }
  },
  {
    "id": "term-722",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款稳定性",
    "pinyin": "cún kuǎn wěn dìng xìng",
    "ru": "стабильность депозитов",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款稳定性的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn wěn dìng xìng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: стабильность депозитов."
    }
  },
  {
    "id": "term-723",
    "domain": "Банкинг и расчеты",
    "hanzi": "存款流失",
    "pinyin": "cún kuǎn liú shī",
    "ru": "отток депозитов",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认存款流失的具体安排。",
      "py": "wǒ men xū yào què rèn cún kuǎn liú shī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: отток депозитов."
    }
  },
  {
    "id": "term-724",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款定价",
    "pinyin": "dài kuǎn dìng jià",
    "ru": "ценообразование кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款定价的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn dìng jià de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: ценообразование кредита."
    }
  },
  {
    "id": "term-725",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款投放",
    "pinyin": "dài kuǎn tóu fàng",
    "ru": "выдача кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款投放的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn tóu fàng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: выдача кредита."
    }
  },
  {
    "id": "term-726",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款余额",
    "pinyin": "dài kuǎn yú é",
    "ru": "остаток по кредитам",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款余额的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn yú é de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: остаток по кредитам."
    }
  },
  {
    "id": "term-727",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款质量",
    "pinyin": "dài kuǎn zhì liàng",
    "ru": "качество кредитного портфеля",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款质量的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn zhì liàng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: качество кредитного портфеля."
    }
  },
  {
    "id": "term-728",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款结构",
    "pinyin": "dài kuǎn jié gòu",
    "ru": "структура кредитов",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款结构的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn jié gòu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: структура кредитов."
    }
  },
  {
    "id": "term-729",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款用途",
    "pinyin": "dài kuǎn yòng tú",
    "ru": "целевое использование кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款用途的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn yòng tú de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: целевое использование кредита."
    }
  },
  {
    "id": "term-730",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款申请",
    "pinyin": "dài kuǎn shēn qǐng",
    "ru": "заявка на кредит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款申请的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn shēn qǐng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: заявка на кредит."
    }
  },
  {
    "id": "term-731",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款审批",
    "pinyin": "dài kuǎn shěn pī",
    "ru": "одобрение кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款审批的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn shěn pī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: одобрение кредита."
    }
  },
  {
    "id": "term-732",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款发放",
    "pinyin": "dài kuǎn fā fàng",
    "ru": "выдача кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款发放的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn fā fàng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: выдача кредита."
    }
  },
  {
    "id": "term-733",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款回收",
    "pinyin": "dài kuǎn huí shōu",
    "ru": "взыскание кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款回收的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn huí shōu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: взыскание кредита."
    }
  },
  {
    "id": "term-734",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款逾期",
    "pinyin": "dài kuǎn yú qī",
    "ru": "просроченный кредит",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款逾期的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn yú qī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: просроченный кредит."
    }
  },
  {
    "id": "term-735",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款损失准备",
    "pinyin": "dài kuǎn sǔn shī zhǔn bèi",
    "ru": "резерв под кредитные убытки",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款损失准备的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn sǔn shī zhǔn bèi de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: резерв под кредитные убытки."
    }
  },
  {
    "id": "term-736",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款重组",
    "pinyin": "dài kuǎn chóng zǔ",
    "ru": "реструктуризация кредита",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款重组的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn chóng zǔ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: реструктуризация кредита."
    }
  },
  {
    "id": "term-737",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款风险分类",
    "pinyin": "dài kuǎn fēng xiǎn fēn lèi",
    "ru": "классификация кредитного риска",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款风险分类的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn fēng xiǎn fēn lèi de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: классификация кредитного риска."
    }
  },
  {
    "id": "term-738",
    "domain": "Банкинг и расчеты",
    "hanzi": "贷款合同",
    "pinyin": "dài kuǎn hé tóng",
    "ru": "кредитный договор",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贷款合同的具体安排。",
      "py": "wǒ men xū yào què rèn dài kuǎn hé tóng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: кредитный договор."
    }
  },
  {
    "id": "term-739",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付指令",
    "pinyin": "zhī fù zhǐ lìng",
    "ru": "платежное распоряжение",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付指令的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù zhǐ lìng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: платежное распоряжение."
    }
  },
  {
    "id": "term-740",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付信息",
    "pinyin": "zhī fù xìn xī",
    "ru": "платежная информация",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付信息的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù xìn xī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: платежная информация."
    }
  },
  {
    "id": "term-741",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付系统",
    "pinyin": "zhī fù xì tǒng",
    "ru": "платежная система",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付系统的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù xì tǒng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: платежная система."
    }
  },
  {
    "id": "term-742",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付流程",
    "pinyin": "zhī fù liú chéng",
    "ru": "платежный процесс",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付流程的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù liú chéng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: платежный процесс."
    }
  },
  {
    "id": "term-743",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付场景",
    "pinyin": "zhī fù chǎng jǐng",
    "ru": "платежный сценарий",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付场景的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù chǎng jǐng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: платежный сценарий."
    }
  },
  {
    "id": "term-744",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付对账",
    "pinyin": "zhī fù duì zhàng",
    "ru": "сверка платежей",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付对账的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù duì zhàng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: сверка платежей."
    }
  },
  {
    "id": "term-745",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付确认",
    "pinyin": "zhī fù què rèn",
    "ru": "подтверждение платежа",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付确认的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù què rèn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: подтверждение платежа."
    }
  },
  {
    "id": "term-746",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付失败",
    "pinyin": "zhī fù shī bài",
    "ru": "сбой платежа",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付失败的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù shī bài de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: сбой платежа."
    }
  },
  {
    "id": "term-747",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付成功率",
    "pinyin": "zhī fù chéng gōng lǜ",
    "ru": "успешность платежей",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付成功率的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù chéng gōng lǜ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: успешность платежей."
    }
  },
  {
    "id": "term-748",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付通道",
    "pinyin": "zhī fù tōng dào",
    "ru": "платежный канал",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付通道的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù tōng dào de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: платежный канал."
    }
  },
  {
    "id": "term-749",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付清分",
    "pinyin": "zhī fù qīng fēn",
    "ru": "разделение платежных потоков",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付清分的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù qīng fēn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: разделение платежных потоков."
    }
  },
  {
    "id": "term-750",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算系统",
    "pinyin": "qīng suàn xì tǒng",
    "ru": "клиринговая система",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算系统的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn xì tǒng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговая система."
    }
  },
  {
    "id": "term-751",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算账户",
    "pinyin": "qīng suàn zhàng hù",
    "ru": "клиринговый счет",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算账户的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn zhàng hù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговый счет."
    }
  },
  {
    "id": "term-752",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算网络",
    "pinyin": "qīng suàn wǎng luò",
    "ru": "клиринговая сеть",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算网络的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn wǎng luò de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговая сеть."
    }
  },
  {
    "id": "term-753",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算周期",
    "pinyin": "qīng suàn zhōu qī",
    "ru": "клиринговый цикл",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算周期的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn zhōu qī de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговый цикл."
    }
  },
  {
    "id": "term-754",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算确认",
    "pinyin": "qīng suàn què rèn",
    "ru": "клиринговое подтверждение",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算确认的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn què rèn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговое подтверждение."
    }
  },
  {
    "id": "term-755",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算差额",
    "pinyin": "qīng suàn chā é",
    "ru": "клиринговая разница",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算差额的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn chā é de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговая разница."
    }
  },
  {
    "id": "term-756",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算安排",
    "pinyin": "qīng suàn ān pái",
    "ru": "клиринговый механизм",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算安排的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn ān pái de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговый механизм."
    }
  },
  {
    "id": "term-757",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算风险",
    "pinyin": "qīng suàn fēng xiǎn",
    "ru": "клиринговый риск",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算风险的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn fēng xiǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговый риск."
    }
  },
  {
    "id": "term-758",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算规则",
    "pinyin": "qīng suàn guī zé",
    "ru": "клиринговые правила",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算规则的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn guī zé de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговые правила."
    }
  },
  {
    "id": "term-759",
    "domain": "Банкинг и расчеты",
    "hanzi": "清算备付金",
    "pinyin": "qīng suàn bèi fù jīn",
    "ru": "обеспечение клиринга",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认清算备付金的具体安排。",
      "py": "wǒ men xū yào què rèn qīng suàn bèi fù jīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: обеспечение клиринга."
    }
  },
  {
    "id": "term-760",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易项下",
    "pinyin": "mào yì xiàng xià",
    "ru": "по внешнеторговой операции",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易项下的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì xiàng xià de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: по внешнеторговой операции."
    }
  },
  {
    "id": "term-761",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易背景",
    "pinyin": "mào yì bèi jǐng",
    "ru": "торговый бэкграунд сделки",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易背景的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì bèi jǐng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: торговый бэкграунд сделки."
    }
  },
  {
    "id": "term-762",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易单据",
    "pinyin": "mào yì dān jù",
    "ru": "торговые документы",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易单据的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì dān jù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: торговые документы."
    }
  },
  {
    "id": "term-763",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易合同",
    "pinyin": "mào yì hé tóng",
    "ru": "внешнеторговый контракт",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易合同的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì hé tóng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: внешнеторговый контракт."
    }
  },
  {
    "id": "term-764",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易发票",
    "pinyin": "mào yì fā piào",
    "ru": "торговый инвойс",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易发票的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì fā piào de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: торговый инвойс."
    }
  },
  {
    "id": "term-765",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易结算",
    "pinyin": "mào yì jié suàn",
    "ru": "торговые расчеты",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易结算的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì jié suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: торговые расчеты."
    }
  },
  {
    "id": "term-766",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易收款",
    "pinyin": "mào yì shōu kuǎn",
    "ru": "получение выручки по торговле",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易收款的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì shōu kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: получение выручки по торговле."
    }
  },
  {
    "id": "term-767",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易付款",
    "pinyin": "mào yì fù kuǎn",
    "ru": "платеж по торговой сделке",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易付款的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì fù kuǎn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: платеж по торговой сделке."
    }
  },
  {
    "id": "term-768",
    "domain": "Банкинг и расчеты",
    "hanzi": "贸易真实性审核",
    "pinyin": "mào yì zhēn shí xìng shěn hé",
    "ru": "проверка реальности торговой сделки",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认贸易真实性审核的具体安排。",
      "py": "wǒ men xū yào què rèn mào yì zhēn shí xìng shěn hé de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: проверка реальности торговой сделки."
    }
  },
  {
    "id": "term-769",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券发行",
    "pinyin": "zhài quàn fā xíng",
    "ru": "выпуск облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券发行。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn fā xíng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: выпуск облигаций."
    }
  },
  {
    "id": "term-770",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券定价",
    "pinyin": "zhài quàn dìng jià",
    "ru": "ценообразование облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券定价。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn dìng jià",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: ценообразование облигаций."
    }
  },
  {
    "id": "term-771",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券投资",
    "pinyin": "zhài quàn tóu zī",
    "ru": "инвестиции в облигации",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券投资。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn tóu zī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инвестиции в облигации."
    }
  },
  {
    "id": "term-772",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券组合",
    "pinyin": "zhài quàn zǔ hé",
    "ru": "портфель облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券组合。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn zǔ hé",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: портфель облигаций."
    }
  },
  {
    "id": "term-773",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券收益率",
    "pinyin": "zhài quàn shōu yì lǜ",
    "ru": "доходность облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券收益率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn shōu yì lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: доходность облигаций."
    }
  },
  {
    "id": "term-774",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券市场",
    "pinyin": "zhài quàn shì chǎng",
    "ru": "рынок облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券市场。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn shì chǎng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рынок облигаций."
    }
  },
  {
    "id": "term-775",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券久期",
    "pinyin": "zhài quàn jiǔ qī",
    "ru": "дюрация облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券久期。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn jiǔ qī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: дюрация облигаций."
    }
  },
  {
    "id": "term-776",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券估值",
    "pinyin": "zhài quàn gū zhí",
    "ru": "оценка облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券估值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn gū zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: оценка облигаций."
    }
  },
  {
    "id": "term-777",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券评级",
    "pinyin": "zhài quàn píng jí",
    "ru": "рейтинг облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券评级。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn píng jí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рейтинг облигаций."
    }
  },
  {
    "id": "term-778",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券信用",
    "pinyin": "zhài quàn xìn yòng",
    "ru": "кредитное качество облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券信用。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn xìn yòng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: кредитное качество облигаций."
    }
  },
  {
    "id": "term-779",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券期限",
    "pinyin": "zhài quàn qī xiàn",
    "ru": "срок облигации",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券期限。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn qī xiàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: срок облигации."
    }
  },
  {
    "id": "term-780",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券发行人",
    "pinyin": "zhài quàn fā xíng rén",
    "ru": "эмитент облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券发行人。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn fā xíng rén",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: эмитент облигаций."
    }
  },
  {
    "id": "term-781",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券募集",
    "pinyin": "zhài quàn mù jí",
    "ru": "размещение облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券募集。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn mù jí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: размещение облигаций."
    }
  },
  {
    "id": "term-782",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券簿记",
    "pinyin": "zhài quàn bù jì",
    "ru": "букбилдинг облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券簿记。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn bù jì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: букбилдинг облигаций."
    }
  },
  {
    "id": "term-783",
    "domain": "Инвестиции и рынки",
    "hanzi": "债券承销",
    "pinyin": "zhài quàn chéng xiāo",
    "ru": "андеррайтинг облигаций",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债券承销。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài quàn chéng xiāo",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: андеррайтинг облигаций."
    }
  },
  {
    "id": "term-784",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益率",
    "pinyin": "shōu yì lǜ",
    "ru": "ставка доходности",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: ставка доходности."
    }
  },
  {
    "id": "term-785",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益目标",
    "pinyin": "shōu yì mù biāo",
    "ru": "целевой доход",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益目标。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì mù biāo",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: целевой доход."
    }
  },
  {
    "id": "term-786",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益来源",
    "pinyin": "shōu yì lái yuán",
    "ru": "источник доходности",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益来源。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì lái yuán",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: источник доходности."
    }
  },
  {
    "id": "term-787",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益分配",
    "pinyin": "shōu yì fēn pèi",
    "ru": "распределение дохода",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益分配。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì fēn pèi",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: распределение дохода."
    }
  },
  {
    "id": "term-788",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益测算",
    "pinyin": "shōu yì cè suàn",
    "ru": "расчет доходности",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益测算。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì cè suàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: расчет доходности."
    }
  },
  {
    "id": "term-789",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益波动",
    "pinyin": "shōu yì bō dòng",
    "ru": "волатильность доходности",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益波动。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì bō dòng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: волатильность доходности."
    }
  },
  {
    "id": "term-790",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益表现",
    "pinyin": "shōu yì biǎo xiàn",
    "ru": "показатели доходности",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益表现。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì biǎo xiàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: показатели доходности."
    }
  },
  {
    "id": "term-791",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益增强",
    "pinyin": "shōu yì zēng qiáng",
    "ru": "повышение доходности",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益增强。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì zēng qiáng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: повышение доходности."
    }
  },
  {
    "id": "term-792",
    "domain": "Инвестиции и рынки",
    "hanzi": "收益稳定性",
    "pinyin": "shōu yì wěn dìng xìng",
    "ru": "стабильность доходности",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论收益稳定性。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shōu yì wěn dìng xìng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: стабильность доходности."
    }
  },
  {
    "id": "term-793",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值方法",
    "pinyin": "gū zhí fāng fǎ",
    "ru": "метод оценки",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值方法。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí fāng fǎ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: метод оценки."
    }
  },
  {
    "id": "term-794",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值模型",
    "pinyin": "gū zhí mó xíng",
    "ru": "модель оценки",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值模型。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí mó xíng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: модель оценки."
    }
  },
  {
    "id": "term-795",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值区间",
    "pinyin": "gū zhí qū jiān",
    "ru": "диапазон оценки",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值区间。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí qū jiān",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: диапазон оценки."
    }
  },
  {
    "id": "term-796",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值调整",
    "pinyin": "gū zhí tiáo zhěng",
    "ru": "корректировка оценки",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值调整。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí tiáo zhěng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: корректировка оценки."
    }
  },
  {
    "id": "term-797",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值折价",
    "pinyin": "gū zhí zhé jià",
    "ru": "дисконт к оценке",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值折价。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí zhé jià",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: дисконт к оценке."
    }
  },
  {
    "id": "term-798",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值溢价",
    "pinyin": "gū zhí yì jià",
    "ru": "премия к оценке",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值溢价。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí yì jià",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: премия к оценке."
    }
  },
  {
    "id": "term-799",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值报告",
    "pinyin": "gū zhí bào gào",
    "ru": "отчет об оценке",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值报告。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí bào gào",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: отчет об оценке."
    }
  },
  {
    "id": "term-800",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值假设",
    "pinyin": "gū zhí jiǎ shè",
    "ru": "предпосылка оценки",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值假设。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí jiǎ shè",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: предпосылка оценки."
    }
  },
  {
    "id": "term-801",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值参数",
    "pinyin": "gū zhí cān shù",
    "ru": "параметр оценки",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值参数。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí cān shù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: параметр оценки."
    }
  },
  {
    "id": "term-802",
    "domain": "Инвестиции и рынки",
    "hanzi": "估值结论",
    "pinyin": "gū zhí jié lùn",
    "ru": "итог оценки",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论估值结论。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn gū zhí jié lùn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: итог оценки."
    }
  },
  {
    "id": "term-803",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场波动",
    "pinyin": "shì chǎng bō dòng",
    "ru": "рыночная волатильность",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场波动。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng bō dòng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рыночная волатильность."
    }
  },
  {
    "id": "term-804",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场预期",
    "pinyin": "shì chǎng yù qī",
    "ru": "рыночные ожидания",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场预期。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng yù qī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рыночные ожидания."
    }
  },
  {
    "id": "term-805",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场情绪",
    "pinyin": "shì chǎng qíng xù",
    "ru": "рыночные настроения",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场情绪。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng qíng xù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рыночные настроения."
    }
  },
  {
    "id": "term-806",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场深度",
    "pinyin": "shì chǎng shēn dù",
    "ru": "глубина рынка",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场深度。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng shēn dù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: глубина рынка."
    }
  },
  {
    "id": "term-807",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场流动性",
    "pinyin": "shì chǎng liú dòng xìng",
    "ru": "ликвидность рынка",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场流动性。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng liú dòng xìng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: ликвидность рынка."
    }
  },
  {
    "id": "term-808",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场定价",
    "pinyin": "shì chǎng dìng jià",
    "ru": "рыночное ценообразование",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场定价。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng dìng jià",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рыночное ценообразование."
    }
  },
  {
    "id": "term-809",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场窗口",
    "pinyin": "shì chǎng chuāng kǒu",
    "ru": "рыночное окно",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场窗口。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng chuāng kǒu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рыночное окно."
    }
  },
  {
    "id": "term-810",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场调整",
    "pinyin": "shì chǎng tiáo zhěng",
    "ru": "рыночная коррекция",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场调整。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng tiáo zhěng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рыночная коррекция."
    }
  },
  {
    "id": "term-811",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场风险",
    "pinyin": "shì chǎng fēng xiǎn",
    "ru": "рыночный риск",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场风险。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng fēng xiǎn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рыночный риск."
    }
  },
  {
    "id": "term-812",
    "domain": "Инвестиции и рынки",
    "hanzi": "市场机会",
    "pinyin": "shì chǎng jī huì",
    "ru": "рыночная возможность",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论市场机会。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn shì chǎng jī huì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рыночная возможность."
    }
  },
  {
    "id": "term-813",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行规模",
    "pinyin": "fā xíng guī mó",
    "ru": "объем выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行规模。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng guī mó",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: объем выпуска."
    }
  },
  {
    "id": "term-814",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行利率",
    "pinyin": "fā xíng lì lǜ",
    "ru": "ставка выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行利率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng lì lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: ставка выпуска."
    }
  },
  {
    "id": "term-815",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行窗口",
    "pinyin": "fā xíng chuāng kǒu",
    "ru": "окно для размещения",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行窗口。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng chuāng kǒu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: окно для размещения."
    }
  },
  {
    "id": "term-816",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行方案",
    "pinyin": "fā xíng fāng àn",
    "ru": "структура выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行方案。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng fāng àn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: структура выпуска."
    }
  },
  {
    "id": "term-817",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行条款",
    "pinyin": "fā xíng tiáo kuǎn",
    "ru": "условия выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行条款。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng tiáo kuǎn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: условия выпуска."
    }
  },
  {
    "id": "term-818",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行文件",
    "pinyin": "fā xíng wén jiàn",
    "ru": "документация выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行文件。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng wén jiàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: документация выпуска."
    }
  },
  {
    "id": "term-819",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行注册",
    "pinyin": "fā xíng zhù cè",
    "ru": "регистрация выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行注册。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng zhù cè",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: регистрация выпуска."
    }
  },
  {
    "id": "term-820",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行审批",
    "pinyin": "fā xíng shěn pī",
    "ru": "одобрение выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行审批。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng shěn pī",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: одобрение выпуска."
    }
  },
  {
    "id": "term-821",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行时点",
    "pinyin": "fā xíng shí diǎn",
    "ru": "момент выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行时点。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng shí diǎn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: момент выпуска."
    }
  },
  {
    "id": "term-822",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行节奏",
    "pinyin": "fā xíng jié zòu",
    "ru": "темп выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行节奏。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng jié zòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: темп выпуска."
    }
  },
  {
    "id": "term-823",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级机构",
    "pinyin": "xìn yòng píng jí jī gòu",
    "ru": "рейтинговое агентство",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级机构。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí jī gòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рейтинговое агентство."
    }
  },
  {
    "id": "term-824",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级报告",
    "pinyin": "xìn yòng píng jí bào gào",
    "ru": "рейтинговый отчет",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级报告。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí bào gào",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рейтинговый отчет."
    }
  },
  {
    "id": "term-825",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级方法",
    "pinyin": "xìn yòng píng jí fāng fǎ",
    "ru": "методология рейтинга",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级方法。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí fāng fǎ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: методология рейтинга."
    }
  },
  {
    "id": "term-826",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级展望",
    "pinyin": "xìn yòng píng jí zhǎn wàng",
    "ru": "рейтинговый прогноз",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级展望。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí zhǎn wàng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рейтинговый прогноз."
    }
  },
  {
    "id": "term-827",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级调整",
    "pinyin": "xìn yòng píng jí tiáo zhěng",
    "ru": "рейтинговое действие",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级调整。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí tiáo zhěng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рейтинговое действие."
    }
  },
  {
    "id": "term-828",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级观察名单",
    "pinyin": "xìn yòng píng jí guān chá míng dān",
    "ru": "watch list рейтинга",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级观察名单。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí guān chá míng dān",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: watch list рейтинга."
    }
  },
  {
    "id": "term-829",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级触发因素",
    "pinyin": "xìn yòng píng jí chù fā yīn sù",
    "ru": "триггер рейтинга",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级触发因素。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí chù fā yīn sù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: триггер рейтинга."
    }
  },
  {
    "id": "term-830",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级上调",
    "pinyin": "xìn yòng píng jí shàng diào",
    "ru": "повышение рейтинга",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级上调。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí shàng diào",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: повышение рейтинга."
    }
  },
  {
    "id": "term-831",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级下调",
    "pinyin": "xìn yòng píng jí xià tiáo",
    "ru": "понижение рейтинга",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级下调。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí xià tiáo",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: понижение рейтинга."
    }
  },
  {
    "id": "term-832",
    "domain": "Инвестиции и рынки",
    "hanzi": "信用评级维持",
    "pinyin": "xìn yòng píng jí wéi chí",
    "ru": "подтверждение рейтинга",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论信用评级维持。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn xìn yòng píng jí wéi chí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: подтверждение рейтинга."
    }
  },
  {
    "id": "term-833",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表编制",
    "pinyin": "bào biǎo biān zhì",
    "ru": "подготовка отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表编制。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo biān zhì",
      "ru": "По этому проекту нужно завершить к концу месяца: подготовка отчетности."
    }
  },
  {
    "id": "term-834",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表合并",
    "pinyin": "bào biǎo hé bìng",
    "ru": "консолидация отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表合并。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo hé bìng",
      "ru": "По этому проекту нужно завершить к концу месяца: консолидация отчетности."
    }
  },
  {
    "id": "term-835",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表披露",
    "pinyin": "bào biǎo pī lù",
    "ru": "раскрытие отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表披露。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo pī lù",
      "ru": "По этому проекту нужно завершить к концу месяца: раскрытие отчетности."
    }
  },
  {
    "id": "term-836",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表附注",
    "pinyin": "bào biǎo fù zhù",
    "ru": "примечания к отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表附注。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo fù zhù",
      "ru": "По этому проекту нужно завершить к концу месяца: примечания к отчетности."
    }
  },
  {
    "id": "term-837",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表口径",
    "pinyin": "bào biǎo kǒu jìng",
    "ru": "подход отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表口径。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo kǒu jìng",
      "ru": "По этому проекту нужно завершить к концу месяца: подход отчетности."
    }
  },
  {
    "id": "term-838",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表调整",
    "pinyin": "bào biǎo tiáo zhěng",
    "ru": "корректировка отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表调整。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo tiáo zhěng",
      "ru": "По этому проекту нужно завершить к концу месяца: корректировка отчетности."
    }
  },
  {
    "id": "term-839",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表审核",
    "pinyin": "bào biǎo shěn hé",
    "ru": "проверка отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表审核。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo shěn hé",
      "ru": "По этому проекту нужно завершить к концу месяца: проверка отчетности."
    }
  },
  {
    "id": "term-840",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表分析",
    "pinyin": "bào biǎo fēn xī",
    "ru": "анализ отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表分析。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo fēn xī",
      "ru": "По этому проекту нужно завершить к концу месяца: анализ отчетности."
    }
  },
  {
    "id": "term-841",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表模板",
    "pinyin": "bào biǎo mú bǎn",
    "ru": "шаблон отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表模板。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo mú bǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: шаблон отчетности."
    }
  },
  {
    "id": "term-842",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "报表质量",
    "pinyin": "bào biǎo zhì liàng",
    "ru": "качество отчетности",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成报表质量。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng bào biǎo zhì liàng",
      "ru": "По этому проекту нужно завершить к концу месяца: качество отчетности."
    }
  },
  {
    "id": "term-843",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流预测",
    "pinyin": "xiàn jīn liú yù cè",
    "ru": "прогноз денежного потока",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流预测。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú yù cè",
      "ru": "По этому проекту нужно завершить к концу месяца: прогноз денежного потока."
    }
  },
  {
    "id": "term-844",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流管理",
    "pinyin": "xiàn jīn liú guǎn lǐ",
    "ru": "управление денежным потоком",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流管理。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú guǎn lǐ",
      "ru": "По этому проекту нужно завершить к концу месяца: управление денежным потоком."
    }
  },
  {
    "id": "term-845",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流覆盖",
    "pinyin": "xiàn jīn liú fù gài",
    "ru": "покрытие денежным потоком",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流覆盖。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú fù gài",
      "ru": "По этому проекту нужно завершить к концу месяца: покрытие денежным потоком."
    }
  },
  {
    "id": "term-846",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流缺口",
    "pinyin": "xiàn jīn liú quē kǒu",
    "ru": "разрыв денежного потока",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流缺口。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú quē kǒu",
      "ru": "По этому проекту нужно завершить к концу месяца: разрыв денежного потока."
    }
  },
  {
    "id": "term-847",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流稳定性",
    "pinyin": "xiàn jīn liú wěn dìng xìng",
    "ru": "стабильность денежного потока",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流稳定性。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú wěn dìng xìng",
      "ru": "По этому проекту нужно завершить к концу месяца: стабильность денежного потока."
    }
  },
  {
    "id": "term-848",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流测算",
    "pinyin": "xiàn jīn liú cè suàn",
    "ru": "расчет денежного потока",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流测算。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú cè suàn",
      "ru": "По этому проекту нужно завершить к концу месяца: расчет денежного потока."
    }
  },
  {
    "id": "term-849",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流监控",
    "pinyin": "xiàn jīn liú jiān kòng",
    "ru": "мониторинг денежного потока",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流监控。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú jiān kòng",
      "ru": "По этому проекту нужно завершить к концу месяца: мониторинг денежного потока."
    }
  },
  {
    "id": "term-850",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流安排",
    "pinyin": "xiàn jīn liú ān pái",
    "ru": "структурирование cash flow",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流安排。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú ān pái",
      "ru": "По этому проекту нужно завершить к концу месяца: структурирование cash flow."
    }
  },
  {
    "id": "term-851",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流回正",
    "pinyin": "xiàn jīn liú huí zhèng",
    "ru": "возврат cash flow в плюс",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流回正。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú huí zhèng",
      "ru": "По этому проекту нужно завершить к концу месяца: возврат cash flow в плюс."
    }
  },
  {
    "id": "term-852",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "现金流压力测试",
    "pinyin": "xiàn jīn liú yā lì cè shì",
    "ru": "стресс-тест cash flow",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成现金流压力测试。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng xiàn jīn liú yā lì cè shì",
      "ru": "По этому проекту нужно завершить к концу месяца: стресс-тест cash flow."
    }
  },
  {
    "id": "term-853",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收账龄",
    "pinyin": "yīng shōu zhàng líng",
    "ru": "возраст дебиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收账龄。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu zhàng líng",
      "ru": "По этому проекту нужно завершить к концу месяца: возраст дебиторки."
    }
  },
  {
    "id": "term-854",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收回款",
    "pinyin": "yīng shōu huí kuǎn",
    "ru": "поступление дебиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收回款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu huí kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: поступление дебиторки."
    }
  },
  {
    "id": "term-855",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收催收",
    "pinyin": "yīng shōu cuī shōu",
    "ru": "взыскание дебиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收催收。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu cuī shōu",
      "ru": "По этому проекту нужно завершить к концу месяца: взыскание дебиторки."
    }
  },
  {
    "id": "term-856",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收周转",
    "pinyin": "yīng shōu zhōu zhuǎn",
    "ru": "оборачиваемость дебиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收周转。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu zhōu zhuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: оборачиваемость дебиторки."
    }
  },
  {
    "id": "term-857",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收管理",
    "pinyin": "yīng shōu guǎn lǐ",
    "ru": "управление дебиторкой",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收管理。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu guǎn lǐ",
      "ru": "По этому проекту нужно завершить к концу месяца: управление дебиторкой."
    }
  },
  {
    "id": "term-858",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收确认",
    "pinyin": "yīng shōu què rèn",
    "ru": "признание дебиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收确认。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu què rèn",
      "ru": "По этому проекту нужно завершить к концу месяца: признание дебиторки."
    }
  },
  {
    "id": "term-859",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收核销",
    "pinyin": "yīng shōu hé xiāo",
    "ru": "списание дебиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收核销。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu hé xiāo",
      "ru": "По этому проекту нужно завершить к концу месяца: списание дебиторки."
    }
  },
  {
    "id": "term-860",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收减值",
    "pinyin": "yīng shōu jiǎn zhí",
    "ru": "обесценение дебиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收减值。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu jiǎn zhí",
      "ru": "По этому проекту нужно завершить к концу месяца: обесценение дебиторки."
    }
  },
  {
    "id": "term-861",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收余额",
    "pinyin": "yīng shōu yú é",
    "ru": "остаток дебиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收余额。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu yú é",
      "ru": "По этому проекту нужно завершить к концу месяца: остаток дебиторки."
    }
  },
  {
    "id": "term-862",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应收对账",
    "pinyin": "yīng shōu duì zhàng",
    "ru": "сверка дебиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应收对账。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yīng shōu duì zhàng",
      "ru": "По этому проекту нужно завершить к концу месяца: сверка дебиторки."
    }
  },
  {
    "id": "term-863",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付管理",
    "pinyin": "yìng fù guǎn lǐ",
    "ru": "управление кредиторкой",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付管理。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù guǎn lǐ",
      "ru": "По этому проекту нужно завершить к концу месяца: управление кредиторкой."
    }
  },
  {
    "id": "term-864",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付付款",
    "pinyin": "yìng fù fù kuǎn",
    "ru": "оплата кредиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付付款。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù fù kuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: оплата кредиторки."
    }
  },
  {
    "id": "term-865",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付账期",
    "pinyin": "yìng fù zhàng qī",
    "ru": "срок оплаты кредиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付账期。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù zhàng qī",
      "ru": "По этому проекту нужно завершить к концу месяца: срок оплаты кредиторки."
    }
  },
  {
    "id": "term-866",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付余额",
    "pinyin": "yìng fù yú é",
    "ru": "остаток кредиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付余额。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù yú é",
      "ru": "По этому проекту нужно завершить к концу месяца: остаток кредиторки."
    }
  },
  {
    "id": "term-867",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付确认",
    "pinyin": "yìng fù què rèn",
    "ru": "признание кредиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付确认。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù què rèn",
      "ru": "По этому проекту нужно завершить к концу месяца: признание кредиторки."
    }
  },
  {
    "id": "term-868",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付对账",
    "pinyin": "yìng fù duì zhàng",
    "ru": "сверка кредиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付对账。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù duì zhàng",
      "ru": "По этому проекту нужно завершить к концу месяца: сверка кредиторки."
    }
  },
  {
    "id": "term-869",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付周转",
    "pinyin": "yìng fù zhōu zhuǎn",
    "ru": "оборачиваемость кредиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付周转。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù zhōu zhuǎn",
      "ru": "По этому проекту нужно завершить к концу месяца: оборачиваемость кредиторки."
    }
  },
  {
    "id": "term-870",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付计划",
    "pinyin": "yìng fù jì huà",
    "ru": "план оплаты кредиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付计划。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù jì huà",
      "ru": "По этому проекту нужно завершить к концу месяца: план оплаты кредиторки."
    }
  },
  {
    "id": "term-871",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "应付控制",
    "pinyin": "yìng fù kòng zhì",
    "ru": "контроль кредиторки",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成应付控制。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yìng fù kòng zhì",
      "ru": "По этому проекту нужно завершить к концу месяца: контроль кредиторки."
    }
  },
  {
    "id": "term-872",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算管理",
    "pinyin": "yù suàn guǎn lǐ",
    "ru": "управление бюджетом",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算管理。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn guǎn lǐ",
      "ru": "По этому проекту нужно завершить к концу месяца: управление бюджетом."
    }
  },
  {
    "id": "term-873",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算编制",
    "pinyin": "yù suàn biān zhì",
    "ru": "составление бюджета",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算编制。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn biān zhì",
      "ru": "По этому проекту нужно завершить к концу месяца: составление бюджета."
    }
  },
  {
    "id": "term-874",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算调整",
    "pinyin": "yù suàn tiáo zhěng",
    "ru": "корректировка бюджета",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算调整。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn tiáo zhěng",
      "ru": "По этому проекту нужно завершить к концу месяца: корректировка бюджета."
    }
  },
  {
    "id": "term-875",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算控制",
    "pinyin": "yù suàn kòng zhì",
    "ru": "контроль бюджета",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算控制。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn kòng zhì",
      "ru": "По этому проекту нужно завершить к концу месяца: контроль бюджета."
    }
  },
  {
    "id": "term-876",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算差异",
    "pinyin": "yù suàn chā yì",
    "ru": "отклонение бюджета",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算差异。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn chā yì",
      "ru": "По этому проекту нужно завершить к концу месяца: отклонение бюджета."
    }
  },
  {
    "id": "term-877",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算滚动",
    "pinyin": "yù suàn gǔn dòng",
    "ru": "rolling budget",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算滚动。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn gǔn dòng",
      "ru": "По этому проекту нужно завершить к концу месяца: rolling budget."
    }
  },
  {
    "id": "term-878",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算申请",
    "pinyin": "yù suàn shēn qǐng",
    "ru": "бюджетная заявка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算申请。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn shēn qǐng",
      "ru": "По этому проекту нужно завершить к концу месяца: бюджетная заявка."
    }
  },
  {
    "id": "term-879",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算审批",
    "pinyin": "yù suàn shěn pī",
    "ru": "утверждение бюджета",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算审批。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn shěn pī",
      "ru": "По этому проекту нужно завершить к концу месяца: утверждение бюджета."
    }
  },
  {
    "id": "term-880",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预算下达",
    "pinyin": "yù suàn xià dá",
    "ru": "доведение бюджета",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预算下达。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù suàn xià dá",
      "ru": "По этому проекту нужно завершить к концу месяца: доведение бюджета."
    }
  },
  {
    "id": "term-881",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱系统",
    "pinyin": "fǎn xǐ qián xì tǒng",
    "ru": "AML-система",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱系统。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián xì tǒng",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-система."
    }
  },
  {
    "id": "term-882",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱监测",
    "pinyin": "fǎn xǐ qián jiān cè",
    "ru": "AML-мониторинг",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱监测。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián jiān cè",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-мониторинг."
    }
  },
  {
    "id": "term-883",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱模型",
    "pinyin": "fǎn xǐ qián mó xíng",
    "ru": "AML-модель",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱模型。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián mó xíng",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-модель."
    }
  },
  {
    "id": "term-884",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱规则",
    "pinyin": "fǎn xǐ qián guī zé",
    "ru": "AML-правило",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱规则。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián guī zé",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-правило."
    }
  },
  {
    "id": "term-885",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱培训",
    "pinyin": "fǎn xǐ qián péi xùn",
    "ru": "AML-обучение",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱培训。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián péi xùn",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-обучение."
    }
  },
  {
    "id": "term-886",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱报告",
    "pinyin": "fǎn xǐ qián bào gào",
    "ru": "AML-отчет",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱报告。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián bào gào",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-отчет."
    }
  },
  {
    "id": "term-887",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱检查",
    "pinyin": "fǎn xǐ qián jiǎn chá",
    "ru": "AML-проверка",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱检查。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián jiǎn chá",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-проверка."
    }
  },
  {
    "id": "term-888",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱整改",
    "pinyin": "fǎn xǐ qián zhěng gǎi",
    "ru": "AML-ремедиация",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱整改。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián zhěng gǎi",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-ремедиация."
    }
  },
  {
    "id": "term-889",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱审计",
    "pinyin": "fǎn xǐ qián shěn jì",
    "ru": "AML-аудит",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱审计。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián shěn jì",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-аудит."
    }
  },
  {
    "id": "term-890",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "反洗钱名单",
    "pinyin": "fǎn xǐ qián míng dān",
    "ru": "AML-список",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核反洗钱名单。",
      "py": "hé guī tuán duì zhèng zài fù hé fǎn xǐ qián míng dān",
      "ru": "Команда комплаенса сейчас перепроверяет: AML-список."
    }
  },
  {
    "id": "term-891",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险识别",
    "pinyin": "fēng xiǎn shí bié",
    "ru": "идентификация риска",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险识别。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn shí bié",
      "ru": "Команда комплаенса сейчас перепроверяет: идентификация риска."
    }
  },
  {
    "id": "term-892",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险评估",
    "pinyin": "fēng xiǎn píng gū",
    "ru": "оценка риска",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险评估。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn píng gū",
      "ru": "Команда комплаенса сейчас перепроверяет: оценка риска."
    }
  },
  {
    "id": "term-893",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险监测",
    "pinyin": "fēng xiǎn jiān cè",
    "ru": "мониторинг риска",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险监测。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn jiān cè",
      "ru": "Команда комплаенса сейчас перепроверяет: мониторинг риска."
    }
  },
  {
    "id": "term-894",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险缓释",
    "pinyin": "fēng xiǎn huǎn shì",
    "ru": "снижение риска",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险缓释。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn huǎn shì",
      "ru": "Команда комплаенса сейчас перепроверяет: снижение риска."
    }
  },
  {
    "id": "term-895",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险控制",
    "pinyin": "fēng xiǎn kòng zhì",
    "ru": "контроль риска",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险控制。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn kòng zhì",
      "ru": "Команда комплаенса сейчас перепроверяет: контроль риска."
    }
  },
  {
    "id": "term-896",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险暴露",
    "pinyin": "fēng xiǎn bào lù",
    "ru": "risk exposure",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险暴露。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn bào lù",
      "ru": "Команда комплаенса сейчас перепроверяет: risk exposure."
    }
  },
  {
    "id": "term-897",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险偏好",
    "pinyin": "fēng xiǎn piān hǎo",
    "ru": "risk appetite",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险偏好。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn piān hǎo",
      "ru": "Команда комплаенса сейчас перепроверяет: risk appetite."
    }
  },
  {
    "id": "term-898",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险治理",
    "pinyin": "fēng xiǎn zhì lǐ",
    "ru": "управление риском",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险治理。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn zhì lǐ",
      "ru": "Команда комплаенса сейчас перепроверяет: управление риском."
    }
  },
  {
    "id": "term-899",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "风险处置",
    "pinyin": "fēng xiǎn chǔ zhì",
    "ru": "урегулирование риска",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核风险处置。",
      "py": "hé guī tuán duì zhèng zài fù hé fēng xiǎn chǔ zhì",
      "ru": "Команда комплаенса сейчас перепроверяет: урегулирование риска."
    }
  },
  {
    "id": "term-900",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型开发",
    "pinyin": "mó xíng kāi fā",
    "ru": "разработка модели",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型开发。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng kāi fā",
      "ru": "Команда комплаенса сейчас перепроверяет: разработка модели."
    }
  },
  {
    "id": "term-901",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型训练",
    "pinyin": "mó xíng xùn liàn",
    "ru": "обучение модели",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型训练。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng xùn liàn",
      "ru": "Команда комплаенса сейчас перепроверяет: обучение модели."
    }
  },
  {
    "id": "term-902",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型监控",
    "pinyin": "mó xíng jiān kòng",
    "ru": "мониторинг модели",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型监控。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng jiān kòng",
      "ru": "Команда комплаенса сейчас перепроверяет: мониторинг модели."
    }
  },
  {
    "id": "term-903",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型参数",
    "pinyin": "mó xíng cān shù",
    "ru": "параметры модели",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型参数。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng cān shù",
      "ru": "Команда комплаенса сейчас перепроверяет: параметры модели."
    }
  },
  {
    "id": "term-904",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型偏差",
    "pinyin": "mó xíng piān chā",
    "ru": "смещение модели",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型偏差。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng piān chā",
      "ru": "Команда комплаенса сейчас перепроверяет: смещение модели."
    }
  },
  {
    "id": "term-905",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型稳定性",
    "pinyin": "mó xíng wěn dìng xìng",
    "ru": "стабильность модели",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型稳定性。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng wěn dìng xìng",
      "ru": "Команда комплаенса сейчас перепроверяет: стабильность модели."
    }
  },
  {
    "id": "term-906",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型解释性",
    "pinyin": "mó xíng jiě shì xìng",
    "ru": "интерпретируемость модели",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型解释性。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng jiě shì xìng",
      "ru": "Команда комплаенса сейчас перепроверяет: интерпретируемость модели."
    }
  },
  {
    "id": "term-907",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型风险",
    "pinyin": "mó xíng fēng xiǎn",
    "ru": "model risk",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型风险。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng fēng xiǎn",
      "ru": "Команда комплаенса сейчас перепроверяет: model risk."
    }
  },
  {
    "id": "term-908",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "模型治理",
    "pinyin": "mó xíng zhì lǐ",
    "ru": "управление моделью",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核模型治理。",
      "py": "hé guī tuán duì zhèng zài fù hé mó xíng zhì lǐ",
      "ru": "Команда комплаенса сейчас перепроверяет: управление моделью."
    }
  },
  {
    "id": "term-909",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议条款",
    "pinyin": "xié yì tiáo kuǎn",
    "ru": "условия соглашения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议条款纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì tiáo kuǎn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: условия соглашения."
    }
  },
  {
    "id": "term-910",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议文本",
    "pinyin": "xié yì wén běn",
    "ru": "текст соглашения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议文本纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì wén běn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: текст соглашения."
    }
  },
  {
    "id": "term-911",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议谈判",
    "pinyin": "xié yì tán pàn",
    "ru": "переговоры по соглашению",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议谈判纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì tán pàn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: переговоры по соглашению."
    }
  },
  {
    "id": "term-912",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议签署",
    "pinyin": "xié yì qiān shǔ",
    "ru": "подписание соглашения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议签署纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì qiān shǔ nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: подписание соглашения."
    }
  },
  {
    "id": "term-913",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议生效",
    "pinyin": "xié yì shēng xiào",
    "ru": "вступление соглашения в силу",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议生效纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì shēng xiào nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: вступление соглашения в силу."
    }
  },
  {
    "id": "term-914",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议修订",
    "pinyin": "xié yì xiū dìng",
    "ru": "изменение соглашения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议修订纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì xiū dìng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: изменение соглашения."
    }
  },
  {
    "id": "term-915",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议附件",
    "pinyin": "xié yì fù jiàn",
    "ru": "приложение к соглашению",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议附件纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì fù jiàn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: приложение к соглашению."
    }
  },
  {
    "id": "term-916",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议解释",
    "pinyin": "xié yì jiě shì",
    "ru": "толкование соглашения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议解释纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì jiě shì nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: толкование соглашения."
    }
  },
  {
    "id": "term-917",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议执行",
    "pinyin": "xié yì zhí xíng",
    "ru": "исполнение соглашения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议执行纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì zhí xíng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: исполнение соглашения."
    }
  },
  {
    "id": "term-918",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "协议终止",
    "pinyin": "xié yì zhōng zhǐ",
    "ru": "прекращение соглашения",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把协议终止纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ xié yì zhōng zhǐ nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: прекращение соглашения."
    }
  },
  {
    "id": "term-919",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展战略",
    "pinyin": "fā zhǎn zhàn lüè",
    "ru": "стратегия развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展战略纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn zhàn lüè nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: стратегия развития."
    }
  },
  {
    "id": "term-920",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展规划",
    "pinyin": "fā zhǎn guī huà",
    "ru": "план развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展规划纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn guī huà nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: план развития."
    }
  },
  {
    "id": "term-921",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展目标",
    "pinyin": "fā zhǎn mù biāo",
    "ru": "цель развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展目标纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn mù biāo nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: цель развития."
    }
  },
  {
    "id": "term-922",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展议程",
    "pinyin": "fā zhǎn yì chéng",
    "ru": "повестка развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展议程纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn yì chéng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: повестка развития."
    }
  },
  {
    "id": "term-923",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展合作",
    "pinyin": "fā zhǎn hé zuò",
    "ru": "сотрудничество в целях развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展合作纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn hé zuò nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: сотрудничество в целях развития."
    }
  },
  {
    "id": "term-924",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展伙伴关系",
    "pinyin": "fā zhǎn huǒ bàn guān xì",
    "ru": "партнерство ради развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展伙伴关系纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn huǒ bàn guān xì nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: партнерство ради развития."
    }
  },
  {
    "id": "term-925",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展路径",
    "pinyin": "fā zhǎn lù jìng",
    "ru": "траектория развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展路径纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn lù jìng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: траектория развития."
    }
  },
  {
    "id": "term-926",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展优先事项",
    "pinyin": "fā zhǎn yōu xiān shì xiàng",
    "ru": "приоритет развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展优先事项纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn yōu xiān shì xiàng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: приоритет развития."
    }
  },
  {
    "id": "term-927",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "发展成果",
    "pinyin": "fā zhǎn chéng guǒ",
    "ru": "результат развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把发展成果纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ fā zhǎn chéng guǒ nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: результат развития."
    }
  },
  {
    "id": "term-928",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续融资",
    "pinyin": "kě chí xù róng zī",
    "ru": "устойчивое финансирование",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: устойчивое финансирование."
    }
  },
  {
    "id": "term-929",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续投资",
    "pinyin": "kě chí xù tóu zī",
    "ru": "устойчивые инвестиции",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续投资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù tóu zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: устойчивые инвестиции."
    }
  },
  {
    "id": "term-930",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续发展",
    "pinyin": "kě chí xù fā zhǎn",
    "ru": "устойчивое развитие",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续发展纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù fā zhǎn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: устойчивое развитие."
    }
  },
  {
    "id": "term-931",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续项目",
    "pinyin": "kě chí xù xiàng mù",
    "ru": "устойчивый проект",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续项目纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù xiàng mù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: устойчивый проект."
    }
  },
  {
    "id": "term-932",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续采购",
    "pinyin": "kě chí xù cǎi gòu",
    "ru": "устойчивые закупки",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续采购纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù cǎi gòu nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: устойчивые закупки."
    }
  },
  {
    "id": "term-933",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续债券",
    "pinyin": "kě chí xù zhài quàn",
    "ru": "облигации устойчивого развития",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续债券纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù zhài quàn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: облигации устойчивого развития."
    }
  },
  {
    "id": "term-934",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续标准",
    "pinyin": "kě chí xù biāo zhǔn",
    "ru": "стандарт устойчивости",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续标准纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù biāo zhǔn nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: стандарт устойчивости."
    }
  },
  {
    "id": "term-935",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续披露",
    "pinyin": "kě chí xù pī lù",
    "ru": "раскрытие по устойчивости",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续披露纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù pī lù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: раскрытие по устойчивости."
    }
  },
  {
    "id": "term-936",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "可持续指标",
    "pinyin": "kě chí xù zhǐ biāo",
    "ru": "показатель устойчивости",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把可持续指标纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ kě chí xù zhǐ biāo nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: показатель устойчивости."
    }
  },
  {
    "id": "term-937",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合工作组",
    "pinyin": "lián hé gōng zuò zǔ",
    "ru": "совместная рабочая группа",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合工作组纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé gōng zuò zǔ nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместная рабочая группа."
    }
  },
  {
    "id": "term-938",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合采购",
    "pinyin": "lián hé cǎi gòu",
    "ru": "совместные закупки",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合采购纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé cǎi gòu nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместные закупки."
    }
  },
  {
    "id": "term-939",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合评估",
    "pinyin": "lián hé píng gū",
    "ru": "совместная оценка",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合评估纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé píng gū nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместная оценка."
    }
  },
  {
    "id": "term-940",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合任务书",
    "pinyin": "lián hé rèn wù shū",
    "ru": "совместное техническое задание",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合任务书纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé rèn wù shū nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместное техническое задание."
    }
  },
  {
    "id": "term-941",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合机制",
    "pinyin": "lián hé jī zhì",
    "ru": "совместный механизм",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合机制纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé jī zhì nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместный механизм."
    }
  },
  {
    "id": "term-942",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合项目",
    "pinyin": "lián hé xiàng mù",
    "ru": "совместный проект",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合项目纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé xiàng mù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместный проект."
    }
  },
  {
    "id": "term-943",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合倡议",
    "pinyin": "lián hé chàng yì",
    "ru": "совместная инициатива",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合倡议纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé chàng yì nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместная инициатива."
    }
  },
  {
    "id": "term-944",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "联合报告",
    "pinyin": "lián hé bào gào",
    "ru": "совместный отчет",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把联合报告纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ lián hé bào gào nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: совместный отчет."
    }
  },
  {
    "id": "term-945",
    "domain": "Инвестиции и рынки",
    "hanzi": "套期保值",
    "pinyin": "tào qī bǎo zhí",
    "ru": "хеджирование",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论套期保值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tào qī bǎo zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: хеджирование."
    }
  },
  {
    "id": "term-946",
    "domain": "Инвестиции и рынки",
    "hanzi": "套期工具",
    "pinyin": "tào qī gōng jù",
    "ru": "инструмент хеджирования",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论套期工具。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tào qī gōng jù",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: инструмент хеджирования."
    }
  },
  {
    "id": "term-947",
    "domain": "Инвестиции и рынки",
    "hanzi": "套期安排",
    "pinyin": "tào qī ān pái",
    "ru": "хеджирующая структура",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论套期安排。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tào qī ān pái",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: хеджирующая структура."
    }
  },
  {
    "id": "term-948",
    "domain": "Инвестиции и рынки",
    "hanzi": "套期策略",
    "pinyin": "tào qī cè lüè",
    "ru": "стратегия хеджирования",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论套期策略。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tào qī cè lüè",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: стратегия хеджирования."
    }
  },
  {
    "id": "term-949",
    "domain": "Инвестиции и рынки",
    "hanzi": "套期成本",
    "pinyin": "tào qī chéng běn",
    "ru": "стоимость хеджирования",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论套期成本。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tào qī chéng běn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: стоимость хеджирования."
    }
  },
  {
    "id": "term-950",
    "domain": "Инвестиции и рынки",
    "hanzi": "套期比率",
    "pinyin": "tào qī bǐ lǜ",
    "ru": "коэффициент хеджирования",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论套期比率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tào qī bǐ lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: коэффициент хеджирования."
    }
  },
  {
    "id": "term-951",
    "domain": "Инвестиции и рынки",
    "hanzi": "套期期限",
    "pinyin": "tào qī qī xiàn",
    "ru": "срок хеджа",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论套期期限。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tào qī qī xiàn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: срок хеджа."
    }
  },
  {
    "id": "term-952",
    "domain": "Инвестиции и рынки",
    "hanzi": "套期会计",
    "pinyin": "tào qī kuài jì",
    "ru": "учет хеджирования",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论套期会计。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn tào qī kuài jì",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: учет хеджирования."
    }
  },
  {
    "id": "term-953",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "内部审计",
    "pinyin": "nèi bù shěn jì",
    "ru": "внутренний аудит",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成内部审计。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng nèi bù shěn jì",
      "ru": "По этому проекту нужно завершить к концу месяца: внутренний аудит."
    }
  },
  {
    "id": "term-954",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "内部审批",
    "pinyin": "nèi bù shěn pī",
    "ru": "внутреннее согласование",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成内部审批。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng nèi bù shěn pī",
      "ru": "По этому проекту нужно завершить к концу месяца: внутреннее согласование."
    }
  },
  {
    "id": "term-955",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "内部授权",
    "pinyin": "nèi bù shòu quán",
    "ru": "внутреннее полномочие",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成内部授权。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng nèi bù shòu quán",
      "ru": "По этому проекту нужно завершить к концу месяца: внутреннее полномочие."
    }
  },
  {
    "id": "term-956",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "内部流程",
    "pinyin": "nèi bù liú chéng",
    "ru": "внутренний процесс",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成内部流程。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng nèi bù liú chéng",
      "ru": "По этому проекту нужно завершить к концу месяца: внутренний процесс."
    }
  },
  {
    "id": "term-957",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "内部制度",
    "pinyin": "nèi bù zhì dù",
    "ru": "внутренний регламент",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成内部制度。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng nèi bù zhì dù",
      "ru": "По этому проекту нужно завершить к концу месяца: внутренний регламент."
    }
  },
  {
    "id": "term-958",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "内部复核",
    "pinyin": "nèi bù fù hé",
    "ru": "внутренняя перепроверка",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成内部复核。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng nèi bù fù hé",
      "ru": "По этому проекту нужно завершить к концу месяца: внутренняя перепроверка."
    }
  },
  {
    "id": "term-959",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "内部报告",
    "pinyin": "nèi bù bào gào",
    "ru": "внутренний отчет",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成内部报告。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng nèi bù bào gào",
      "ru": "По этому проекту нужно завершить к концу месяца: внутренний отчет."
    }
  },
  {
    "id": "term-960",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "系统对接",
    "pinyin": "xì tǒng duì jiē",
    "ru": "интеграция систем",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核系统对接。",
      "py": "hé guī tuán duì zhèng zài fù hé xì tǒng duì jiē",
      "ru": "Команда комплаенса сейчас перепроверяет: интеграция систем."
    }
  },
  {
    "id": "term-961",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "系统切换",
    "pinyin": "xì tǒng qiè huàn",
    "ru": "переключение системы",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核系统切换。",
      "py": "hé guī tuán duì zhèng zài fù hé xì tǒng qiè huàn",
      "ru": "Команда комплаенса сейчас перепроверяет: переключение системы."
    }
  },
  {
    "id": "term-962",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "系统升级",
    "pinyin": "xì tǒng shēng jí",
    "ru": "обновление системы",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核系统升级。",
      "py": "hé guī tuán duì zhèng zài fù hé xì tǒng shēng jí",
      "ru": "Команда комплаенса сейчас перепроверяет: обновление системы."
    }
  },
  {
    "id": "term-963",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "系统参数",
    "pinyin": "xì tǒng cān shù",
    "ru": "системный параметр",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核系统参数。",
      "py": "hé guī tuán duì zhèng zài fù hé xì tǒng cān shù",
      "ru": "Команда комплаенса сейчас перепроверяет: системный параметр."
    }
  },
  {
    "id": "term-964",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "系统权限",
    "pinyin": "xì tǒng quán xiàn",
    "ru": "системный доступ",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核系统权限。",
      "py": "hé guī tuán duì zhèng zài fù hé xì tǒng quán xiàn",
      "ru": "Команда комплаенса сейчас перепроверяет: системный доступ."
    }
  },
  {
    "id": "term-965",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "系统日志",
    "pinyin": "xì tǒng rì zhì",
    "ru": "системный журнал",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核系统日志。",
      "py": "hé guī tuán duì zhèng zài fù hé xì tǒng rì zhì",
      "ru": "Команда комплаенса сейчас перепроверяет: системный журнал."
    }
  },
  {
    "id": "term-966",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "系统监控",
    "pinyin": "xì tǒng jiān kòng",
    "ru": "системный мониторинг",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核系统监控。",
      "py": "hé guī tuán duì zhèng zài fù hé xì tǒng jiān kòng",
      "ru": "Команда комплаенса сейчас перепроверяет: системный мониторинг."
    }
  },
  {
    "id": "term-967",
    "domain": "Цифровые финансы и комплаенс",
    "hanzi": "系统可用性",
    "pinyin": "xì tǒng kě yòng xìng",
    "ru": "доступность системы",
    "note": "Это термин из digital finance, AML, sanctions, KYC, data governance, regtech и control functions.",
    "example": {
      "zh": "合规团队正在复核系统可用性。",
      "py": "hé guī tuán duì zhèng zài fù hé xì tǒng kě yòng xìng",
      "ru": "Команда комплаенса сейчас перепроверяет: доступность системы."
    }
  },
  {
    "id": "term-968",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "成员国协调",
    "pinyin": "chéng yuán guó xié tiáo",
    "ru": "координация стран-участниц",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把成员国协调纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ chéng yuán guó xié tiáo nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: координация стран-участниц."
    }
  },
  {
    "id": "term-969",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "成员国项目",
    "pinyin": "chéng yuán guó xiàng mù",
    "ru": "проект страны-участницы",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把成员国项目纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ chéng yuán guó xiàng mù nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: проект страны-участницы."
    }
  },
  {
    "id": "term-970",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "成员国需求",
    "pinyin": "chéng yuán guó xū qiú",
    "ru": "потребность страны-участницы",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把成员国需求纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ chéng yuán guó xū qiú nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: потребность страны-участницы."
    }
  },
  {
    "id": "term-971",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "成员国优先事项",
    "pinyin": "chéng yuán guó yōu xiān shì xiàng",
    "ru": "приоритет страны-участницы",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把成员国优先事项纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ chéng yuán guó yōu xiān shì xiàng nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: приоритет страны-участницы."
    }
  },
  {
    "id": "term-972",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "成员国融资",
    "pinyin": "chéng yuán guó róng zī",
    "ru": "финансирование страны-участницы",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把成员国融资纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ chéng yuán guó róng zī nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: финансирование страны-участницы."
    }
  },
  {
    "id": "term-973",
    "domain": "Дипломатия и международные финансы",
    "hanzi": "成员国代表",
    "pinyin": "chéng yuán guó dài biǎo",
    "ru": "представитель страны-участницы",
    "note": "Это термин для международных переговоров, межгосударственных финансовых проектов, procurement, policy dialogue и development finance.",
    "example": {
      "zh": "双方同意把成员国代表纳入下一轮会谈。",
      "py": "shuāng fāng tóng yì bǎ chéng yuán guó dài biǎo nà rù xià yī lún huì tán",
      "ru": "Стороны согласились включить в следующий раунд переговоров: представитель страны-участницы."
    }
  },
  {
    "id": "term-974",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付清算",
    "pinyin": "zhī fù qīng suàn",
    "ru": "платежный клиринг",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付清算的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù qīng suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: платежный клиринг."
    }
  },
  {
    "id": "term-975",
    "domain": "Банкинг и расчеты",
    "hanzi": "支付机构",
    "pinyin": "zhī fù jī gòu",
    "ru": "платежная организация",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认支付机构的具体安排。",
      "py": "wǒ men xū yào què rèn zhī fù jī gòu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: платежная организация."
    }
  },
  {
    "id": "term-976",
    "domain": "Банкинг и расчеты",
    "hanzi": "收单机构",
    "pinyin": "shōu dān jī gòu",
    "ru": "эквайринговая организация",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认收单机构的具体安排。",
      "py": "wǒ men xū yào què rèn shōu dān jī gòu de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: эквайринговая организация."
    }
  },
  {
    "id": "term-977",
    "domain": "Банкинг и расчеты",
    "hanzi": "备付金账户",
    "pinyin": "bèi fù jīn zhàng hù",
    "ru": "счет резервных средств",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认备付金账户的具体安排。",
      "py": "wǒ men xū yào què rèn bèi fù jīn zhàng hù de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: счет резервных средств."
    }
  },
  {
    "id": "term-978",
    "domain": "Банкинг и расчеты",
    "hanzi": "头寸调拨",
    "pinyin": "tóu cùn diào bō",
    "ru": "перераспределение позиции",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认头寸调拨的具体安排。",
      "py": "wǒ men xū yào què rèn tóu cùn diào bō de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: перераспределение позиции."
    }
  },
  {
    "id": "term-979",
    "domain": "Банкинг и расчеты",
    "hanzi": "自动清算所",
    "pinyin": "zì dòng qīng suàn suǒ",
    "ru": "автоматизированная клиринговая палата",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认自动清算所的具体安排。",
      "py": "wǒ men xū yào què rèn zì dòng qīng suàn suǒ de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: автоматизированная клиринговая палата."
    }
  },
  {
    "id": "term-980",
    "domain": "Банкинг и расчеты",
    "hanzi": "实时全额结算",
    "pinyin": "shí shí quán é jié suàn",
    "ru": "RTGS / расчеты в реальном времени",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认实时全额结算的具体安排。",
      "py": "wǒ men xū yào què rèn shí shí quán é jié suàn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: RTGS / расчеты в реальном времени."
    }
  },
  {
    "id": "term-981",
    "domain": "Банкинг и расчеты",
    "hanzi": "大额支付系统",
    "pinyin": "dà é zhī fù xì tǒng",
    "ru": "система крупных платежей",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认大额支付系统的具体安排。",
      "py": "wǒ men xū yào què rèn dà é zhī fù xì tǒng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: система крупных платежей."
    }
  },
  {
    "id": "term-982",
    "domain": "Банкинг и расчеты",
    "hanzi": "小额支付系统",
    "pinyin": "xiǎo é zhī fù xì tǒng",
    "ru": "система мелких платежей",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认小额支付系统的具体安排。",
      "py": "wǒ men xū yào què rèn xiǎo é zhī fù xì tǒng de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: система мелких платежей."
    }
  },
  {
    "id": "term-983",
    "domain": "Банкинг и расчеты",
    "hanzi": "结算备付金",
    "pinyin": "jié suàn bèi fù jīn",
    "ru": "клиринговое покрытие",
    "note": "Это термин из реальной банковской и платежной практики: treasury, settlement, cash management, trade finance, FX.",
    "example": {
      "zh": "我们需要确认结算备付金的具体安排。",
      "py": "wǒ men xū yào què rèn jié suàn bèi fù jīn de jù tǐ ān pái",
      "ru": "Нам нужно уточнить конкретный порядок по теме: клиринговое покрытие."
    }
  },
  {
    "id": "term-984",
    "domain": "Инвестиции и рынки",
    "hanzi": "票面价值",
    "pinyin": "piào miàn jià zhí",
    "ru": "номинальная стоимость",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论票面价值。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn piào miàn jià zhí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: номинальная стоимость."
    }
  },
  {
    "id": "term-985",
    "domain": "Инвестиции и рынки",
    "hanzi": "发行利差",
    "pinyin": "fā xíng lì chà",
    "ru": "спред размещения",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论发行利差。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn fā xíng lì chà",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: спред размещения."
    }
  },
  {
    "id": "term-986",
    "domain": "Инвестиции и рынки",
    "hanzi": "债项评级",
    "pinyin": "zhài xiàng píng jí",
    "ru": "рейтинг выпуска",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论债项评级。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhài xiàng píng jí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рейтинг выпуска."
    }
  },
  {
    "id": "term-987",
    "domain": "Инвестиции и рынки",
    "hanzi": "主体评级",
    "pinyin": "zhǔ tǐ píng jí",
    "ru": "рейтинг эмитента",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论主体评级。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zhǔ tǐ píng jí",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: рейтинг эмитента."
    }
  },
  {
    "id": "term-988",
    "domain": "Инвестиции и рынки",
    "hanzi": "期限结构",
    "pinyin": "qī xiàn jié gòu",
    "ru": "структура сроков",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论期限结构。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn qī xiàn jié gòu",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: структура сроков."
    }
  },
  {
    "id": "term-989",
    "domain": "Инвестиции и рынки",
    "hanzi": "再投资风险",
    "pinyin": "zài tóu zī fēng xiǎn",
    "ru": "риск реинвестирования",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论再投资风险。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn zài tóu zī fēng xiǎn",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: риск реинвестирования."
    }
  },
  {
    "id": "term-990",
    "domain": "Инвестиции и рынки",
    "hanzi": "利率敏感性",
    "pinyin": "lì lǜ mǐn gǎn xìng",
    "ru": "чувствительность к ставке",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论利率敏感性。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn lì lǜ mǐn gǎn xìng",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: чувствительность к ставке."
    }
  },
  {
    "id": "term-991",
    "domain": "Инвестиции и рынки",
    "hanzi": "违约概率",
    "pinyin": "wéi yuē gài lǜ",
    "ru": "вероятность дефолта",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论违约概率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn wéi yuē gài lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: вероятность дефолта."
    }
  },
  {
    "id": "term-992",
    "domain": "Инвестиции и рынки",
    "hanzi": "违约损失率",
    "pinyin": "wéi yuē sǔn shī lǜ",
    "ru": "loss given default / потери при дефолте",
    "note": "Это термин для capital markets, portfolio management, bond issuance, M&A, project finance и investor communication.",
    "example": {
      "zh": "投资委员会今天重点讨论违约损失率。",
      "py": "tóu zī wěi yuán huì jīn tiān zhòng diǎn tǎo lùn wéi yuē sǔn shī lǜ",
      "ru": "Сегодня инвестиционный комитет в основном обсуждает: loss given default / потери при дефолте."
    }
  },
  {
    "id": "term-993",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "合并范围",
    "pinyin": "hé bìng fàn wéi",
    "ru": "периметр консолидации",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成合并范围。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng hé bìng fàn wéi",
      "ru": "По этому проекту нужно завершить к концу месяца: периметр консолидации."
    }
  },
  {
    "id": "term-994",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "关联方",
    "pinyin": "guān lián fāng",
    "ru": "связанная сторона",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成关联方。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng guān lián fāng",
      "ru": "По этому проекту нужно завершить к концу месяца: связанная сторона."
    }
  },
  {
    "id": "term-995",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "关联交易",
    "pinyin": "guān lián jiāo yì",
    "ru": "сделка со связанной стороной",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成关联交易。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng guān lián jiāo yì",
      "ru": "По этому проекту нужно завершить к концу месяца: сделка со связанной стороной."
    }
  },
  {
    "id": "term-996",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "或有负债",
    "pinyin": "huò yǒu fù zhài",
    "ru": "условное обязательство",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成或有负债。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng huò yǒu fù zhài",
      "ru": "По этому проекту нужно завершить к концу месяца: условное обязательство."
    }
  },
  {
    "id": "term-997",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "预计负债",
    "pinyin": "yù jì fù zhài",
    "ru": "оценочное обязательство",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成预计负债。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng yù jì fù zhài",
      "ru": "По этому проекту нужно завершить к концу месяца: оценочное обязательство."
    }
  },
  {
    "id": "term-998",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "递延收益",
    "pinyin": "dì yán shōu yì",
    "ru": "отложенный доход",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成递延收益。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng dì yán shōu yì",
      "ru": "По этому проекту нужно завершить к концу месяца: отложенный доход."
    }
  },
  {
    "id": "term-999",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "管理会计",
    "pinyin": "guǎn lǐ kuài jì",
    "ru": "управленческий учет",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成管理会计。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng guǎn lǐ kuài jì",
      "ru": "По этому проекту нужно завершить к концу месяца: управленческий учет."
    }
  },
  {
    "id": "term-1000",
    "domain": "Бухгалтерия и отчетность",
    "hanzi": "成本费用",
    "pinyin": "chéng běn fèi yòng",
    "ru": "затраты и расходы",
    "note": "Это термин для отчетности, close process, audit, budgeting, management reporting и взаимодействия с finance team.",
    "example": {
      "zh": "这个项目需要在月末完成成本费用。",
      "py": "zhè ge xiàng mù xū yào zài yuè mò wán chéng chéng běn fèi yòng",
      "ru": "По этому проекту нужно завершить к концу месяца: затраты и расходы."
    }
  }
];
