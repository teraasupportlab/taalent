const extraData = {
  "4": [
    {
      "title": "Dagen van de week 1",
      "desc": "Een week begint op maandag. Daarna komen dinsdag en woensdag.",
      "samples": [
        [
          "maandag",
          "📅1",
          "Monday"
        ],
        [
          "dinsdag",
          "📅2",
          "Tuesday"
        ],
        [
          "woensdag",
          "📅3",
          "Wednesday"
        ]
      ],
      "prompt": "Welke dag komt na maandag?",
      "correct": "dinsdag",
      "wrong": [
        "woensdag",
        "maandag"
      ]
    },
    {
      "title": "Dagen van de week 2",
      "desc": "Donderdag en vrijdag zijn meestal werkdagen. Zaterdag en zondag zijn het weekend.",
      "samples": [
        [
          "donderdag",
          "📅4",
          "Thursday"
        ],
        [
          "vrijdag",
          "📅5",
          "Friday"
        ],
        [
          "zaterdag",
          "📅6",
          "Saturday"
        ],
        [
          "zondag",
          "📅7",
          "Sunday"
        ]
      ],
      "prompt": "Welke dag komt direct voor zaterdag?",
      "correct": "vrijdag",
      "wrong": [
        "donderdag",
        "zondag"
      ]
    },
    {
      "title": "Vandaag en morgen",
      "desc": "Vandaag is deze dag. Morgen is de volgende dag. Gisteren was de vorige dag.",
      "samples": [
        [
          "vandaag",
          "📅",
          "today"
        ],
        [
          "morgen",
          "➡️",
          "tomorrow"
        ],
        [
          "gisteren",
          "⬅️",
          "yesterday"
        ]
      ],
      "prompt": "Vandaag is dinsdag. Welke dag is morgen?",
      "correct": "woensdag",
      "wrong": [
        "maandag",
        "vrijdag"
      ]
    },
    {
      "title": "Maanden 1",
      "desc": "Een jaar heeft twaalf maanden. Januari is de eerste maand.",
      "samples": [
        [
          "januari",
          "❄️1",
          "January"
        ],
        [
          "februari",
          "❄️2",
          "February"
        ],
        [
          "maart",
          "🌱3",
          "March"
        ],
        [
          "april",
          "🌷4",
          "April"
        ]
      ],
      "prompt": "Welke maand komt na februari?",
      "correct": "maart",
      "wrong": [
        "april",
        "januari"
      ]
    },
    {
      "title": "Maanden 2",
      "desc": "Na april komen mei, juni, juli en augustus.",
      "samples": [
        [
          "mei",
          "🌷5",
          "May"
        ],
        [
          "juni",
          "☀️6",
          "June"
        ],
        [
          "juli",
          "☀️7",
          "July"
        ],
        [
          "augustus",
          "☀️8",
          "August"
        ]
      ],
      "prompt": "Welke maand komt na juni?",
      "correct": "juli",
      "wrong": [
        "mei",
        "augustus"
      ]
    },
    {
      "title": "Maanden 3",
      "desc": "September, oktober, november en december sluiten het jaar af.",
      "samples": [
        [
          "september",
          "🍂9",
          "September"
        ],
        [
          "oktober",
          "🍂10",
          "October"
        ],
        [
          "november",
          "🍂11",
          "November"
        ],
        [
          "december",
          "❄️12",
          "December"
        ]
      ],
      "prompt": "Welke maand is de laatste maand van het jaar?",
      "correct": "december",
      "wrong": [
        "oktober",
        "september"
      ]
    },
    {
      "title": "Klokkijken",
      "desc": "Een uur heeft zestig minuten. 08:00 zeg je als acht uur. 09:00 is negen uur.",
      "samples": [
        [
          "acht",
          "@number:8",
          "eight"
        ],
        [
          "negen",
          "@number:9",
          "nine"
        ],
        [
          "uur",
          "🕐",
          "hour"
        ],
        [
          "minuut",
          "⏱️",
          "minute"
        ]
      ],
      "prompt": "Je afspraak is om 08:00. Hoe laat is dat?",
      "correct": "acht uur",
      "wrong": [
        "negen uur",
        "tien uur"
      ]
    }
  ],
  "5": [
    {
      "title": "Hoofd en gezicht",
      "desc": "Je hoofd zit boven je nek. Met je ogen kijk je en met je neus ruik je.",
      "samples": [
        [
          "hoofd",
          "🙂",
          "head"
        ],
        [
          "oog",
          "👁️",
          "eye"
        ],
        [
          "neus",
          "👃",
          "nose"
        ]
      ],
      "prompt": "Waarmee ruik je?",
      "correct": "neus",
      "wrong": [
        "oog",
        "hoofd"
      ]
    },
    {
      "title": "Mond en oren",
      "desc": "Met je mond praat je. Met je oren hoor je. Met je tanden kauw je.",
      "samples": [
        [
          "mond",
          "👄",
          "mouth"
        ],
        [
          "oor",
          "👂",
          "ear"
        ],
        [
          "tand",
          "🦷",
          "tooth"
        ]
      ],
      "prompt": "Waarmee hoor je?",
      "correct": "oor",
      "wrong": [
        "tand",
        "mond"
      ]
    },
    {
      "title": "Armen en handen",
      "desc": "Aan je arm zit je hand. Aan je hand zitten vingers.",
      "samples": [
        [
          "arm",
          "💪",
          "arm"
        ],
        [
          "hand",
          "✋",
          "hand"
        ],
        [
          "vinger",
          "☝️",
          "finger"
        ]
      ],
      "prompt": "Waarmee wijs je iets aan?",
      "correct": "vinger",
      "wrong": [
        "oor",
        "neus"
      ]
    },
    {
      "title": "Benen en voeten",
      "desc": "Met je benen loop je. Je voet zit onder aan je been. Je knie kan buigen.",
      "samples": [
        [
          "been",
          "🦵",
          "leg"
        ],
        [
          "voet",
          "🦶",
          "foot"
        ],
        [
          "knie",
          "🦵",
          "knee"
        ]
      ],
      "prompt": "Waar doe je een schoen aan?",
      "correct": "voet",
      "wrong": [
        "hand",
        "oor"
      ]
    },
    {
      "title": "Verzorging",
      "desc": "Met zeep was je je handen. Met een borstel verzorg je je haar.",
      "samples": [
        [
          "zeep",
          "🧼",
          "soap"
        ],
        [
          "borstel",
          "🪮",
          "brush"
        ],
        [
          "hand",
          "✋",
          "hand"
        ]
      ],
      "prompt": "Wat gebruik je bij het handen wassen?",
      "correct": "zeep",
      "wrong": [
        "borstel",
        "schoen"
      ]
    },
    {
      "title": "Gezondheid",
      "desc": "Zeg waar je pijn hebt. Bijvoorbeeld: Ik heb pijn aan mijn been.",
      "samples": [
        [
          "pijn",
          "🤕",
          "pain"
        ],
        [
          "been",
          "🦵",
          "leg"
        ],
        [
          "ziek",
          "🤒",
          "ill"
        ]
      ],
      "prompt": "Welke zin zeg je als je je niet goed voelt?",
      "correct": "Ik ben ziek.",
      "wrong": [
        "Ik ben thuis.",
        "Ik ben klaar."
      ]
    },
    {
      "title": "Bij de dokter",
      "desc": "Bij de dokter vertel je rustig wat er aan de hand is. Een afspraak is een afgesproken tijd.",
      "samples": [
        [
          "dokter",
          "🩺",
          "doctor"
        ],
        [
          "afspraak",
          "📅",
          "appointment"
        ],
        [
          "koorts",
          "🌡️",
          "fever"
        ]
      ],
      "prompt": "Je voelt je ziek. Bij wie kun je een afspraak maken?",
      "correct": "dokter",
      "wrong": [
        "chauffeur",
        "docent"
      ]
    }
  ],
  "6": [
    {
      "title": "Ouders",
      "desc": "Je moeder en vader zijn je ouders. Niet ieder gezin ziet er hetzelfde uit.",
      "samples": [
        [
          "moeder",
          "👩",
          "mother"
        ],
        [
          "vader",
          "👨",
          "father"
        ],
        [
          "ouders",
          "👥",
          "parents"
        ]
      ],
      "prompt": "Hoe noem je een moeder en vader samen?",
      "correct": "ouders",
      "wrong": [
        "buren",
        "vrienden"
      ]
    },
    {
      "title": "Broers en zussen",
      "desc": "Een broer of zus kan deel zijn van je gezin.",
      "samples": [
        [
          "broer",
          "👦",
          "brother"
        ],
        [
          "zus",
          "👧",
          "sister"
        ],
        [
          "gezin",
          "🏠",
          "family household"
        ]
      ],
      "prompt": "Hoe noem je de dochter van je ouders die niet jij bent?",
      "correct": "zus",
      "wrong": [
        "moeder",
        "tante"
      ]
    },
    {
      "title": "Grootouders",
      "desc": "De moeder van je ouder is je oma. De vader van je ouder is je opa.",
      "samples": [
        [
          "oma",
          "👵",
          "grandmother"
        ],
        [
          "opa",
          "👴",
          "grandfather"
        ],
        [
          "kleinkind",
          "🧒",
          "grandchild"
        ]
      ],
      "prompt": "Hoe noem je de vader van je moeder?",
      "correct": "opa",
      "wrong": [
        "broer",
        "oom"
      ]
    },
    {
      "title": "Andere familie",
      "desc": "Een broer van je ouder is je oom. Een zus van je ouder is je tante.",
      "samples": [
        [
          "oom",
          "👨",
          "uncle"
        ],
        [
          "tante",
          "👩",
          "aunt"
        ],
        [
          "familie",
          "👥",
          "family"
        ]
      ],
      "prompt": "Hoe noem je de zus van je vader?",
      "correct": "tante",
      "wrong": [
        "oma",
        "zus"
      ]
    },
    {
      "title": "Vrienden en buren",
      "desc": "Een vriend is iemand met wie je graag omgaat. Buren wonen dichtbij.",
      "samples": [
        [
          "vriend",
          "🤝",
          "friend"
        ],
        [
          "buren",
          "🏘️",
          "neighbours"
        ],
        [
          "kennis",
          "👋",
          "acquaintance"
        ]
      ],
      "prompt": "Wie wonen naast jouw huis?",
      "correct": "buren",
      "wrong": [
        "ouders",
        "docenten"
      ]
    },
    {
      "title": "Samen iets doen",
      "desc": "Je kunt samen praten, spelen of wandelen. Samen betekent met elkaar.",
      "samples": [
        [
          "praten",
          "🗣️",
          "talk"
        ],
        [
          "spelen",
          "⚽",
          "play"
        ],
        [
          "wandelen",
          "🚶",
          "walk"
        ]
      ],
      "prompt": "Wat doe je als je samen een gesprek hebt?",
      "correct": "praten",
      "wrong": [
        "slapen",
        "zwijgen"
      ]
    },
    {
      "title": "Uitnodigen",
      "desc": "Vraag vriendelijk: Kom je ook? Je kunt ja zeggen of beleefd nee zeggen.",
      "samples": [
        [
          "kom je ook?",
          "💌",
          "will you come too?"
        ],
        [
          "ja",
          "👍",
          "yes"
        ],
        [
          "nee",
          "👎",
          "no"
        ]
      ],
      "prompt": "Welke reactie is een aanvaarding van de uitnodiging?",
      "correct": "Ja, graag.",
      "wrong": [
        "Nee, bedankt.",
        "Ik kan niet."
      ]
    }
  ],
  "7": [
    {
      "title": "Ontbijt",
      "desc": "Het ontbijt is de eerste maaltijd van de dag. Bijvoorbeeld brood met kaas.",
      "samples": [
        [
          "brood",
          "🍞",
          "bread"
        ],
        [
          "kaas",
          "🧀",
          "cheese"
        ],
        [
          "ei",
          "🥚",
          "egg"
        ]
      ],
      "prompt": "Wat kun je op brood leggen?",
      "correct": "kaas",
      "wrong": [
        "water",
        "bord"
      ]
    },
    {
      "title": "Fruit",
      "desc": "Fruit kun je eten als tussendoortje. Een appel en banaan zijn fruit.",
      "samples": [
        [
          "appel",
          "🍎",
          "apple"
        ],
        [
          "banaan",
          "🍌",
          "banana"
        ],
        [
          "peer",
          "🍐",
          "pear"
        ]
      ],
      "prompt": "Welk woord hoort bij 🍌?",
      "correct": "banaan",
      "wrong": [
        "appel",
        "peer"
      ]
    },
    {
      "title": "Groente",
      "desc": "Groenten eet je rauw of bereid. Wortel, tomaat en komkommer zijn voorbeelden.",
      "samples": [
        [
          "wortel",
          "🥕",
          "carrot"
        ],
        [
          "tomaat",
          "🍅",
          "tomato"
        ],
        [
          "komkommer",
          "🥒",
          "cucumber"
        ]
      ],
      "prompt": "Welk woord hoort bij 🥕?",
      "correct": "wortel",
      "wrong": [
        "tomaat",
        "komkommer"
      ]
    },
    {
      "title": "Drinken",
      "desc": "Als je dorst hebt, drink je iets. Water, sap en melk zijn dranken.",
      "samples": [
        [
          "water",
          "💧",
          "water"
        ],
        [
          "sap",
          "🧃",
          "juice"
        ],
        [
          "melk",
          "🥛",
          "milk"
        ]
      ],
      "prompt": "Welke drank komt van een koe?",
      "correct": "melk",
      "wrong": [
        "sap",
        "water"
      ]
    },
    {
      "title": "Warme dranken",
      "desc": "Thee en koffie worden vaak warm gedronken. Een kop is een soort beker.",
      "samples": [
        [
          "thee",
          "🍵",
          "tea"
        ],
        [
          "koffie",
          "☕",
          "coffee"
        ],
        [
          "kop",
          "☕",
          "cup"
        ]
      ],
      "prompt": "Wat vraag je als je koffie wilt?",
      "correct": "Een kop koffie, graag.",
      "wrong": [
        "Een appel, graag.",
        "Een bord rijst, graag."
      ]
    },
    {
      "title": "Lunch",
      "desc": "De lunch is de maaltijd midden op de dag. Je kunt een boterham of soep eten.",
      "samples": [
        [
          "lunch",
          "🕛",
          "lunch"
        ],
        [
          "boterham",
          "🥪",
          "sandwich"
        ],
        [
          "soep",
          "🥣",
          "soup"
        ]
      ],
      "prompt": "Welke maaltijd eet je rond het middaguur?",
      "correct": "lunch",
      "wrong": [
        "ontbijt",
        "avondeten"
      ]
    },
    {
      "title": "Avondeten",
      "desc": "Rijst, aardappelen en vis kunnen deel zijn van een warme maaltijd.",
      "samples": [
        [
          "rijst",
          "🍚",
          "rice"
        ],
        [
          "aardappel",
          "🥔",
          "potato"
        ],
        [
          "vis",
          "🐟",
          "fish"
        ]
      ],
      "prompt": "Welk woord hoort bij 🐟?",
      "correct": "vis",
      "wrong": [
        "rijst",
        "aardappel"
      ]
    },
    {
      "title": "Aan tafel",
      "desc": "Je eet van een bord. Een lepel gebruik je voor soep. Je drinkt uit een glas.",
      "samples": [
        [
          "bord",
          "🍽️",
          "plate"
        ],
        [
          "lepel",
          "🥄",
          "spoon"
        ],
        [
          "glas",
          "🥛",
          "glass"
        ]
      ],
      "prompt": "Waarmee eet je soep?",
      "correct": "lepel",
      "wrong": [
        "glas",
        "bord"
      ]
    },
    {
      "title": "Bestellen en wensen",
      "desc": "Zeg duidelijk wat je wilt eten. Meld een allergie voordat je bestelt.",
      "samples": [
        [
          "graag",
          "🙏",
          "please"
        ],
        [
          "vegetarisch",
          "🥦",
          "vegetarian"
        ],
        [
          "allergie",
          "⚠️",
          "allergy"
        ]
      ],
      "prompt": "Welke zin gebruik je als je geen vlees eet?",
      "correct": "Ik eet geen vlees.",
      "wrong": [
        "Ik wil vlees.",
        "Ik eet altijd kip."
      ]
    }
  ],
  "8": [
    {
      "title": "Mijn huis",
      "desc": "Een huis heeft vaak een dak, muren en een deur.",
      "samples": [
        [
          "huis",
          "🏠",
          "house"
        ],
        [
          "dak",
          "🏠",
          "roof"
        ],
        [
          "deur",
          "🚪",
          "door"
        ]
      ],
      "prompt": "Waar ga je doorheen als je binnenkomt?",
      "correct": "deur",
      "wrong": [
        "dak",
        "muur"
      ]
    },
    {
      "title": "Woonkamer",
      "desc": "In de woonkamer zit je bijvoorbeeld op een stoel of bank. Een lamp geeft licht.",
      "samples": [
        [
          "stoel",
          "🪑",
          "chair"
        ],
        [
          "bank",
          "🛋️",
          "sofa"
        ],
        [
          "lamp",
          "💡",
          "lamp"
        ]
      ],
      "prompt": "Wat geeft licht?",
      "correct": "lamp",
      "wrong": [
        "stoel",
        "bank"
      ]
    },
    {
      "title": "Keuken",
      "desc": "In de keuken maak je eten. In een koelkast houd je eten koud.",
      "samples": [
        [
          "keuken",
          "🍳",
          "kitchen"
        ],
        [
          "koelkast",
          "🧊",
          "fridge"
        ],
        [
          "pan",
          "🍳",
          "pan"
        ]
      ],
      "prompt": "Waar bewaar je melk koud?",
      "correct": "koelkast",
      "wrong": [
        "bed",
        "kast"
      ]
    },
    {
      "title": "Slaapkamer",
      "desc": "In de slaapkamer staat vaak een bed. Een kussen ligt op het bed.",
      "samples": [
        [
          "bed",
          "🛏️",
          "bed"
        ],
        [
          "kussen",
          "🛏️",
          "pillow"
        ],
        [
          "deken",
          "🛌",
          "blanket"
        ]
      ],
      "prompt": "Waarop leg je je hoofd als je slaapt?",
      "correct": "kussen",
      "wrong": [
        "stoel",
        "pan"
      ]
    },
    {
      "title": "Badkamer",
      "desc": "In de badkamer kun je douchen en je tanden poetsen.",
      "samples": [
        [
          "douche",
          "🚿",
          "shower"
        ],
        [
          "tandenborstel",
          "🪥",
          "toothbrush"
        ],
        [
          "zeep",
          "🧼",
          "soap"
        ]
      ],
      "prompt": "Waarmee poets je je tanden?",
      "correct": "tandenborstel",
      "wrong": [
        "zeep",
        "handdoek"
      ]
    },
    {
      "title": "Binnen en buiten",
      "desc": "Binnen ben je in het gebouw. Buiten ben je niet in het gebouw.",
      "samples": [
        [
          "binnen",
          "🏠",
          "inside"
        ],
        [
          "buiten",
          "🌳",
          "outside"
        ],
        [
          "raam",
          "🪟",
          "window"
        ]
      ],
      "prompt": "Je staat in de tuin. Waar ben je?",
      "correct": "buiten",
      "wrong": [
        "binnen",
        "boven"
      ]
    },
    {
      "title": "Huren en wonen",
      "desc": "Wie een huurhuis heeft, betaalt meestal elke maand huur. Een adres vertelt waar je woont.",
      "samples": [
        [
          "huur",
          "💶",
          "rent"
        ],
        [
          "adres",
          "📍",
          "address"
        ],
        [
          "huis",
          "🏠",
          "house"
        ]
      ],
      "prompt": "Wat betaal je om een huurwoning te gebruiken?",
      "correct": "huur",
      "wrong": [
        "loon",
        "boodschappen"
      ]
    }
  ],
  "9": [
    {
      "title": "In de winkel",
      "desc": "In een winkel koop je producten. In een supermarkt vind je veel levensmiddelen.",
      "samples": [
        [
          "winkel",
          "🏬",
          "shop"
        ],
        [
          "supermarkt",
          "🛒",
          "supermarket"
        ],
        [
          "mandje",
          "🧺",
          "basket"
        ]
      ],
      "prompt": "Waar koop je meestal melk en brood?",
      "correct": "supermarkt",
      "wrong": [
        "school",
        "station"
      ]
    },
    {
      "title": "Een boodschappenlijst",
      "desc": "Schrijf op wat je nodig hebt. Zo vergeet je minder snel iets.",
      "samples": [
        [
          "lijst",
          "📝",
          "list"
        ],
        [
          "brood",
          "🍞",
          "bread"
        ],
        [
          "kaas",
          "🧀",
          "cheese"
        ]
      ],
      "prompt": "Op je lijst staat kaas. Wat moet je kopen?",
      "correct": "kaas",
      "wrong": [
        "melk",
        "rijst"
      ]
    },
    {
      "title": "Prijs",
      "desc": "Op een prijskaartje staat hoeveel iets kost. Euro is onze munteenheid.",
      "samples": [
        [
          "euro",
          "💶",
          "euro"
        ],
        [
          "prijs",
          "🏷️",
          "price"
        ],
        [
          "goedkoop",
          "🏷️",
          "cheap"
        ]
      ],
      "prompt": "Een appel kost €1. Welke prijs hoort erbij?",
      "correct": "één euro",
      "wrong": [
        "tien euro",
        "vijf euro"
      ]
    },
    {
      "title": "Hoeveelheid",
      "desc": "Een kilo is duizend gram. Je kunt ook een aantal stuks kopen.",
      "samples": [
        [
          "kilo",
          "⚖️",
          "kilogram"
        ],
        [
          "gram",
          "⚖️",
          "gram"
        ],
        [
          "stuk",
          "1️⃣",
          "piece"
        ]
      ],
      "prompt": "Wat is hetzelfde als 1000 gram?",
      "correct": "één kilo",
      "wrong": [
        "één euro",
        "één liter"
      ]
    },
    {
      "title": "Aan de kassa",
      "desc": "Bij de kassa betaal je. De kassabon laat zien wat je hebt gekocht.",
      "samples": [
        [
          "kassa",
          "🛒",
          "checkout"
        ],
        [
          "bon",
          "🧾",
          "receipt"
        ],
        [
          "betalen",
          "💳",
          "pay"
        ]
      ],
      "prompt": "Wat krijg je vaak na het betalen?",
      "correct": "bon",
      "wrong": [
        "kaartje voor de trein",
        "rooster"
      ]
    },
    {
      "title": "Contant of pinnen",
      "desc": "Contant betalen is betalen met munten of briefgeld. Pinnen doe je met een betaalpas.",
      "samples": [
        [
          "munt",
          "🪙",
          "coin"
        ],
        [
          "pas",
          "💳",
          "card"
        ],
        [
          "pinnen",
          "💳",
          "pay by card"
        ]
      ],
      "prompt": "Hoe betaal je met een bankpas?",
      "correct": "pinnen",
      "wrong": [
        "wegen",
        "lopen"
      ]
    },
    {
      "title": "Kleding kopen",
      "desc": "Een broek draag je aan je benen. Een schoen draag je aan je voet.",
      "samples": [
        [
          "broek",
          "👖",
          "trousers"
        ],
        [
          "shirt",
          "👕",
          "shirt"
        ],
        [
          "schoen",
          "👟",
          "shoe"
        ]
      ],
      "prompt": "Wat trek je aan je voet aan?",
      "correct": "schoen",
      "wrong": [
        "broek",
        "shirt"
      ]
    },
    {
      "title": "Maten en kleuren",
      "desc": "Kleding heeft een maat en een kleur. Vraag of je iets mag passen.",
      "samples": [
        [
          "maat",
          "📏",
          "size"
        ],
        [
          "rood",
          "@color:rood",
          "red"
        ],
        [
          "blauw",
          "@color:blauw",
          "blue"
        ]
      ],
      "prompt": "Welke vraag stel je als je wilt proberen of een broek past?",
      "correct": "Mag ik deze passen?",
      "wrong": [
        "Hoe laat vertrekt de trein?",
        "Waar woon je?"
      ]
    },
    {
      "title": "Ruilen",
      "desc": "Vraag in de winkel naar de regels als je iets wilt ruilen of terugbrengen.",
      "samples": [
        [
          "ruilen",
          "🔄",
          "exchange"
        ],
        [
          "bon",
          "🧾",
          "receipt"
        ],
        [
          "winkel",
          "🏬",
          "shop"
        ]
      ],
      "prompt": "Wat neem je vaak mee als je iets wilt ruilen?",
      "correct": "bon",
      "wrong": [
        "paspoort",
        "schoolboek"
      ]
    }
  ],
  "10": [
    {
      "title": "Te voet en op de fiets",
      "desc": "Te voet betekent lopen. Op de fiets gebruik je de pedalen.",
      "samples": [
        [
          "lopen",
          "🚶",
          "walk"
        ],
        [
          "fiets",
          "🚲",
          "bicycle"
        ],
        [
          "weg",
          "🛣️",
          "road"
        ]
      ],
      "prompt": "Welk vervoermiddel heeft pedalen?",
      "correct": "fiets",
      "wrong": [
        "trein",
        "bus"
      ]
    },
    {
      "title": "Bus en trein",
      "desc": "Een bus rijdt over de weg. Een trein rijdt over rails.",
      "samples": [
        [
          "bus",
          "🚌",
          "bus"
        ],
        [
          "trein",
          "🚆",
          "train"
        ],
        [
          "halte",
          "🚏",
          "stop"
        ]
      ],
      "prompt": "Waar wacht je op de bus?",
      "correct": "halte",
      "wrong": [
        "keuken",
        "klaslokaal"
      ]
    },
    {
      "title": "Auto en taxi",
      "desc": "Een taxi brengt je tegen betaling naar een bestemming.",
      "samples": [
        [
          "auto",
          "🚗",
          "car"
        ],
        [
          "taxi",
          "🚕",
          "taxi"
        ],
        [
          "chauffeur",
          "🧑‍✈️",
          "driver"
        ]
      ],
      "prompt": "Wie bestuurt een taxi?",
      "correct": "chauffeur",
      "wrong": [
        "dokter",
        "docent"
      ]
    },
    {
      "title": "Station",
      "desc": "Op een station kun je vaak in de trein stappen. Een perron is de plek langs het spoor.",
      "samples": [
        [
          "station",
          "🚉",
          "station"
        ],
        [
          "perron",
          "🚆",
          "platform"
        ],
        [
          "spoor",
          "🛤️",
          "track"
        ]
      ],
      "prompt": "Waar wacht je op de trein op het station?",
      "correct": "perron",
      "wrong": [
        "kassa van de supermarkt",
        "tuin"
      ]
    },
    {
      "title": "Kaartje en inchecken",
      "desc": "Voor veel reizen heb je een geldig vervoerbewijs nodig. Volg de aanwijzingen voor in- en uitchecken.",
      "samples": [
        [
          "kaartje",
          "🎫",
          "ticket"
        ],
        [
          "inchecken",
          "📲",
          "check in"
        ],
        [
          "uitchecken",
          "📲",
          "check out"
        ]
      ],
      "prompt": "Wat toon je bij een controle als je met een ticket reist?",
      "correct": "kaartje",
      "wrong": [
        "boodschappenlijst",
        "huisadres"
      ]
    },
    {
      "title": "Richtingen",
      "desc": "Links en rechts zijn tegengestelde richtingen. Rechtdoor betekent niet afslaan.",
      "samples": [
        [
          "links",
          "⬅️",
          "left"
        ],
        [
          "rechts",
          "➡️",
          "right"
        ],
        [
          "rechtdoor",
          "⬆️",
          "straight ahead"
        ]
      ],
      "prompt": "Welke richting is ⬅️?",
      "correct": "links",
      "wrong": [
        "rechts",
        "rechtdoor"
      ]
    },
    {
      "title": "De weg vragen",
      "desc": "Begin beleefd met: Pardon. Vraag daarna waar je heen wilt.",
      "samples": [
        [
          "pardon",
          "🙏",
          "excuse me"
        ],
        [
          "waar",
          "❓",
          "where"
        ],
        [
          "station",
          "🚉",
          "station"
        ]
      ],
      "prompt": "Welke vraag helpt je het station te vinden?",
      "correct": "Waar is het station?",
      "wrong": [
        "Hoe heet je?",
        "Wat eet je?"
      ]
    },
    {
      "title": "Vertrektijd",
      "desc": "Een vertrektijd zegt wanneer je reis begint. Een aankomsttijd zegt wanneer je er bent.",
      "samples": [
        [
          "vertrek",
          "🚆",
          "departure"
        ],
        [
          "aankomst",
          "🏁",
          "arrival"
        ],
        [
          "uur",
          "🕐",
          "hour"
        ]
      ],
      "prompt": "De trein rijdt om 10:00 weg. Wat is 10:00?",
      "correct": "vertrektijd",
      "wrong": [
        "aankomsttijd",
        "prijs"
      ]
    },
    {
      "title": "Vertraging",
      "desc": "Bij vertraging komt het vervoer later. Kijk op het informatiebord.",
      "samples": [
        [
          "vertraging",
          "⏳",
          "delay"
        ],
        [
          "later",
          "➡️",
          "later"
        ],
        [
          "bord",
          "ℹ️",
          "board"
        ]
      ],
      "prompt": "De bus komt tien minuten later. Wat is er?",
      "correct": "vertraging",
      "wrong": [
        "korting",
        "vakantie"
      ]
    }
  ],
  "11": [
    {
      "title": "Het schoolgebouw",
      "desc": "In een schoolgebouw volg je lessen. In een lokaal zit vaak een groep studenten.",
      "samples": [
        [
          "school",
          "🏫",
          "school"
        ],
        [
          "lokaal",
          "🚪",
          "classroom"
        ],
        [
          "gang",
          "🚶",
          "corridor"
        ]
      ],
      "prompt": "Waar krijg je meestal les?",
      "correct": "lokaal",
      "wrong": [
        "keuken",
        "trein"
      ]
    },
    {
      "title": "Schoolspullen",
      "desc": "Met een pen schrijf je. In een boek lees je. Je draagt spullen in een tas.",
      "samples": [
        [
          "pen",
          "🖊️",
          "pen"
        ],
        [
          "boek",
          "📖",
          "book"
        ],
        [
          "tas",
          "🎒",
          "bag"
        ]
      ],
      "prompt": "Waarmee schrijf je op papier?",
      "correct": "pen",
      "wrong": [
        "tas",
        "stoel"
      ]
    },
    {
      "title": "Docent en student",
      "desc": "De docent helpt je leren. Een student volgt de opleiding.",
      "samples": [
        [
          "docent",
          "🧑‍🏫",
          "teacher"
        ],
        [
          "student",
          "🧑‍🎓",
          "student"
        ],
        [
          "klas",
          "👥",
          "class"
        ]
      ],
      "prompt": "Wie geeft de les?",
      "correct": "docent",
      "wrong": [
        "student",
        "chauffeur"
      ]
    },
    {
      "title": "Rooster",
      "desc": "Op het rooster staan je lessen, tijden en lokalen.",
      "samples": [
        [
          "rooster",
          "📅",
          "timetable"
        ],
        [
          "les",
          "📚",
          "lesson"
        ],
        [
          "lokaal",
          "🚪",
          "classroom"
        ]
      ],
      "prompt": "Waar zoek je hoe laat je les begint?",
      "correct": "rooster",
      "wrong": [
        "kassabon",
        "menukaart"
      ]
    },
    {
      "title": "Instructies",
      "desc": "Lees betekent kijk naar de tekst. Schrijf betekent zet woorden op papier. Luister betekent let op geluid.",
      "samples": [
        [
          "lees",
          "📖",
          "read"
        ],
        [
          "schrijf",
          "✍️",
          "write"
        ],
        [
          "luister",
          "👂",
          "listen"
        ]
      ],
      "prompt": "De docent zegt: schrijf je naam. Wat doe je?",
      "correct": "Je zet je naam op papier.",
      "wrong": [
        "Je sluit je boek.",
        "Je loopt naar buiten."
      ]
    },
    {
      "title": "Vragen stellen",
      "desc": "Als je iets niet begrijpt, vraag je om uitleg. Dat is een normale manier om te leren.",
      "samples": [
        [
          "vraag",
          "❓",
          "question"
        ],
        [
          "uitleg",
          "💬",
          "explanation"
        ],
        [
          "begrijpen",
          "💡",
          "understand"
        ]
      ],
      "prompt": "Wat zeg je als je iets niet begrijpt?",
      "correct": "Kun je het nog eens uitleggen?",
      "wrong": [
        "Ik ben klaar.",
        "Tot morgen."
      ]
    },
    {
      "title": "Computer op school",
      "desc": "Met een toetsenbord typ je. Met een muis wijs je aan. Op een scherm lees je.",
      "samples": [
        [
          "muis",
          "🖱️",
          "mouse"
        ],
        [
          "scherm",
          "🖥️",
          "screen"
        ],
        [
          "toetsenbord",
          "⌨️",
          "keyboard"
        ]
      ],
      "prompt": "Waarmee typ je een wachtwoord?",
      "correct": "toetsenbord",
      "wrong": [
        "scherm",
        "stoel"
      ]
    },
    {
      "title": "Samenwerken",
      "desc": "Verdeel het werk en luister naar elkaar. Vraag hulp als je vastloopt.",
      "samples": [
        [
          "team",
          "👥",
          "team"
        ],
        [
          "taak",
          "📋",
          "task"
        ],
        [
          "hulp",
          "🤝",
          "help"
        ]
      ],
      "prompt": "Wat past bij goed samenwerken?",
      "correct": "We verdelen de taken.",
      "wrong": [
        "Ik luister nooit.",
        "Ik verstop het werk."
      ]
    },
    {
      "title": "Afmelden",
      "desc": "Als je niet kunt komen, meld je dat volgens de afspraken van school. Vertel kort waarom.",
      "samples": [
        [
          "ziek",
          "🤒",
          "ill"
        ],
        [
          "afmelden",
          "📞",
          "report absence"
        ],
        [
          "afspraak",
          "📅",
          "appointment"
        ]
      ],
      "prompt": "Welke boodschap past als je ziek bent?",
      "correct": "Ik ben ziek en meld me af.",
      "wrong": [
        "Ik heb de bus gekocht.",
        "Mijn boek is groen."
      ]
    }
  ],
  "12": [
    {
      "title": "Werkplek",
      "desc": "Een werkplek is de plek waar je werkt. Een collega werkt met je samen.",
      "samples": [
        [
          "werkplek",
          "🖥️",
          "workplace"
        ],
        [
          "collega",
          "👥",
          "colleague"
        ],
        [
          "baas",
          "🧑‍💼",
          "manager"
        ]
      ],
      "prompt": "Wie werkt met jou samen?",
      "correct": "collega",
      "wrong": [
        "klant van een andere winkel",
        "reiziger"
      ]
    },
    {
      "title": "Stage",
      "desc": "Tijdens stage leer je het beroep in de praktijk. Een begeleider helpt je.",
      "samples": [
        [
          "stage",
          "🧑‍🔧",
          "internship"
        ],
        [
          "begeleider",
          "🤝",
          "supervisor"
        ],
        [
          "leren",
          "📚",
          "learn"
        ]
      ],
      "prompt": "Wie helpt je op je stage met leren?",
      "correct": "begeleider",
      "wrong": [
        "buschauffeur",
        "buurman"
      ]
    },
    {
      "title": "Werktijden",
      "desc": "Kom op de afgesproken tijd. Begin- en eindtijd staan in een rooster.",
      "samples": [
        [
          "begin",
          "🟢",
          "start"
        ],
        [
          "einde",
          "🏁",
          "end"
        ],
        [
          "rooster",
          "📅",
          "schedule"
        ]
      ],
      "prompt": "Je start om 09:00. Hoe laat moet je klaarstaan?",
      "correct": "negen uur",
      "wrong": [
        "elf uur",
        "twaalf uur"
      ]
    },
    {
      "title": "Werkinstructies",
      "desc": "Lees de opdracht. Vraag om uitleg als iets onduidelijk is. Voer de afgesproken stappen uit.",
      "samples": [
        [
          "opdracht",
          "📋",
          "task"
        ],
        [
          "stap",
          "👣",
          "step"
        ],
        [
          "maken",
          "🛠️",
          "make"
        ]
      ],
      "prompt": "Wat doe je als je de opdracht niet begrijpt?",
      "correct": "Ik vraag om uitleg.",
      "wrong": [
        "Ik raad maar wat.",
        "Ik verlaat de werkplek."
      ]
    },
    {
      "title": "Gereedschap",
      "desc": "Gebruik geschikt gereedschap en leg het na gebruik terug.",
      "samples": [
        [
          "schroevendraaier",
          "🪛",
          "screwdriver"
        ],
        [
          "hamer",
          "🔨",
          "hammer"
        ],
        [
          "schaar",
          "✂️",
          "scissors"
        ]
      ],
      "prompt": "Waarmee draai je een schroef aan?",
      "correct": "schroevendraaier",
      "wrong": [
        "hamer",
        "schaar"
      ]
    },
    {
      "title": "Veilig werken",
      "desc": "Let op waarschuwingen. Meld gevaar en volg de veiligheidsinstructies.",
      "samples": [
        [
          "gevaar",
          "⚠️",
          "danger"
        ],
        [
          "veilig",
          "✅",
          "safe"
        ],
        [
          "stop",
          "🛑",
          "stop"
        ]
      ],
      "prompt": "Je ziet een gevaarlijke situatie. Wat doe je?",
      "correct": "Ik meld het gevaar.",
      "wrong": [
        "Ik negeer het.",
        "Ik maak het erger."
      ]
    },
    {
      "title": "ICT op het werk",
      "desc": "Een computer, kabel en scherm zijn veelgebruikte ICT-middelen.",
      "samples": [
        [
          "computer",
          "💻",
          "computer"
        ],
        [
          "kabel",
          "🔌",
          "cable"
        ],
        [
          "scherm",
          "🖥️",
          "screen"
        ]
      ],
      "prompt": "Waarop zie je het beeld van de computer?",
      "correct": "scherm",
      "wrong": [
        "kabel",
        "muis"
      ]
    },
    {
      "title": "Een probleem melden",
      "desc": "Vertel wat niet werkt en wat je al hebt geprobeerd. Geef geen wachtwoorden door.",
      "samples": [
        [
          "probleem",
          "⚠️",
          "problem"
        ],
        [
          "melding",
          "📩",
          "report"
        ],
        [
          "helpen",
          "🤝",
          "help"
        ]
      ],
      "prompt": "Welke melding is duidelijk?",
      "correct": "Mijn scherm blijft zwart.",
      "wrong": [
        "Alles is raar.",
        "Doe iets."
      ]
    },
    {
      "title": "Klant helpen",
      "desc": "Groet de klant, luister en stel vragen. Spreek vriendelijk en duidelijk.",
      "samples": [
        [
          "klant",
          "🧑",
          "customer"
        ],
        [
          "hallo",
          "👋",
          "hello"
        ],
        [
          "vraag",
          "❓",
          "question"
        ]
      ],
      "prompt": "Hoe begin je een gesprek met een klant?",
      "correct": "Goedemorgen, hoe kan ik u helpen?",
      "wrong": [
        "Ga weg.",
        "Ik luister niet."
      ]
    },
    {
      "title": "Pauze",
      "desc": "Tijdens een pauze rust je even uit. Houd je aan de afspraken op het werk.",
      "samples": [
        [
          "pauze",
          "☕",
          "break"
        ],
        [
          "eten",
          "🍽️",
          "eat"
        ],
        [
          "rust",
          "🛋️",
          "rest"
        ]
      ],
      "prompt": "Wat is een pauze?",
      "correct": "Een afgesproken onderbreking.",
      "wrong": [
        "De hele werkdag.",
        "Een opdracht."
      ]
    },
    {
      "title": "Dienst afronden",
      "desc": "Vertel wat af is en wat nog moet gebeuren. Ruim je werkplek op.",
      "samples": [
        [
          "klaar",
          "✅",
          "finished"
        ],
        [
          "opruimen",
          "🧹",
          "tidy up"
        ],
        [
          "overdracht",
          "📋",
          "handover"
        ]
      ],
      "prompt": "Wat zeg je bij een goede overdracht?",
      "correct": "Dit is klaar, dit moet nog.",
      "wrong": [
        "Zoek het maar uit.",
        "Ik zeg niets."
      ]
    }
  ],
  "13": [
    {
      "title": "Ik en jij",
      "desc": "Ik gebruik je voor jezelf. Jij gebruik je voor degene met wie je praat.",
      "samples": [
        [
          "ik",
          "🙋",
          "I"
        ],
        [
          "jij",
          "👉",
          "you"
        ],
        [
          "wij",
          "👥",
          "we"
        ]
      ],
      "prompt": "Vul in: ___ heet Sam. (over jezelf)",
      "correct": "Ik",
      "wrong": [
        "Jij",
        "Wij"
      ]
    },
    {
      "title": "Hij, zij en wij",
      "desc": "Hij en zij kunnen naar één persoon verwijzen. Wij betekent ik en een of meer anderen.",
      "samples": [
        [
          "hij",
          "👤",
          "he"
        ],
        [
          "zij",
          "👤",
          "she"
        ],
        [
          "wij",
          "👥",
          "we"
        ]
      ],
      "prompt": "Sam en ik gaan samen. Welk woord past?",
      "correct": "Wij",
      "wrong": [
        "Hij",
        "Ik"
      ]
    },
    {
      "title": "Zijn",
      "desc": "Het werkwoord zijn verandert: ik ben, jij bent, wij zijn.",
      "samples": [
        [
          "ik ben",
          "🙋",
          "I am"
        ],
        [
          "jij bent",
          "👉",
          "you are"
        ],
        [
          "wij zijn",
          "👥",
          "we are"
        ]
      ],
      "prompt": "Vul in: Ik ___ student.",
      "correct": "ben",
      "wrong": [
        "bent",
        "zijn"
      ]
    },
    {
      "title": "Hebben",
      "desc": "Het werkwoord hebben verandert: ik heb, jij hebt, wij hebben.",
      "samples": [
        [
          "ik heb",
          "🙋",
          "I have"
        ],
        [
          "jij hebt",
          "👉",
          "you have"
        ],
        [
          "wij hebben",
          "👥",
          "we have"
        ]
      ],
      "prompt": "Vul in: Wij ___ een boek.",
      "correct": "hebben",
      "wrong": [
        "heb",
        "hebt"
      ]
    },
    {
      "title": "Werkwoorden",
      "desc": "Een werkwoord vertelt wat iemand doet. Ik lees, jij leest, wij lezen.",
      "samples": [
        [
          "lezen",
          "📖",
          "read"
        ],
        [
          "schrijven",
          "✍️",
          "write"
        ],
        [
          "lopen",
          "🚶",
          "walk"
        ]
      ],
      "prompt": "Vul in: Jij ___ een boek.",
      "correct": "leest",
      "wrong": [
        "lees",
        "lezen"
      ]
    },
    {
      "title": "De en het",
      "desc": "Veel woorden hebben de of het. Leer het lidwoord samen met het woord.",
      "samples": [
        [
          "de stoel",
          "🪑",
          "the chair"
        ],
        [
          "het huis",
          "🏠",
          "the house"
        ],
        [
          "de fiets",
          "🚲",
          "the bicycle"
        ]
      ],
      "prompt": "Welk lidwoord hoort bij huis?",
      "correct": "het",
      "wrong": [
        "de",
        "een de"
      ]
    },
    {
      "title": "Een",
      "desc": "Een gebruik je bij één niet nader bepaald ding: een boek of een tas.",
      "samples": [
        [
          "een boek",
          "📖",
          "a book"
        ],
        [
          "een tas",
          "🎒",
          "a bag"
        ],
        [
          "een pen",
          "🖊️",
          "a pen"
        ]
      ],
      "prompt": "Vul in: Ik koop ___ pen.",
      "correct": "een",
      "wrong": [
        "het een",
        "de een"
      ]
    },
    {
      "title": "Meervoud",
      "desc": "Bij meer dan één ding verandert het woord vaak. Boek wordt boeken, stoel wordt stoelen.",
      "samples": [
        [
          "boek",
          "📖",
          "book"
        ],
        [
          "boeken",
          "📚",
          "books"
        ],
        [
          "stoelen",
          "🪑🪑",
          "chairs"
        ]
      ],
      "prompt": "Wat is het meervoud van boek?",
      "correct": "boeken",
      "wrong": [
        "boeks",
        "boekje"
      ]
    },
    {
      "title": "Ontkennen",
      "desc": "Niet ontkent vaak een werkwoord of eigenschap. Geen gebruik je bij bijvoorbeeld geen fiets.",
      "samples": [
        [
          "niet",
          "❌",
          "not"
        ],
        [
          "geen",
          "🚫",
          "no"
        ],
        [
          "nee",
          "👎",
          "no"
        ]
      ],
      "prompt": "Vul in: Ik heb ___ fiets.",
      "correct": "geen",
      "wrong": [
        "niet een",
        "nee een"
      ]
    },
    {
      "title": "Woordvolgorde",
      "desc": "In een gewone zin staat de persoonsvorm meestal op de tweede plaats: Ik lees een boek.",
      "samples": [
        [
          "ik lees",
          "📖",
          "I read"
        ],
        [
          "jij werkt",
          "🛠️",
          "you work"
        ],
        [
          "wij lopen",
          "🚶",
          "we walk"
        ]
      ],
      "prompt": "Welke zin heeft de juiste volgorde?",
      "correct": "Ik lees een boek.",
      "wrong": [
        "Ik een boek lees.",
        "Lees ik een boek."
      ]
    },
    {
      "title": "Vragen maken",
      "desc": "Bij een ja-nee-vraag staat het werkwoord meestal vooraan: Heb jij een pen?",
      "samples": [
        [
          "heb jij",
          "❓",
          "do you have"
        ],
        [
          "ben jij",
          "❓",
          "are you"
        ],
        [
          "werk jij",
          "❓",
          "do you work"
        ]
      ],
      "prompt": "Welke zin is een ja-nee-vraag?",
      "correct": "Heb jij een pen?",
      "wrong": [
        "Jij hebt een pen.",
        "Een pen jij hebt."
      ]
    }
  ],
  "14": [
    {
      "title": "Begroeten",
      "desc": "Begin een gesprek met een groet. Kies een groet die bij het moment past.",
      "samples": [
        [
          "hallo",
          "👋",
          "hello"
        ],
        [
          "goedemorgen",
          "🌅",
          "good morning"
        ],
        [
          "doei",
          "👋",
          "bye"
        ]
      ],
      "prompt": "Het is 08:00. Welke groet past?",
      "correct": "Goedemorgen.",
      "wrong": [
        "Goedenavond.",
        "Welterusten."
      ]
    },
    {
      "title": "Kennismaken",
      "desc": "Vertel je naam en vraag de naam van de ander.",
      "samples": [
        [
          "hoe heet je",
          "❓",
          "what is your name"
        ],
        [
          "ik heet",
          "🙋",
          "my name is"
        ],
        [
          "aangenaam",
          "🤝",
          "nice to meet you"
        ]
      ],
      "prompt": "Iemand vraagt: Hoe heet je? Wat antwoord je?",
      "correct": "Ik heet Sam.",
      "wrong": [
        "Ik ben tien uur.",
        "Ik heb een fiets."
      ]
    },
    {
      "title": "Hoe gaat het?",
      "desc": "Je kunt kort antwoorden hoe het met je gaat. Vraag ook naar de ander.",
      "samples": [
        [
          "goed",
          "👍",
          "well"
        ],
        [
          "prima",
          "😊",
          "fine"
        ],
        [
          "niet zo goed",
          "😕",
          "not so well"
        ]
      ],
      "prompt": "Iemand vraagt hoe het gaat. Welke reactie past?",
      "correct": "Goed, dank je.",
      "wrong": [
        "Ik heet maandag.",
        "Tot ziens gisteren."
      ]
    },
    {
      "title": "Om hulp vragen",
      "desc": "Leg kort uit wat je nodig hebt. Vraag vriendelijk of iemand kan helpen.",
      "samples": [
        [
          "hulp",
          "🤝",
          "help"
        ],
        [
          "alsjeblieft",
          "🙏",
          "please"
        ],
        [
          "bedankt",
          "🙏",
          "thanks"
        ]
      ],
      "prompt": "Welke zin is een verzoek om hulp?",
      "correct": "Kun je mij helpen?",
      "wrong": [
        "Ik heb geen vraag.",
        "Ik ga naar huis."
      ]
    },
    {
      "title": "Niet verstaan",
      "desc": "Zeg dat je het niet verstaat en vraag of iemand langzamer kan praten.",
      "samples": [
        [
          "langzaam",
          "🐢",
          "slowly"
        ],
        [
          "herhalen",
          "🔁",
          "repeat"
        ],
        [
          "luisteren",
          "👂",
          "listen"
        ]
      ],
      "prompt": "Iemand praat te snel. Wat vraag je?",
      "correct": "Kun je langzamer praten?",
      "wrong": [
        "Kun je sneller lopen?",
        "Waar is mijn tas?"
      ]
    },
    {
      "title": "Aan de telefoon",
      "desc": "Noem je naam. Vertel waarom je belt. Sluit het gesprek beleefd af.",
      "samples": [
        [
          "telefoon",
          "📞",
          "telephone"
        ],
        [
          "hallo",
          "👋",
          "hello"
        ],
        [
          "tot ziens",
          "👋",
          "goodbye"
        ]
      ],
      "prompt": "Wat zeg je aan het begin van een telefoongesprek?",
      "correct": "Hallo, met Sam.",
      "wrong": [
        "Dag, ik hang op.",
        "Ik hoor niets en zeg niets."
      ]
    },
    {
      "title": "Een afspraak maken",
      "desc": "Spreek een dag en tijd af. Herhaal de afspraak zodat die duidelijk is.",
      "samples": [
        [
          "afspraak",
          "📅",
          "appointment"
        ],
        [
          "morgen",
          "➡️",
          "tomorrow"
        ],
        [
          "uur",
          "🕐",
          "hour"
        ]
      ],
      "prompt": "Welke reactie bevestigt een afspraak?",
      "correct": "Morgen om tien uur is goed.",
      "wrong": [
        "Ik weet niets.",
        "Ik ben een boek."
      ]
    },
    {
      "title": "In de winkel",
      "desc": "Vraag beleefd naar een product of de prijs. Bedank de medewerker.",
      "samples": [
        [
          "prijs",
          "🏷️",
          "price"
        ],
        [
          "kaas",
          "🧀",
          "cheese"
        ],
        [
          "bedankt",
          "🙏",
          "thanks"
        ]
      ],
      "prompt": "Welke vraag stel je om de prijs te weten?",
      "correct": "Hoeveel kost dit?",
      "wrong": [
        "Hoe heet je?",
        "Waar woon je?"
      ]
    },
    {
      "title": "Op school",
      "desc": "Vraag je docent om extra uitleg als je iets niet snapt.",
      "samples": [
        [
          "docent",
          "🧑‍🏫",
          "teacher"
        ],
        [
          "vraag",
          "❓",
          "question"
        ],
        [
          "uitleg",
          "💬",
          "explanation"
        ]
      ],
      "prompt": "Welke zin past bij extra uitleg vragen?",
      "correct": "Kun je dat nog een keer uitleggen?",
      "wrong": [
        "Ik koop een kaartje.",
        "Ik ga slapen."
      ]
    },
    {
      "title": "Op stage",
      "desc": "Vertel wat je hebt gedaan en vraag wat je hierna moet doen.",
      "samples": [
        [
          "taak",
          "📋",
          "task"
        ],
        [
          "klaar",
          "✅",
          "finished"
        ],
        [
          "collega",
          "👥",
          "colleague"
        ]
      ],
      "prompt": "Je bent klaar met je taak. Wat vraag je?",
      "correct": "Wat kan ik nu doen?",
      "wrong": [
        "Hoeveel kost een appel?",
        "Waar is mijn bed?"
      ]
    },
    {
      "title": "Beleefd afsluiten",
      "desc": "Bedank de ander en neem afscheid. Tot morgen gebruik je als je iemand morgen weer ziet.",
      "samples": [
        [
          "dank je",
          "🙏",
          "thank you"
        ],
        [
          "tot morgen",
          "📅",
          "see you tomorrow"
        ],
        [
          "doei",
          "👋",
          "bye"
        ]
      ],
      "prompt": "Je ziet de ander morgen weer. Wat zeg je?",
      "correct": "Tot morgen.",
      "wrong": [
        "Goedemorgen gisteren.",
        "Ik heet morgen."
      ]
    }
  ],
  "15": [
    {
      "title": "Woorden lezen",
      "desc": "Lees van links naar rechts. Kijk naar alle letters van het woord.",
      "samples": [
        [
          "bal",
          "⚽",
          "ball"
        ],
        [
          "boek",
          "📖",
          "book"
        ],
        [
          "huis",
          "🏠",
          "house"
        ]
      ],
      "prompt": "Welk woord hoort bij een gebouw waarin je woont?",
      "correct": "huis",
      "wrong": [
        "bal",
        "boek"
      ]
    },
    {
      "title": "Letters combineren",
      "desc": "Voeg letters samen tot een woord. B-o-e-k wordt boek.",
      "samples": [
        [
          "boek",
          "📖",
          "book"
        ],
        [
          "pen",
          "🖊️",
          "pen"
        ],
        [
          "tas",
          "🎒",
          "bag"
        ]
      ],
      "prompt": "Welk woord ontstaat uit p-e-n?",
      "correct": "pen",
      "wrong": [
        "pan",
        "nap"
      ]
    },
    {
      "title": "Korte zinnen lezen",
      "desc": "Lees de zin helemaal. Zoek wie iets doet en wat die persoon doet.",
      "samples": [
        [
          "Ik lees.",
          "📖",
          "I read."
        ],
        [
          "Ik loop.",
          "🚶",
          "I walk."
        ],
        [
          "Ik slaap.",
          "🛏️",
          "I sleep."
        ]
      ],
      "prompt": "Sam leest een boek. Wat doet Sam?",
      "correct": "lezen",
      "wrong": [
        "lopen",
        "slapen"
      ]
    },
    {
      "title": "Hoofdletters",
      "desc": "Begin een zin met een hoofdletter. Namen krijgen ook een hoofdletter.",
      "samples": [
        [
          "Sam",
          "👤",
          "Sam"
        ],
        [
          "Nederland",
          "🇳🇱",
          "Netherlands"
        ],
        [
          "Hallo.",
          "👋",
          "Hello."
        ]
      ],
      "prompt": "Welke zin begint met een hoofdletter?",
      "correct": "Ik lees.",
      "wrong": [
        "ik lees.",
        "ik Lees."
      ]
    },
    {
      "title": "Punt en vraagteken",
      "desc": "Een gewone mededeling eindigt vaak met een punt. Een vraag eindigt met een vraagteken.",
      "samples": [
        [
          "punt",
          ". ",
          "full stop"
        ],
        [
          "vraagteken",
          "❓",
          "question mark"
        ],
        [
          "Hoe heet je?",
          "💬",
          "What is your name?"
        ]
      ],
      "prompt": "Welk teken hoort achter Hoe gaat het___?",
      "correct": "?",
      "wrong": [
        ".",
        ","
      ]
    },
    {
      "title": "Naam en adres",
      "desc": "Op een formulier vul je je eigen gegevens in. Deel die alleen als dat nodig en veilig is.",
      "samples": [
        [
          "naam",
          "👤",
          "name"
        ],
        [
          "adres",
          "🏠",
          "address"
        ],
        [
          "postcode",
          "✉️",
          "postal code"
        ]
      ],
      "prompt": "Bij welk veld schrijf je hoe je heet?",
      "correct": "naam",
      "wrong": [
        "postcode",
        "telefoonnummer"
      ]
    },
    {
      "title": "Een bericht lezen",
      "desc": "Lees eerst wie het bericht stuurt en welke informatie belangrijk is.",
      "samples": [
        [
          "bericht",
          "💬",
          "message"
        ],
        [
          "morgen",
          "➡️",
          "tomorrow"
        ],
        [
          "school",
          "🏫",
          "school"
        ]
      ],
      "prompt": "Bericht: Morgen begint de les om 09:00. Hoe laat begint de les?",
      "correct": "negen uur",
      "wrong": [
        "acht uur",
        "tien uur"
      ]
    },
    {
      "title": "Een kort bericht schrijven",
      "desc": "Begin met een groet. Schrijf kort wat je wilt zeggen en sluit vriendelijk af.",
      "samples": [
        [
          "hallo",
          "👋",
          "hello"
        ],
        [
          "bedankt",
          "🙏",
          "thanks"
        ],
        [
          "groet",
          "✉️",
          "greeting"
        ]
      ],
      "prompt": "Welk bericht is duidelijk voor je docent?",
      "correct": "Hallo, ik ben ziek en kom vandaag niet.",
      "wrong": [
        "Hallo, iets met misschien.",
        "Nee, groen, stoel."
      ]
    },
    {
      "title": "Een formulier lezen",
      "desc": "Bekijk het label van elk veld. Naam is iets anders dan geboortedatum.",
      "samples": [
        [
          "formulier",
          "📋",
          "form"
        ],
        [
          "datum",
          "📅",
          "date"
        ],
        [
          "handtekening",
          "✍️",
          "signature"
        ]
      ],
      "prompt": "Waar vul je je geboortedag, maand en jaar in?",
      "correct": "geboortedatum",
      "wrong": [
        "naam",
        "straat"
      ]
    },
    {
      "title": "Een instructie lezen",
      "desc": "Volg de stappen in de juiste volgorde. Eerst betekent voordat iets anders gebeurt. Laatst betekent kort geleden.",
      "samples": [
        [
          "eerst",
          "1️⃣",
          "first"
        ],
        [
          "daarna",
          "2️⃣",
          "then"
        ],
        [
          "laatst",
          "🕰️",
          "recently"
        ]
      ],
      "prompt": "Lees: Eerst opslaan, daarna sluiten. Wat doe je eerst?",
      "correct": "opslaan",
      "wrong": [
        "sluiten",
        "uitzetten"
      ]
    },
    {
      "title": "Een korte e-mail",
      "desc": "Een e-mail heeft vaak een onderwerp, een begroeting, een bericht en een afsluiting.",
      "samples": [
        [
          "onderwerp",
          "🏷️",
          "subject"
        ],
        [
          "bericht",
          "✉️",
          "message"
        ],
        [
          "groet",
          "👋",
          "greeting"
        ]
      ],
      "prompt": "Wat is een duidelijk onderwerp voor een ziekmelding?",
      "correct": "Ziekmelding",
      "wrong": [
        "Hallo allemaal iets",
        "Groen"
      ]
    }
  ]
};
const extraGlossRows = ["maandag|понеділок|الاثنين|Monday|poniedziałek|pazartesi|Isniin|ሰኑይ|دوشنبه|دوشنبه|lunes|الاثنين|mandag", "dinsdag|вівторок|الثلاثاء|Tuesday|wtorek|salı|Talaado|ሰሉስ|سه‌شنبه|سه‌شنبه|martes|الثلاث|tirsdag", "woensdag|середа|الأربعاء|Wednesday|środa|çarşamba|Arbaco|ረቡዕ|چهارشنبه|چهارشنبه|miércoles|الأربع|onsdag", "donderdag|четвер|الخميس|Thursday|czwartek|perşembe|Khamiis|ሓሙስ|پنج‌شنبه|پنج‌شنبه|jueves|الخميس|torsdag", "vrijdag|п'ятниця|الجمعة|Friday|piątek|cuma|Jimce|ዓርቢ|جمعه|جمعه|viernes|الجمعة|fredag", "zaterdag|субота|السبت|Saturday|sobota|cumartesi|Sabti|ቀዳም|شنبه|شنبه|sábado|السبت|lørdag", "zondag|неділя|الأحد|Sunday|niedziela|pazar|Axad|ሰንበት|یکشنبه|یکشنبه|domingo|الحد|søndag", "vandaag|сьогодні|اليوم|today|dzisiaj|bugün|maanta|ሎሚ|امروز|امروز|hoy|اليوم|i dag", "morgen|завтра|غدًا|tomorrow|jutro|yarın|berri|ጽባሕ|فردا|فردا|mañana|غدا|i morgen", "gisteren|вчора|أمس|yesterday|wczoraj|dün|shalay|ትማሊ|دیروز|دیروز|ayer|البارح|i går", "januari|січень|يناير|January|styczeń|ocak|Janaayo|ጥሪ|جنوری|ژانویه|enero|يناير|januar", "februari|лютий|فبراير|February|luty|şubat|Febraayo|ለካቲት|فبروری|فوریه|febrero|فبراير|februar", "maart|березень|مارس|March|marzec|mart|Maarso|መጋቢት|مارچ|مارس|marzo|مارس|marts", "april|квітень|أبريل|April|kwiecień|nisan|Abriil|ሚያዝያ|اپریل|آوریل|abril|أبريل|april", "mei|травень|مايو|May|maj|mayıs|May|ግንቦት|می|مه|mayo|ماي|maj", "juni|червень|يونيو|June|czerwiec|haziran|Juun|ሰነ|جون|ژوئن|junio|يونيو|juni", "juli|липень|يوليو|July|lipiec|temmuz|Luulyo|ሓምለ|جولای|ژوئیه|julio|يوليوز|juli", "augustus|серпень|أغسطس|August|sierpień|ağustos|Agoosto|ነሓሰ|اگست|اوت|agosto|غشت|august", "september|вересень|سبتمبر|September|wrzesień|eylül|Sebtembar|መስከረም|سپتمبر|سپتامبر|septiembre|شتنبر|september", "oktober|жовтень|أكتوبر|October|październik|ekim|Oktoobar|ጥቅምቲ|اکتوبر|اکتبر|octubre|أكتوبر|oktober", "november|листопад|نوفمبر|November|listopad|kasım|Nofembar|ሕዳር|نومبر|نوامبر|noviembre|نونبر|november", "december|грудень|ديسمبر|December|grudzień|aralık|Diseembar|ታሕሳስ|دسمبر|دسامبر|diciembre|دجنبر|december", "uur|година|ساعة|hour|godzina|saat|saacad|ሰዓት|ساعت|ساعت|hora|ساعة|time", "minuut|хвилина|دقيقة|minute|minuta|dakika|daqiiqad|ደቒቕ|دقیقه|دقیقه|minuto|دقيقة|minut", "hoofd|голова|رأس|head|głowa|baş|madax|ርእሲ|سر|سر|cabeza|راس|hoved", "oog|око|عين|eye|oko|göz|il|ዓይኒ|چشم|چشم|ojo|عين|øje", "neus|ніс|أنف|nose|nos|burun|san|ኣፍንጫ|بینی|بینی|nariz|نيف|næse", "mond|рот|فم|mouth|usta|ağız|af|ኣፍ|دهان|دهان|boca|فم|mund", "oor|вухо|أذن|ear|ucho|kulak|dheg|እዝኒ|گوش|گوش|oreja|ودن|øre", "tand|зуб|سن|tooth|ząb|diş|ilig|ስኒ|دندان|دندان|diente|سن|tand", "arm|рука|ذراع|arm|ramię|kol|gacan|ቅልጽም|بازو|بازو|brazo|دراع|arm", "hand|кисть руки|يد|hand|dłoń|el|gacan|ኢድ|دست|دست|mano|يد|hånd", "vinger|палець|إصبع|finger|palec|parmak|far|ኣጻብዕ|انگشت|انگشت|dedo|صبع|finger", "been|нога|ساق|leg|noga|bacak|lug|እግሪ|پا|پا|pierna|رجل|ben", "voet|ступня|قدم|foot|stopa|ayak|cag|እግሪ|کف پا|پا|pie|رجل|fod", "knie|коліно|ركبة|knee|kolano|diz|jilib|ብርኪ|زانو|زانو|rodilla|ركبة|knæ", "zeep|мило|صابون|soap|mydło|sabun|saabuun|ሳሙና|صابون|صابون|jabón|صابون|sæbe", "pijn|біль|ألم|pain|ból|ağrı|xanuun|ቃንዛ|درد|درد|dolor|وجع|smerte", "ziek|хворий|مريض|ill|chory|hasta|xanuunsan|ሕሙም|مریض|بیمار|enfermo|مريض|syg", "dokter|лікар|طبيب|doctor|lekarz|doktor|dhakhtar|ሓኪም|داکتر|پزشک|médico|طبيب|læge", "moeder|мати|أم|mother|matka|anne|hooyo|ኣደ|مادر|مادر|madre|ماما|mor", "vader|батько|أب|father|ojciec|baba|aabbe|ኣቦ|پدر|پدر|padre|بابا|far", "broer|брат|أخ|brother|brat|erkek kardeş|walaal lab|ሓው|برادر|برادر|hermano|خو|bror", "zus|сестра|أخت|sister|siostra|kız kardeş|walaal dhedig|ሓፍቲ|خواهر|خواهر|hermana|خت|søster", "oma|бабуся|جدة|grandmother|babcia|büyükanne|ayeeyo|ዓባይ|مادرکلان|مادربزرگ|abuela|جدة|bedstemor", "opa|дідусь|جد|grandfather|dziadek|dede|awoowe|ኣቦሓጎ|پدرکلان|پدربزرگ|abuelo|جد|bedstefar", "familie|родина|عائلة|family|rodzina|aile|qoys|ስድራቤት|فامیل|خانواده|familia|عائلة|familie", "vriend|друг|صديق|friend|przyjaciel|arkadaş|saaxiib|ዓርኪ|دوست|دوست|amigo|صاحب|ven", "buren|сусіди|جيران|neighbours|sąsiedzi|komşular|deris|ጎረባብቲ|همسایه‌ها|همسایه‌ها|vecinos|جيران|naboer", "brood|хліб|خبز|bread|chleb|ekmek|rooti|ባኒ|نان|نان|pan|خبز|brød", "kaas|сир|جبن|cheese|ser|peynir|farmaajo|ፎርማጆ|پنیر|پنیر|queso|فرماج|ost", "ei|яйце|بيضة|egg|jajko|yumurta|ukun|እንቋቑሖ|تخم مرغ|تخم‌مرغ|huevo|بيضة|æg", "appel|яблуко|تفاحة|apple|jabłko|elma|tufaax|ቱፋሕ|سیب|سیب|manzana|تفاحة|æble", "banaan|банан|موزة|banana|banan|muz|moos|ሙዝ|کیله|موز|plátano|بنانة|banan", "wortel|морква|جزر|carrot|marchew|havuç|karooto|ካሮቲ|زردک|هویج|zanahoria|خيزو|gulerod", "water|вода|ماء|water|woda|su|biyo|ማይ|آب|آب|agua|ما|vand", "melk|молоко|حليب|milk|mleko|süt|caano|ጸባ|شیر|شیر|leche|حليب|mælk", "koffie|кава|قهوة|coffee|kawa|kahve|bun|ቡን|قهوه|قهوه|café|قهوة|kaffe", "thee|чай|شاي|tea|herbata|çay|shaah|ሻሂ|چای|چای|té|أتاي|te", "soep|суп|حساء|soup|zupa|çorba|maraq|ሾርባ|شوربا|سوپ|sopa|شوربة|suppe", "rijst|рис|أرز|rice|ryż|pirinç|bariis|ሩዝ|برنج|برنج|arroz|روز|ris", "vis|риба|سمك|fish|ryba|balık|kalluun|ዓሳ|ماهی|ماهی|pescado|حوت|fisk", "lepel|ложка|ملعقة|spoon|łyżka|kaşık|qaaddo|ማንካ|قاشق|قاشق|cuchara|معلقة|ske", "huis|будинок|بيت|house|dom|ev|guri|ገዛ|خانه|خانه|casa|دار|hus", "deur|двері|باب|door|drzwi|kapı|albaab|ማዕጾ|دروازه|در|puerta|باب|dør", "stoel|стілець|كرسي|chair|krzesło|sandalye|kursi|ወንበር|چوکی|صندلی|silla|كرسي|stol", "keuken|кухня|مطبخ|kitchen|kuchnia|mutfak|jiko|ክሽነ|آشپزخانه|آشپزخانه|cocina|كوزينة|køkken", "bed|ліжко|سرير|bed|łóżko|yatak|sariir|ዓራት|تخت|تخت|cama|ناموسية|seng", "raam|вікно|نافذة|window|okno|pencere|daaqad|መስኮት|کلکین|پنجره|ventana|شرجم|vindue", "winkel|магазин|متجر|shop|sklep|mağaza|dukaan|ድኳን|دکان|مغازه|tienda|حانوت|butik", "prijs|ціна|سعر|price|cena|fiyat|qiime|ዋጋ|قیمت|قیمت|precio|ثمن|pris", "geld|гроші|مال|money|pieniądze|para|lacag|ገንዘብ|پول|پول|dinero|فلوس|penge", "betalen|платити|يدفع|pay|płacić|ödemek|bixin|ምኽፋል|پرداختن|پرداختن|pagar|يخلص|betale", "schoen|черевик|حذاء|shoe|but|ayakkabı|kabo|ጫማ|بوت|کفش|zapato|صباط|sko", "fiets|велосипед|دراجة|bicycle|rower|bisiklet|baaskiil|ብሽክለታ|بایسکل|دوچرخه|bicicleta|بيكالة|cykel", "bus|автобус|حافلة|bus|autobus|otobüs|bas|ኣውቶቡስ|بس|اتوبوس|autobús|طوبيس|bus", "trein|поїзд|قطار|train|pociąg|tren|tareen|ባቡር|قطار|قطار|tren|تران|tog", "station|станція|محطة|station|stacja|istasyon|saldhig|መደበር|ایستگاه|ایستگاه|estación|محطة|station", "links|ліворуч|يسار|left|lewo|sol|bidix|ጸጋም|چپ|چپ|izquierda|ليسر|venstre", "rechts|праворуч|يمين|right|prawo|sağ|midig|የማን|راست|راست|derecha|ليمن|højre", "school|школа|مدرسة|school|szkoła|okul|dugsi|ቤት ትምህርቲ|مکتب|مدرسه|escuela|مدرسة|skole", "boek|книга|كتاب|book|książka|kitap|buug|መጽሓፍ|کتاب|کتاب|libro|كتاب|bog", "pen|ручка|قلم|pen|długopis|kalem|qalin|ብርዒ|قلم|خودکار|bolígrafo|ستيلو|pen", "docent|викладач|معلم|teacher|nauczyciel|öğretmen|macallin|መምህር|استاد|معلم|profesor|أستاذ|lærer", "student|студент|طالب|student|uczeń|öğrenci|arday|ተማሃራይ|شاگرد|دانشجو|estudiante|طالب|studerende", "vraag|питання|سؤال|question|pytanie|soru|su'aal|ሕቶ|سوال|سؤال|pregunta|سؤال|spørgsmål", "computer|комп'ютер|حاسوب|computer|komputer|bilgisayar|kombiyuutar|ኮምፒተር|کمپیوتر|رایانه|ordenador|كمبيوتر|computer", "hulp|допомога|مساعدة|help|pomoc|yardım|caawimo|ሓገዝ|کمک|کمک|ayuda|مساعدة|hjælp", "werkplek|робоче місце|مكان العمل|workplace|miejsce pracy|iş yeri|goob shaqo|ቦታ ስራሕ|محل کار|محل کار|lugar de trabajo|بلاصة الخدمة|arbejdsplads", "collega|колега|زميل|colleague|kolega|iş arkadaşı|saaxiib shaqo|መሳርሕቲ|همکار|همکار|colega|زميل|kollega", "leren|вчитися|يتعلم|learn|uczyć się|öğrenmek|barasho|ምምሃር|یاد گرفتن|یاد گرفتن|aprender|يتعلم|lære", "gevaar|небезпека|خطر|danger|niebezpieczeństwo|tehlike|khatar|ሓደጋ|خطر|خطر|peligro|خطر|fare", "klaar|готовий|جاهز|finished|gotowe|hazır|diyaar|ድሉው|آماده|آماده|listo|واجد|færdig", "ik|я|أنا|I|ja|ben|aniga|ኣነ|من|من|yo|أنا|jeg", "jij|ти|أنت|you|ty|sen|adiga|ንስኻ / ንስኺ|تو|تو|tú|نتا / نتي|du", "wij|ми|نحن|we|my|biz|annaga|ንሕና|ما|ما|nosotros|حنا|vi", "hij|він|هو|he|on|o|isaga|ንሱ|او|او|él|هو|han", "zij|вона|هي|she|ona|o|iyada|ንሳ|او|او|ella|هي|hun", "lezen|читати|يقرأ|read|czytać|okumak|akhrin|ምንባብ|خواندن|خواندن|leer|يقرا|læse", "schrijven|писати|يكتب|write|pisać|yazmak|qorid|ምጽሓፍ|نوشتن|نوشتن|escribir|يكتب|skrive", "lopen|ходити|يمشي|walk|chodzić|yürümek|socod|ምኻድ|راه رفتن|راه رفتن|caminar|يمشي|gå", "niet|не|لا|not|nie|değil|ma|ኣይ…ን|نه|نه|no|ما…ش|ikke", "naam|ім'я|اسم|name|imię|isim|magac|ስም|نام|نام|nombre|سمية|navn", "adres|адреса|عنوان|address|adres|adres|cinwaan|ኣድራሻ|آدرس|نشانی|dirección|عنوان|adresse", "bericht|повідомлення|رسالة|message|wiadomość|mesaj|farriin|መልእኽቲ|پیام|پیام|mensaje|ميساج|besked", "datum|дата|تاريخ|date|data|tarih|taariikh|ዕለት|تاریخ|تاریخ|fecha|تاريخ|dato", "aankomst|прибуття|وصول|arrival|przyjazd|varış|imaansho|ምብጻሕ|رسیدن|رسیدن|llegada|وصول|ankomst", "aardappel|картопля|بطاطا|potato|ziemniak|patates|baradho|ድንሽ|کچالو|سیب‌زمینی|patata|بطاطا|kartoffel", "afspraak|домовленість|موعد|appointment|spotkanie|randevu|ballan|ቆጸራ|قرار ملاقات|قرار ملاقات|cita|موعد|aftale", "allergie|алергія|حساسية|allergy|alergia|alerji|xasaasiyad|ኣለርጂ|حساسیت|حساسیت|alergia|حساسية|allergi", "auto|автомобіль|سيارة|car|samochód|araba|baabuur|መኪና|موتر|ماشین|coche|طوموبيل|bil", "baas|керівник|رئيس|manager|szef|patron|maamule|ሓላፊ|رئیس|رئیس|jefe|ريس|chef", "bank|диван|أريكة|sofa|kanapa|kanepe|fadhiga|ሶፋ|کوچ|مبل|sofá|صالون|sofa", "begeleider|наставник|مشرف|supervisor|opiekun|rehber|hagaha|መምርሒ|رهنما|راهنما|tutor|مؤطر|vejleder", "begin|початок|بداية|start|początek|başlangıç|bilow|መጀመርታ|آغاز|آغاز|inicio|بداية|start", "begrijpen|розуміти|يفهم|understand|rozumieć|anlamak|fahmid|ምርዳእ|فهمیدن|فهمیدن|entender|يفهم|forstå", "binnen|усередині|داخل|inside|wewnątrz|içeride|gudaha|ውሽጢ|داخل|داخل|dentro|داخل|indenfor", "boeken|книги|كتب|books|książki|kitaplar|buugaag|መጻሕፍቲ|کتاب‌ها|کتاب‌ها|libros|كتب|bøger", "bon|чек|إيصال|receipt|paragon|fiş|rasiid|ቅብሊት|رسید|رسید|recibo|تيكي|kvittering", "borstel|щітка|فرشاة|brush|szczotka|fırça|burush|ብራሽ|برس|برس|cepillo|فرشاة|børste", "boterham|бутерброд|شطيرة|sandwich|kanapka|sandviç|sandwij|ሳንድዊች|ساندویچ|ساندویچ|bocadillo|ساندويتش|sandwich", "broek|штани|سروال|trousers|spodnie|pantolon|surwaal|ስረ|پتلون|شلوار|pantalones|سروال|bukser", "buiten|зовні|خارج|outside|na zewnątrz|dışarıda|bannaanka|ደገ|بیرون|بیرون|fuera|برا|udenfor", "chauffeur|водій|سائق|driver|kierowca|şoför|darawal|መራሕ መኪና|راننده|راننده|conductor|شيفور|chauffør", "daarna|потім|بعد ذلك|then|potem|sonra|kadib|ድሕሪኡ|بعد از آن|بعد از آن|después|من بعد|derefter", "dak|дах|سقف|roof|dach|çatı|saqaf|ናሕሲ|بام|سقف|tejado|سطح|tag", "deken|ковдра|بطانية|blanket|koc|battaniye|buste|ኮቦርታ|کمپل|پتو|manta|مانطة|tæppe", "douche|душ|دش|shower|prysznic|duş|qubays|ሻወር|دوش|دوش|ducha|دوش|bruser", "eerst|спочатку|أولًا|first|najpierw|önce|marka hore|መጀመርታ|اول|اول|primero|فاللول|først", "einde|кінець|نهاية|end|koniec|son|dhammaad|መወዳእታ|پایان|پایان|fin|نهاية|slut", "eten|їсти|يأكل|eat|jeść|yemek|cunid|ምብላዕ|خوردن|خوردن|comer|ياكل|spise", "formulier|формуляр|استمارة|form|formularz|form|foom|ቅጥዒ|فورم|فرم|formulario|فورميلير|formular", "gang|коридор|ممر|corridor|korytarz|koridor|marin|መተሓላለፊ|دهلیز|راهرو|pasillo|كولوار|gang", "gezin|сім'я|أسرة|family household|rodzina|aile|qoys|ስድራቤት|خانواده|خانواده|familia|عائلة|familie", "glas|склянка|كأس|glass|szklanka|bardak|koob|ብርጭቆ|گیلاس|لیوان|vaso|كاس|glas", "goedkoop|дешевий|رخيص|cheap|tani|ucuz|jaban|ርካሽ|ارزان|ارزان|barato|رخيص|billig", "gram|грам|غرام|gram|gram|gram|garaam|ግራም|گرام|گرم|gramo|غرام|gram", "groet|привітання|تحية|greeting|pozdrowienie|selam|salaan|ሰላምታ|سلام|سلام|saludo|سلام|hilsen", "halte|зупинка|موقف|stop|przystanek|durak|joogsiga|መደበር|ایستگاه|ایستگاه|parada|محطة|stoppested", "hamer|молоток|مطرقة|hammer|młotek|çekiç|dubbe|መዶሻ|چکش|چکش|martillo|مطرقة|hammer", "handtekening|підпис|توقيع|signature|podpis|imza|saxiix|ፊርማ|امضا|امضا|firma|توقيع|underskrift", "helpen|допомагати|يساعد|help|pomagać|yardım etmek|caawin|ምሕጋዝ|کمک کردن|کمک کردن|ayudar|يعاون|hjælpe", "herhalen|повторювати|يكرر|repeat|powtarzać|tekrarlamak|ku celin|ምድጋም|تکرار کردن|تکرار کردن|repetir|يعاود|gentage", "huur|орендна плата|إيجار|rent|czynsz|kira|kiro|ክራይ|کرایه|اجاره|alquiler|كرا|husleje", "kaartje|квиток|تذكرة|ticket|bilet|bilet|tigidh|ቲኬት|تکت|بلیت|billete|تيكي|billet", "kabel|кабель|كابل|cable|kabel|kablo|fiilo|ገመድ|کیبل|کابل|cable|كابل|kabel", "kassa|каса|صندوق الدفع|checkout|kasa|kasa|qasnadda|ካሻ|صندوق|صندوق|caja|كاسة|kasse", "kilo|кілограм|كيلوغرام|kilogram|kilogram|kilogram|kiilo|ኪሎ|کیلو|کیلو|kilo|كيلو|kilo", "klant|клієнт|زبون|customer|klient|müşteri|macmiil|ዓሚል|مشتری|مشتری|cliente|زبون|kunde", "klas|клас|صف|class|klasa|sınıf|fasal|ክፍሊ|صنف|کلاس|clase|قسم|klasse", "koelkast|холодильник|ثلاجة|fridge|lodówka|buzdolabı|qaboojiye|መዝሓሊ|یخچال|یخچال|nevera|ثلاجة|køleskab", "komkommer|огірок|خيار|cucumber|ogórek|salatalık|qajaar|ኩኩምበር|بادرنگ|خیار|pepino|خيار|agurk", "koorts|лихоманка|حمّى|fever|gorączka|ateş|qandho|ረስኒ|تب|تب|fiebre|سخانة|feber", "kop|чашка|فنجان|cup|filiżanka|fincan|koob|ኩባያ|پیاله|فنجان|taza|فنجان|kop", "kussen|подушка|وسادة|pillow|poduszka|yastık|barkin|መተርኣስ|بالش|بالش|almohada|مخدة|pude", "lamp|лампа|مصباح|lamp|lampa|lamba|nal|መብራህቲ|چراغ|چراغ|lámpara|ضو|lampe", "langzaam|повільно|ببطء|slowly|powoli|yavaşça|si tartiib ah|ቀስ ኢልካ|آهسته|آهسته|despacio|بشوية|langsomt", "later|пізніше|لاحقًا|later|później|daha sonra|mar dambe|ጸኒሑ|بعدا|بعداً|más tarde|من بعد|senere", "les|урок|درس|lesson|lekcja|ders|cashar|ትምህርቲ|درس|درس|lección|درس|lektion", "lijst|список|قائمة|list|lista|liste|liis|ዝርዝር|لست|فهرست|lista|ليستة|liste", "lokaal|класна кімната|قاعة درس|classroom|sala lekcyjna|derslik|fasal|ክፍሊ ትምህርቲ|صنف درسی|کلاس درس|aula|قاعة|lokale", "luisteren|слухати|يستمع|listen|słuchać|dinlemek|dhageysi|ምስማዕ|گوش دادن|گوش دادن|escuchar|يسمع|lytte", "lunch|обід|غداء|lunch|obiad|öğle yemeği|qado|ምሳሕ|نان چاشت|ناهار|almuerzo|غدا|frokost", "maat|розмір|مقاس|size|rozmiar|beden|cabbir|ዓቐን|اندازه|اندازه|talla|قياس|størrelse", "maken|робити|يصنع|make|robić|yapmak|samayn|ምግባር|ساختن|ساختن|hacer|يصايب|lave", "mandje|кошик|سلة|basket|koszyk|sepet|dambiil|EN · basket|سبد|سبد|cesta|قفة|kurv", "melding|повідомлення|بلاغ|report|zgłoszenie|bildirim|wargelin|ሓበሬታ|گزارش|گزارش|aviso|بلاغ|melding", "muis|миша|فأرة|mouse|mysz|fare|jiir|ኣንጭዋ|ماوس|ماوس|ratón|سوري|mus", "munt|монета|عملة معدنية|coin|moneta|madeni para|qadaadiic|ሳንቲም|سکه|سکه|moneda|صرف|mønt", "onderwerp|тема|موضوع|subject|temat|konu|mawduuc|ኣርእስቲ|موضوع|موضوع|asunto|موضوع|emne", "opdracht|завдання|مهمة|task|zadanie|görev|hawl|ዕማም|وظیفه|تکلیف|tarea|مهمة|opgave", "opruimen|прибирати|يرتب|tidy up|sprzątać|toparlamak|hagaajin|ምጽራይ|مرتب کردن|مرتب کردن|ordenar|يرتب|rydde op", "ouders|батьки|والدان|parents|rodzice|ebeveynler|waalid|ወለዲ|والدین|والدین|padres|الوالدين|forældre", "pan|сковорода|مقلاة|pan|patelnia|tava|digsi|ጣውላ|تابه|ماهیتابه|sartén|مقلة|pande", "pardon|перепрошую|عذرًا|excuse me|przepraszam|affedersiniz|iga raalli noqo|ይቕሬታ|ببخشید|ببخشید|perdón|سمح لي|undskyld", "pauze|перерва|استراحة|break|przerwa|mola|nasasho|ዕረፍቲ|وقفه|استراحت|descanso|راحة|pause", "peer|груша|إجاصة|pear|gruszka|armut|baar|EN · pear|ناک|گلابی|pera|إجاص|pære", "perron|платформа|رصيف المحطة|platform|peron|peron|madal tareen|መደበር ባቡር|سکوی قطار|سکوی قطار|andén|رصيف المحطة|perron", "postcode|поштовий індекс|رمز بريدي|postal code|kod pocztowy|posta kodu|summad boosto|ኮድ ፖስታ|کد پستی|کد پستی|código postal|كود بوسطال|postnummer", "praten|говорити|يتحدث|talk|rozmawiać|konuşmak|hadal|ምዝራብ|گپ زدن|حرف زدن|hablar|يهضر|tale", "probleem|проблема|مشكلة|problem|problem|sorun|dhibaato|ጸገም|مشکل|مشکل|problema|مشكل|problem", "punt|крапка|نقطة|full stop|kropka|nokta|dhibic|ነጥቢ|نقطه|نقطه|punto|نقطة|punktum", "rechtdoor|прямо|إلى الأمام|straight ahead|prosto|dümdüz|toos|ትኽ ኢልካ|مستقیم|مستقیم|recto|نيشان|ligeud", "rooster|розклад|جدول|schedule|plan|program|jadwal|መደብ|تقسیم اوقات|برنامه|horario|برنامج|skema", "rust|відпочинок|راحة|rest|odpoczynek|dinlenme|nasasho|ዕረፍቲ|استراحت|استراحت|descanso|راحة|hvile", "sap|сік|عصير|juice|sok|meyve suyu|casiir|ጽማቕ|آب میوه|آب‌میوه|zumo|عصير|juice", "schaar|ножиці|مقص|scissors|nożyczki|makas|maqas|መቐስ|قیچی|قیچی|tijeras|مقص|saks", "scherm|екран|شاشة|screen|ekran|ekran|shaashad|ስክሪን|صفحه نمایش|صفحه‌نمایش|pantalla|شاشة|skærm", "schroevendraaier|викрутка|مفك براغي|screwdriver|śrubokręt|tornavida|kaashawiito|መፍትሒ ስክሩ|پیچ‌کش|پیچ‌گوشتی|destornillador|طورنوفيس|skruetrækker", "shirt|футболка|قميص|shirt|koszulka|tişört|shaati|ካምቻ|کمیس|تی‌شرت|camiseta|تيشورت|trøje", "spelen|грати|يلعب|play|bawić się|oynamak|ciyaar|ምጽዋት|بازی کردن|بازی کردن|jugar|يلعب|lege", "spoor|колія|سكة|track|tor|ray|jid tareen|መስመር ባቡር|خط آهن|ریل|vía|سكة|spor", "stage|стажування|تدريب عملي|internship|staż|staj|tababar shaqo|ልምምድ ስራሕ|کارآموزی|کارآموزی|prácticas|ستاج|praktik", "stap|крок|خطوة|step|krok|adım|tallaabo|ስጉምቲ|قدم|گام|paso|خطوة|trin", "stoelen|стільці|كراسٍ|chairs|krzesła|sandalyeler|kuraas|ወናብር|چوکی‌ها|صندلی‌ها|sillas|كراسي|stole", "stop|стоп|توقف|stop|stop|dur|joogso|ደው በል|توقف|توقف|alto|وقف|stop", "stuk|штука|قطعة|piece|sztuka|adet|xabbo|ቁራጽ|دانه|عدد|unidad|وحدة|styk", "supermarkt|супермаркет|سوبرماركت|supermarket|supermarket|süpermarket|suuq weyn|ሱፐርማርኬት|سوپرمارکت|سوپرمارکت|supermercado|سوبرمارشي|supermarked", "taak|завдання|مهمة|task|zadanie|görev|hawl|ዕማም|وظیفه|وظیفه|tarea|مهمة|opgave", "tandenborstel|зубна щітка|فرشاة أسنان|toothbrush|szczoteczka do zębów|diş fırçası|caday|መፋሒ ስኒ|برس دندان|مسواک|cepillo de dientes|فرشاة السنان|tandbørste", "tas|сумка|حقيبة|bag|torba|çanta|boorso|ቦርሳ|بکس|کیف|bolsa|صاك|taske", "taxi|таксі|سيارة أجرة|taxi|taksówka|taksi|taksi|ታክሲ|تکسی|تاکسی|taxi|طاكسي|taxa", "team|команда|فريق|team|zespół|takım|koox|ጉጅለ|تیم|تیم|equipo|فريق|hold", "telefoon|телефон|هاتف|telephone|telefon|telefon|taleefan|ተሌፎን|تیلیفون|تلفن|teléfono|تليفون|telefon", "toetsenbord|клавіатура|لوحة مفاتيح|keyboard|klawiatura|klavye|kiiboodh|ኪቦርድ|کیبورد|صفحه‌کلید|teclado|كلافيي|tastatur", "tomaat|помідор|طماطم|tomato|pomidor|domates|yaanyo|ኮሚደረ|بادنجان رومی|گوجه‌فرنگی|tomate|مطيشة|tomat", "uitleg|пояснення|شرح|explanation|wyjaśnienie|açıklama|sharaxaad|መግለጺ|توضیح|توضیح|explicación|شرح|forklaring", "vegetarisch|вегетаріанський|نباتي|vegetarian|wegetariański|vejetaryen|khudrad ku salaysan|ናይ ኣሕምልቲ|گیاهخواری|گیاه‌خواری|vegetariano|نباتي|vegetarisk", "veilig|безпечний|آمن|safe|bezpieczny|güvenli|ammaan|ውሑስ|مصون|امن|seguro|آمن|sikker", "vertraging|затримка|تأخير|delay|opóźnienie|gecikme|dib u dhac|ምድንጓይ|تأخیر|تأخیر|retraso|تأخير|forsinkelse", "vertrek|відправлення|مغادرة|departure|odjazd|kalkış|bixitaan|ምብጋስ|حرکت|حرکت|salida|انطلاق|afgang", "vraagteken|знак питання|علامة استفهام|question mark|znak zapytania|soru işareti|calaamad su'aal|ምልክት ሕቶ|علامت سوال|علامت سؤال|signo de interrogación|علامة استفهام|spørgsmålstegn", "waar|де|أين|where|gdzie|nerede|xaggee|ኣበይ|کجا|کجا|dónde|فين|hvor", "wandelen|гуляти|يتنزه|walk|spacerować|yürüyüş yapmak|socod|ምዝዋር|قدم زدن|قدم زدن|pasear|يتمشى|gå tur", "weg|дорога|طريق|road|droga|yol|waddo|መንገዲ|سرک|جاده|carretera|طريق|vej", "negen|дев'ять|تسعة|nine|dziewięć|dokuz|sagaal|ትሽዓተ|نه|نه|nueve|تسعود|ni", "kleinkind|онук або онука|حفيد أو حفيدة|grandchild|wnuk lub wnuczka|torun|ilmo uu dhalay ilmahaaga|ወዲ ወይ ጓል ውላድካ|نواسه|نوه|nieto o nieta|حفيد ولا حفيدة|barnebarn", "oom|дядько|عم أو خال|uncle|wujek lub stryj|amca veya dayı|adeer ama abti|ሓወቦ ወይ ኣኮ|کاکا یا ماما|عمو یا دایی|tío|عم ولا خال|onkel", "tante|тітка|عمة أو خالة|aunt|ciocia|hala veya teyze|eeddo ama habaryar|ኣሞ ወይ ሓትኖ|عمه یا خاله|عمه یا خاله|tía|عمة ولا خالة|tante", "kennis|знайомий|شخص تعرفه|acquaintance|znajomy|tanıdık|qof aad taqaan|ትፈልጦ ሰብ|آشنا|آشنا|conocido|شي واحد كتعرفو|bekendt", "kom je ook|ти теж прийдеш?|هل ستأتي أيضًا؟|will you come too?|czy też przyjdziesz?|sen de gelecek misin?|adiguna ma imanaysaa?|ንስኻ እውን ክትመጽእ ዲኻ?|تو هم می‌آیی؟|تو هم می‌آیی؟|¿vienes tú también?|واش حتى نتا غادي تجي؟|kommer du også?", "graag|із задоволенням|بكل سرور|gladly / please|chętnie|memnuniyetle|si farxad leh|ብሓጎስ|با خوشی|با کمال میل|con gusto|بكل فرح|gerne", "pas|банківська картка|بطاقة مصرفية|bank card|karta bankowa|banka kartı|kaarka bangiga|ካርድ ባንክ|کارت بانکی|کارت بانکی|tarjeta bancaria|كارط بنكية|betalingskort", "pinnen|платити карткою|الدفع بالبطاقة|pay by card|płacić kartą|kartla ödemek|kaarka ku bixi|ብካርድ ምኽፋል|با کارت پرداخت کردن|با کارت پرداخت کردن|pagar con tarjeta|خلص بالكارط|betale med kort", "ruilen|обмінювати|استبدال|exchange|wymieniać|değiştirmek|beddel|ምቕያር|تبدیل کردن|تعویض کردن|cambiar|بدل|bytte", "inchecken|реєструвати початок поїздки|تسجيل بداية الرحلة|check in|zarejestrować początek podróży|giriş kaydı yapmak|diiwaangeli bilowga safarka|መጀመርታ ጉዕዞ ምምዝጋብ|ثبت آغاز سفر|ثبت آغاز سفر|registrar el inicio del viaje|سجل بداية السفر|checke ind", "uitchecken|реєструвати кінець поїздки|تسجيل نهاية الرحلة|check out|zarejestrować koniec podróży|çıkış kaydı yapmak|diiwaangeli dhammaadka safarka|መወዳእታ ጉዕዞ ምምዝጋብ|ثبت پایان سفر|ثبت پایان سفر|registrar el final del viaje|سجل نهاية السفر|checke ud", "lees|читай|اقرأ|read!|czytaj|oku|akhri|ኣንብብ|بخوان|بخوان|lee|قرا|læs", "schrijf|пиши|اكتب|write!|pisz|yaz|qor|ጽሓፍ|بنویس|بنویس|escribe|كتب|skriv", "luister|слухай|استمع|listen!|słuchaj|dinle|dhagayso|ስማዕ|گوش کن|گوش کن|escucha|سمع|lyt", "afmelden|повідомити про відсутність|الإبلاغ عن الغياب|report absence|zgłosić nieobecność|devamsızlığı bildirmek|soo sheeg maqnaanshaha|ከምዘይትመጽእ ምሕባር|خبر دادن از غیابت|اطلاع دادن غیبت|avisar de una ausencia|خبرهم بالغياب|melde afbud", "overdracht|передавання справ|تسليم المهام|handover|przekazanie obowiązków|görev devri|wareejinta hawsha|ስራሕ ምርካብ|تحویل وظایف|تحویل کار|entrega de tareas|تسليم المهام|overlevering", "jij bent|ти є|أنت|you are|ty jesteś|sen ...sin|adigu waxaad tahay|ንስኻ ... ኢኻ|تو هستی|تو هستی|tú eres / estás|نتا|du er", "wij zijn|ми є|نحن|we are|my jesteśmy|biz ...iz|annagu waxaan nahay|ንሕና ... ኢና|ما هستیم|ما هستیم|somos / estamos|حنا|vi er", "ik heb|я маю|لديّ|I have|mam|benim var|waxaan leeyahay|ኣነ ... ኣለኒ|من دارم|من دارم|tengo|عندي|jeg har", "jij hebt|ти маєш|لديك|you have|masz|senin var|waxaad leedahay|ንስኻ ... ኣለካ|تو داری|تو داری|tienes|عندك|du har", "wij hebben|ми маємо|لدينا|we have|mamy|bizim var|waxaan leenahay|ንሕና ... ኣሎና|ما داریم|ما داریم|tenemos|عندنا|vi har", "de stoel|стілець|الكرسي|the chair|krzesło|sandalye|kursiga|እቲ ወንበር|چوکی|صندلی|la silla|الكرسي|stolen", "het huis|будинок|البيت|the house|dom|ev|guriga|እቲ ገዛ|خانه|خانه|la casa|الدار|huset", "de fiets|велосипед|الدراجة|the bicycle|rower|bisiklet|baaskiilka|እታ ብሽክለታ|بایسکل|دوچرخه|la bicicleta|البيكالة|cyklen", "een boek|книжка|كتاب|a book|książka|bir kitap|buug|መጽሓፍ|یک کتاب|یک کتاب|un libro|شي كتاب|en bog", "een tas|сумка|حقيبة|a bag|torba|bir çanta|boorso|ቦርሳ|یک بکس|یک کیف|una bolsa|شي صاك|en taske", "een pen|ручка|قلم|a pen|długopis|bir kalem|qalin|ብርዒ|یک قلم|یک خودکار|un bolígrafo|شي ستيلو|en kuglepen", "geen|жоден / немає|لا يوجد|no / not any|żaden / brak|hiç / yok|ma jiro|የለን|هیچ|هیچ|ningún / ninguna|ما كاينش|ingen / intet", "ik lees|я читаю|أنا أقرأ|I read|czytam|okuyorum|waan akhriyaa|ኣነ አንብብ|من می‌خوانم|من می‌خوانم|leo|كنقرا|jeg læser", "jij werkt|ти працюєш|أنت تعمل|you work|pracujesz|çalışıyorsun|waad shaqaysaa|ንስኻ ትሰርሕ|تو کار می‌کنی|تو کار می‌کنی|trabajas|كتخدم|du arbejder", "wij lopen|ми йдемо пішки|نحن نمشي|we walk|idziemy pieszo|yürüyoruz|waan soconnaa|ንሕና ንኸይድ|ما پیاده می‌رویم|ما راه می‌رویم|caminamos|كنمشيو|vi går", "heb jij|чи маєш ти?|هل لديك؟|do you have?|czy masz?|var mı?|ma leedahay?|... ኣለካ ድዩ?|آیا داری؟|آیا داری؟|¿tienes?|واش عندك؟|har du?", "ben jij|чи ти є?|هل أنت؟|are you?|czy jesteś?|sen ... misin?|ma tahay?|... ኢኻ ዲኻ?|آیا تو هستی؟|آیا تو هستی؟|¿eres / estás?|واش نتا؟|er du?", "werk jij|ти працюєш?|هل تعمل؟|do you work?|czy pracujesz?|çalışıyor musun?|ma shaqaysaa?|ትሰርሕ ዲኻ?|آیا کار می‌کنی؟|آیا کار می‌کنی؟|¿trabajas?|واش كتخدم؟|arbejder du?", "ik loop|я йду пішки|أنا أمشي|I walk|idę pieszo|yürüyorum|waan socdaa|ኣነ እኸይድ|من پیاده می‌روم|من راه می‌روم|camino|كنمشي|jeg går", "ik slaap|я сплю|أنا أنام|I sleep|śpię|uyuyorum|waan seexdaa|ኣነ እድቅስ|من می‌خوابم|من می‌خوابم|duermo|كننعس|jeg sover", "Sam|Сем (ім'я)|سام (اسم)|Sam (name)|Sam (imię)|Sam (isim)|Sam (magac)|ሳም (ስም)|سام (نام)|سام (نام)|Sam (nombre)|سام (سمية)|Sam (navn)", "laatst|нещодавно / востаннє|مؤخرًا / آخر مرة|recently / last time|niedawno / ostatnio|geçenlerde / en son|dhowaan / markii ugu dambaysay|ቀረባ ግዜ / ኣብ መወዳእታ|چندی پیش / آخرین بار|اخیراً / آخرین بار|hace poco / la última vez|هادي مدة قريبة / آخر مرة|for nylig / sidst"];
const extraTitleRows = ["Dagen van de week 1|Дні тижня 1|أيام الأسبوع 1|Days of the week 1|Dni tygodnia 1|Haftanın günleri 1|Maalmaha toddobaadka 1|መዓልታት ሰሙን 1|روزهای هفته ۱|روزهای هفته ۱|Días de la semana 1|يام السيمانة 1|Ugedage 1", "Dagen van de week 2|Дні тижня 2|أيام الأسبوع 2|Days of the week 2|Dni tygodnia 2|Haftanın günleri 2|Maalmaha toddobaadka 2|መዓልታት ሰሙን 2|روزهای هفته ۲|روزهای هفته ۲|Días de la semana 2|يام السيمانة 2|Ugedage 2", "Vandaag en morgen|Сьогодні й завтра|اليوم وغدًا|Today and tomorrow|Dziś i jutro|Bugün ve yarın|Maanta iyo berri|ሎሚን ጽባሕን|امروز و فردا|امروز و فردا|Hoy y mañana|اليوم وغدا|I dag og i morgen", "Maanden 1|Місяці 1|الشهور 1|Months 1|Miesiące 1|Aylar 1|Bilaha 1|ኣዋርሕ 1|ماه‌ها ۱|ماه‌ها ۱|Meses 1|الشهور 1|Måneder 1", "Maanden 2|Місяці 2|الشهور 2|Months 2|Miesiące 2|Aylar 2|Bilaha 2|ኣዋርሕ 2|ماه‌ها ۲|ماه‌ها ۲|Meses 2|الشهور 2|Måneder 2", "Maanden 3|Місяці 3|الشهور 3|Months 3|Miesiące 3|Aylar 3|Bilaha 3|ኣዋርሕ 3|ماه‌ها ۳|ماه‌ها ۳|Meses 3|الشهور 3|Måneder 3", "Klokkijken|Котра година?|قراءة الساعة|Telling the time|Odczytywanie godziny|Saati okumak|Akhrinta saacadda|ሰዓት ምንባብ|خواندن ساعت|خواندن ساعت|Leer la hora|قراية الساعة|Læse klokken", "Hoofd en gezicht|Голова й обличчя|الرأس والوجه|Head and face|Głowa i twarz|Baş ve yüz|Madaxa iyo wejiga|ርእስን ገጽን|سر و روی|سر و صورت|Cabeza y cara|الراس والوجه|Hoved og ansigt", "Mond en oren|Рот і вуха|الفم والأذنان|Mouth and ears|Usta i uszy|Ağız ve kulaklar|Afka iyo dhegaha|ኣፍን ኣእዛንን|دهان و گوش‌ها|دهان و گوش‌ها|Boca y orejas|الفم والودنين|Mund og ører", "Armen en handen|Руки й кисті|الذراعان واليدان|Arms and hands|Ramiona i dłonie|Kollar ve eller|Gacmaha iyo calaacalaha|ቀላጽምን ኣእዳውን|بازوها و دست‌ها|بازوها و دست‌ها|Brazos y manos|الدراعين واليدين|Arme og hænder", "Benen en voeten|Ноги й стопи|الساقان والقدمان|Legs and feet|Nogi i stopy|Bacaklar ve ayaklar|Lugaha iyo cagaha|ኣእጋርን ኣሳእን|پاها و قدم‌ها|پاها و کف پاها|Piernas y pies|الرجلين والقدمين|Ben og fødder", "Verzorging|Догляд за собою|العناية الشخصية|Personal care|Pielęgnacja|Kişisel bakım|Daryeelka jirka|ክንክን ነብሲ|مراقبت شخصی|مراقبت شخصی|Cuidado personal|العناية بالنفس|Personlig pleje", "Gezondheid|Здоров'я|الصحة|Health|Zdrowie|Sağlık|Caafimaadka|ጥዕና|صحت|سلامت|Salud|الصحة|Sundhed", "Bij de dokter|У лікаря|عند الطبيب|At the doctor's|U lekarza|Doktorda|Dhakhtarka agtiisa|ኣብ ሓኪም|نزد داکتر|نزد پزشک|En la consulta médica|عند الطبيب|Hos lægen", "Ouders|Батьки|الوالدان|Parents|Rodzice|Ebeveynler|Waalidka|ወለዲ|والدین|والدین|Padres|الوالدين|Forældre", "Broers en zussen|Брати й сестри|الإخوة والأخوات|Brothers and sisters|Bracia i siostry|Erkek ve kız kardeşler|Walaalaha|ኣሕዋት|برادران و خواهران|برادران و خواهران|Hermanos y hermanas|الخوان والخواتات|Brødre og søstre", "Grootouders|Бабуся й дідусь|الأجداد|Grandparents|Dziadkowie|Büyükanne ve büyükbaba|Ayeeyo iyo awoowe|ኣቦሓጎን እኖሓጎን|پدرکلان و مادرکلان|پدربزرگ و مادربزرگ|Abuelos|الجد والجدة|Bedsteforældre", "Andere familie|Інші родичі|أقارب آخرون|Other relatives|Inni krewni|Diğer akrabalar|Qaraabada kale|ካልኦት ኣዝማድ|دیگر اقارب|دیگر خویشاوندان|Otros familiares|العائلة الأخرى|Andre familiemedlemmer", "Vrienden en buren|Друзі й сусіди|الأصدقاء والجيران|Friends and neighbours|Przyjaciele i sąsiedzi|Arkadaşlar ve komşular|Saaxiibbada iyo deriska|ኣዕሩኽን ጎረባብትን|دوستان و همسایه‌ها|دوستان و همسایه‌ها|Amigos y vecinos|الصحاب والجيران|Venner og naboer", "Samen iets doen|Робити щось разом|فعل شيء معًا|Doing something together|Robić coś razem|Birlikte bir şey yapmak|Wax wada qabasho|ብሓባር ነገር ምግባር|با هم کاری کردن|با هم کاری کردن|Hacer algo juntos|نديرو شي حاجة مجموعين|Gøre noget sammen", "Uitnodigen|Запрошувати|الدعوة|Inviting|Zapraszanie|Davet etmek|Casuumaad|ምዕዳም|دعوت کردن|دعوت کردن|Invitar|العزيمة|Invitere", "Ontbijt|Сніданок|الإفطار|Breakfast|Śniadanie|Kahvaltı|Quraac|ቁርሲ|صبحانه|صبحانه|Desayuno|الفطور|Morgenmad", "Fruit|Фрукти|الفاكهة|Fruit|Owoce|Meyve|Miro|ፍረታት|میوه|میوه|Fruta|الفواكه|Frugt", "Groente|Овочі|الخضروات|Vegetables|Warzywa|Sebze|Khudaar|ኣሕምልቲ|سبزیجات|سبزیجات|Verduras|الخضرة|Grøntsager", "Drinken|Напої|المشروبات|Drinks|Napoje|İçecekler|Cabitaan|መስተ|نوشیدنی‌ها|نوشیدنی‌ها|Bebidas|الشرب|Drikkevarer", "Warme dranken|Гарячі напої|المشروبات الساخنة|Hot drinks|Gorące napoje|Sıcak içecekler|Cabitaan kulul|ውዑይ መስተ|نوشیدنی‌های گرم|نوشیدنی‌های گرم|Bebidas calientes|المشروبات السخونين|Varme drikke", "Lunch|Обід|الغداء|Lunch|Lunch|Öğle yemeği|Qado|ምሳሕ|نان چاشت|ناهار|Almuerzo|الغدا|Frokost", "Avondeten|Вечеря|العشاء|Dinner|Kolacja|Akşam yemeği|Casho|ድራር|نان شب|شام|Cena|العشا|Aftensmad", "Aan tafel|За столом|على المائدة|At the table|Przy stole|Sofrada|Miiska cuntada|ኣብ መኣዲ|سر دسترخوان|سر میز غذا|En la mesa|فالطابلة|Ved bordet", "Bestellen en wensen|Замовлення й побажання|الطلب والرغبات|Ordering and requests|Zamówienia i życzenia|Sipariş ve istekler|Dalab iyo rabitaan|ምእዛዝን ድሌታትን|سفارش و خواسته‌ها|سفارش و خواسته‌ها|Pedir y expresar deseos|الطلب والرغبات|Bestilling og ønsker", "Mijn huis|Мій дім|بيتي|My home|Mój dom|Evim|Gurigayga|ገዛይ|خانه‌ام|خانه‌ام|Mi casa|داري|Mit hjem", "Woonkamer|Вітальня|غرفة الجلوس|Living room|Salon|Oturma odası|Qolka fadhiga|ክፍሊ መቐመጢ|اتاق نشیمن|اتاق نشیمن|Sala de estar|الصالون|Stue", "Keuken|Кухня|المطبخ|Kitchen|Kuchnia|Mutfak|Jikada|ክሽነ|آشپزخانه|آشپزخانه|Cocina|الكوزينة|Køkken", "Slaapkamer|Спальня|غرفة النوم|Bedroom|Sypialnia|Yatak odası|Qolka jiifka|መደቀሲ ክፍሊ|اتاق خواب|اتاق خواب|Dormitorio|بيت النعاس|Soveværelse", "Badkamer|Ванна кімната|الحمام|Bathroom|Łazienka|Banyo|Qolka qubeyska|ክፍሊ መሕጸቢ|تشناب و حمام|حمام|Baño|الحمام|Badeværelse", "Binnen en buiten|Усередині й надворі|داخل وخارج|Inside and outside|W środku i na zewnątrz|İçeride ve dışarıda|Gudaha iyo dibadda|ውሽጥን ደገን|داخل و بیرون|داخل و بیرون|Dentro y fuera|الداخل والبرّا|Inde og ude", "Huren en wonen|Оренда й проживання|الإيجار والسكن|Renting and living|Wynajem i mieszkanie|Kiralama ve yaşama|Kiraysiga iyo degganaanshaha|ክራይን መንበሪን|کرایه و زندگی|اجاره و سکونت|Alquilar y vivir|الكرا والسكن|Leje og bo", "In de winkel|У магазині|في المتجر|In the shop|W sklepie|Mağazada|Dukaanka|ኣብ ድኳን|در دکان|در فروشگاه|En la tienda|فالحانوت|I butikken", "Een boodschappenlijst|Список покупок|قائمة التسوق|A shopping list|Lista zakupów|Alışveriş listesi|Liiska wax iibsiga|ዝርዝር ዕድጊ|لیست خرید|فهرست خرید|Lista de compras|ليستة التقدية|Indkøbsliste", "Prijs|Ціна|السعر|Price|Cena|Fiyat|Qiimaha|ዋጋ|قیمت|قیمت|Precio|الثمن|Pris", "Hoeveelheid|Кількість|الكمية|Quantity|Ilość|Miktar|Tirada|መጠን|مقدار|مقدار|Cantidad|الكمية|Mængde", "Aan de kassa|На касі|عند صندوق الدفع|At the checkout|Przy kasie|Kasada|Meesha lacagta lagu bixiyo|ኣብ መኽፈሊ|نزد صندوق|پای صندوق|En la caja|فالكاسة|Ved kassen", "Contant of pinnen|Готівкою чи карткою|نقدًا أو بالبطاقة|Cash or card|Gotówką czy kartą|Nakit veya kart|Lacag caddaan ah ama kaar|ጥረ ገንዘብ ወይ ካርድ|نقد یا کارت|نقد یا کارت|Efectivo o tarjeta|كاش ولا كارط|Kontant eller kort", "Kleding kopen|Купувати одяг|شراء الملابس|Buying clothes|Kupowanie ubrań|Kıyafet almak|Dharka iibsiga|ክዳውንቲ ምግዛእ|خرید لباس|خرید لباس|Comprar ropa|شرا الحوايج|Købe tøj", "Maten en kleuren|Розміри й кольори|المقاسات والألوان|Sizes and colours|Rozmiary i kolory|Bedenler ve renkler|Cabbirrada iyo midabbada|መጠናትን ሕብርታትን|اندازه‌ها و رنگ‌ها|اندازه‌ها و رنگ‌ها|Tallas y colores|القياسات واللوان|Størrelser og farver", "Ruilen|Обмінювати|الاستبدال|Exchanging|Wymiana|Değiştirmek|Beddelid|ምቕያር|تبدیل کردن|تعویض کردن|Cambiar|التبدال|Bytte", "Te voet en op de fiets|Пішки й велосипедом|سيرًا وبالدراجة|Walking and cycling|Pieszo i rowerem|Yürüyerek ve bisikletle|Lug iyo baaskiil|ብእግሪን ብብሽክለታን|پیاده و با بایسکل|پیاده و با دوچرخه|A pie y en bicicleta|على رجليك وبالبيكالة|Til fods og på cykel", "Bus en trein|Автобус і поїзд|الحافلة والقطار|Bus and train|Autobus i pociąg|Otobüs ve tren|Bas iyo tareen|ኣውቶቡስን ባቡርን|بس و قطار|اتوبوس و قطار|Autobús y tren|الطوبيس والطران|Bus og tog", "Auto en taxi|Авто й таксі|السيارة وسيارة الأجرة|Car and taxi|Samochód i taksówka|Araba ve taksi|Baabuur iyo taksi|መኪናን ታክስን|موتر و تاکسی|ماشین و تاکسی|Coche y taxi|الطوموبيل والطاكسي|Bil og taxa", "Station|Станція|المحطة|Station|Dworzec|İstasyon|Saldhigga tareenka|መደበር ባቡር|ایستگاه|ایستگاه|Estación|المحطة|Station", "Kaartje en inchecken|Квиток і реєстрація поїздки|التذكرة وتسجيل الدخول|Ticket and check-in|Bilet i rejestracja|Bilet ve giriş kaydı|Tigidh iyo diiwaangelin|ትኬትን ምዝገባን|تکت و ثبت آغاز سفر|بلیت و ثبت آغاز سفر|Billete y registro|التيكي وتسجيل الدخول|Billet og check ind", "Richtingen|Напрямки|الاتجاهات|Directions|Kierunki|Yönler|Jihooyinka|ኣንፈታት|جهت‌ها|جهت‌ها|Direcciones|الاتجاهات|Retninger", "De weg vragen|Запитати дорогу|السؤال عن الطريق|Asking the way|Pytanie o drogę|Yol sormak|Waddo weydiin|መንገዲ ምሕታት|پرسیدن راه|پرسیدن راه|Preguntar por el camino|السؤال على الطريق|Spørge om vej", "Vertrektijd|Час відправлення|وقت المغادرة|Departure time|Godzina odjazdu|Kalkış saati|Waqtiga bixitaanka|ሰዓት መበገሲ|وقت حرکت|زمان حرکت|Hora de salida|وقت الانطلاق|Afgangstid", "Vertraging|Затримка|التأخير|Delay|Opóźnienie|Gecikme|Dib u dhac|ምድንጓይ|تأخیر|تأخیر|Retraso|التأخير|Forsinkelse", "Het schoolgebouw|Будівля школи|مبنى المدرسة|School building|Budynek szkoły|Okul binası|Dhismaha dugsiga|ህንጻ ቤት ትምህርቲ|ساختمان مکتب|ساختمان مدرسه|Edificio escolar|بناية المدرسة|Skolebygning", "Schoolspullen|Шкільне приладдя|الأدوات المدرسية|School supplies|Przybory szkolne|Okul malzemeleri|Qalabka dugsiga|ናውቲ ቤት ትምህርቲ|وسایل مکتب|وسایل مدرسه|Material escolar|لوازم المدرسة|Skoleudstyr", "Docent en student|Викладач і студент|المعلم والطالب|Teacher and student|Nauczyciel i uczeń|Öğretmen ve öğrenci|Macallin iyo arday|መምህርን ተማሃራይን|استاد و شاگرد|معلم و دانش‌آموز|Docente y estudiante|الأستاذ والطالب|Lærer og elev", "Rooster|Розклад|الجدول الدراسي|Timetable|Plan zajęć|Ders programı|Jadwalka casharrada|መደብ ትምህርቲ|تقسیم اوقات|برنامه درسی|Horario|جدول القراية|Skema", "Instructies|Інструкції|التعليمات|Instructions|Instrukcje|Talimatlar|Tilmaamaha|መምርሒታት|رهنمودها|دستورالعمل‌ها|Instrucciones|التعليمات|Instruktioner", "Vragen stellen|Ставити запитання|طرح الأسئلة|Asking questions|Zadawanie pytań|Soru sormak|Su'aalo weydiin|ሕቶታት ምሕታት|سوال پرسیدن|سؤال پرسیدن|Hacer preguntas|طرح السؤالات|Stille spørgsmål", "Computer op school|Комп'ютер у школі|الحاسوب في المدرسة|Computer at school|Komputer w szkole|Okulda bilgisayar|Kombiyuutarka dugsiga|ኮምፒተር ኣብ ቤት ትምህርቲ|کمپیوتر در مکتب|رایانه در مدرسه|Ordenador en la escuela|الكمبيوتر فالمدرسة|Computer i skolen", "Samenwerken|Співпраця|التعاون|Working together|Współpraca|Birlikte çalışmak|Wada shaqayn|ምትሕብባር|همکاری|همکاری|Colaborar|الخدمة مجموعين|Samarbejde", "Afmelden|Повідомити про відсутність|الإبلاغ عن الغياب|Reporting absence|Zgłaszanie nieobecności|Devamsızlığı bildirmek|Soo sheeg maqnaanshaha|ዘይምምጻእ ምሕባር|خبر دادن از غیابت|اطلاع دادن غیبت|Avisar de ausencia|الخبار بالغياب|Melde afbud", "Werkplek|Робоче місце|مكان العمل|Workplace|Miejsce pracy|İş yeri|Goobta shaqada|ቦታ ስራሕ|محل کار|محل کار|Lugar de trabajo|بلاصة الخدمة|Arbejdsplads", "Stage|Практика|التدريب العملي|Internship|Praktyka|Staj|Tababar shaqo|ልምምድ ስራሕ|کارآموزی|کارآموزی|Prácticas|الستاج|Praktik", "Werktijden|Робочий час|ساعات العمل|Working hours|Godziny pracy|Çalışma saatleri|Saacadaha shaqada|ሰዓታት ስራሕ|اوقات کار|ساعات کار|Horario de trabajo|أوقات الخدمة|Arbejdstider", "Werkinstructies|Робочі інструкції|تعليمات العمل|Work instructions|Instrukcje pracy|İş talimatları|Tilmaamaha shaqada|መምርሒታት ስራሕ|رهنمودهای کار|دستورالعمل‌های کار|Instrucciones de trabajo|تعليمات الخدمة|Arbejdsinstruktioner", "Gereedschap|Інструменти|الأدوات|Tools|Narzędzia|Aletler|Qalabka shaqada|መሳርሒታት|ابزار|ابزار|Herramientas|أدوات الخدمة|Værktøj", "Veilig werken|Безпечна робота|العمل بأمان|Working safely|Bezpieczna praca|Güvenli çalışmak|Si ammaan ah u shaqaynta|ብውሕስነት ምስራሕ|کار مصون|کار ایمن|Trabajar con seguridad|الخدمة بأمان|Arbejde sikkert", "ICT op het werk|ІКТ на роботі|تقنية المعلومات في العمل|IT at work|IT w pracy|İş yerinde bilişim|ICT-ga shaqada|ICT ኣብ ስራሕ|تکنالوژی معلوماتی در کار|فناوری اطلاعات در کار|Informática en el trabajo|المعلوميات فالخدمة|IT på arbejdet", "Een probleem melden|Повідомити про проблему|الإبلاغ عن مشكلة|Reporting a problem|Zgłaszanie problemu|Sorun bildirmek|Soo sheeg dhibaato|ጸገም ምሕባር|گزارش مشکل|گزارش مشکل|Informar de un problema|الخبار بمشكل|Melde et problem", "Klant helpen|Допомогти клієнту|مساعدة العميل|Helping a customer|Pomoc klientowi|Müşteriye yardım etmek|Caawinta macmiilka|ዓሚል ምሕጋዝ|کمک به مشتری|کمک به مشتری|Ayudar al cliente|عاون الزبون|Hjælpe en kunde", "Pauze|Перерва|استراحة|Break|Przerwa|Mola|Nasasho|ዕረፍቲ|وقفه|استراحت|Descanso|الراحة|Pause", "Dienst afronden|Завершення зміни|إنهاء نوبة العمل|Finishing a shift|Zakończenie zmiany|Vardiyayı bitirmek|Dhamaynta shaqada|ስራሕ ምውዳእ|ختم نوبت کاری|پایان شیفت کاری|Terminar el turno|سالي نوبة الخدمة|Afslutte en vagt", "Ik en jij|Я і ти|أنا وأنت|I and you|Ja i ty|Ben ve sen|Aniga iyo adiga|ኣነን ንስኻን|من و تو|من و تو|Yo y tú|أنا ونتا|Jeg og du", "Hij, zij en wij|Він, вона й ми|هو وهي ونحن|He, she and we|On, ona i my|O ve biz|Isaga, iyada iyo annaga|ንሱ፣ ንሳን ንሕናን|او و ما|او و ما|Él, ella y nosotros|هو وهي وحنا|Han, hun og vi", "Zijn|Бути|فعل الكينونة|To be|Być|Olmak|Ahaansho|ምዃን|بودن|بودن|Ser / estar|كان / يكون|At være", "Hebben|Мати|الامتلاك|To have|Mieć|Sahip olmak|Lahaansho|ምህላው|داشتن|داشتن|Tener|عند|At have", "Werkwoorden|Дієслова|الأفعال|Verbs|Czasowniki|Fiiller|Falalka|ግስታት|فعل‌ها|فعل‌ها|Verbos|الأفعال|Udsagnsord", "De en het|Означені артиклі de і het|أداتا التعريف de و het|Definite articles de and het|Rodzajniki de i het|Belirli tanımlıklar de ve het|Qodobada de iyo het|መስተኣምር de ን het ን|حروف تعریف de و het|حروف تعریف de و het|Artículos de y het|أدوات التعريف de و het|Bestemte artikler de og het", "Een|Неозначений артикль een|أداة التنكير een|Indefinite article een|Rodzajnik een|Belirsiz tanımlık een|Qodobka een|መስተኣምር een|حرف تعریف نامعین een|حرف تعریف نامعین een|Artículo indefinido een|أداة التنكير een|Ubestemt artikel een", "Meervoud|Множина|الجمع|Plural|Liczba mnoga|Çoğul|Jamac|ብዙሕ ቁጽሪ|جمع|جمع|Plural|الجمع|Flertal", "Ontkennen|Заперечення|النفي|Negation|Przeczenie|Olumsuzluk|Diidmada|ኣሉታ|منفی ساختن|نفی کردن|Negación|النفي|Nægtelse", "Woordvolgorde|Порядок слів|ترتيب الكلمات|Word order|Szyk wyrazów|Kelime sırası|Kala horraynta erayada|ተርታ ቃላት|ترتیب واژه‌ها|ترتیب واژه‌ها|Orden de las palabras|ترتيب الكلمات|Ordstilling", "Vragen maken|Складати запитання|تكوين الأسئلة|Making questions|Tworzenie pytań|Soru oluşturmak|Samaynta su'aalaha|ሕቶ ምስራሕ|ساختن سوال|ساختن سؤال|Formar preguntas|تكوين السؤالات|Lave spørgsmål", "Begroeten|Вітатися|التحية|Greeting|Powitania|Selamlaşmak|Salaan|ሰላምታ|سلام کردن|سلام کردن|Saludar|السلام|Hilse", "Kennismaken|Знайомитися|التعارف|Getting acquainted|Poznawanie się|Tanışmak|Isbarasho|ምልላይ|آشنایی|آشنایی|Presentarse|التعارف|Lære hinanden at kende", "Hoe gaat het?|Як справи?|كيف حالك؟|How are you?|Jak się masz?|Nasılsın?|Sidee tahay?|ከመይ ኣለኻ?|چطور هستی؟|حالت چطور است؟|¿Cómo estás?|كيف داير؟|Hvordan går det?", "Om hulp vragen|Просити допомоги|طلب المساعدة|Asking for help|Proszenie o pomoc|Yardım istemek|Caawimaad weydiin|ሓገዝ ምሕታት|کمک خواستن|کمک خواستن|Pedir ayuda|طلب المساعدة|Bede om hjælp", "Niet verstaan|Не розуміти|عدم الفهم|Not understanding speech|Nie rozumieć|Anlayamamak|Fahmi waayid|ዘይምርዳእ|نفهمیدن|متوجه نشدن|No entender|ما تفهمش|Ikke forstå", "Aan de telefoon|По телефону|على الهاتف|On the phone|Przez telefon|Telefonda|Taleefanka|ብተሌፎን|در تلفن|پشت تلفن|Por teléfono|فالتليفون|I telefonen", "Een afspraak maken|Домовитися про зустріч|تحديد موعد|Making an appointment|Umawianie spotkania|Randevu almak|Ballan samayn|ቆጸራ ምግባር|وقت گرفتن|قرار گذاشتن|Concertar una cita|دير موعد|Lave en aftale", "Op school|У школі|في المدرسة|At school|W szkole|Okulda|Dugsiga|ኣብ ቤት ትምህርቲ|در مکتب|در مدرسه|En la escuela|فالمدرسة|I skolen", "Op stage|На практиці|في التدريب العملي|At an internship|Na praktyce|Stajda|Tababarka shaqada|ኣብ ልምምድ ስራሕ|در کارآموزی|در کارآموزی|En las prácticas|فالستاج|I praktik", "Beleefd afsluiten|Ввічливо завершити|إنهاء الحديث بأدب|Ending politely|Uprzejme zakończenie|Kibarca bitirmek|Si edeb leh u soo afjar|ብኣኽብሮት ምዝዛም|مؤدبانه ختم کردن|مؤدبانه پایان دادن|Terminar con cortesía|سالي الهضرة بالأدب|Afslutte høfligt", "Woorden lezen|Читати слова|قراءة الكلمات|Reading words|Czytanie słów|Kelime okumak|Akhrinta erayada|ቃላት ምንባብ|خواندن واژه‌ها|خواندن واژه‌ها|Leer palabras|قراية الكلمات|Læse ord", "Letters combineren|Поєднувати літери|دمج الحروف|Combining letters|Łączenie liter|Harfleri birleştirmek|Isku daridda xarfaha|ፊደላት ምውህሃድ|یکجا کردن حروف|ترکیب حروف|Combinar letras|جمع الحروف|Sætte bogstaver sammen", "Korte zinnen lezen|Читати короткі речення|قراءة جمل قصيرة|Reading short sentences|Czytanie krótkich zdań|Kısa cümleleri okumak|Akhrinta jumlado gaagaaban|ሓጸርቲ ምሉእ ሓሳባት ምንባብ|خواندن جمله‌های کوتاه|خواندن جمله‌های کوتاه|Leer frases cortas|قراية جمل قصار|Læse korte sætninger", "Hoofdletters|Великі літери|الحروف الكبيرة|Capital letters|Wielkie litery|Büyük harfler|Xarfaha waaweyn|ዓበይቲ ፊደላት|حروف بزرگ|حروف بزرگ|Mayúsculas|الحروف الكبار|Store bogstaver", "Punt en vraagteken|Крапка й знак питання|النقطة وعلامة الاستفهام|Full stop and question mark|Kropka i znak zapytania|Nokta ve soru işareti|Joogsi iyo calaamad su'aal|ነጥብን ምልክት ሕቶን|نقطه و علامت سوال|نقطه و علامت سؤال|Punto y signo de interrogación|النقطة وعلامة السؤال|Punktum og spørgsmålstegn", "Naam en adres|Ім'я й адреса|الاسم والعنوان|Name and address|Imię i adres|Ad ve adres|Magac iyo cinwaan|ስምን ኣድራሻን|نام و آدرس|نام و نشانی|Nombre y dirección|السمية والعنوان|Navn og adresse", "Een bericht lezen|Читати повідомлення|قراءة رسالة|Reading a message|Czytanie wiadomości|Mesaj okumak|Akhrinta farriin|መልእኽቲ ምንባብ|خواندن پیام|خواندن پیام|Leer un mensaje|قراية ميساج|Læse en besked", "Een kort bericht schrijven|Писати коротке повідомлення|كتابة رسالة قصيرة|Writing a short message|Pisanie krótkiej wiadomości|Kısa mesaj yazmak|Qorista farriin gaaban|ሓጺር መልእኽቲ ምጽሓፍ|نوشتن پیام کوتاه|نوشتن پیام کوتاه|Escribir un mensaje corto|كتابة ميساج قصير|Skrive en kort besked", "Een formulier lezen|Читати бланк|قراءة استمارة|Reading a form|Czytanie formularza|Form okumak|Akhrinta foom|ቅጥዒ ምንባብ|خواندن فورم|خواندن فرم|Leer un formulario|قراية فورمولير|Læse en formular", "Een instructie lezen|Читати інструкцію|قراءة تعليمات|Reading an instruction|Czytanie instrukcji|Talimat okumak|Akhrinta tilmaam|መምርሒ ምንባብ|خواندن رهنمود|خواندن دستورالعمل|Leer una instrucción|قراية تعليمات|Læse en instruktion", "Een korte e-mail|Короткий електронний лист|بريد إلكتروني قصير|A short email|Krótki e-mail|Kısa e-posta|Iimayl gaaban|ሓጺር ኢመይል|ایمیل کوتاه|ایمیل کوتاه|Un correo breve|إيميل قصير|En kort e-mail"];
const extraDrills = {"13": [["Wie zegt: ___ ben Sam? (Sam praat over zichzelf.)", "Ik", "Jij", "Hij"], ["Mijn zus praat over zichzelf en mij. Zij zegt: ___ gaan naar school.", "Wij", "Hij", "Jij"], ["Vul in: Jij ___ thuis.", "bent", "ben", "zijn"], ["Vul in: Ik ___ een tas.", "heb", "hebt", "hebben"], ["Vul in: Wij ___ naar school.", "lopen", "loopt", "loop"], ["Vul in: ___ boek ligt op tafel.", "Het", "De", "Een de"], ["Vul in: Zij heeft ___ fiets.", "een", "de een", "het een"], ["Wat is het meervoud van stoel?", "stoelen", "stoels", "stoeltje"], ["Vul in: Ik kom vandaag ___.", "niet", "geen", "nee"], ["Welke zin is juist?", "Wij gaan naar school.", "Wij naar school gaan.", "Gaan wij naar school."], ["Welke vraag klopt?", "Ben jij klaar?", "Jij ben klaar?", "Klaar jij bent?"]], "14": [["Het is 20:00. Je komt bij iemand binnen.", "Goedenavond.", "Goedemorgen.", "Tot morgen."], ["Je hoort een naam die je niet verstaat.", "Kun je je naam herhalen?", "Ik wil brood.", "Het is acht uur."], ["De ander zegt: Niet zo goed. Wat is een vriendelijke reactie?", "Wat vervelend. Kan ik helpen?", "Tot morgen gisteren.", "Ik eet een appel."], ["Iemand helpt jou met een opdracht. Wat zeg je?", "Bedankt voor je hulp.", "Ik hoor niets.", "Ga weg."], ["Je verstaat een woord niet. Wat vraag je?", "Wat betekent dat woord?", "Hoeveel kilo?", "Ik ben klaar."], ["Je belt om je af te melden. Wat vertel je?", "Ik ben ziek en kan niet komen.", "Ik wil een brood kopen.", "Ik zit in een trein naar nergens."], ["De ander stelt maandag om 14:00 voor, maar je kunt niet.", "Kan het op dinsdag?", "Maandag is een kleur.", "Ik heb geen pen."], ["De medewerker zegt dat het product op is.", "Heeft u iets anders?", "Hoe heet uw broer?", "Ik ga naar school."], ["De docent vraagt of je de opdracht begrijpt. Je begrijpt het nog niet.", "Nee, kun je het uitleggen?", "Ja, ik ben klaar.", "Dank je, ik heb het al gedaan."], ["Een collega vraagt hoe het gaat met je taak. Je bent nog bezig.", "Ik ben nog bezig.", "Ik ben al naar huis.", "Ik koop een fiets."], ["Je verlaat een winkel nadat je bent geholpen.", "Bedankt, tot ziens.", "Goedemorgen, wie ben jij?", "Ik wil nog een vraag vergeten."]], "15": [["Welk woord hoort bij ⚽?", "bal", "boek", "huis"], ["Welk woord ontstaat uit t-a-s?", "tas", "sta", "ast"], ["Lees: Noor fietst naar school. Waar gaat Noor naartoe?", "school", "winkel", "huis"], ["Welke naam is goed geschreven?", "Sam", "sam", "sAm"], ["Welke zin is een vraag?", "Waar woon je?", "Ik woon hier.", "Vandaag is het maandag."], ["Op een formulier staat straat. Wat hoort daar?", "De naam van je straat.", "Je geboortedatum.", "Je wachtwoord."], ["Bericht: Neem dinsdag je boek mee. Op welke dag?", "dinsdag", "woensdag", "vrijdag"], ["Wat hoort in een kort bericht aan je docent?", "Een duidelijke reden.", "Je pincode.", "Een willekeurig getal."], ["Welk veld vraagt om een handtekening?", "handtekening", "postcode", "voornaam"], ["Lees: Eerst de kabel aansluiten, daarna het scherm aanzetten. Wat doe je als tweede?", "Het scherm aanzetten.", "De kabel aansluiten.", "Het scherm weggooien."], ["Waar staat het onderwerp van een e-mail voor?", "Waar de e-mail over gaat.", "Het wachtwoord van de ontvanger.", "De naam van alle studenten."]]};
const extraOrderTasks = {"13": {"1": "Ik heet Sam.", "2": "Wij lezen een boek.", "3": "Ik ben student.", "4": "Wij hebben een fiets.", "5": "Jij leest een boek.", "6": "Dat is de stoel.", "7": "Ik koop een pen.", "8": "Ik heb twee boeken.", "9": "Ik heb geen fiets.", "10": "Ik werk op maandag.", "11": "Heb jij een pen?"}, "14": {"1": "Goedemorgen, hoe gaat het?", "2": "Ik heet Sam.", "3": "Het gaat goed.", "4": "Kun je mij helpen?", "5": "Kun je langzamer praten?", "6": "Hallo, met Sam.", "7": "Morgen om tien uur is goed.", "8": "Hoeveel kost dit?", "9": "Kun je dat nog een keer uitleggen?", "10": "Wat kan ik nu doen?", "11": "Tot morgen, fijne dag!"}, "15": {"3": "Ik lees een boek.", "4": "Sam woont in Nederland.", "5": "Hoe heet je?", "7": "De les begint om negen uur.", "8": "Ik ben vandaag ziek.", "10": "Eerst opslaan, daarna sluiten.", "11": "Ik kom morgen niet."}};
