window.VOCAB_CARDS_U10 = {
  "unit_id": "U10",
  "unit_title": "Shopping & Quantities",
  "scalability_level": 4,
  "grammar_focus": "Past Simple — shopping context",
  "recycling": {
    "mandatory": {},
    "ratio_target": {
      "min": 0.2,
      "max": 0.4
    }
  },
  "mission": {
    "mission_id": "U10_M01",
    "flow_model": "sandwich",
    "target_vocab": [
      "bought for the party",
      "biscuits for breakfast",
      "earrings for my mother",
      "to wear at the party",
      "to buy some cheese",
      "because of the sale",
      "a few coins",
      "a few biscuits",
      "a bit of money",
      "a bit of cheese",
      "a lot of jewellery",
      "some make-up",
      "sold for",
      "finished for Monday",
      "famous for food",
      "word for",
      "How much is this?",
      "Can I have the bill?"
    ],
    "stages": [
      {
        "stage": 1,
        "form": "affirmative",
        "target_vocab": [
          "bought for the party",
          "biscuits for breakfast",
          "earrings for my mother",
          "to wear at the party",
          "to buy some cheese",
          "because of the sale",
          "a few coins"
        ],
        "dialogue_id": "U10_L01_D01",
        "pressure_id": "U10_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 2,
        "form": "negative",
        "target_vocab": [
          "a few coins",
          "a few biscuits",
          "a bit of money",
          "a bit of cheese",
          "a lot of jewellery",
          "some make-up",
          "sold for"
        ],
        "dialogue_id": "U10_L01_D01",
        "pressure_id": "U10_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 3,
        "form": "interrogative",
        "target_vocab": [
          "sold for",
          "finished for Monday",
          "famous for food",
          "word for",
          "How much is this?",
          "Can I have the bill?"
        ],
        "dialogue_id": "U10_L01_D01",
        "pressure_id": "U10_L01_D01_1",
        "mirror_mode": true
      }
    ],
    "mastery_dialogue_id": "U10_L01_D01_1"
  },
  "contrastive_turns": [
    {
      "stage": 1,
      "focus": "Purpose: For (Noun) vs. To (Verb)",
      "dialogue_id": "U10_L01_D01",
      "speaker_a": {
        "text": "I bought it \\<blue\\>for the party\\</blue\\>.",
        "speaker": "Nora"
      },
      "speaker_b": {
        "text": "She needs them \\<red\\>to wear\\</red\\> at the party.",
        "speaker": "Sara"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "Countable vs Uncountable Quantifiers",
      "dialogue_id": "U10_L02_D01",
      "speaker_a": {
        "text": "I bought \\<blue\\>a few biscuits\\</blue\\>.",
        "speaker": "Daniel"
      },
      "speaker_b": {
        "text": "I bought \\<red\\>a bit of cheese\\</red\\>.",
        "speaker": "Daniel"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "Functions of FOR (Price vs. Purpose/Definition)",
      "dialogue_id": "U10_L03_D01",
      "speaker_a": {
        "text": "It was sold \\<blue\\>for one thousand dollars\\</blue\\>.",
        "speaker": "Adam"
      },
      "speaker_b": {
        "text": "'System' is the word \\<red\\>for 'tizim'\\</red\\>.",
        "speaker": "Mr. Joseph"
      },
      "highlights": []
    }
  ],
  "dialogues": {
    "U10_L01_D01": {
      "id": "U10_L01_D01",
      "title": "Shopping Preferences & Purpose",
      "setting": "School hallway/At a shop.",
      "characters": [
        "Nora",
        "Sara"
      ],
      "wsww": {
        "who": "Nora and Sara",
        "situation": "Discussing a recent shopping trip and items bought for an upcoming event.",
        "where": "School hallway/At a shop.",
        "when": "Morning."
      },
      "grammar_coverage": {
        "affirmative": [],
        "negative": [],
        "question": []
      },
      "recycling_balance": {
        "least_used_included": [],
        "quota_met": true,
        "notes": ""
      },
      "lines": [
        {
          "speaker": "Nora",
          "line": "Hello, Sara. I like your new jumper. Did you buy it yesterday?",
          "line_uz": "Salom, Sara. Menga sizning yangi jemperingiz yoqadi. Uni kecha sotib oldingizmi?",
          "mirror": "Hello, Sara. I like your new jumper. [Uni kecha sotib oldingizmi?]",
          "target": [],
          "mastery_key": "U10_L01_D01_0",
          "audio_id": "U10_L01_D01_L0"
        },
        {
          "speaker": "Sara",
          "line": "Hi, Nora. Yes, I bought it because of the sale at the shop.",
          "line_uz": "Salom, Nora. Ha, men uni do'kondagi chegirma tufayli sotib oldim.",
          "mirror": "Hi, Nora. Yes, I [sotib oldim] it because of the sale at the shop.",
          "target": [],
          "mastery_key": "U10_L01_D01_1",
          "audio_id": "U10_L01_D01_L1"
        },
        {
          "speaker": "Nora",
          "line": "It is beautiful. Did you buy anything else for the party?",
          "line_uz": "U go'zal. Bazm uchun yana biror narsa sotib oldingizmi?",
          "mirror": "It is beautiful. [Bazm uchun yana biror narsa sotib oldingizmi?]",
          "target": [],
          "mastery_key": "U10_L01_D01_2",
          "audio_id": "U10_L01_D01_L2"
        },
        {
          "speaker": "Sara",
          "line": "Yes, I bought these earrings for my mother. She needs them to wear at the party.",
          "line_uz": "Ha, onam uchun bu sirg'alarni sotib oldim. Bazmda kiyishi uchun unga ular kerak.",
          "mirror": "Yes, I [onam uchun sotib oldim] these earrings. She needs them to wear at the party.",
          "target": [],
          "mastery_key": "U10_L01_D01_3",
          "audio_id": "U10_L01_D01_L3"
        },
        {
          "speaker": "Nora",
          "line": "They are very nice. I went to the shop to buy some cheese today.",
          "line_uz": "Ular juda yaxshi. Men bugun biroz pishloq sotib olish uchun do'konga bordim.",
          "mirror": "They are very nice. I [do'konga bordim] to buy some cheese today.",
          "target": [],
          "mastery_key": "U10_L01_D01_4",
          "audio_id": "U10_L01_D01_L4"
        },
        {
          "speaker": "Sara",
          "line": "Did you get any food for the party? I love biscuits for breakfast.",
          "line_uz": "Bazm uchun biror ovqat oldingizmi? Men nonushta uchun pechenyelarni yaxshi ko'raman.",
          "mirror": "[Bazm uchun biror ovqat oldingizmi?] I love biscuits for breakfast.",
          "target": [],
          "mastery_key": "U10_L01_D01_5",
          "audio_id": "U10_L01_D01_L5"
        },
        {
          "speaker": "Nora",
          "line": "No, I didn't. But I bought this cake to share with everyone.",
          "line_uz": "Yo'q, olmadim. Lekin hamma bilan bo'lishish uchun bu tortni sotib oldim.",
          "mirror": "No, I [olmadim]. But I [sotib oldim] this cake to share with everyone.",
          "target": [],
          "mastery_key": "U10_L01_D01_6",
          "audio_id": "U10_L01_D01_L6"
        },
        {
          "speaker": "Sara",
          "line": "That is helpful\\! I have the receipt in my purse. Let's go\\!",
          "line_uz": "Bu foydali\\! Chek mening hamyonimda. Qani ketdik\\!",
          "mirror": "That is helpful! [Mening hamyonimda chek bor]. Let's go!",
          "target": [],
          "mastery_key": "U10_L01_D01_7",
          "audio_id": "U10_L01_D01_L7"
        }
      ]
    },
    "U10_L02_D01": {
      "id": "U10_L02_D01",
      "title": "Past Shopping Transactions",
      "setting": "School cafeteria.",
      "characters": [
        "Sara",
        "Daniel"
      ],
      "wsww": {
        "who": "Sara and Daniel",
        "situation": "Discussing what they bought at the shop yesterday.",
        "where": "School cafeteria.",
        "when": "Morning."
      },
      "grammar_coverage": {
        "affirmative": [],
        "negative": [],
        "question": []
      },
      "recycling_balance": {
        "least_used_included": [],
        "quota_met": true,
        "notes": ""
      },
      "lines": [
        {
          "speaker": "Sara",
          "line": "Hello, Daniel. Did you go to the shop yesterday?",
          "line_uz": "Salom, Daniel. Kecha do'konga bordingizmi?",
          "mirror": "Hello, Daniel. [Kecha do'konga bordingizmi?]",
          "target": [],
          "mastery_key": "U10_L02_D01_0",
          "audio_id": "U10_L02_D01_L0"
        },
        {
          "speaker": "Daniel",
          "line": "Hi, Sara. Yes, I did. I bought a few things for my family.",
          "line_uz": "Salom, Sara. Ha, shunday. Men oilam uchun bir nechta narsalar sotib oldim.",
          "mirror": "Hi, Sara. Yes, I did. I [sotib oldim] a few things for my family.",
          "target": [],
          "mastery_key": "U10_L02_D01_1",
          "audio_id": "U10_L02_D01_L1"
        },
        {
          "speaker": "Sara",
          "line": "Really? What did you buy?",
          "line_uz": "Rostdanmi? Nima sotib oldingiz?",
          "mirror": "Really? [Nima sotib oldingiz?]",
          "target": [],
          "mastery_key": "U10_L02_D01_2",
          "audio_id": "U10_L02_D01_L2"
        },
        {
          "speaker": "Daniel",
          "line": "I bought a few biscuits and a bit of cheese for breakfast.",
          "line_uz": "Men nonushta uchun bir nechta pechenyelar va bir oz pishloq sotib oldim.",
          "mirror": "I [sotib oldim] a few biscuits and a bit of cheese for breakfast.",
          "target": [],
          "mastery_key": "U10_L02_D01_3",
          "audio_id": "U10_L02_D01_L3"
        },
        {
          "speaker": "Sara",
          "line": "Nice\\! I bought something too. I have a bit of money in my wallet now.",
          "line_uz": "Yaxshi\\! Men ham biror narsa sotib oldim. Hozir hamyonimda bir oz pul bor.",
          "mirror": "Nice! I [sotib oldim] something too. I have a bit of money in my wallet now.",
          "target": [],
          "mastery_key": "U10_L02_D01_4",
          "audio_id": "U10_L02_D01_L4"
        },
        {
          "speaker": "Daniel",
          "line": "Is that all? Did you buy any jewellery?",
          "line_uz": "Hammasi shumi? Biror taqinchoq sotib oldingizmi?",
          "mirror": "Is that all? [Biror taqinchoq sotib oldingizmi?]",
          "target": [],
          "mastery_key": "U10_L02_D01_5",
          "audio_id": "U10_L02_D01_L5"
        },
        {
          "speaker": "Sara",
          "line": "No, I didn't. Jewellery is expensive\\! But I bought some make-up.",
          "line_uz": "Yo'q, olmadim. Taqinchoqlar qimmat\\! Lekin men bir oz pardoz vositalari sotib oldim.",
          "mirror": "No, I didn't. Jewellery is expensive! But I [sotib oldim] some make-up.",
          "target": [],
          "mastery_key": "U10_L02_D01_6",
          "audio_id": "U10_L02_D01_L6"
        },
        {
          "speaker": "Daniel",
          "line": "I have a few coins in my bag. Let's get coffee.",
          "line_uz": "Mening sumkamda bir nechta tangalar bor. Qani kofe ichamiz.",
          "mirror": "I have a few coins in my bag. [Qani kofe ichamiz].",
          "target": [],
          "mastery_key": "U10_L02_D01_7",
          "audio_id": "U10_L02_D01_L7"
        }
      ]
    },
    "U10_L03_D01": {
      "id": "U10_L03_D01",
      "title": "Prices & FOR Phrases",
      "setting": "A school classroom (looking at a picture).",
      "characters": [
        "Adam",
        "Mr. Joseph"
      ],
      "wsww": {
        "who": "Adam and Mr. Joseph",
        "situation": "Adam is asking his teacher about items in a shop and the meaning of words.",
        "where": "A school classroom (looking at a picture).",
        "when": "Afternoon."
      },
      "grammar_coverage": {
        "affirmative": [],
        "negative": [],
        "question": []
      },
      "recycling_balance": {
        "least_used_included": [],
        "quota_met": true,
        "notes": ""
      },
      "lines": [
        {
          "speaker": "Adam",
          "line": "Mr. Joseph, look at this old car. It is beautiful\\!",
          "line_uz": "Janob Jozef, mana bu eski mashinaga qarang. U go'zal\\!",
          "mirror": "Mr. Joseph, look at this old car. It is beautiful!",
          "target": [],
          "mastery_key": "U10_L03_D01_0",
          "audio_id": "U10_L03_D01_L0"
        },
        {
          "speaker": "Mr. Joseph",
          "line": "Yes, it is. Italy is famous for cars like this.",
          "line_uz": "Ha, shunday. Italiya shunday mashinalar bilan mashhur.",
          "mirror": "Yes, it is. Italy is [shunday mashinalar bilan mashhur].",
          "target": [],
          "mastery_key": "U10_L03_D01_1",
          "audio_id": "U10_L03_D01_L1"
        },
        {
          "speaker": "Adam",
          "line": "My father sold his old car yesterday.",
          "line_uz": "Otam kecha o'zining eski mashinasini sotdi.",
          "mirror": "My father [sotdi] his old car yesterday.",
          "target": [],
          "mastery_key": "U10_L03_D01_2",
          "audio_id": "U10_L03_D01_L2"
        },
        {
          "speaker": "Mr. Joseph",
          "line": "Really? Was it expensive? How much was it sold for?",
          "line_uz": "Rostdanmi? U qimmatmidi? U qanchaga sotildi?",
          "mirror": "Really? Was it expensive? [U qanchaga sotildi?]",
          "target": [],
          "mastery_key": "U10_L03_D01_3",
          "audio_id": "U10_L03_D01_L3"
        },
        {
          "speaker": "Adam",
          "line": "It was sold for one thousand dollars.",
          "line_uz": "U bir ming dollarga sotildi.",
          "mirror": "[U bir ming dollarga sotildi].",
          "target": [],
          "mastery_key": "U10_L03_D01_4",
          "audio_id": "U10_L03_D01_L4"
        },
        {
          "speaker": "Mr. Joseph",
          "line": "That is a good price. Is your homework finished for Monday?",
          "line_uz": "Bu yaxshi narx. Uy vazifangiz dushanbaga tayyormi?",
          "mirror": "That is a good price. [Uy vazifangiz dushanbaga tayyormi?]",
          "target": [],
          "mastery_key": "U10_L03_D01_5",
          "audio_id": "U10_L03_D01_L5"
        },
        {
          "speaker": "Adam",
          "line": "Yes, it is\\! One more thing—what is the word for 'tizim' in English?",
          "line_uz": "Ha, shunday\\! Yana bir narsa — ingliz tilida 'tizim' uchun so'z nima?",
          "mirror": "Yes, it is! One more thing — [ingliz tilida 'tizim' uchun so'z nima?]",
          "target": [],
          "mastery_key": "U10_L03_D01_6",
          "audio_id": "U10_L03_D01_L6"
        },
        {
          "speaker": "Mr. Joseph",
          "line": "'System' is the word for 'tizim'. Let's check the receipt for your books now.",
          "line_uz": "'System' — bu 'tizim' uchun so'z. Keling, endi kitoblaringiz chekini tekshiramiz.",
          "mirror": "['System' — 'tizim' uchun so'z]. Let's check the receipt for your books now.",
          "target": [],
          "mastery_key": "U10_L03_D01_7",
          "audio_id": "U10_L03_D01_L7"
        },
        {
          "speaker": "Adam",
          "line": "Okay! Can I have the bill, please? I have the money ready.",
          "line_uz": "Mayli! Hisobni olsam bo'ladimi? Menda pul tayyor.",
          "mirror": "[Hisobni olsam bo'ladimi?] I have the money ready.",
          "target": ["Can I have the bill?"],
          "mastery_key": "U10_L03_D01_8",
          "audio_id": "U10_L03_D01_L8"
        }
      ]
    }
  },
  "lessons": {
    "U10_L01": {
      "lesson_id": "U10_L01",
      "title": "Shopping Preferences & Purpose",
      "grammar_target": "Shopping Preferences & Purpose",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U10_L01_D01"
      ],
      "flow_model": "sandwich",
      "grammar_coverage": {
        "affirmative": {
          "required": 0,
          "examples": []
        },
        "negative": {
          "required": 0,
          "examples": []
        },
        "question": {
          "required": 0,
          "examples": []
        }
      },
      "recycling_stats": {
        "total_content_words": 0,
        "recycled_words": 0,
        "new_words": 0,
        "ratio": 0,
        "status": "N/A"
      },
      "items": [
        {
          "id": "V_U10_L01_bought_for_the_party",
          "headword": "bought for the party",
          "chunk": "bought for the party",
          "en": "bought for the party",
          "uz": "bazm uchun sotib olingan",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U10_L01",
          "photo_desc": "A person at a checkout counter with party decorations and snacks.",
          "mirror": "bazm uchun sotib olingan",
          "dialogue_ref": {
            "dialogue_id": "U10_L01_D01",
            "line_index": 1,
            "speaker": "Sara",
            "bubble_text": "Hi, Nora. Yes, I bought it because of the sale at the shop."
          },
          "trap_data": {
            "prompt_uz": "Men buni bazm uchun sotib oldim.",
            "options": [
              {
                "text": "I bought this for the party",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I this for party bought",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L2"
              },
              {
                "text": "I bought this because party",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I am bought this for party",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the SOV word order interference where learners place the object/purpose before the verb."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: bazm uchun sotib olingan?",
              "audio": "",
              "uz_mirror_answer": "bazm uchun sotib olingan",
              "hybrid_answer": "**bought for the party**.",
              "en_canonical": "bought for the party.",
              "syntax_scaffold": "bazm uchun sotib olingan"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men buni bazm uchun sotib oldim.",
                  "options": [
                    {
                      "label": "I bought this for the party",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I this for party bought",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I bought this because party",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I am bought this for party",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "bought for the party.",
              "highlight_tokens": [
                "bought for the party"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "bought for the party",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the SOV word order interference where learners place the object/purpose before the verb.",
              "mini_rule": "bought for the party"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "bought for the party.",
                  "uz": "bazm uchun sotib olingan",
                  "is_anchor": true,
                  "source_dialogue": "U10_L01_D01",
                  "source_line": 1,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: bazm uchun sotib olingan",
              "model_answer": "bought for the party",
              "accepted_answers": [
                "bought for the party",
                "bought for the party.",
                "bought for the party"
              ],
              "hints": [],
              "trap": {
                "trigger": "I this for party bought",
                "message": "Diqqat! To'g'ri javob: 'bought for the party'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L01_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: bazm uchun sotib olingan. Inglizcha yozing.",
              "focus_pattern": "bought for the party",
              "accepted_patterns": [
                "bought for the party",
                "bought for the party"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'bought for the party' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L01_biscuits_for_breakfast",
          "headword": "biscuits for breakfast",
          "chunk": "biscuits for breakfast",
          "en": "biscuits for breakfast",
          "uz": "nonushta uchun pechenyelar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U10_L01",
          "photo_desc": "A plate of biscuits next to a morning cup of tea.",
          "mirror": "nonushta uchun pechenyelar",
          "dialogue_ref": {
            "dialogue_id": "U10_L01_D01",
            "line_index": 5,
            "speaker": "Sara",
            "bubble_text": "Did you get any food for the party? I love biscuits for breakfast."
          },
          "trap_data": {
            "prompt_uz": "Nonushta uchun pechenyelar.",
            "options": [
              {
                "text": "biscuits for breakfast",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "breakfast for biscuits",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "biscuit for breakfast",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "for breakfast biscuits",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Tests the prepositional purpose phrase \"for + noun\"."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: nonushta uchun pechenyelar?",
              "audio": "",
              "uz_mirror_answer": "nonushta uchun pechenyelar",
              "hybrid_answer": "**biscuits for breakfast**.",
              "en_canonical": "biscuits for breakfast.",
              "syntax_scaffold": "nonushta uchun pechenyelar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Nonushta uchun pechenyelar.",
                  "options": [
                    {
                      "label": "biscuits for breakfast",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "breakfast for biscuits",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "biscuit for breakfast",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "for breakfast biscuits",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "biscuits for breakfast.",
              "highlight_tokens": [
                "biscuits for breakfast"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "biscuits for breakfast",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Tests the prepositional purpose phrase \"for + noun\".",
              "mini_rule": "biscuits for breakfast"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "biscuits for breakfast.",
                  "uz": "nonushta uchun pechenyelar",
                  "is_anchor": true,
                  "source_dialogue": "U10_L01_D01",
                  "source_line": 5,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: nonushta uchun pechenyelar",
              "model_answer": "biscuits for breakfast",
              "accepted_answers": [
                "biscuits for breakfast",
                "biscuits for breakfast.",
                "biscuits for breakfast"
              ],
              "hints": [],
              "trap": {
                "trigger": "breakfast for biscuits",
                "message": "Diqqat! To'g'ri javob: 'biscuits for breakfast'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L01_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: nonushta uchun pechenyelar. Inglizcha yozing.",
              "focus_pattern": "biscuits for breakfast",
              "accepted_patterns": [
                "biscuits for breakfast",
                "biscuits for breakfast"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'biscuits for breakfast' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L01_earrings_for_my_mother",
          "headword": "earrings for my mother",
          "chunk": "earrings for my mother",
          "en": "earrings for my mother",
          "uz": "onam uchun sirg'alar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U10_L01",
          "photo_desc": "A beautiful pair of earrings in a gift box.",
          "mirror": "onam uchun sirg'alar",
          "dialogue_ref": {
            "dialogue_id": "U10_L01_D01",
            "line_index": 3,
            "speaker": "Sara",
            "bubble_text": "Yes, I bought these earrings for my mother. She needs them to wear at the party."
          },
          "trap_data": {
            "prompt_uz": "Onam uchun sirg'alar.",
            "options": [
              {
                "text": "earrings for my mother",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "earrings for mother",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L3"
              },
              {
                "text": "mother for earrings",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "earrings my mother for",
                "correct": false,
                "is_trap": false,
                "trap_pattern": "L2"
              }
            ],
            "trap_reason": "Reinforces the mandatory possessive determiner in English family references."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: onam uchun sirg'alar?",
              "audio": "",
              "uz_mirror_answer": "onam uchun sirg'alar",
              "hybrid_answer": "**earrings for my mother**.",
              "en_canonical": "earrings for my mother.",
              "syntax_scaffold": "onam uchun sirg'alar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Onam uchun sirg'alar.",
                  "options": [
                    {
                      "label": "earrings for my mother",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "earrings for mother",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "mother for earrings",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "earrings my mother for",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "earrings for my mother.",
              "highlight_tokens": [
                "earrings for my mother"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "earrings for my mother",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces the mandatory possessive determiner in English family references.",
              "mini_rule": "earrings for my mother"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "earrings for my mother.",
                  "uz": "onam uchun sirg'alar",
                  "is_anchor": true,
                  "source_dialogue": "U10_L01_D01",
                  "source_line": 3,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: onam uchun sirg'alar",
              "model_answer": "earrings for my mother",
              "accepted_answers": [
                "earrings for my mother",
                "earrings for my mother.",
                "earrings for my mother"
              ],
              "hints": [],
              "trap": {
                "trigger": "earrings for mother",
                "message": "Diqqat! To'g'ri javob: 'earrings for my mother'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L01_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: onam uchun sirg'alar. Inglizcha yozing.",
              "focus_pattern": "earrings for my mother",
              "accepted_patterns": [
                "earrings for my mother",
                "earrings for my mother"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'earrings for my mother' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L01_to_wear_at_the_party",
          "headword": "to wear at the party",
          "chunk": "to wear at the party",
          "en": "to wear at the party",
          "uz": "bazmda kiyish uchun",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U10_L01",
          "photo_desc": "A person holding up a stylish dress or suit in front of a mirror.",
          "mirror": "bazmda kiyish uchun",
          "dialogue_ref": {
            "dialogue_id": "U10_L01_D01",
            "line_index": 3,
            "speaker": "Sara",
            "bubble_text": "Yes, I bought these earrings for my mother. She needs them to wear at the party."
          },
          "trap_data": {
            "prompt_uz": "Bazmda kiyish uchun.",
            "options": [
              {
                "text": "to wear at the party",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "for wear at the party",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "to wearing at the party",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "wear to at party",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Specifically addresses the \"for to\" or \"for + base verb\" error common in purpose expressions."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: bazmda kiyish uchun?",
              "audio": "",
              "uz_mirror_answer": "bazmda kiyish uchun",
              "hybrid_answer": "**to wear at the party**.",
              "en_canonical": "to wear at the party.",
              "syntax_scaffold": "bazmda kiyish uchun"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bazmda kiyish uchun.",
                  "options": [
                    {
                      "label": "to wear at the party",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "for wear at the party",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "to wearing at the party",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "wear to at party",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "to wear at the party.",
              "highlight_tokens": [
                "to wear at the party"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "to wear at the party",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Specifically addresses the \"for to\" or \"for + base verb\" error common in purpose expressions.",
              "mini_rule": "to wear at the party"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "to wear at the party.",
                  "uz": "bazmda kiyish uchun",
                  "is_anchor": true,
                  "source_dialogue": "U10_L01_D01",
                  "source_line": 3,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: bazmda kiyish uchun",
              "model_answer": "to wear at the party",
              "accepted_answers": [
                "to wear at the party",
                "to wear at the party.",
                "to wear at the party"
              ],
              "hints": [],
              "trap": {
                "trigger": "for wear at the party",
                "message": "Diqqat! To'g'ri javob: 'to wear at the party'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L01_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: bazmda kiyish uchun. Inglizcha yozing.",
              "focus_pattern": "to wear at the party",
              "accepted_patterns": [
                "to wear at the party",
                "to wear at the party"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'to wear at the party' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L01_to_buy_some_cheese",
          "headword": "to buy some cheese",
          "chunk": "to buy some cheese",
          "en": "to buy some cheese",
          "uz": "biroz pishloq sotib olish uchun",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U10_L01",
          "photo_desc": "A hand reaching for a block of cheese in a grocery store.",
          "mirror": "biroz pishloq sotib olish uchun",
          "dialogue_ref": {
            "dialogue_id": "U10_L01_D01",
            "line_index": 4,
            "speaker": "Nora",
            "bubble_text": "They are very nice. I went to the shop to buy some cheese today."
          },
          "trap_data": {
            "prompt_uz": "Biroz pishloq sotib olish uchun.",
            "options": [
              {
                "text": "to buy some cheese",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "for buy some cheese",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L6"
              },
              {
                "text": "to buy a few cheese",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "buy to some cheese",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the infinitive of purpose and the correct uncountable quantifier \"some\"."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: biroz pishloq sotib olish uchun?",
              "audio": "",
              "uz_mirror_answer": "biroz pishloq sotib olish uchun",
              "hybrid_answer": "**to buy some cheese**.",
              "en_canonical": "to buy some cheese.",
              "syntax_scaffold": "biroz pishloq sotib olish uchun"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Biroz pishloq sotib olish uchun.",
                  "options": [
                    {
                      "label": "to buy some cheese",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "for buy some cheese",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "to buy a few cheese",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "buy to some cheese",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "to buy some cheese.",
              "highlight_tokens": [
                "to buy some cheese"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "to buy some cheese",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the infinitive of purpose and the correct uncountable quantifier \"some\".",
              "mini_rule": "to buy some cheese"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "to buy some cheese.",
                  "uz": "biroz pishloq sotib olish uchun",
                  "is_anchor": true,
                  "source_dialogue": "U10_L01_D01",
                  "source_line": 4,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: biroz pishloq sotib olish uchun",
              "model_answer": "to buy some cheese",
              "accepted_answers": [
                "to buy some cheese",
                "to buy some cheese.",
                "to buy some cheese"
              ],
              "hints": [],
              "trap": {
                "trigger": "for buy some cheese",
                "message": "Diqqat! To'g'ri javob: 'to buy some cheese'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L01_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: biroz pishloq sotib olish uchun. Inglizcha yozing.",
              "focus_pattern": "to buy some cheese",
              "accepted_patterns": [
                "to buy some cheese",
                "to buy some cheese"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'to buy some cheese' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L01_because_of_the_sale",
          "headword": "because of the sale",
          "chunk": "because of the sale",
          "en": "because of the sale",
          "uz": "chegirma tufayli",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U10_L01",
          "photo_desc": "A large \"SALE\" sign in a shop window.",
          "mirror": "chegirma tufayli",
          "dialogue_ref": {
            "dialogue_id": "U10_L01_D01",
            "line_index": 1,
            "speaker": "Sara",
            "bubble_text": "Hi, Nora. Yes, I bought it because of the sale at the shop."
          },
          "trap_data": {
            "prompt_uz": "Chegirma tufayli.",
            "options": [
              {
                "text": "because of the sale",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "because the sale",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "because of sale",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "of because sale",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Distinguishes between \"because\" (connector) and \"because of\" (prepositional reason)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: chegirma tufayli?",
              "audio": "",
              "uz_mirror_answer": "chegirma tufayli",
              "hybrid_answer": "**because of the sale**.",
              "en_canonical": "because of the sale.",
              "syntax_scaffold": "chegirma tufayli"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Chegirma tufayli.",
                  "options": [
                    {
                      "label": "because of the sale",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "because the sale",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "because of sale",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "of because sale",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "because of the sale.",
              "highlight_tokens": [
                "because of the sale"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "because of the sale",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Distinguishes between \"because\" (connector) and \"because of\" (prepositional reason).",
              "mini_rule": "because of the sale"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "because of the sale.",
                  "uz": "chegirma tufayli",
                  "is_anchor": true,
                  "source_dialogue": "U10_L01_D01",
                  "source_line": 1,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: chegirma tufayli",
              "model_answer": "because of the sale",
              "accepted_answers": [
                "because of the sale",
                "because of the sale.",
                "because of the sale"
              ],
              "hints": [],
              "trap": {
                "trigger": "because the sale",
                "message": "Diqqat! To'g'ri javob: 'because of the sale'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L01_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: chegirma tufayli. Inglizcha yozing.",
              "focus_pattern": "because of the sale",
              "accepted_patterns": [
                "because of the sale",
                "because of the sale"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'because of the sale' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U10_L02": {
      "lesson_id": "U10_L02",
      "title": "Past Transactions & Quantifiers",
      "grammar_target": "Past Transactions & Quantifiers",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U10_L02_D01"
      ],
      "flow_model": "sandwich",
      "grammar_coverage": {
        "affirmative": {
          "required": 0,
          "examples": []
        },
        "negative": {
          "required": 0,
          "examples": []
        },
        "question": {
          "required": 0,
          "examples": []
        }
      },
      "recycling_stats": {
        "total_content_words": 0,
        "recycled_words": 0,
        "new_words": 0,
        "ratio": 0,
        "status": "N/A"
      },
      "items": [
        {
          "id": "V_U10_L02_a_few_coins",
          "headword": "a few coins",
          "chunk": "a few coins",
          "en": "a few coins",
          "uz": "bir nechta tangalar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U10_L02",
          "photo_desc": "A hand holding three or four silver coins.",
          "mirror": "bir nechta tangalar",
          "dialogue_ref": {
            "dialogue_id": "U10_L02_D01",
            "line_index": 7,
            "speaker": "Daniel",
            "bubble_text": "I have a few coins in my bag. Let's get coffee."
          },
          "trap_data": {
            "prompt_uz": "Menda bir nechta tangalar bor.",
            "options": [
              {
                "text": "I have a few coins",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I have a bit of coins",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I have few coin",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I have many of coins",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the specific distinction between \"a few\" (countable) and \"a bit of\" (uncountable) which is often merged in L1 transfer."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: bir nechta tangalar?",
              "audio": "",
              "uz_mirror_answer": "bir nechta tangalar",
              "hybrid_answer": "**a few coins**.",
              "en_canonical": "a few coins.",
              "syntax_scaffold": "bir nechta tangalar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Menda bir nechta tangalar bor.",
                  "options": [
                    {
                      "label": "I have a few coins",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I have a bit of coins",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I have few coin",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I have many of coins",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "a few coins.",
              "highlight_tokens": [
                "a few coins"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "a few coins",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the specific distinction between \"a few\" (countable) and \"a bit of\" (uncountable) which is often merged in L1 transfer.",
              "mini_rule": "a few coins"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a few coins.",
                  "uz": "bir nechta tangalar",
                  "is_anchor": true,
                  "source_dialogue": "U10_L02_D01",
                  "source_line": 7,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: bir nechta tangalar",
              "model_answer": "a few coins",
              "accepted_answers": [
                "a few coins",
                "a few coins.",
                "a few coins"
              ],
              "hints": [],
              "trap": {
                "trigger": "I have a bit of coins",
                "message": "Diqqat! To'g'ri javob: 'a few coins'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L02_D01",
                "line_index": 7
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: bir nechta tangalar. Inglizcha yozing.",
              "focus_pattern": "a few coins",
              "accepted_patterns": [
                "a few coins",
                "a few coins"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a few coins' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L02_a_few_biscuits",
          "headword": "a few biscuits",
          "chunk": "a few biscuits",
          "en": "a few biscuits",
          "uz": "bir nechta pechenyelar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U10_L02",
          "photo_desc": "A small plate with 3 or 4 biscuits.",
          "mirror": "bir nechta pechenyelar",
          "dialogue_ref": {
            "dialogue_id": "U10_L02_D01",
            "line_index": 3,
            "speaker": "Daniel",
            "bubble_text": "I bought a few biscuits and a bit of cheese for breakfast."
          },
          "trap_data": {
            "prompt_uz": "Bizda bir nechta pechenyelar bor.",
            "options": [
              {
                "text": "We have a few biscuits",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "We have a bit of biscuits",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "We have a few biscuit",
                "correct": false,
                "is_trap": false,
                "trap_pattern": "L3"
              },
              {
                "text": "We are a few biscuits",
                "correct": false,
                "is_trap": false,
                "trap_pattern": "L1"
              }
            ],
            "trap_reason": "Reinforces quantifier selection for plural countable nouns."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: bir nechta pechenyelar?",
              "audio": "",
              "uz_mirror_answer": "bir nechta pechenyelar",
              "hybrid_answer": "**a few biscuits**.",
              "en_canonical": "a few biscuits.",
              "syntax_scaffold": "bir nechta pechenyelar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bizda bir nechta pechenyelar bor.",
                  "options": [
                    {
                      "label": "We have a few biscuits",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "We have a bit of biscuits",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "We have a few biscuit",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "We are a few biscuits",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "a few biscuits.",
              "highlight_tokens": [
                "a few biscuits"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "a few biscuits",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces quantifier selection for plural countable nouns.",
              "mini_rule": "a few biscuits"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a few biscuits.",
                  "uz": "bir nechta pechenyelar",
                  "is_anchor": true,
                  "source_dialogue": "U10_L02_D01",
                  "source_line": 3,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: bir nechta pechenyelar",
              "model_answer": "a few biscuits",
              "accepted_answers": [
                "a few biscuits",
                "a few biscuits.",
                "a few biscuits"
              ],
              "hints": [],
              "trap": {
                "trigger": "We have a bit of biscuits",
                "message": "Diqqat! To'g'ri javob: 'a few biscuits'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L02_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: bir nechta pechenyelar. Inglizcha yozing.",
              "focus_pattern": "a few biscuits",
              "accepted_patterns": [
                "a few biscuits",
                "a few biscuits"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a few biscuits' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L02_a_bit_of_money",
          "headword": "a bit of money",
          "chunk": "a bit of money",
          "en": "a bit of money",
          "uz": "bir oz pul",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U10_L02",
          "photo_desc": "A small stack of dollar bills.",
          "mirror": "bir oz pul",
          "dialogue_ref": {
            "dialogue_id": "U10_L02_D01",
            "line_index": 4,
            "speaker": "Sara",
            "bubble_text": "Nice\\! I bought something too. I have a bit of money in my wallet now."
          },
          "trap_data": {
            "prompt_uz": "Menda bir oz pul bor.",
            "options": [
              {
                "text": "I have a bit of money",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I have a few money",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I have bit of money",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I have many money",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Diagnostic for the common error of using \"a few\" with the uncountable noun \"money\"."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: bir oz pul?",
              "audio": "",
              "uz_mirror_answer": "bir oz pul",
              "hybrid_answer": "**a bit of money**.",
              "en_canonical": "a bit of money.",
              "syntax_scaffold": "bir oz pul"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Menda bir oz pul bor.",
                  "options": [
                    {
                      "label": "I have a bit of money",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I have a few money",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I have bit of money",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I have many money",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "a bit of money.",
              "highlight_tokens": [
                "a bit of money"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "a bit of money",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Diagnostic for the common error of using \"a few\" with the uncountable noun \"money\".",
              "mini_rule": "a bit of money"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a bit of money.",
                  "uz": "bir oz pul",
                  "is_anchor": true,
                  "source_dialogue": "U10_L02_D01",
                  "source_line": 4,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: bir oz pul",
              "model_answer": "a bit of money",
              "accepted_answers": [
                "a bit of money",
                "a bit of money.",
                "a bit of money"
              ],
              "hints": [],
              "trap": {
                "trigger": "I have a few money",
                "message": "Diqqat! To'g'ri javob: 'a bit of money'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L02_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: bir oz pul. Inglizcha yozing.",
              "focus_pattern": "a bit of money",
              "accepted_patterns": [
                "a bit of money",
                "a bit of money"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a bit of money' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L02_a_bit_of_cheese",
          "headword": "a bit of cheese",
          "chunk": "a bit of cheese",
          "en": "a bit of cheese",
          "uz": "bir oz pishloq",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U10_L02",
          "photo_desc": "A small wedge of yellow cheese on a board.",
          "mirror": "bir oz pishloq",
          "dialogue_ref": {
            "dialogue_id": "U10_L02_D01",
            "line_index": 3,
            "speaker": "Daniel",
            "bubble_text": "I bought a few biscuits and a bit of cheese for breakfast."
          },
          "trap_data": {
            "prompt_uz": "U bir oz pishloq sotib oldi.",
            "options": [
              {
                "text": "She bought a bit of cheese",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "She bought a few cheese",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "She bought a bit cheese",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "She bought bit of cheese",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the quantifier rule for mass nouns."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: bir oz pishloq?",
              "audio": "",
              "uz_mirror_answer": "bir oz pishloq",
              "hybrid_answer": "**a bit of cheese**.",
              "en_canonical": "a bit of cheese.",
              "syntax_scaffold": "bir oz pishloq"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U bir oz pishloq sotib oldi.",
                  "options": [
                    {
                      "label": "She bought a bit of cheese",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "She bought a few cheese",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "She bought a bit cheese",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "She bought bit of cheese",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "a bit of cheese.",
              "highlight_tokens": [
                "a bit of cheese"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "a bit of cheese",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the quantifier rule for mass nouns.",
              "mini_rule": "a bit of cheese"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a bit of cheese.",
                  "uz": "bir oz pishloq",
                  "is_anchor": true,
                  "source_dialogue": "U10_L02_D01",
                  "source_line": 3,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: bir oz pishloq",
              "model_answer": "a bit of cheese",
              "accepted_answers": [
                "a bit of cheese",
                "a bit of cheese.",
                "a bit of cheese"
              ],
              "hints": [],
              "trap": {
                "trigger": "She bought a few cheese",
                "message": "Diqqat! To'g'ri javob: 'a bit of cheese'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L02_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: bir oz pishloq. Inglizcha yozing.",
              "focus_pattern": "a bit of cheese",
              "accepted_patterns": [
                "a bit of cheese",
                "a bit of cheese"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a bit of cheese' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L02_a_lot_of_jewellery",
          "headword": "a lot of jewellery",
          "chunk": "a lot of jewellery",
          "en": "a lot of jewellery",
          "uz": "ko'p taqinchoqlar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U10_L02",
          "photo_desc": "A jewelry box overflowing with gold necklaces and rings.",
          "mirror": "ko'p taqinchoqlar",
          "dialogue_ref": {
            "dialogue_id": "U10_L02_D01",
            "line_index": 5,
            "speaker": "Daniel",
            "bubble_text": "Is that all? Did you buy any jewellery?"
          },
          "trap_data": {
            "prompt_uz": "Unda ko'p taqinchoqlar bor.",
            "options": [
              {
                "text": "She has a lot of jewellery",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "She has a lot of jewelleries",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "She has many jewellery",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "She have a lot of jewellery",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the \"look countable\" nature of collective uncountable nouns."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: ko'p taqinchoqlar?",
              "audio": "",
              "uz_mirror_answer": "ko'p taqinchoqlar",
              "hybrid_answer": "**a lot of jewellery**.",
              "en_canonical": "a lot of jewellery.",
              "syntax_scaffold": "ko'p taqinchoqlar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Unda ko'p taqinchoqlar bor.",
                  "options": [
                    {
                      "label": "She has a lot of jewellery",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "She has a lot of jewelleries",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "She has many jewellery",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "She have a lot of jewellery",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "a lot of jewellery.",
              "highlight_tokens": [
                "a lot of jewellery"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "a lot of jewellery",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the \"look countable\" nature of collective uncountable nouns.",
              "mini_rule": "a lot of jewellery"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a lot of jewellery.",
                  "uz": "ko'p taqinchoqlar",
                  "is_anchor": true,
                  "source_dialogue": "U10_L02_D01",
                  "source_line": 5,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: ko'p taqinchoqlar",
              "model_answer": "a lot of jewellery",
              "accepted_answers": [
                "a lot of jewellery",
                "a lot of jewellery.",
                "a lot of jewellery"
              ],
              "hints": [],
              "trap": {
                "trigger": "She has a lot of jewelleries",
                "message": "Diqqat! To'g'ri javob: 'a lot of jewellery'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L02_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: ko'p taqinchoqlar. Inglizcha yozing.",
              "focus_pattern": "a lot of jewellery",
              "accepted_patterns": [
                "a lot of jewellery",
                "a lot of jewellery"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a lot of jewellery' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L02_some_make_up",
          "headword": "some make-up",
          "chunk": "some make-up",
          "en": "some make-up",
          "uz": "bir oz pardoz vositalari",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U10_L02",
          "photo_desc": "A collection of lipstick, brushes, and powder on a counter.",
          "mirror": "bir oz pardoz vositalari",
          "dialogue_ref": {
            "dialogue_id": "U10_L02_D01",
            "line_index": 6,
            "speaker": "Sara",
            "bubble_text": "No, I didn't. Jewellery is expensive\\! But I bought some make-up."
          },
          "trap_data": {
            "prompt_uz": "Menda bir oz pardoz vositalari bor.",
            "options": [
              {
                "text": "I have some make-up",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I have a few make-up",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I have some make-ups",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I have a bit make-up",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces uncountable quantifier usage with collective grooming nouns."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: bir oz pardoz vositalari?",
              "audio": "",
              "uz_mirror_answer": "bir oz pardoz vositalari",
              "hybrid_answer": "**some make-up**.",
              "en_canonical": "some make-up.",
              "syntax_scaffold": "bir oz pardoz vositalari"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Menda bir oz pardoz vositalari bor.",
                  "options": [
                    {
                      "label": "I have some make-up",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I have a few make-up",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I have some make-ups",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I have a bit make-up",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "some make-up.",
              "highlight_tokens": [
                "some make-up"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "some make-up",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces uncountable quantifier usage with collective grooming nouns.",
              "mini_rule": "some make-up"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "some make-up.",
                  "uz": "bir oz pardoz vositalari",
                  "is_anchor": true,
                  "source_dialogue": "U10_L02_D01",
                  "source_line": 6,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: bir oz pardoz vositalari",
              "model_answer": "some make-up",
              "accepted_answers": [
                "some make-up",
                "some make-up.",
                "some make-up"
              ],
              "hints": [],
              "trap": {
                "trigger": "I have a few make-up",
                "message": "Diqqat! To'g'ri javob: 'some make-up'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L02_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: bir oz pardoz vositalari. Inglizcha yozing.",
              "focus_pattern": "some make-up",
              "accepted_patterns": [
                "some make-up",
                "some make-up"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'some make-up' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U10_L03": {
      "lesson_id": "U10_L03",
      "title": "Prices & FOR Phrases",
      "grammar_target": "Prices & FOR Phrases",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U10_L03_D01"
      ],
      "flow_model": "sandwich",
      "grammar_coverage": {
        "affirmative": {
          "required": 0,
          "examples": []
        },
        "negative": {
          "required": 0,
          "examples": []
        },
        "question": {
          "required": 0,
          "examples": []
        }
      },
      "recycling_stats": {
        "total_content_words": 0,
        "recycled_words": 0,
        "new_words": 0,
        "ratio": 0,
        "status": "N/A"
      },
      "items": [
        {
          "id": "V_U10_L03_sold_for",
          "headword": "sold for",
          "chunk": "sold for",
          "en": "sold for",
          "uz": "...ga sotildi",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U10_L03",
          "photo_desc": "A \"Sold\" sign hanging on a house or a car with a price tag.",
          "mirror": "...ga sotildi",
          "dialogue_ref": {
            "dialogue_id": "U10_L03_D01",
            "line_index": 3,
            "speaker": "Mr. Joseph",
            "bubble_text": "Really? Was it expensive? How much was it sold for?"
          },
          "trap_data": {
            "prompt_uz": "Men uni 50 dollarga sotdim.",
            "options": [
              {
                "text": "I sold it for 50 dollars",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I sold it with 50 dollars",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I sold it on 50 dollars",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I sold for it 50 dollars",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the fixed preposition \"for\" used for exchange and price."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: ...ga sotildi?",
              "audio": "",
              "uz_mirror_answer": "...ga sotildi",
              "hybrid_answer": "**sold for**.",
              "en_canonical": "sold for.",
              "syntax_scaffold": "...ga sotildi"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men uni 50 dollarga sotdim.",
                  "options": [
                    {
                      "label": "I sold it for 50 dollars",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I sold it with 50 dollars",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I sold it on 50 dollars",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I sold for it 50 dollars",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "sold for.",
              "highlight_tokens": [
                "sold for"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "sold for",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the fixed preposition \"for\" used for exchange and price.",
              "mini_rule": "sold for"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "sold for.",
                  "uz": "...ga sotildi",
                  "is_anchor": true,
                  "source_dialogue": "U10_L03_D01",
                  "source_line": 3,
                  "speaker": "Mr. Joseph"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: ...ga sotildi",
              "model_answer": "sold for",
              "accepted_answers": [
                "sold for",
                "sold for.",
                "sold for"
              ],
              "hints": [],
              "trap": {
                "trigger": "I sold it with 50 dollars",
                "message": "Diqqat! To'g'ri javob: 'sold for'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L03_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: ...ga sotildi. Inglizcha yozing.",
              "focus_pattern": "sold for",
              "accepted_patterns": [
                "sold for",
                "sold for"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'sold for' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L03_finished_for_monday",
          "headword": "finished for Monday",
          "chunk": "finished for Monday",
          "en": "finished for Monday",
          "uz": "dushanba kuniga yakunlanishi kerak",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U10_L03",
          "photo_desc": "A hand writing \"Deadline\" on a calendar for Monday.",
          "mirror": "dushanba kuniga yakunlanishi kerak",
          "dialogue_ref": {
            "dialogue_id": "U10_L03_D01",
            "line_index": 5,
            "speaker": "Mr. Joseph",
            "bubble_text": "That is a good price. Is your homework finished for Monday?"
          },
          "trap_data": {
            "prompt_uz": "U dushanbagacha tayyor bo'lishi kerak.",
            "options": [
              {
                "text": "It must be finished for Monday",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "It must be finished until Monday",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "It must be finished in Monday",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "It finished for Monday",
                "correct": false,
                "is_trap": false,
                "trap_pattern": "L1"
              }
            ],
            "trap_reason": "Distinguishes between duration (until) and the specific deadline target (for)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: dushanba kuniga yakunlanishi kerak?",
              "audio": "",
              "uz_mirror_answer": "dushanba kuniga yakunlanishi kerak",
              "hybrid_answer": "**finished for Monday**.",
              "en_canonical": "finished for Monday.",
              "syntax_scaffold": "dushanba kuniga yakunlanishi kerak"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U dushanbagacha tayyor bo'lishi kerak.",
                  "options": [
                    {
                      "label": "It must be finished for Monday",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "It must be finished until Monday",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "It must be finished in Monday",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "It finished for Monday",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "finished for Monday.",
              "highlight_tokens": [
                "finished for Monday"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "finished for Monday",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Distinguishes between duration (until) and the specific deadline target (for).",
              "mini_rule": "finished for Monday"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "finished for Monday.",
                  "uz": "dushanba kuniga yakunlanishi kerak",
                  "is_anchor": true,
                  "source_dialogue": "U10_L03_D01",
                  "source_line": 5,
                  "speaker": "Mr. Joseph"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: dushanba kuniga yakunlanishi kerak",
              "model_answer": "finished for Monday",
              "accepted_answers": [
                "finished for Monday",
                "finished for Monday.",
                "finished for monday"
              ],
              "hints": [],
              "trap": {
                "trigger": "It must be finished until Monday",
                "message": "Diqqat! To'g'ri javob: 'finished for Monday'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L03_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: dushanba kuniga yakunlanishi kerak. Inglizcha yozing.",
              "focus_pattern": "finished for Monday",
              "accepted_patterns": [
                "finished for Monday",
                "finished for monday"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'finished for Monday' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L03_famous_for_food",
          "headword": "famous for food",
          "chunk": "famous for food",
          "en": "famous for food",
          "uz": "ovqati bilan mashhur",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U10_L03",
          "photo_desc": "A famous landmark next to a delicious local dish.",
          "mirror": "ovqati bilan mashhur",
          "dialogue_ref": {
            "dialogue_id": "U10_L03_D01",
            "line_index": 1,
            "speaker": "Mr. Joseph",
            "bubble_text": "Yes, it is. Italy is famous for cars like this."
          },
          "trap_data": {
            "prompt_uz": "Ispaniya ovqati bilan mashhur.",
            "options": [
              {
                "text": "Spain is famous for food",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "Spain is famous with food",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "Spain famous for food",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Spain is famous by food",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the specific \"famous for\" collocation against the literal \"famous with\" L1 error."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: ovqati bilan mashhur?",
              "audio": "",
              "uz_mirror_answer": "ovqati bilan mashhur",
              "hybrid_answer": "**famous for food**.",
              "en_canonical": "famous for food.",
              "syntax_scaffold": "ovqati bilan mashhur"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Ispaniya ovqati bilan mashhur.",
                  "options": [
                    {
                      "label": "Spain is famous for food",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "Spain is famous with food",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Spain famous for food",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Spain is famous by food",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "famous for food.",
              "highlight_tokens": [
                "famous for food"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "famous for food",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the specific \"famous for\" collocation against the literal \"famous with\" L1 error.",
              "mini_rule": "famous for food"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "famous for food.",
                  "uz": "ovqati bilan mashhur",
                  "is_anchor": true,
                  "source_dialogue": "U10_L03_D01",
                  "source_line": 1,
                  "speaker": "Mr. Joseph"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: ovqati bilan mashhur",
              "model_answer": "famous for food",
              "accepted_answers": [
                "famous for food",
                "famous for food.",
                "famous for food"
              ],
              "hints": [],
              "trap": {
                "trigger": "Spain is famous with food",
                "message": "Diqqat! To'g'ri javob: 'famous for food'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L03_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: ovqati bilan mashhur. Inglizcha yozing.",
              "focus_pattern": "famous for food",
              "accepted_patterns": [
                "famous for food",
                "famous for food"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'famous for food' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L03_word_for",
          "headword": "word for",
          "chunk": "word for",
          "en": "word for",
          "uz": "...uchun so'z",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U10_L03",
          "photo_desc": "A dictionary page showing a synonym.",
          "mirror": "...uchun so'z",
          "dialogue_ref": {
            "dialogue_id": "U10_L03_D01",
            "line_index": 6,
            "speaker": "Adam",
            "bubble_text": "Yes, it is\\! One more thing—what is the word for 'tizim' in English?"
          },
          "trap_data": {
            "prompt_uz": "'Sneakers' - bu 'trainers' uchun so'z.",
            "options": [
              {
                "text": "'Sneakers' is the word for trainers",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "'Sneakers' is the word to trainers",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "'Sneakers' word for trainers",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "'Sneakers' is word for trainers",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L3"
              }
            ],
            "trap_reason": "Reinforces the definitional use of \"for\" and foundational grammar."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: ...uchun so'z?",
              "audio": "",
              "uz_mirror_answer": "...uchun so'z",
              "hybrid_answer": "**word for**.",
              "en_canonical": "word for.",
              "syntax_scaffold": "...uchun so'z"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "'Sneakers' - bu 'trainers' uchun so'z.",
                  "options": [
                    {
                      "label": "'Sneakers' is the word for trainers",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "'Sneakers' is the word to trainers",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "'Sneakers' word for trainers",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "'Sneakers' is word for trainers",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "word for.",
              "highlight_tokens": [
                "word for"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "word for",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces the definitional use of \"for\" and foundational grammar.",
              "mini_rule": "word for"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "word for.",
                  "uz": "...uchun so'z",
                  "is_anchor": true,
                  "source_dialogue": "U10_L03_D01",
                  "source_line": 6,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: ...uchun so'z",
              "model_answer": "word for",
              "accepted_answers": [
                "word for",
                "word for.",
                "word for"
              ],
              "hints": [],
              "trap": {
                "trigger": "'Sneakers' is word for trainers",
                "message": "Diqqat! To'g'ri javob: 'word for'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L03_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: ...uchun so'z. Inglizcha yozing.",
              "focus_pattern": "word for",
              "accepted_patterns": [
                "word for",
                "word for"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'word for' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L03_how_much_is_this",
          "headword": "How much is this?",
          "chunk": "How much is this?",
          "en": "How much is this?",
          "uz": "Bu qancha?",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U10_L03",
          "photo_desc": "A customer pointing at an item without a price tag.",
          "mirror": "Bu qancha?",
          "dialogue_ref": {
            "dialogue_id": "U10_L03_D01",
            "line_index": 3,
            "speaker": "Mr. Joseph",
            "bubble_text": "Really? Was it expensive? How much was it sold for?"
          },
          "trap_data": {
            "prompt_uz": "Bu qancha?",
            "options": [
              {
                "text": "How much is this?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "How much this?",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L1"
              },
              {
                "text": "How many is this?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "This how much is?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the missing \"is\" in price inquiries."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Bu qancha??",
              "audio": "",
              "uz_mirror_answer": "Bu qancha?",
              "hybrid_answer": "**How much is this?**.",
              "en_canonical": "How much is this?.",
              "syntax_scaffold": "Bu qancha?"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bu qancha?",
                  "options": [
                    {
                      "label": "How much is this?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "How much this?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "How many is this?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "This how much is?",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "How much is this?.",
              "highlight_tokens": [
                "How much is this?"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "How much is this?",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the missing \"is\" in price inquiries.",
              "mini_rule": "How much is this?"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "How much is this?.",
                  "uz": "Bu qancha?",
                  "is_anchor": true,
                  "source_dialogue": "U10_L03_D01",
                  "source_line": 3,
                  "speaker": "Mr. Joseph"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Bu qancha?",
              "model_answer": "How much is this?",
              "accepted_answers": [
                "How much is this?",
                "How much is this?.",
                "how much is this?"
              ],
              "hints": [],
              "trap": {
                "trigger": "How much this?",
                "message": "Diqqat! To'g'ri javob: 'How much is this?'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L03_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Bu qancha?. Inglizcha yozing.",
              "focus_pattern": "How much is this?",
              "accepted_patterns": [
                "How much is this?",
                "how much is this?"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'How much is this?' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U10_L03_can_i_have_the_bill",
          "headword": "Can I have the bill?",
          "chunk": "Can I have the bill?",
          "en": "Can I have the bill?",
          "uz": "Hisobni olsam bo'ladimi?",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U10_L03",
          "photo_desc": "A person at a restaurant table making a writing gesture in the air.",
          "mirror": "Hisobni olsam bo'ladimi?",
          "dialogue_ref": {
            "dialogue_id": "U10_L03_D01",
            "line_index": 8,
            "speaker": "Adam",
            "bubble_text": "Okay! Can I have the bill, please? I have the money ready."
          },
          "trap_data": {
            "prompt_uz": "Hisobni olsam bo'ladimi?",
            "options": [
              {
                "text": "Can I have the bill?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "Can I have bill?",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L3"
              },
              {
                "text": "I can have the bill?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Can I have receipt?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Checks for the situational distinction between \"bill\" (pre-payment) and \"receipt\" (post-payment)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Hisobni olsam bo'ladimi??",
              "audio": "",
              "uz_mirror_answer": "Hisobni olsam bo'ladimi?",
              "hybrid_answer": "**Can I have the bill?**.",
              "en_canonical": "Can I have the bill?.",
              "syntax_scaffold": "Hisobni olsam bo'ladimi?"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Hisobni olsam bo'ladimi?",
                  "options": [
                    {
                      "label": "Can I have the bill?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "Can I have bill?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I can have the bill?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Can I have receipt?",
                      "value": "4",
                      "correct": false
                    }
                  ],
                  "success_msg": "To'g'ri!",
                  "fail_msg": "Noto'g'ri."
                }
              }
            },
            {
              "phase": "practice",
              "type": "discovery",
              "instruction": "Grammatik qoidaga e'tibor bering:",
              "sentence": "Can I have the bill?.",
              "highlight_tokens": [
                "Can I have the bill?"
              ],
              "options": [
                {
                  "label": "Ha, to'g'ri",
                  "value": "1",
                  "correct": true
                },
                {
                  "label": "Yo'q, noto'g'ri",
                  "value": "2",
                  "correct": false
                }
              ],
              "success_msg": "To'g'ri!",
              "fail_msg": "Noto'g'ri.",
              "grammar_token": "Can I have the bill?",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Checks for the situational distinction between \"bill\" (pre-payment) and \"receipt\" (post-payment).",
              "mini_rule": "Can I have the bill?"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Can I have the bill?.",
                  "uz": "Hisobni olsam bo'ladimi?",
                  "is_anchor": true,
                  "source_dialogue": "U10_L03_D01",
                  "source_line": 8,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Hisobni olsam bo'ladimi?",
              "model_answer": "Can I have the bill?",
              "accepted_answers": [
                "Can I have the bill?",
                "Can I have the bill?.",
                "can i have the bill?"
              ],
              "hints": [],
              "trap": {
                "trigger": "Can I have bill?",
                "message": "Diqqat! To'g'ri javob: 'Can I have the bill?'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U10_L03_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Hisobni olsam bo'ladimi?. Inglizcha yozing.",
              "focus_pattern": "Can I have the bill?",
              "accepted_patterns": [
                "Can I have the bill?",
                "can i have the bill?"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'Can I have the bill?' iborasidan foydalaning."
            }
          ]
        }
      ]
    }
  }
};
