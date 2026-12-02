// Grammar practice belongs only to the A2 trainer.
const A2_GRAMMAR = [
  {
    "id": "articles",
    "title": {
      "ru": "Артикли",
      "en": "Articles"
    },
    "intro": {
      "ru": "Артикль помогает определить род, число и падеж существительного. Запоминайте каждое слово вместе с артиклем.",
      "en": "An article helps show a noun’s gender, number and case. Learn each noun with its article."
    },
    "rules": [
      {
        "ru": "Кто действует? Обычно именительный: ο φίλος, η φίλη, το παιδί.",
        "en": "Who acts? Usually nominative: ο φίλος, η φίλη, το παιδί."
      },
      {
        "ru": "Кого или что видим? Винительный: τον φίλο, τη φίλη, το παιδί.",
        "en": "Whom or what do we see? Accusative: τον φίλο, τη φίλη, το παιδί."
      },
      {
        "ru": "Чей? Родительный: του φίλου, της φίλης, του παιδιού.",
        "en": "Whose? Genitive: του φίλου, της φίλης, του παιδιού."
      },
      {
        "ru": "Определённый артикль указывает на известное или конкретное лицо или предмет: ο φίλος — этот друг.",
        "en": "The definite article refers to a known or specific person or thing: ο φίλος — the friend."
      },
      {
        "ru": "Неопределённый артикль указывает на неопределённое лицо или предмет: ένας φίλος — какой-то друг. Множественного числа у него нет.",
        "en": "The indefinite article refers to a non-specific person or thing: ένας φίλος — a friend. It has no plural form."
      }
    ],
    "table": {
      "headers": [
        {
          "ru": "Падеж",
          "en": "Case"
        },
        {
          "ru": "Мужской",
          "en": "Masculine"
        },
        {
          "ru": "Женский",
          "en": "Feminine"
        },
        {
          "ru": "Средний",
          "en": "Neuter"
        }
      ],
      "rows": [
        [
          {
            "ru": "Именительный",
            "en": "Nominative"
          },
          "ο / οι",
          "η / οι",
          "το / τα"
        ],
        [
          {
            "ru": "Винительный",
            "en": "Accusative"
          },
          "τον / τους",
          "τη(ν) / τις",
          "το / τα"
        ],
        [
          {
            "ru": "Родительный",
            "en": "Genitive"
          },
          "του / των",
          "της / των",
          "του / των"
        ]
      ]
    },
    "indefiniteTable": {
      "headers": [
        {"ru":"Падеж","en":"Case"},
        {"ru":"Мужской","en":"Masculine"},
        {"ru":"Женский","en":"Feminine"},
        {"ru":"Средний","en":"Neuter"}
      ],
      "rows": [
        [{"ru":"Именительный","en":"Nominative"}, "ένας", "μια / μία", "ένα"],
        [{"ru":"Винительный","en":"Accusative"}, "έναν", "μια / μία", "ένα"],
        [{"ru":"Родительный","en":"Genitive"}, "ενός", "μιας / μίας", "ενός"]
      ]
    },
    "examples": [
      [
        "Ο φίλος διαβάζει.",
        "Друг читает.",
        "The friend reads."
      ],
      [
        "Βλέπω έναν φίλο.",
        "Я вижу одного друга.",
        "I see a friend."
      ],
      [
        "Η τσάντα της Μαρίας.",
        "Сумка Марии.",
        "Maria’s bag."
      ]
    ],
    "notes": {
      "ru": "В таблице формы: единственное / множественное. Женское τη/την зависит от следующего звука; в подходящих заданиях принимаются оба варианта. Мужское τον пишем с ν.",
      "en": "The table shows singular / plural. Feminine τη/την depends on the following sound; suitable exercises accept both. Masculine τον keeps ν."
    },
    "tasks": [
      {
        "id": "articles-1",
        "stage": "choice",
        "stem": "___ σπίτι είναι μεγάλο.",
        "answer": "Το",
        "options": [
          "Το",
          "Ο",
          "Η"
        ],
        "accepted": [
          "Το"
        ],
        "explanation": {
          "ru": "Σπίτι — средний род.",
          "en": "Σπίτι is neuter."
        }
      },
      {
        "id": "articles-2",
        "stage": "choice",
        "stem": "___ φίλος μου δουλεύει εδώ.",
        "answer": "Ο",
        "options": [
          "Τον",
          "Του",
          "Ο"
        ],
        "accepted": [
          "Ο"
        ],
        "explanation": {
          "ru": "Друг — подлежащее, именительный падеж.",
          "en": "The friend is the subject: nominative."
        }
      },
      {
        "id": "articles-3",
        "stage": "choice",
        "stem": "Βλέπω ___ άνδρα.",
        "answer": "έναν",
        "options": [
          "μία",
          "έναν",
          "ένας"
        ],
        "accepted": [
          "έναν"
        ],
        "explanation": {
          "ru": "После βλέπω нужен винительный мужского рода.",
          "en": "Βλέπω takes masculine accusative here."
        }
      },
      {
        "id": "articles-4",
        "stage": "choice",
        "stem": "Τα βιβλία ___ παιδιών είναι εδώ.",
        "answer": "των",
        "options": [
          "των",
          "τους",
          "τα"
        ],
        "accepted": [
          "των"
        ],
        "explanation": {
          "ru": "Чьи книги? Родительный множественного числа.",
          "en": "Whose books? Genitive plural."
        }
      },
      {
        "id": "articles-5",
        "stage": "gap",
        "stem": "Περιμένω ___ αδελφή μου.",
        "answer": "την",
        "options": [
          "η",
          "της",
          "την"
        ],
        "accepted": [
          "την"
        ],
        "explanation": {
          "ru": "Перед гласной используем την.",
          "en": "Use την before a vowel."
        }
      },
      {
        "id": "articles-6",
        "stage": "gap",
        "stem": "Αγοράζω ___ ψωμί.",
        "answer": "ένα",
        "options": [
          "μία",
          "ένα",
          "έναν"
        ],
        "accepted": [
          "ένα"
        ],
        "explanation": {
          "ru": "Ψωμί — средний род.",
          "en": "Ψωμί is neuter."
        }
      },
      {
        "id": "articles-7",
        "stage": "gap",
        "stem": "Η πόρτα ___ σπιτιού είναι ανοιχτή.",
        "answer": "του",
        "options": [
          "του",
          "το",
          "τον"
        ],
        "accepted": [
          "του"
        ],
        "explanation": {
          "ru": "Дверь чего? Родительный среднего рода.",
          "en": "The door of what? Neuter genitive."
        }
      },
      {
        "id": "articles-8",
        "stage": "gap",
        "stem": "___ φίλες μου μένουν εδώ.",
        "answer": "Οι",
        "options": [
          "Η",
          "Τις",
          "Οι"
        ],
        "accepted": [
          "Οι"
        ],
        "explanation": {
          "ru": "Подлежащее во множественном числе: οι φίλες.",
          "en": "Plural subject: οι φίλες."
        }
      },
      {
        "id": "articles-9",
        "stage": "input",
        "stem": "Μιλάω με ___ γιατρό μου. (ο γιατρός)",
        "answer": "τον",
        "options": [],
        "accepted": [
          "τον"
        ],
        "explanation": {
          "ru": "Με требует винительного: τον γιατρό.",
          "en": "Με takes accusative: τον γιατρό."
        }
      },
      {
        "id": "articles-10",
        "stage": "input",
        "stem": "Το τηλέφωνο ___ Μαρίας είναι καινούριο.",
        "answer": "της",
        "options": [],
        "accepted": [
          "της"
        ],
        "explanation": {
          "ru": "Чей телефон? της Μαρίας.",
          "en": "Whose phone? της Μαρίας."
        }
      },
      {
        "id": "articles-11",
        "stage": "context",
        "stem": "Στο ξενοδοχείο: «Θα ήθελα ___ δωμάτιο για δύο βράδια».",
        "answer": "ένα",
        "options": [],
        "accepted": [
          "ένα"
        ],
        "explanation": {
          "ru": "Новое упоминание, средний род: ένα δωμάτιο.",
          "en": "A new mention, neuter: ένα δωμάτιο."
        }
      },
      {
        "id": "articles-12",
        "stage": "context",
        "stem": "Στο κατάστημα: «Ψάχνω ___ κόκκινη τσάντα». (αόριστο άρθρο)",
        "answer": "μια",
        "options": [],
        "accepted": [
          "μια",
          "μία"
        ],
        "explanation": {
          "ru": "Нужен неопределённый артикль женского рода: μια / μία.",
          "en": "Use the feminine indefinite article: μια / μία."
        }
      }
    ]
  },
  {
    "id": "nouns",
    "title": {
      "ru": "Существительные",
      "en": "Nouns"
    },
    "intro": {
      "ru": "Склонение меняет форму существительного в зависимости от его роли. Учим целую пару: артикль + слово.",
      "en": "Declension changes a noun’s form according to its role. Learn the article and noun together."
    },
    "rules": [
      {
        "ru": "Именительный: кто? что? Винительный: кого? что? Родительный: чей? чего?",
        "en": "Nominative: who/what acts? Accusative: whom/what? Genitive: whose/of what?"
      },
      {
        "ru": "Окончания зависят от типа слова. Не переносите одну модель на все существительные.",
        "en": "Endings depend on the noun pattern. One pattern does not fit every noun."
      },
      {
        "ru": "Во множественном числе меняется и артикль, и существительное.",
        "en": "Both article and noun change in the plural."
      }
    ],
    "table": {
      "headers": [
        {
          "ru": "Пример",
          "en": "Example"
        },
        {
          "ru": "Кто?",
          "en": "Nominative"
        },
        {
          "ru": "Кого?",
          "en": "Accusative"
        },
        {
          "ru": "Чей?",
          "en": "Genitive"
        }
      ],
      "rows": [
        [
          {
            "ru": "Друг",
            "en": "Friend"
          },
          "ο φίλος / οι φίλοι",
          "τον φίλο / τους φίλους",
          "του φίλου / των φίλων"
        ],
        [
          {
            "ru": "Подруга",
            "en": "Friend"
          },
          "η φίλη / οι φίλες",
          "τη φίλη / τις φίλες",
          "της φίλης / των φίλων"
        ],
        [
          {
            "ru": "Дом",
            "en": "House"
          },
          "το σπίτι / τα σπίτια",
          "το σπίτι / τα σπίτια",
          "του σπιτιού / των σπιτιών"
        ],
        [
          {
            "ru": "Ребёнок",
            "en": "Child"
          },
          "το παιδί / τα παιδιά",
          "το παιδί / τα παιδιά",
          "του παιδιού / των παιδιών"
        ]
      ]
    },
    "examples": [
      [
        "Ένας φίλος → δύο φίλοι.",
        "Один друг → два друга.",
        "One friend → two friends."
      ],
      [
        "Βλέπω τους φίλους μου.",
        "Я вижу своих друзей.",
        "I see my friends."
      ],
      [
        "Το δωμάτιο του παιδιού.",
        "Комната ребёнка.",
        "The child’s room."
      ]
    ],
    "notes": {
      "ru": "Это основные модели, не полный перечень склонений. У части слов меняются ударение или основа. При обращении: Νίκο!, φίλε! — обычно без артикля.",
      "en": "These are basic patterns, not all declensions. Some nouns change stress or stem. In direct address: Νίκο!, φίλε! — usually without an article."
    },
    "tasks": [
      {
        "id": "nouns-1",
        "stage": "choice",
        "stem": "Ο ___ μένει εδώ.",
        "answer": "φίλος",
        "options": [
          "φίλος",
          "φίλο",
          "φίλου"
        ],
        "accepted": [
          "φίλος"
        ],
        "explanation": {
          "ru": "Подлежащее: ο φίλος.",
          "en": "Subject: ο φίλος."
        }
      },
      {
        "id": "nouns-2",
        "stage": "choice",
        "stem": "Βλέπω τον ___.",
        "answer": "φίλο",
        "options": [
          "φίλος",
          "φίλου",
          "φίλο"
        ],
        "accepted": [
          "φίλο"
        ],
        "explanation": {
          "ru": "Винительный единственного: τον φίλο.",
          "en": "Singular accusative: τον φίλο."
        }
      },
      {
        "id": "nouns-3",
        "stage": "choice",
        "stem": "Τα ___ είναι μεγάλα.",
        "answer": "σπίτια",
        "options": [
          "σπιτιού",
          "σπίτια",
          "σπίτι"
        ],
        "accepted": [
          "σπίτια"
        ],
        "explanation": {
          "ru": "Множественное число: τα σπίτια.",
          "en": "Plural: τα σπίτια."
        }
      },
      {
        "id": "nouns-4",
        "stage": "choice",
        "stem": "Η τσάντα της ___ είναι μαύρη.",
        "answer": "φίλης",
        "options": [
          "φίλης",
          "φίλη",
          "φίλες"
        ],
        "accepted": [
          "φίλης"
        ],
        "explanation": {
          "ru": "Родительный единственного: της φίλης.",
          "en": "Singular genitive: της φίλης."
        }
      },
      {
        "id": "nouns-5",
        "stage": "gap",
        "stem": "Έχω δύο ___.",
        "answer": "παιδιά",
        "options": [
          "παιδί",
          "παιδιού",
          "παιδιά"
        ],
        "accepted": [
          "παιδιά"
        ],
        "explanation": {
          "ru": "После δύο здесь множественное: παιδιά.",
          "en": "After δύο use plural παιδιά."
        }
      },
      {
        "id": "nouns-6",
        "stage": "gap",
        "stem": "Περιμένω τις ___ μου.",
        "answer": "φίλες",
        "options": [
          "φίλης",
          "φίλες",
          "φίλη"
        ],
        "accepted": [
          "φίλες"
        ],
        "explanation": {
          "ru": "Винительный множественного: τις φίλες.",
          "en": "Plural accusative: τις φίλες."
        }
      },
      {
        "id": "nouns-7",
        "stage": "gap",
        "stem": "Η πόρτα του ___ είναι άσπρη.",
        "answer": "σπιτιού",
        "options": [
          "σπιτιού",
          "σπίτι",
          "σπίτια"
        ],
        "accepted": [
          "σπιτιού"
        ],
        "explanation": {
          "ru": "Родительный: το σπίτι → του σπιτιού.",
          "en": "Genitive: το σπίτι → του σπιτιού."
        }
      },
      {
        "id": "nouns-8",
        "stage": "gap",
        "stem": "Τα βιβλία των ___ είναι εδώ.",
        "answer": "παιδιών",
        "options": [
          "παιδιά",
          "παιδιού",
          "παιδιών"
        ],
        "accepted": [
          "παιδιών"
        ],
        "explanation": {
          "ru": "Родительный множественного: των παιδιών.",
          "en": "Plural genitive: των παιδιών."
        }
      },
      {
        "id": "nouns-9",
        "stage": "input",
        "stem": "Βλέπω πολλούς ___. (φίλος)",
        "answer": "φίλους",
        "options": [],
        "accepted": [
          "φίλους"
        ],
        "explanation": {
          "ru": "Мужской род, винительный множественного: φίλους.",
          "en": "Masculine plural accusative: φίλους."
        }
      },
      {
        "id": "nouns-10",
        "stage": "input",
        "stem": "Το δωμάτιο του ___. (παιδί)",
        "answer": "παιδιού",
        "options": [],
        "accepted": [
          "παιδιού"
        ],
        "explanation": {
          "ru": "Родительный единственного: του παιδιού.",
          "en": "Singular genitive: του παιδιού."
        }
      },
      {
        "id": "nouns-11",
        "stage": "context",
        "stem": "Στην αγγελία: «Το διαμέρισμα έχει τρία ___». (δωμάτιο)",
        "answer": "δωμάτια",
        "options": [],
        "accepted": [
          "δωμάτια"
        ],
        "explanation": {
          "ru": "Три комнаты: τρία δωμάτια.",
          "en": "Three rooms: τρία δωμάτια."
        }
      },
      {
        "id": "nouns-12",
        "stage": "context",
        "stem": "Στο τηλέφωνο: «Καλημέρα, ___!» (Νίκος — προσφώνηση)",
        "answer": "Νίκο",
        "options": [],
        "accepted": [
          "Νίκο"
        ],
        "explanation": {
          "ru": "Обращение: Νίκος → Νίκο.",
          "en": "Direct address: Νίκος → Νίκο."
        }
      }
    ]
  },
  {
    "id": "adjectives",
    "title": {
      "ru": "Прилагательные",
      "en": "Adjectives"
    },
    "intro": {
      "ru": "Прилагательное согласуется с существительным по роду, числу и падежу.",
      "en": "An adjective agrees with its noun in gender, number and case."
    },
    "rules": [
      {
        "ru": "Сначала определите существительное и его форму, затем подберите окончание прилагательного.",
        "en": "First identify the noun and its form, then choose the adjective ending."
      },
      {
        "ru": "Частая модель: καλός / καλή / καλό. Другая: ωραίος / ωραία / ωραίο.",
        "en": "A common pattern: καλός / καλή / καλό. Another: ωραίος / ωραία / ωραίο."
      },
      {
        "ru": "После είναι тоже нужно согласование: τα σπίτια είναι μεγάλα.",
        "en": "Agreement is also required after είναι: τα σπίτια είναι μεγάλα."
      }
    ],
    "table": {
      "headers": [
        {
          "ru": "Форма",
          "en": "Form"
        },
        {
          "ru": "Мужской",
          "en": "Masculine"
        },
        {
          "ru": "Женский",
          "en": "Feminine"
        },
        {
          "ru": "Средний",
          "en": "Neuter"
        }
      ],
      "rows": [
        [
          {
            "ru": "Ед., им.",
            "en": "Singular nom."
          },
          "καλός φίλος",
          "καλή φίλη",
          "καλό παιδί"
        ],
        [
          {
            "ru": "Ед., вин.",
            "en": "Singular acc."
          },
          "καλό φίλο",
          "καλή φίλη",
          "καλό παιδί"
        ],
        [
          {
            "ru": "Ед., род.",
            "en": "Singular gen."
          },
          "καλού φίλου",
          "καλής φίλης",
          "καλού παιδιού"
        ],
        [
          {
            "ru": "Мн., им.",
            "en": "Plural nom."
          },
          "καλοί φίλοι",
          "καλές φίλες",
          "καλά παιδιά"
        ],
        [
          {
            "ru": "Мн., вин.",
            "en": "Plural acc."
          },
          "καλούς φίλους",
          "καλές φίλες",
          "καλά παιδιά"
        ],
        [
          {
            "ru": "Мн., род.",
            "en": "Plural gen."
          },
          "καλών φίλων",
          "καλών φίλων",
          "καλών παιδιών"
        ]
      ]
    },
    "examples": [
      [
        "Ένα μεγάλο σπίτι.",
        "Большой дом.",
        "A big house."
      ],
      [
        "Δύο μεγάλες τσάντες.",
        "Две большие сумки.",
        "Two big bags."
      ],
      [
        "Βλέπω έναν καλό φίλο.",
        "Я вижу хорошего друга.",
        "I see a good friend."
      ]
    ],
    "notes": {
      "ru": "Не все прилагательные следуют этой модели: например, πολύς / πολλή / πολύ изучаются отдельно.",
      "en": "Not every adjective follows this pattern; for example, πολύς / πολλή / πολύ needs separate practice."
    },
    "tasks": [
      {
        "id": "adjectives-1",
        "stage": "choice",
        "stem": "Ένα ___ σπίτι.",
        "answer": "μεγάλο",
        "options": [
          "μεγάλο",
          "μεγάλη",
          "μεγάλος"
        ],
        "accepted": [
          "μεγάλο"
        ],
        "explanation": {
          "ru": "Σπίτι — средний род, единственное число.",
          "en": "Σπίτι is neuter singular."
        }
      },
      {
        "id": "adjectives-2",
        "stage": "choice",
        "stem": "Η τσάντα είναι ___.",
        "answer": "κόκκινη",
        "options": [
          "κόκκινο",
          "κόκκινος",
          "κόκκινη"
        ],
        "accepted": [
          "κόκκινη"
        ],
        "explanation": {
          "ru": "Τσάντα — женский род.",
          "en": "Τσάντα is feminine."
        }
      },
      {
        "id": "adjectives-3",
        "stage": "choice",
        "stem": "Οι φίλοι μου είναι ___.",
        "answer": "καλοί",
        "options": [
          "καλά",
          "καλοί",
          "καλούς"
        ],
        "accepted": [
          "καλοί"
        ],
        "explanation": {
          "ru": "Именительный множественного мужского рода.",
          "en": "Masculine plural nominative."
        }
      },
      {
        "id": "adjectives-4",
        "stage": "choice",
        "stem": "Βλέπω έναν ___ άνδρα.",
        "answer": "ψηλό",
        "options": [
          "ψηλό",
          "ψηλός",
          "ψηλή"
        ],
        "accepted": [
          "ψηλό"
        ],
        "explanation": {
          "ru": "Винительный мужского рода: ψηλό άνδρα.",
          "en": "Masculine accusative: ψηλό άνδρα."
        }
      },
      {
        "id": "adjectives-5",
        "stage": "gap",
        "stem": "Θέλω δύο ___ μπλούζες.",
        "answer": "άσπρες",
        "options": [
          "άσπρα",
          "άσπρη",
          "άσπρες"
        ],
        "accepted": [
          "άσπρες"
        ],
        "explanation": {
          "ru": "Женский род, множественное число: άσπρες.",
          "en": "Feminine plural: άσπρες."
        }
      },
      {
        "id": "adjectives-6",
        "stage": "gap",
        "stem": "Τα παιδιά είναι ___.",
        "answer": "μικρά",
        "options": [
          "μικρές",
          "μικρά",
          "μικροί"
        ],
        "accepted": [
          "μικρά"
        ],
        "explanation": {
          "ru": "Средний род, множественное число.",
          "en": "Neuter plural."
        }
      },
      {
        "id": "adjectives-7",
        "stage": "gap",
        "stem": "Ένα ___ δωμάτιο.",
        "answer": "ωραίο",
        "options": [
          "ωραίο",
          "ωραία",
          "ωραίος"
        ],
        "accepted": [
          "ωραίο"
        ],
        "explanation": {
          "ru": "Средний род: ωραίο δωμάτιο.",
          "en": "Neuter: ωραίο δωμάτιο."
        }
      },
      {
        "id": "adjectives-8",
        "stage": "gap",
        "stem": "Το σπίτι της ___ φίλης μου.",
        "answer": "καλής",
        "options": [
          "καλή",
          "καλές",
          "καλής"
        ],
        "accepted": [
          "καλής"
        ],
        "explanation": {
          "ru": "Родительный женского рода: της καλής φίλης.",
          "en": "Feminine genitive: της καλής φίλης."
        }
      },
      {
        "id": "adjectives-9",
        "stage": "input",
        "stem": "Θέλω έναν ___ καφέ. (ζεστός)",
        "answer": "ζεστό",
        "options": [],
        "accepted": [
          "ζεστό"
        ],
        "explanation": {
          "ru": "Винительный мужского рода: ζεστό καφέ.",
          "en": "Masculine accusative: ζεστό καφέ."
        }
      },
      {
        "id": "adjectives-10",
        "stage": "input",
        "stem": "Τα δωμάτια είναι ___. (μεγάλος)",
        "answer": "μεγάλα",
        "options": [],
        "accepted": [
          "μεγάλα"
        ],
        "explanation": {
          "ru": "Средний род, множественное число: μεγάλα.",
          "en": "Neuter plural: μεγάλα."
        }
      },
      {
        "id": "adjectives-11",
        "stage": "context",
        "stem": "Στο κατάστημα: «Έχετε μια ___ τσάντα;» (μαύρος)",
        "answer": "μαύρη",
        "options": [],
        "accepted": [
          "μαύρη"
        ],
        "explanation": {
          "ru": "Τσάντα — женский род: μαύρη.",
          "en": "Τσάντα is feminine: μαύρη."
        }
      },
      {
        "id": "adjectives-12",
        "stage": "context",
        "stem": "Στην αγγελία: «Νοικιάζεται ένα ___ διαμέρισμα». (φωτεινός)",
        "answer": "φωτεινό",
        "options": [],
        "accepted": [
          "φωτεινό"
        ],
        "explanation": {
          "ru": "Διαμέρισμα — средний род.",
          "en": "Διαμέρισμα is neuter."
        }
      }
    ]
  },
  {
    "id": "prepositions",
    "title": {
      "ru": "Предлоги",
      "en": "Prepositions"
    },
    "intro": {
      "ru": "Предлоги помогают сказать где, куда, откуда, с кем, для кого и когда.",
      "en": "Prepositions express where, where to/from, with whom, for whom and when."
    },
    "rules": [
      {
        "ru": "Σε + определённый артикль образуют στον, στην, στο, στους, στις, στα.",
        "en": "Σε combines with the definite article: στον, στην, στο, στους, στις, στα."
      },
      {
        "ru": "Με, από, για обычно употребляются с винительным: με τον φίλο, από την Αθήνα, για το παιδί.",
        "en": "Με, από and για usually take accusative: με τον φίλο, από την Αθήνα, για το παιδί."
      },
      {
        "ru": "Место: δίπλα σε, απέναντι από, μπροστά από, πίσω από.",
        "en": "Place: δίπλα σε, απέναντι από, μπροστά από, πίσω από."
      }
    ],
    "table": {
      "headers": [
        {
          "ru": "Значение",
          "en": "Meaning"
        },
        {
          "ru": "По-гречески",
          "en": "Greek"
        },
        {
          "ru": "Пример",
          "en": "Example"
        }
      ],
      "rows": [
        [
          {
            "ru": "В / в направлении",
            "en": "In / to"
          },
          "σε",
          "Μένω στην Αθήνα."
        ],
        [
          {
            "ru": "Из / от",
            "en": "From"
          },
          "από",
          "Είμαι από την Κύπρο."
        ],
        [
          {
            "ru": "С",
            "en": "With"
          },
          "με",
          "Πάω με τη φίλη μου."
        ],
        [
          {
            "ru": "Для / за",
            "en": "For"
          },
          "για",
          "Ένα δώρο για το παιδί."
        ],
        [
          {
            "ru": "Рядом с",
            "en": "Next to"
          },
          "δίπλα σε",
          "Δίπλα στο σπίτι."
        ],
        [
          {
            "ru": "Напротив",
            "en": "Opposite"
          },
          "απέναντι από",
          "Απέναντι από το πάρκο."
        ]
      ]
    },
    "examples": [
      [
        "σε + τον = στον",
        "Винительный мужского рода.",
        "Masculine accusative contraction."
      ],
      [
        "σε + την = στην",
        "Винительный женского рода.",
        "Feminine accusative contraction."
      ],
      [
        "σε + το = στο",
        "Винительный среднего рода.",
        "Neuter accusative contraction."
      ]
    ],
    "notes": {
      "ru": "Время: από… μέχρι… — с… до…; στις οκτώ — в восемь. «В первый раз» и другие устойчивые сочетания лучше учить целиком.",
      "en": "Time: από… μέχρι… means from… until…; στις οκτώ means at eight. Learn fixed expressions as complete chunks."
    },
    "tasks": [
      {
        "id": "prepositions-1",
        "stage": "choice",
        "stem": "Μένω ___ Αθήνα.",
        "answer": "στην",
        "options": [
          "στην",
          "στο",
          "στον"
        ],
        "accepted": [
          "στην"
        ],
        "explanation": {
          "ru": "Η Αθήνα: σε + την → στην.",
          "en": "Η Αθήνα: σε + την → στην."
        }
      },
      {
        "id": "prepositions-2",
        "stage": "choice",
        "stem": "Πηγαίνω ___ σχολείο.",
        "answer": "στο",
        "options": [
          "στην",
          "στον",
          "στο"
        ],
        "accepted": [
          "στο"
        ],
        "explanation": {
          "ru": "Το σχολείο: σε + το → στο.",
          "en": "Το σχολείο: σε + το → στο."
        }
      },
      {
        "id": "prepositions-3",
        "stage": "choice",
        "stem": "Αυτό είναι ένα δώρο ___ τη Μαρία. (για ποιον;)",
        "answer": "για",
        "options": [
          "μέχρι",
          "για",
          "από"
        ],
        "accepted": [
          "για"
        ],
        "explanation": {
          "ru": "Для Марии: για τη Μαρία.",
          "en": "For Maria: για τη Μαρία."
        }
      },
      {
        "id": "prepositions-4",
        "stage": "choice",
        "stem": "Η στάση είναι απέναντι ___ το πάρκο.",
        "answer": "από",
        "options": [
          "από",
          "με",
          "για"
        ],
        "accepted": [
          "από"
        ],
        "explanation": {
          "ru": "Устойчивое сочетание: απέναντι από.",
          "en": "Fixed combination: απέναντι από."
        }
      },
      {
        "id": "prepositions-5",
        "stage": "gap",
        "stem": "Πηγαίνω ___ τον φίλο μου. (μαζί)",
        "answer": "με",
        "options": [
          "από",
          "μέχρι",
          "με"
        ],
        "accepted": [
          "με"
        ],
        "explanation": {
          "ru": "С другом: με τον φίλο μου.",
          "en": "With my friend: με τον φίλο μου."
        }
      },
      {
        "id": "prepositions-6",
        "stage": "gap",
        "stem": "Είμαι ___ την Κύπρο.",
        "answer": "από",
        "options": [
          "με",
          "από",
          "για"
        ],
        "accepted": [
          "από"
        ],
        "explanation": {
          "ru": "Откуда? Από την Κύπρο.",
          "en": "Where from? Από την Κύπρο."
        }
      },
      {
        "id": "prepositions-7",
        "stage": "gap",
        "stem": "Το φαρμακείο είναι δίπλα ___ σπίτι.",
        "answer": "στο",
        "options": [
          "στο",
          "από",
          "με"
        ],
        "accepted": [
          "στο"
        ],
        "explanation": {
          "ru": "Δίπλα σε + το → δίπλα στο.",
          "en": "Δίπλα σε + το → δίπλα στο."
        }
      },
      {
        "id": "prepositions-8",
        "stage": "gap",
        "stem": "Δουλεύω από τις εννιά ___ τις πέντε.",
        "answer": "μέχρι",
        "options": [
          "με",
          "για",
          "μέχρι"
        ],
        "accepted": [
          "μέχρι"
        ],
        "explanation": {
          "ru": "С девяти до пяти: από… μέχρι….",
          "en": "From nine to five: από… μέχρι…."
        }
      },
      {
        "id": "prepositions-9",
        "stage": "input",
        "stem": "Πηγαίνω ___ γιατρό. (σε + τον)",
        "answer": "στον",
        "options": [],
        "accepted": [
          "στον"
        ],
        "explanation": {
          "ru": "Σε + τον → στον.",
          "en": "Σε + τον → στον."
        }
      },
      {
        "id": "prepositions-10",
        "stage": "input",
        "stem": "Μένω ___ δεύτερο όροφο. (σε + τον)",
        "answer": "στον",
        "options": [],
        "accepted": [
          "στον"
        ],
        "explanation": {
          "ru": "На втором этаже: στον δεύτερο όροφο.",
          "en": "On the second floor: στον δεύτερο όροφο."
        }
      },
      {
        "id": "prepositions-11",
        "stage": "context",
        "stem": "Στο τηλέφωνο: «Θα σε περιμένω ___ στάση». (σε + την)",
        "answer": "στην",
        "options": [],
        "accepted": [
          "στην",
          "στη"
        ],
        "explanation": {
          "ru": "Η στάση → στη(ν) στάση; здесь ожидается полное слияние σε + την.",
          "en": "Η στάση → στη(ν) στάση; the prompt asks for σε + την."
        }
      },
      {
        "id": "prepositions-12",
        "stage": "context",
        "stem": "Στο ξενοδοχείο: «Το πρωινό είναι ___ επτά μέχρι τις δέκα». (από + τις)",
        "answer": "από τις",
        "options": [],
        "accepted": [
          "από τις"
        ],
        "explanation": {
          "ru": "С семи до десяти: από τις επτά μέχρι τις δέκα.",
          "en": "From seven until ten: από τις επτά μέχρι τις δέκα."
        }
      }
    ]
  },
  {
    "id": "clock",
    "title": {
      "ru": "Время на часах",
      "en": "Telling the time"
    },
    "intro": {
      "ru": "Различаем «Который час?» и «Во сколько?». Это разные конструкции.",
      "en": "Distinguish “What time is it?” from “At what time?”. They use different structures."
    },
    "rules": [
      {
        "ru": "Τι ώρα είναι; — Είναι οκτώ. Часы называются без στις.",
        "en": "Τι ώρα είναι; — Είναι οκτώ. When telling the time, do not add στις."
      },
      {
        "ru": "Τι ώρα αρχίζει; — Στις οκτώ. Но: στη μία.",
        "en": "Τι ώρα αρχίζει; — Στις οκτώ. But: στη μία."
      },
      {
        "ru": "Και — минут после часа; παρά — минут до следующего часа.",
        "en": "Και adds minutes after the hour; παρά subtracts minutes from the next hour."
      },
      {
        "ru": "Для половины: μία και μισή, δύο και μισή, τρεις και μισή, τέσσερις και μισή; остальные часы обычно с μισό.",
        "en": "For half past: μία/δύο/τρεις/τέσσερις και μισή; the remaining hours usually take μισό."
      }
    ],
    "table": {
      "headers": [
        {
          "ru": "Часы",
          "en": "Clock"
        },
        {
          "ru": "Который час?",
          "en": "What time?"
        },
        {
          "ru": "Во сколько?",
          "en": "At what time?"
        }
      ],
      "rows": [
        [
          "08:00",
          "Είναι οκτώ.",
          "Στις οκτώ."
        ],
        [
          "01:00",
          "Είναι μία.",
          "Στη μία."
        ],
        [
          "03:15",
          "Είναι τρεις και τέταρτο.",
          "Στις τρεις και τέταρτο."
        ],
        [
          "08:30",
          "Είναι οκτώ και μισό.",
          "Στις οκτώ και μισό."
        ],
        [
          "08:45",
          "Είναι εννιά παρά τέταρτο.",
          "Στις εννιά παρά τέταρτο."
        ],
        [
          "01:30",
          "Είναι μία και μισή.",
          "Στη μία και μισή."
        ]
      ]
    },
    "examples": [
      [
        "Το μάθημα αρχίζει στις έξι.",
        "Урок начинается в шесть.",
        "The class starts at six."
      ],
      [
        "Το λεωφορείο φεύγει στις δέκα και είκοσι.",
        "Автобус уезжает в 10:20.",
        "The bus leaves at 10:20."
      ],
      [
        "Έχω ραντεβού στη μία.",
        "У меня встреча в час.",
        "I have an appointment at one."
      ]
    ],
    "notes": {
      "ru": "Для 13:00 можно сказать στη μία το μεσημέρι или στις δεκατρείς. В заданиях без указания части дня используем 12-часовую форму.",
      "en": "For 13:00 you can say στη μία το μεσημέρι or στις δεκατρείς. Exercises without a time-of-day label use the 12-hour form."
    },
    "tasks": [
      {
        "id": "clock-1",
        "stage": "choice",
        "stem": "Τι ώρα είναι; 08:00 → Είναι ___.",
        "answer": "οκτώ",
        "options": [
          "οκτώ",
          "στις οκτώ",
          "στην οκτώ"
        ],
        "accepted": [
          "οκτώ"
        ],
        "explanation": {
          "ru": "При назывании времени не добавляем στις.",
          "en": "When telling the time, omit στις."
        }
      },
      {
        "id": "clock-2",
        "stage": "choice",
        "stem": "Το μάθημα αρχίζει ___ μία.",
        "answer": "στη",
        "options": [
          "στις",
          "στο",
          "στη"
        ],
        "accepted": [
          "στη"
        ],
        "explanation": {
          "ru": "В час: στη μία.",
          "en": "At one: στη μία."
        }
      },
      {
        "id": "clock-3",
        "stage": "choice",
        "stem": "08:45 → Είναι εννιά παρά ___.",
        "answer": "τέταρτο",
        "options": [
          "είκοσι",
          "τέταρτο",
          "μισό"
        ],
        "accepted": [
          "τέταρτο"
        ],
        "explanation": {
          "ru": "Пятнадцать минут до девяти: παρά τέταρτο.",
          "en": "Quarter to nine: παρά τέταρτο."
        }
      },
      {
        "id": "clock-4",
        "stage": "choice",
        "stem": "03:30 → Είναι τρεις και ___.",
        "answer": "μισή",
        "options": [
          "μισή",
          "μισό",
          "τέταρτο"
        ],
        "accepted": [
          "μισή"
        ],
        "explanation": {
          "ru": "С τρεις используется μισή.",
          "en": "Τρεις takes μισή."
        }
      },
      {
        "id": "clock-5",
        "stage": "gap",
        "stem": "Έχω ραντεβού ___ δέκα.",
        "answer": "στις",
        "options": [
          "στη",
          "στα",
          "στις"
        ],
        "accepted": [
          "στις"
        ],
        "explanation": {
          "ru": "Во сколько? Στις δέκα.",
          "en": "At what time? Στις δέκα."
        }
      },
      {
        "id": "clock-6",
        "stage": "gap",
        "stem": "08:30 → Είναι οκτώ και ___.",
        "answer": "μισό",
        "options": [
          "παρά",
          "μισό",
          "μισή"
        ],
        "accepted": [
          "μισό"
        ],
        "explanation": {
          "ru": "Οκτώ και μισό — половина девятого.",
          "en": "Οκτώ και μισό means half past eight."
        }
      },
      {
        "id": "clock-7",
        "stage": "gap",
        "stem": "02:15 → Είναι δύο και ___.",
        "answer": "τέταρτο",
        "options": [
          "τέταρτο",
          "παρά",
          "μία"
        ],
        "accepted": [
          "τέταρτο"
        ],
        "explanation": {
          "ru": "Четверть после двух: δύο και τέταρτο.",
          "en": "Quarter past two: δύο και τέταρτο."
        }
      },
      {
        "id": "clock-8",
        "stage": "gap",
        "stem": "09:50 → Είναι δέκα ___ δέκα.",
        "answer": "παρά",
        "options": [
          "και",
          "στις",
          "παρά"
        ],
        "accepted": [
          "παρά"
        ],
        "explanation": {
          "ru": "Без десяти десять: δέκα παρά δέκα.",
          "en": "Ten to ten: δέκα παρά δέκα."
        }
      },
      {
        "id": "clock-9",
        "stage": "input",
        "stem": "01:30 → Είναι μία και ___.",
        "answer": "μισή",
        "options": [],
        "accepted": [
          "μισή"
        ],
        "explanation": {
          "ru": "С μία используем μισή.",
          "en": "Μία takes μισή."
        }
      },
      {
        "id": "clock-10",
        "stage": "input",
        "stem": "Το τρένο φεύγει ___ επτά. (σε + τις)",
        "answer": "στις",
        "options": [],
        "accepted": [
          "στις"
        ],
        "explanation": {
          "ru": "Во сколько? Στις επτά.",
          "en": "At what time? Στις επτά."
        }
      },
      {
        "id": "clock-11",
        "stage": "context",
        "stem": "Στο ιατρείο: «Το ραντεβού σας είναι ___». (01:00 — γράψτε πρόθεση και ώρα)",
        "answer": "στη μία",
        "options": [],
        "accepted": [
          "στη μία"
        ],
        "explanation": {
          "ru": "В час: στη μία.",
          "en": "At one: στη μία."
        }
      },
      {
        "id": "clock-12",
        "stage": "context",
        "stem": "Στον σταθμό: «Το τρένο φεύγει ___». (08:15 — γράψτε ολόκληρη την ώρα)",
        "answer": "στις οκτώ και τέταρτο",
        "options": [],
        "accepted": [
          "στις οκτώ και τέταρτο",
          "στις οκτώ και δεκαπέντε",
          "στις οχτώ και τέταρτο",
          "στις οχτώ και δεκαπέντε"
        ],
        "explanation": {
          "ru": "В 8:15: στις οκτώ και τέταρτο.",
          "en": "At 8:15: στις οκτώ και τέταρτο."
        }
      }
    ]
  },
  {
    "id": "verb-structures",
    "title": {
      "ru": "Времена и конструкции",
      "en": "Tenses and structures"
    },
    "intro": {
      "ru": "Применяем глаголы в рассказе о привычках, прошлом, планах, желаниях и просьбах. Этот блок находится только в A2.",
      "en": "Use verbs for habits, past events, plans, wishes and requests. This block belongs only to A2."
    },
    "rules": [
      {
        "ru": "Συνήθως / κάθε μέρα → настоящее для привычек: πηγαίνω.",
        "en": "Συνήθως / κάθε μέρα → present for habits: πηγαίνω."
      },
      {
        "ru": "Завершённое событие в прошлом: χτες πήγα. Повторяющееся: παλιά πήγαινα κάθε μέρα.",
        "en": "A completed past event: χτες πήγα. A repeated past habit: παλιά πήγαινα κάθε μέρα."
      },
      {
        "ru": "Будущий результат: θα πάω. Повторение в будущем: θα πηγαίνω κάθε μέρα.",
        "en": "A future result: θα πάω. A future habit: θα πηγαίνω κάθε μέρα."
      },
      {
        "ru": "После θέλω, μπορώ, πρέπει часто идёт να. Для одного результата: να πάω; для регулярного действия: να πηγαίνω.",
        "en": "Θέλω, μπορώ and πρέπει often take να. One result: να πάω; regular action: να πηγαίνω."
      }
    ],
    "table": {
      "headers": [
        {
          "ru": "Смысл",
          "en": "Meaning"
        },
        {
          "ru": "Пример",
          "en": "Example"
        }
      ],
      "rows": [
        [
          {
            "ru": "Привычка",
            "en": "Habit"
          },
          "Κάθε μέρα πηγαίνω στη δουλειά."
        ],
        [
          {
            "ru": "Завершённое прошлое",
            "en": "Completed past"
          },
          "Χτες πήγα στο μουσείο."
        ],
        [
          {
            "ru": "Привычка в прошлом",
            "en": "Past habit"
          },
          "Παλιά πήγαινα κάθε μέρα με το λεωφορείο."
        ],
        [
          {
            "ru": "План",
            "en": "Plan"
          },
          "Αύριο θα πάω στον γιατρό."
        ],
        [
          {
            "ru": "Необходимость",
            "en": "Necessity"
          },
          "Πρέπει να πάω στην τράπεζα."
        ],
        [
          {
            "ru": "Вежливая просьба",
            "en": "Polite request"
          },
          "Θα ήθελα έναν καφέ."
        ]
      ]
    },
    "examples": [
      [
        "Θέλω να αγοράσω ένα εισιτήριο.",
        "Я хочу купить билет.",
        "I want to buy a ticket."
      ],
      [
        "Μπορείτε να με βοηθήσετε;",
        "Вы можете мне помочь?",
        "Can you help me?"
      ],
      [
        "Πρέπει να φύγω νωρίς.",
        "Мне нужно уйти рано.",
        "I need to leave early."
      ]
    ],
    "notes": {
      "ru": "Не выбирайте время только по одному слову вроде «χτες»: важно, закончено ли действие и повторялось ли оно. Формы в этом блоке не меняют основной тренажёр глаголов.",
      "en": "Do not choose a tense from one word such as χτες alone: consider completion and repetition. This block does not change the main verb trainer."
    },
    "tasks": [
      {
        "id": "verb-structures-1",
        "stage": "choice",
        "stem": "Κάθε μέρα ___ στη δουλειά.",
        "answer": "πηγαίνω",
        "options": [
          "πηγαίνω",
          "πήγα",
          "θα πάω"
        ],
        "accepted": [
          "πηγαίνω"
        ],
        "explanation": {
          "ru": "Регулярное действие в настоящем.",
          "en": "A regular present habit."
        }
      },
      {
        "id": "verb-structures-2",
        "stage": "choice",
        "stem": "Χτες ___ το μουσείο και μετά γύρισα σπίτι.",
        "answer": "επισκέφτηκα",
        "options": [
          "επισκέπτομαι",
          "θα επισκεφτώ",
          "επισκέφτηκα"
        ],
        "accepted": [
          "επισκέφτηκα"
        ],
        "explanation": {
          "ru": "Последовательность завершённых прошлых событий.",
          "en": "A sequence of completed past events."
        }
      },
      {
        "id": "verb-structures-3",
        "stage": "choice",
        "stem": "Αύριο ___ στον γιατρό.",
        "answer": "θα πάω",
        "options": [
          "πήγαινα",
          "θα πάω",
          "πήγα"
        ],
        "accepted": [
          "θα πάω"
        ],
        "explanation": {
          "ru": "План на завтра, один визит.",
          "en": "A plan for tomorrow, one visit."
        }
      },
      {
        "id": "verb-structures-4",
        "stage": "choice",
        "stem": "Παλιά ___ κάθε μέρα με το λεωφορείο.",
        "answer": "πήγαινα",
        "options": [
          "πήγαινα",
          "πήγα",
          "θα πάω"
        ],
        "accepted": [
          "πήγαινα"
        ],
        "explanation": {
          "ru": "Привычка в прошлом: имперфект.",
          "en": "A past habit takes the imperfect."
        }
      },
      {
        "id": "verb-structures-5",
        "stage": "gap",
        "stem": "Θέλω ___ αγοράσω ένα εισιτήριο.",
        "answer": "να",
        "options": [
          "θα",
          "και",
          "να"
        ],
        "accepted": [
          "να"
        ],
        "explanation": {
          "ru": "Θέλω να + глагол.",
          "en": "Θέλω να + verb."
        }
      },
      {
        "id": "verb-structures-6",
        "stage": "gap",
        "stem": "Αύριο ___ φύγω νωρίς.",
        "answer": "θα",
        "options": [
          "για",
          "θα",
          "να"
        ],
        "accepted": [
          "θα"
        ],
        "explanation": {
          "ru": "Будущее: θα φύγω.",
          "en": "Future: θα φύγω."
        }
      },
      {
        "id": "verb-structures-7",
        "stage": "gap",
        "stem": "Πρέπει να ___ σήμερα στην τράπεζα.",
        "answer": "πάω",
        "options": [
          "πάω",
          "πήγα",
          "πήγαινα"
        ],
        "accepted": [
          "πάω"
        ],
        "explanation": {
          "ru": "После να здесь один нужный поход: πάω.",
          "en": "After να, one intended visit: πάω."
        }
      },
      {
        "id": "verb-structures-8",
        "stage": "gap",
        "stem": "Από αύριο θα ___ κάθε μέρα με τα πόδια.",
        "answer": "πηγαίνω",
        "options": [
          "πήγα",
          "πήγαινα",
          "πηγαίνω"
        ],
        "accepted": [
          "πηγαίνω"
        ],
        "explanation": {
          "ru": "Повторение в будущем: θα πηγαίνω.",
          "en": "A repeated future habit: θα πηγαίνω."
        }
      },
      {
        "id": "verb-structures-9",
        "stage": "input",
        "stem": "Θα ___ έναν καφέ, παρακαλώ. (ευγενική παραγγελία με το θέλω)",
        "answer": "ήθελα",
        "options": [],
        "accepted": [
          "ήθελα"
        ],
        "explanation": {
          "ru": "Вежливая просьба: θα ήθελα.",
          "en": "Polite request: θα ήθελα."
        }
      },
      {
        "id": "verb-structures-10",
        "stage": "input",
        "stem": "Μπορείτε ___ με βοηθήσετε;",
        "answer": "να",
        "options": [],
        "accepted": [
          "να"
        ],
        "explanation": {
          "ru": "Μπορώ να + глагол.",
          "en": "Μπορώ να + verb."
        }
      },
      {
        "id": "verb-structures-11",
        "stage": "context",
        "stem": "Στο τηλέφωνο: «Δεν μπορώ σήμερα. Αύριο ___ ελεύθερη». (είμαι — μέλλον)",
        "answer": "θα είμαι",
        "options": [],
        "accepted": [
          "θα είμαι"
        ],
        "explanation": {
          "ru": "План/состояние в будущем: θα είμαι.",
          "en": "A future state: θα είμαι."
        }
      },
      {
        "id": "verb-structures-12",
        "stage": "context",
        "stem": "Στον φίλο σας: «Χτες ___ μια ταινία και μετά κοιμήθηκα». (βλέπω)",
        "answer": "είδα",
        "options": [],
        "accepted": [
          "είδα"
        ],
        "explanation": {
          "ru": "Завершённое действие: βλέπω → είδα.",
          "en": "Completed action: βλέπω → είδα."
        }
      }
    ]
  }
];

// Separate article lessons while preserving the IDs of previously answered tasks.
{
  const articles = A2_GRAMMAR[0];
  const indefiniteIds = new Set(['articles-3','articles-6','articles-11','articles-12']);
  const originalTasks = articles.tasks;
  const makeTask = (id, stage, stem, answer, options, ru, en, accepted=[answer]) => ({id,stage,stem,answer,options,accepted,explanation:{ru,en}});
  const definiteExtra = [
    makeTask('articles-def-13','choice','___ γυναίκα μιλάει.','Η',['Ο','Η','Το'],'Γυναίκα — женский род; подлежащее.','Γυναίκα is feminine and is the subject.'),
    makeTask('articles-def-14','gap','Βλέπω ___ παιδιά.','τα',['τους','τα','των'],'Παιδιά — средний род, множественное число.','Παιδιά is neuter plural.'),
    makeTask('articles-def-15','input','Αυτό είναι το βιβλίο ___ φίλου μου.','του',[],'Чья книга? Родительный мужского рода: του φίλου.','Whose book? Masculine genitive: του φίλου.'),
    makeTask('articles-def-16','context','Στο καφέ: «Περιμένω ___ φίλη μου».','τη',[],'Перед φ употребляется τη: τη φίλη.','Before φ, use τη: τη φίλη.')
  ];
  const indefiniteExtra = [
    makeTask('articles-ind-13','choice','___ δάσκαλος μιλάει.','Ένας',['Ένας','Ένα','Μια'],'Δάσκαλος — мужской род, именительный падеж.','Δάσκαλος is masculine nominative.'),
    makeTask('articles-ind-14','choice','Στο τραπέζι υπάρχει ___ βιβλίο.','ένα',['έναν','μια','ένα'],'Βιβλίο — средний род.','Βιβλίο is neuter.'),
    makeTask('articles-ind-15','gap','Γνωρίζω ___ γυναίκα.','μια',['ένας','έναν','μια'],'Γυναίκα — женский род; возможны μια и μία.','Γυναίκα is feminine; μια and μία are accepted.',['μια','μία']),
    makeTask('articles-ind-16','gap','Το όνομα ___ παιδιού είναι Νίκος.','ενός',['ένα','ενός','έναν'],'Чьё имя? Родительный среднего рода: ενός παιδιού.','Whose name? Neuter genitive: ενός παιδιού.'),
    makeTask('articles-ind-17','input','Μένω σε ___ μικρό σπίτι.','ένα',[],'Σπίτι — средний род, единственное число.','Σπίτι is neuter singular.'),
    makeTask('articles-ind-18','input','Το αυτοκίνητο ___ γυναίκας είναι κόκκινο.','μιας',[],'Чья машина? Родительный женского рода: μιας γυναίκας.','Whose car? Feminine genitive: μιας γυναίκας.',['μιας','μίας']),
    makeTask('articles-ind-19','context','Στην αγορά: «Θέλω ___ κιλό μήλα».','ένα',[],'Κιλό — средний род: ένα κιλό.','Κιλό is neuter: ένα κιλό.'),
    makeTask('articles-ind-20','context','Στο καφέ: «Θα ήθελα ___ καφέ».','έναν',[],'Καφές — мужской род; после θέλω — винительный.','Καφές is masculine; use the accusative after θέλω.')
  ];
  const indefinite = {
    id:'articles-indefinite',
    title:{ru:'Неопределённый артикль',en:'Indefinite article'},
    intro:{ru:'Используйте артикль, когда говорите о каком-то человеке или предмете впервые.',en:'Use the indefinite article for a non-specific person or thing.'},
    rules:[{ru:'Ένας φίλος — какой-то друг; μια φίλη — какая-то подруга; ένα παιδί — какой-то ребёнок.',en:'Ένας φίλος — a friend; μια φίλη — a female friend; ένα παιδί — a child.'},{ru:'Неопределённый артикль употребляется только в единственном числе.',en:'The indefinite article is used only in the singular.'}],
    table:articles.indefiniteTable,
    examples:[['Βλέπω έναν φίλο.','Я вижу друга.','I see a friend.'],['Θέλω μια τσάντα.','Я хочу сумку.','I want a bag.'],['Το όνομα ενός παιδιού.','Имя ребёнка.','A child’s name.']],
    notes:{ru:'Женский артикль пишется μια или μία; в родительном падеже — μιας или μίας.',en:'The feminine form is μια or μία; in the genitive it is μιας or μίας.'},
    tasks:[...originalTasks.filter(q=>indefiniteIds.has(q.id)),...indefiniteExtra]
  };
  articles.title={ru:'Определённый артикль',en:'Definite article'};
  articles.intro={ru:'Используйте артикль для известного или конкретного человека или предмета.',en:'Use the definite article for a known or specific person or thing.'};
  articles.rules=articles.rules.filter((_,i)=>i<4);
  articles.examples=[['Ο φίλος διαβάζει.','Друг читает.','The friend reads.'],['Βλέπω τη φίλη μου.','Я вижу свою подругу.','I see my friend.'],['Το βιβλίο του φίλου.','Книга друга.','The friend’s book.']];
  articles.tasks=[...originalTasks.filter(q=>!indefiniteIds.has(q.id)),...definiteExtra];
  const mixed = {
    id:'articles-mixed',
    title:{ru:'Артикли: смешанная практика',en:'Articles: mixed practice'},
    intro:{ru:'Потренируйтесь выбирать определённый и неопределённый артикль в разных ситуациях.',en:'Practise choosing definite and indefinite articles in different situations.'},
    rules:[...articles.rules,...indefinite.rules],
    table:articles.table,
    indefiniteTable:indefinite.table,
    examples:[...articles.examples,...indefinite.examples],
    notes:{ru:'Определённый артикль бывает в единственном и множественном числе; неопределённый — только в единственном.',en:'The definite article has singular and plural forms; the indefinite article is singular only.'},
    tasks:[...articles.tasks,...indefinite.tasks].map(q=>({...q,id:'articles-mixed-'+q.id}))
  };
  A2_GRAMMAR.splice(1,0,indefinite,mixed);
}

// A2 noun models: each row is an example, not a rule for every noun with that ending.
const A2_NOUN_PATTERNS = [
  {id:'masculine',title:{ru:'Мужской род',en:'Masculine nouns'},rows:[
    {ending:'-ος',nom:'ο φίλος',gen:'του φίλου',acc:'τον φίλο',plural:'οι φίλοι',sentence:'Ο φίλος διαβάζει.',ru:'Друг читает.',en:'The friend reads.'},
    {ending:'-ης',nom:'ο μαθητής',gen:'του μαθητή',acc:'τον μαθητή',plural:'οι μαθητές',sentence:'Ο μαθητής γράφει.',ru:'Ученик пишет.',en:'The student writes.'},
    {ending:'-ας',nom:'ο πατέρας',gen:'του πατέρα',acc:'τον πατέρα',plural:'οι πατέρες',sentence:'Ο πατέρας μαγειρεύει.',ru:'Отец готовит.',en:'The father cooks.'}
  ]},
  {id:'feminine',title:{ru:'Женский род',en:'Feminine nouns'},rows:[
    {ending:'-α',nom:'η μητέρα',gen:'της μητέρας',acc:'τη μητέρα',plural:'οι μητέρες',sentence:'Η μητέρα διαβάζει.',ru:'Мама читает.',en:'The mother reads.'},
    {ending:'-η',nom:'η φίλη',gen:'της φίλης',acc:'τη φίλη',plural:'οι φίλες',sentence:'Η φίλη μου δουλεύει.',ru:'Моя подруга работает.',en:'My friend works.'}
  ]},
  {id:'neuter',title:{ru:'Средний род',en:'Neuter nouns'},rows:[
    {ending:'-ο',nom:'το βιβλίο',gen:'του βιβλίου',acc:'το βιβλίο',plural:'τα βιβλία',sentence:'Το βιβλίο είναι νέο.',ru:'Книга новая.',en:'The book is new.'},
    {ending:'-ι',nom:'το παιδί',gen:'του παιδιού',acc:'το παιδί',plural:'τα παιδιά',sentence:'Το παιδί παίζει.',ru:'Ребёнок играет.',en:'The child is playing.'},
    {ending:'-μα',nom:'το όνομα',gen:'του ονόματος',acc:'το όνομα',plural:'τα ονόματα',sentence:'Το όνομά μου είναι Άννα.',ru:'Меня зовут Анна.',en:'My name is Anna.'}
  ]}
];
