window.VOCAB_CARDS_U03 = {
  "unit_id": "U03",
  "unit_title": "Likes & Preferences",
  "scalability_level": 2,
  "grammar_focus": "like/love/hate + noun/verb-ing",
  "recycling": {
    "mandatory": {},
    "ratio_target": {
      "min": 0.2,
      "max": 0.4
    }
  },
  "mission": {
    "mission_id": "U03_M01",
    "flow_model": "sandwich",
    "target_vocab": [
      "I like pizza",
      "I love chocolate",
      "I hate",
      "pizza",
      "chocolate",
      "is delicious",
      "I like reading",
      "playing",
      "watching",
      "swimming",
      "studying",
      "cooking",
      "Do you like",
      "What do you like",
      "Does she like",
      "What does he like",
      "Yes, I do",
      "No, I don't",
      "friendly people",
      "kind teachers",
      "funny movies",
      "smart students",
      "quiet places",
      "helpful friends"
    ],
    "stages": [
      {
        "stage": 1,
        "form": "affirmative",
        "target_vocab": [
          "I like pizza",
          "I love chocolate",
          "I hate",
          "pizza",
          "chocolate",
          "is delicious",
          "I like reading",
          "playing",
          "watching"
        ],
        "dialogue_id": "U03_L01_D01",
        "pressure_id": "U03_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 2,
        "form": "negative",
        "target_vocab": [
          "watching",
          "swimming",
          "studying",
          "cooking",
          "Do you like",
          "What do you like",
          "Does she like",
          "What does he like",
          "Yes, I do"
        ],
        "dialogue_id": "U03_L01_D01",
        "pressure_id": "U03_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 3,
        "form": "interrogative",
        "target_vocab": [
          "Yes, I do",
          "No, I don't",
          "friendly people",
          "kind teachers",
          "funny movies",
          "smart students",
          "quiet places",
          "helpful friends"
        ],
        "dialogue_id": "U03_L01_D01",
        "pressure_id": "U03_L01_D01_1",
        "mirror_mode": true
      }
    ],
    "mastery_dialogue_id": "U03_L01_D01_1"
  },
  "contrastive_turns": [
    {
      "stage": 1,
      "focus": "Degrees of Preference",
      "dialogue_id": "U03_L01_D01",
      "speaker_a": {
        "text": "I \\<blue\\>like\\</blue\\> pizza.",
        "speaker": "Adam"
      },
      "speaker_b": {
        "text": "I \\<red\\>love\\</red\\> pizza.",
        "speaker": "Sara"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "Affirmative vs Negative Preference (Gerunds)",
      "dialogue_id": "U03_L02_D01",
      "speaker_a": {
        "text": "She \\<blue\\>likes reading\\</blue\\> too.",
        "speaker": "Daniel"
      },
      "speaker_b": {
        "text": "But she \\<red\\>doesn't like swimming\\</red\\>.",
        "speaker": "Daniel"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "1st/2nd Person vs 3rd Person Auxiliary (do/does)",
      "dialogue_id": "U03_L03_D01",
      "speaker_a": {
        "text": "\\<blue\\>Do you\\</blue\\> like the food here?",
        "speaker": "Adam"
      },
      "speaker_b": {
        "text": "\\<red\\>Does Nora\\</red\\> like pizza?",
        "speaker": "Adam"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "Adjective Placement (Predicate Adjective vs. Noun Phrase)",
      "dialogue_id": "U03_L04_D01",
      "speaker_a": {
        "text": "The students here \\<blue\\>are friendly\\</blue\\>.",
        "speaker": "Daniel"
      },
      "speaker_b": {
        "text": "I like \\<red\\>friendly people\\</red\\>.",
        "speaker": "Daniel"
      },
      "highlights": []
    }
  ],
  "dialogues": {
    "U03_L01_D01": {
      "id": "U03_L01_D01",
      "title": "Preferences for Things",
      "setting": "School cafeteria.",
      "characters": [
        "Adam",
        "Sara"
      ],
      "wsww": {
        "who": "Adam and Sara",
        "situation": "Eating lunch together and discussing food.",
        "where": "School cafeteria.",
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
          "line": "Hello, Sara. Do you like the food here?",
          "line_uz": "Salom, Sara. Siz bu yerdagi ovqatni yaxshi ko'rasizmi?",
          "mirror": "Hello, Sara. [Yaxshi ko'rasizmi] the food here?",
          "target": [],
          "mastery_key": "U03_L01_D01_0",
          "audio_id": "U03_L01_D01_L0"
        },
        {
          "speaker": "Sara",
          "line": "Hi, Adam. No, I don't. I hate the food here\\!",
          "line_uz": "Salom, Adam. Yo'q, men unday qilmayman. Men bu yerdagi ovqatni yomon ko'raman\\!",
          "mirror": "Hi, Adam. No, I don't. I [yomon ko'raman] the food here!",
          "target": [],
          "mastery_key": "U03_L01_D01_1",
          "audio_id": "U03_L01_D01_L1"
        },
        {
          "speaker": "Adam",
          "line": "Me too. But I like pizza. Is the pizza good?",
          "line_uz": "Men ham. Lekin men pitsani yaxshi ko'raman. Pitsa yaxshimi?",
          "mirror": "Me too. But I [yaxshi ko'raman] pizza. Is the pizza good?",
          "target": [],
          "mastery_key": "U03_L01_D01_2",
          "audio_id": "U03_L01_D01_L2"
        },
        {
          "speaker": "Sara",
          "line": "Yes, the pizza is delicious. I love pizza.",
          "line_uz": "Ha, pitsa mazali. Men pitsani juda yaxshi ko'raman.",
          "mirror": "Yes, the pizza is delicious. I [juda yaxshi ko'raman] pizza.",
          "target": [],
          "mastery_key": "U03_L01_D01_3",
          "audio_id": "U03_L01_D01_L3"
        },
        {
          "speaker": "Adam",
          "line": "I love pizza too. Do you like chocolate?",
          "line_uz": "Men ham pitsani juda yaxshi ko'raman. Siz shokoladni yaxshi ko'rasizmi?",
          "mirror": "I [juda yaxshi ko'raman] pizza too. [Shokoladni yaxshi ko'rasizmi?]",
          "target": [],
          "mastery_key": "U03_L01_D01_4",
          "audio_id": "U03_L01_D01_L4"
        },
        {
          "speaker": "Sara",
          "line": "Yes, I love chocolate. I eat chocolate every day.",
          "line_uz": "Ha, men shokoladni juda yaxshi ko'raman. Men har kuni shokolad yeyman.",
          "mirror": "Yes, I [juda yaxshi ko'raman] chocolate. I eat chocolate every day.",
          "target": [],
          "mastery_key": "U03_L01_D01_5",
          "audio_id": "U03_L01_D01_L5"
        },
        {
          "speaker": "Adam",
          "line": "Every day? You are lucky.",
          "line_uz": "Har kunimi? Siz omadlisiz.",
          "mirror": "Every day? You are lucky.",
          "target": [],
          "mastery_key": "U03_L01_D01_6",
          "audio_id": "U03_L01_D01_L6"
        },
        {
          "speaker": "Sara",
          "line": "Yes, I am. The chocolate here is delicious.",
          "line_uz": "Ha, shundayman. Bu yerdagi shokolad mazali.",
          "mirror": "Yes, I am. The chocolate here is delicious.",
          "target": [],
          "mastery_key": "U03_L01_D01_7",
          "audio_id": "U03_L01_D01_L7"
        }
      ]
    },
    "U03_L02_D01": {
      "id": "U03_L02_D01",
      "title": "Preferences for Activities",
      "setting": "A park.",
      "characters": [
        "Daniel",
        "Nora"
      ],
      "wsww": {
        "who": "Daniel and Nora",
        "situation": "Discussing their weekend hobbies and activities.",
        "where": "A park.",
        "when": "Saturday morning."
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
          "speaker": "Daniel",
          "line": "Good morning, Nora. What do you do on weekends?",
          "line_uz": "Xayrli tong, Nora. Siz hafta oxirida nima qilasiz?",
          "mirror": "Good morning, Nora. [Siz hafta oxirida nima qilasiz?]",
          "target": [],
          "mastery_key": "U03_L02_D01_0",
          "audio_id": "U03_L02_D01_L0"
        },
        {
          "speaker": "Nora",
          "line": "Hi, Daniel. I like reading in the morning.",
          "line_uz": "Salom, Daniel. Men ertalab kitob o'qishni yaxshi ko'raman.",
          "mirror": "Hi, Daniel. I [yaxshi ko'raman] reading in the morning.",
          "target": [],
          "mastery_key": "U03_L02_D01_1",
          "audio_id": "U03_L02_D01_L1"
        },
        {
          "speaker": "Daniel",
          "line": "My sister likes reading too. But she doesn't like swimming.",
          "line_uz": "Mening singlim ham kitob o'qishni yaxshi ko'radi. Lekin u suzishni yaxshi ko'rmaydi.",
          "mirror": "My sister [yaxshi ko'radi] reading too. But she [yaxshi ko'rmaydi] swimming.",
          "target": [],
          "mastery_key": "U03_L02_D01_2",
          "audio_id": "U03_L02_D01_L2"
        },
        {
          "speaker": "Nora",
          "line": "Really? I love swimming. I swim every day.",
          "line_uz": "Rostdanmi? Men suzishni juda yaxshi ko'raman. Men har kuni suzaman.",
          "mirror": "Really? I [juda yaxshi ko'raman] swimming. I swim every day.",
          "target": [],
          "mastery_key": "U03_L02_D01_3",
          "audio_id": "U03_L02_D01_L3"
        },
        {
          "speaker": "Daniel",
          "line": "I hate swimming. I love playing football.",
          "line_uz": "Men suzishni yomon ko'raman. Men futbol o'ynashni juda yaxshi ko'raman.",
          "mirror": "I [yomon ko'raman] swimming. I [juda yaxshi ko'raman] playing football.",
          "target": [],
          "mastery_key": "U03_L02_D01_4",
          "audio_id": "U03_L02_D01_L4"
        },
        {
          "speaker": "Nora",
          "line": "I don't like playing football. I love watching it\\!",
          "line_uz": "Men futbol o'ynashni yaxshi ko'rmayman. Men uni ko'rishni juda yaxshi ko'raman\\!",
          "mirror": "I [yaxshi ko'rmayman] playing football. I [juda yaxshi ko'raman] watching it!",
          "target": [],
          "mastery_key": "U03_L02_D01_5",
          "audio_id": "U03_L02_D01_L5"
        },
        {
          "speaker": "Daniel",
          "line": "Do you like studying on weekends?",
          "line_uz": "Siz hafta oxirida dars qilishni yaxshi ko'rasizmi?",
          "mirror": "[Yaxshi ko'rasizmi] studying on weekends?",
          "target": [],
          "mastery_key": "U03_L02_D01_6",
          "audio_id": "U03_L02_D01_L6"
        },
        {
          "speaker": "Nora",
          "line": "No, I hate studying\\! But I love cooking.",
          "line_uz": "Yo'q, men dars qilishni yomon ko'raman\\! Lekin men ovqat pishirishni juda yaxshi ko'raman.",
          "mirror": "No, I [yomon ko'raman] studying! But I [juda yaxshi ko'raman] cooking.",
          "target": [],
          "mastery_key": "U03_L02_D01_7",
          "audio_id": "U03_L02_D01_L7"
        }
      ]
    },
    "U03_L03_D01": {
      "id": "U03_L03_D01",
      "title": "Preferences with WH-Questions",
      "setting": "School cafeteria.",
      "characters": [
        "Adam",
        "Sara"
      ],
      "wsww": {
        "who": "Adam and Sara",
        "situation": "Discussing lunch options and their friends' food preferences.",
        "where": "School cafeteria.",
        "when": "Lunchtime."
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
          "line": "Good afternoon, Sara. Do you like the food here?",
          "line_uz": "Xayrli tush, Sara. Sizga bu yerdagi ovqat yoqadimi?",
          "mirror": "Good afternoon, Sara. [Sizga bu yerdagi ovqat yoqadimi?]",
          "target": [],
          "mastery_key": "U03_L03_D01_0",
          "audio_id": "U03_L03_D01_L0"
        },
        {
          "speaker": "Sara",
          "line": "Hello, Adam. Yes, I do. I usually eat laghman. What do you like?",
          "line_uz": "Salom, Adam. Ha, menga yoqadi. Men odatda lag'mon yeyman. Sizga nima yoqadi?",
          "mirror": "Hello, Adam. [Ha, menga yoqadi]. I [odatda] eat laghman. [Sizga nima yoqadi?]",
          "target": [],
          "mastery_key": "U03_L03_D01_1",
          "audio_id": "U03_L03_D01_L1"
        },
        {
          "speaker": "Adam",
          "line": "I love laghman! But I usually eat pizza. Does Nora like pizza?",
          "line_uz": "Men lag'monni juda yaxshi ko'raman! Lekin men odatda pitsa yeyman. Noraga pitsa yoqadimi?",
          "mirror": "I love laghman! But I [odatda] eat pizza. [Noraga pitsa yoqadimi?]",
          "target": [],
          "mastery_key": "U03_L03_D01_2",
          "audio_id": "U03_L03_D01_L2"
        },
        {
          "speaker": "Sara",
          "line": "No, she doesn't. She hates pizza.",
          "line_uz": "Yo'q, unga yoqmaydi. U pitsani yomon ko'radi.",
          "mirror": "No, [unga yoqmaydi]. She hates pizza.",
          "target": [],
          "mastery_key": "U03_L03_D01_3",
          "audio_id": "U03_L03_D01_L3"
        },
        {
          "speaker": "Adam",
          "line": "Really? What does she like?",
          "line_uz": "Rostdanmi? Unga nima yoqadi?",
          "mirror": "Really? [Unga nima yoqadi?]",
          "target": [],
          "mastery_key": "U03_L03_D01_4",
          "audio_id": "U03_L03_D01_L4"
        },
        {
          "speaker": "Sara",
          "line": "She likes reading! She never eats here.",
          "line_uz": "Unga kitob o'qish yoqadi! U hech qachon bu yerda yemaydi.",
          "mirror": "She likes reading! She [hech qachon] eats here.",
          "target": [],
          "mastery_key": "U03_L03_D01_5",
          "audio_id": "U03_L03_D01_L5"
        },
        {
          "speaker": "Adam",
          "line": "Ah, okay. What does Daniel like?",
          "line_uz": "A, tushunarli. Danielga nima yoqadi?",
          "mirror": "Ah, okay. [Danielga nima yoqadi?]",
          "target": [],
          "mastery_key": "U03_L03_D01_6",
          "audio_id": "U03_L03_D01_L6"
        },
        {
          "speaker": "Sara",
          "line": "He loves burgers. He eats burgers every day.",
          "line_uz": "U burgerlarni juda yaxshi ko'radi. U har kuni burger yeydi.",
          "mirror": "He loves burgers. He eats burgers [har kuni].",
          "target": [],
          "mastery_key": "U03_L03_D01_7",
          "audio_id": "U03_L03_D01_L7"
        },
        {
          "speaker": "Adam",
          "line": "No, I don't like vegetables. I only like burgers and pizza!",
          "line_uz": "Yo'q, men sabzavotlarni yoqtirmayman. Men faqat burger va pizza yaxshi ko'raman!",
          "mirror": "[Yo'q, men ... yoqtirmayman] → No, I don't",
          "target": ["No, I don't"],
          "mastery_key": "U03_L03_D01_8",
          "audio_id": "U03_L03_D01_L8"
        }
      ]
    },
    "U03_L04_D01": {
      "id": "U03_L04_D01",
      "title": "Personality Preferences",
      "setting": "A park bench.",
      "characters": [
        "Nora",
        "Daniel"
      ],
      "wsww": {
        "who": "Nora and Daniel",
        "situation": "Discussing their classmates, the new school, and weekend activities.",
        "where": "A park bench.",
        "when": "Weekend afternoon."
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
          "line": "Hello, Daniel. Do you like the new school?",
          "line_uz": "Salom, Daniel. Yangi maktab sizga yoqadimi?",
          "mirror": "Hello, Daniel. [Yangi maktab sizga yoqadimi?]",
          "target": [],
          "mastery_key": "U03_L04_D01_0",
          "audio_id": "U03_L04_D01_L0"
        },
        {
          "speaker": "Daniel",
          "line": "Hi, Nora. Yes, I do. I like friendly people, and the students here are friendly.",
          "line_uz": "Salom, Nora. Ha, menga yoqadi. Men do'stona odamlarni yaxshi ko'raman va bu yerdagi talabalar do'stona.",
          "mirror": "Hi, Nora. Yes, I do. I like [do'stona odamlar], and the students here are friendly.",
          "target": [],
          "mastery_key": "U03_L04_D01_1",
          "audio_id": "U03_L04_D01_L1"
        },
        {
          "speaker": "Nora",
          "line": "That is true. I like kind teachers too. Mr. Joseph is very kind.",
          "line_uz": "Bu to'g'ri. Men mehribon o'qituvchilarni ham yaxshi ko'raman. Janob Jozef juda mehribon.",
          "mirror": "That is true. I like [mehribon o'qituvchilar] too. Mr. Joseph is very kind.",
          "target": [],
          "mastery_key": "U03_L04_D01_2",
          "audio_id": "U03_L04_D01_L2"
        },
        {
          "speaker": "Daniel",
          "line": "Yes, he is. But I hate homework! I usually watch funny movies on weekends.",
          "line_uz": "Ha, shunday. Lekin men uy vazifasini yomon ko'raman! Men odatda hafta oxirida kulgili filmlar ko'raman.",
          "mirror": "Yes, he is. But I hate homework! I usually watch [kulgili filmlar] on weekends.",
          "target": [],
          "mastery_key": "U03_L04_D01_3",
          "audio_id": "U03_L04_D01_L3"
        },
        {
          "speaker": "Nora",
          "line": "I never watch movies. I love quiet places. I like reading at the library.",
          "line_uz": "Men hech qachon kino ko'rmayman. Men tinch joylarni juda yaxshi ko'raman. Men kutubxonada kitob o'qishni yaxshi ko'raman.",
          "mirror": "I never watch movies. I love [tinch joylar]. I like reading at the library.",
          "target": [],
          "mastery_key": "U03_L04_D01_4",
          "audio_id": "U03_L04_D01_L4"
        },
        {
          "speaker": "Daniel",
          "line": "The library is boring. Adam and Sara always study there. They are smart students.",
          "line_uz": "Kutubxona zerikarli. Adam va Sara doim u yerda dars qilishadi. Ular aqlli talabalar.",
          "mirror": "The library is boring. Adam and Sara always study there. They are [aqlli talabalar].",
          "target": [],
          "mastery_key": "U03_L04_D01_5",
          "audio_id": "U03_L04_D01_L5"
        },
        {
          "speaker": "Nora",
          "line": "Yes, they are. And they are helpful friends. They always help me.",
          "line_uz": "Ha, shunday. Va ular yordam beradigan do'stlar. Ular menga doim yordam berishadi.",
          "mirror": "Yes, they are. And they are [yordam beradigan do'stlar]. They always help me.",
          "target": [],
          "mastery_key": "U03_L04_D01_6",
          "audio_id": "U03_L04_D01_L6"
        },
        {
          "speaker": "Daniel",
          "line": "Okay, I need helpful friends! I have homework now. Goodbye!",
          "line_uz": "Yaxshi, menga yordam beradigan do'stlar kerak! Menda hozir uy vazifasi bor. Xayr!",
          "mirror": "Okay, I need [yordam beradigan do'stlar]! I have homework now. Goodbye!",
          "target": [],
          "mastery_key": "U03_L04_D01_7",
          "audio_id": "U03_L04_D01_L7"
        }
      ]
    }
  },
  "lessons": {
    "U03_L01": {
      "lesson_id": "U03_L01",
      "title": "Preferences for Things",
      "grammar_target": "Preferences for Things",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U03_L01_D01"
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
          "id": "V_U03_L01_i_like_pizza",
          "headword": "I like pizza",
          "chunk": "I like pizza",
          "en": "I like pizza",
          "uz": "Men pitsani yaxshi ko'raman",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U03_L01",
          "photo_desc": "A person smiling while holding a large, cheesy slice of pizza.",
          "mirror": "Men yaxshi ko'raman pitsani",
          "dialogue_ref": {
            "dialogue_id": "U03_L01_D01",
            "line_index": 2,
            "speaker": "Adam",
            "bubble_text": "Me too. But I like pizza. Is the pizza good?"
          },
          "trap_data": {
            "prompt_uz": "Men pitsani yaxshi ko'raman.",
            "options": [
              {
                "text": "I like pizza",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I pizza like",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L2"
              },
              {
                "text": "I am like pizza",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I likes pizza",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Strictly targets Pattern L2 (SOV word order interference)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Men pitsani yaxshi ko'raman?",
              "audio": "",
              "uz_mirror_answer": "Men yaxshi ko'raman pitsani",
              "hybrid_answer": "**I like pizza**.",
              "en_canonical": "I like pizza.",
              "syntax_scaffold": "Men yaxshi ko'raman pitsani"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men pitsani yaxshi ko'raman.",
                  "options": [
                    {
                      "label": "I like pizza",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I pizza like",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I am like pizza",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I likes pizza",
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
              "sentence": "I like pizza.",
              "highlight_tokens": [
                "I like pizza"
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
              "grammar_token": "I like pizza",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Strictly targets Pattern L2 (SOV word order interference).",
              "mini_rule": "I like pizza"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "I like pizza.",
                  "uz": "Men pitsani yaxshi ko'raman",
                  "is_anchor": true,
                  "source_dialogue": "U03_L01_D01",
                  "source_line": 2,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Men pitsani yaxshi ko'raman",
              "model_answer": "I like pizza",
              "accepted_answers": [
                "I like pizza",
                "I like pizza.",
                "i like pizza"
              ],
              "hints": [],
              "trap": {
                "trigger": "I pizza like",
                "message": "Diqqat! To'g'ri javob: 'I like pizza'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L01_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Men pitsani yaxshi ko'raman. Inglizcha yozing.",
              "focus_pattern": "I like pizza",
              "accepted_patterns": [
                "I like pizza",
                "i like pizza"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'I like pizza' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L01_i_love_chocolate",
          "headword": "I love chocolate",
          "chunk": "I love chocolate",
          "en": "I love chocolate",
          "uz": "Men shokoladni juda yaxshi ko'raman",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U03_L01",
          "photo_desc": "A person with a delighted expression eating a piece of dark chocolate.",
          "mirror": "Men juda yaxshi ko'raman shokoladni",
          "dialogue_ref": {
            "dialogue_id": "U03_L01_D01",
            "line_index": 5,
            "speaker": "Sara",
            "bubble_text": "Yes, I love chocolate. I eat chocolate every day."
          },
          "trap_data": {
            "prompt_uz": "Men shokoladni juda yaxshi ko'raman.",
            "options": [
              {
                "text": "I love chocolate",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I chocolate love",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L2"
              },
              {
                "text": "I love the chocolate",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I am love chocolate",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces SVO word order against the natural Uzbek SOV tendency."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Men shokoladni juda yaxshi ko'raman?",
              "audio": "",
              "uz_mirror_answer": "Men juda yaxshi ko'raman shokoladni",
              "hybrid_answer": "**I love chocolate**.",
              "en_canonical": "I love chocolate.",
              "syntax_scaffold": "Men juda yaxshi ko'raman shokoladni"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men shokoladni juda yaxshi ko'raman.",
                  "options": [
                    {
                      "label": "I love chocolate",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I chocolate love",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I love the chocolate",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I am love chocolate",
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
              "sentence": "I love chocolate.",
              "highlight_tokens": [
                "I love chocolate"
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
              "grammar_token": "I love chocolate",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces SVO word order against the natural Uzbek SOV tendency.",
              "mini_rule": "I love chocolate"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "I love chocolate.",
                  "uz": "Men shokoladni juda yaxshi ko'raman",
                  "is_anchor": true,
                  "source_dialogue": "U03_L01_D01",
                  "source_line": 5,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Men shokoladni juda yaxshi ko'raman",
              "model_answer": "I love chocolate",
              "accepted_answers": [
                "I love chocolate",
                "I love chocolate.",
                "i love chocolate"
              ],
              "hints": [],
              "trap": {
                "trigger": "I chocolate love",
                "message": "Diqqat! To'g'ri javob: 'I love chocolate'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L01_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Men shokoladni juda yaxshi ko'raman. Inglizcha yozing.",
              "focus_pattern": "I love chocolate",
              "accepted_patterns": [
                "I love chocolate",
                "i love chocolate"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'I love chocolate' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L01_i_hate",
          "headword": "I hate...",
          "chunk": "I hate",
          "en": "I hate...",
          "uz": "Men yomon ko'raman",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U03_L01",
          "photo_desc": "A person pushing a plate of food away with a disgusted expression.",
          "mirror": "Men yomon ko'raman",
          "dialogue_ref": {
            "dialogue_id": "U03_L01_D01",
            "line_index": 1,
            "speaker": "Sara",
            "bubble_text": "Hi, Adam. No, I don't. I hate the food here\\!"
          },
          "trap_data": {
            "prompt_uz": "U yomon ko'radi.",
            "options": [
              {
                "text": "He hates",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "He hate",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "He is hate",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "He hates it",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Tests the verb isolation and agreement before applying objects."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Men yomon ko'raman?",
              "audio": "",
              "uz_mirror_answer": "Men yomon ko'raman",
              "hybrid_answer": "**I hate**.",
              "en_canonical": "I hate.",
              "syntax_scaffold": "Men yomon ko'raman"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U yomon ko'radi.",
                  "options": [
                    {
                      "label": "He hates",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "He hate",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "He is hate",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "He hates it",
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
              "sentence": "I hate.",
              "highlight_tokens": [
                "I hate"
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
              "grammar_token": "I hate",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Tests the verb isolation and agreement before applying objects.",
              "mini_rule": "I hate"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "I hate.",
                  "uz": "Men yomon ko'raman",
                  "is_anchor": true,
                  "source_dialogue": "U03_L01_D01",
                  "source_line": 1,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Men yomon ko'raman",
              "model_answer": "I hate",
              "accepted_answers": [
                "I hate",
                "I hate.",
                "i hate"
              ],
              "hints": [],
              "trap": {
                "trigger": "He hate",
                "message": "Diqqat! To'g'ri javob: 'I hate'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L01_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Men yomon ko'raman. Inglizcha yozing.",
              "focus_pattern": "I hate",
              "accepted_patterns": [
                "I hate",
                "i hate"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'I hate' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L01_pizza",
          "headword": "pizza",
          "chunk": "pizza",
          "en": "pizza",
          "uz": "pitsa",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U03_L01",
          "photo_desc": "A whole, fresh pizza straight out of the oven.",
          "mirror": "pitsa",
          "dialogue_ref": {
            "dialogue_id": "U03_L01_D01",
            "line_index": 2,
            "speaker": "Adam",
            "bubble_text": "Me too. But I like pizza. Is the pizza good?"
          },
          "trap_data": {
            "prompt_uz": "Pitsa.",
            "options": [
              {
                "text": "pizza",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "the pizza",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "a pizza",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "pizzas",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Tests raw noun recognition without article interference."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: pitsa?",
              "audio": "",
              "uz_mirror_answer": "pitsa",
              "hybrid_answer": "**pizza**.",
              "en_canonical": "pizza.",
              "syntax_scaffold": "pitsa"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Pitsa.",
                  "options": [
                    {
                      "label": "pizza",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "the pizza",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "a pizza",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "pizzas",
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
              "sentence": "pizza.",
              "highlight_tokens": [
                "pizza"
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
              "grammar_token": "pizza",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Tests raw noun recognition without article interference.",
              "mini_rule": "pizza"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "pizza.",
                  "uz": "pitsa",
                  "is_anchor": true,
                  "source_dialogue": "U03_L01_D01",
                  "source_line": 2,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: pitsa",
              "model_answer": "pizza",
              "accepted_answers": [
                "pizza",
                "pizza.",
                "pizza"
              ],
              "hints": [],
              "trap": {
                "trigger": "the pizza",
                "message": "Diqqat! To'g'ri javob: 'pizza'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L01_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: pitsa. Inglizcha yozing.",
              "focus_pattern": "pizza",
              "accepted_patterns": [
                "pizza",
                "pizza"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'pizza' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L01_chocolate",
          "headword": "chocolate",
          "chunk": "chocolate",
          "en": "chocolate",
          "uz": "shokolad",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U03_L01",
          "photo_desc": "Several blocks of chocolate stacked together.",
          "mirror": "shokolad",
          "dialogue_ref": {
            "dialogue_id": "U03_L01_D01",
            "line_index": 4,
            "speaker": "Adam",
            "bubble_text": "I love pizza too. Do you like chocolate?"
          },
          "trap_data": {
            "prompt_uz": "Shokolad.",
            "options": [
              {
                "text": "chocolate",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "a chocolate",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "chocolates",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "the chocolate",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Raw noun recognition."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: shokolad?",
              "audio": "",
              "uz_mirror_answer": "shokolad",
              "hybrid_answer": "**chocolate**.",
              "en_canonical": "chocolate.",
              "syntax_scaffold": "shokolad"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Shokolad.",
                  "options": [
                    {
                      "label": "chocolate",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "a chocolate",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "chocolates",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "the chocolate",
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
              "sentence": "chocolate.",
              "highlight_tokens": [
                "chocolate"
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
              "grammar_token": "chocolate",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Raw noun recognition.",
              "mini_rule": "chocolate"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "chocolate.",
                  "uz": "shokolad",
                  "is_anchor": true,
                  "source_dialogue": "U03_L01_D01",
                  "source_line": 4,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: shokolad",
              "model_answer": "chocolate",
              "accepted_answers": [
                "chocolate",
                "chocolate.",
                "chocolate"
              ],
              "hints": [],
              "trap": {
                "trigger": "a chocolate",
                "message": "Diqqat! To'g'ri javob: 'chocolate'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L01_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: shokolad. Inglizcha yozing.",
              "focus_pattern": "chocolate",
              "accepted_patterns": [
                "chocolate",
                "chocolate"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'chocolate' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L01_delicious",
          "headword": "delicious",
          "chunk": "is delicious",
          "en": "delicious",
          "uz": "mazali",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U03_L01",
          "photo_desc": "A person giving a chef's kiss gesture after tasting food.",
          "mirror": "mazali",
          "dialogue_ref": {
            "dialogue_id": "U03_L01_D01",
            "line_index": 3,
            "speaker": "Sara",
            "bubble_text": "Yes, the pizza is delicious. I love pizza."
          },
          "trap_data": {
            "prompt_uz": "Bu mazali.",
            "options": [
              {
                "text": "It is delicious",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "It delicious",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "It are delicious",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "It is delicious food",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Revisits Pattern L1 (missing copula) paired with the new adjective."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: mazali?",
              "audio": "",
              "uz_mirror_answer": "mazali",
              "hybrid_answer": "**is delicious**.",
              "en_canonical": "is delicious.",
              "syntax_scaffold": "mazali"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bu mazali.",
                  "options": [
                    {
                      "label": "It is delicious",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "It delicious",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "It are delicious",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "It is delicious food",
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
              "sentence": "is delicious.",
              "highlight_tokens": [
                "is delicious"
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
              "grammar_token": "is delicious",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Revisits Pattern L1 (missing copula) paired with the new adjective.",
              "mini_rule": "is delicious"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "is delicious.",
                  "uz": "mazali",
                  "is_anchor": true,
                  "source_dialogue": "U03_L01_D01",
                  "source_line": 3,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: mazali",
              "model_answer": "is delicious",
              "accepted_answers": [
                "is delicious",
                "is delicious.",
                "is delicious"
              ],
              "hints": [],
              "trap": {
                "trigger": "It delicious",
                "message": "Diqqat! To'g'ri javob: 'is delicious'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L01_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: mazali. Inglizcha yozing.",
              "focus_pattern": "is delicious",
              "accepted_patterns": [
                "is delicious",
                "is delicious"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'is delicious' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U03_L02": {
      "lesson_id": "U03_L02",
      "title": "Preferences for Activities",
      "grammar_target": "Preferences for Activities",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U03_L02_D01"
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
          "id": "V_U03_L02_i_like_reading",
          "headword": "I like reading",
          "chunk": "I like reading",
          "en": "I like reading",
          "uz": "Men kitob o'qishni yaxshi ko'raman",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U03_L02",
          "photo_desc": "A person happily engrossed in a thick novel on a sofa.",
          "mirror": "Men yaxshi ko'raman o'qishni",
          "dialogue_ref": {
            "dialogue_id": "U03_L02_D01",
            "line_index": 1,
            "speaker": "Nora",
            "bubble_text": "Hi, Daniel. I like reading in the morning."
          },
          "trap_data": {
            "prompt_uz": "Men o'qishni yaxshi ko'raman.",
            "options": [
              {
                "text": "I like reading",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I like read",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I reading like",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I am like reading",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the missing '-ing' gerund form when verbs act as nouns of preference."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Men kitob o'qishni yaxshi ko'raman?",
              "audio": "",
              "uz_mirror_answer": "Men yaxshi ko'raman o'qishni",
              "hybrid_answer": "**I like reading**.",
              "en_canonical": "I like reading.",
              "syntax_scaffold": "Men yaxshi ko'raman o'qishni"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men o'qishni yaxshi ko'raman.",
                  "options": [
                    {
                      "label": "I like reading",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I like read",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I reading like",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I am like reading",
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
              "sentence": "I like reading.",
              "highlight_tokens": [
                "I like reading"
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
              "grammar_token": "I like reading",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the missing '-ing' gerund form when verbs act as nouns of preference.",
              "mini_rule": "I like reading"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "I like reading.",
                  "uz": "Men kitob o'qishni yaxshi ko'raman",
                  "is_anchor": true,
                  "source_dialogue": "U03_L02_D01",
                  "source_line": 1,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Men kitob o'qishni yaxshi ko'raman",
              "model_answer": "I like reading",
              "accepted_answers": [
                "I like reading",
                "I like reading.",
                "i like reading"
              ],
              "hints": [],
              "trap": {
                "trigger": "I like read",
                "message": "Diqqat! To'g'ri javob: 'I like reading'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L02_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Men kitob o'qishni yaxshi ko'raman. Inglizcha yozing.",
              "focus_pattern": "I like reading",
              "accepted_patterns": [
                "I like reading",
                "i like reading"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'I like reading' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L02_playing",
          "headword": "playing",
          "chunk": "playing",
          "en": "playing",
          "uz": "o'ynashni",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U03_L02",
          "photo_desc": "Friends actively playing a board game together and laughing.",
          "mirror": "o'ynashni",
          "dialogue_ref": {
            "dialogue_id": "U03_L02_D01",
            "line_index": 4,
            "speaker": "Daniel",
            "bubble_text": "I hate swimming. I love playing football."
          },
          "trap_data": {
            "prompt_uz": "U o'ynashni yaxshi ko'radi.",
            "options": [
              {
                "text": "He likes playing",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "He like playing",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "He likes play",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "He playing likes",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces the gerund form while combining it with 3rd-person rules."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: o'ynashni?",
              "audio": "",
              "uz_mirror_answer": "o'ynashni",
              "hybrid_answer": "**playing**.",
              "en_canonical": "playing.",
              "syntax_scaffold": "o'ynashni"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U o'ynashni yaxshi ko'radi.",
                  "options": [
                    {
                      "label": "He likes playing",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "He like playing",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "He likes play",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "He playing likes",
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
              "sentence": "playing.",
              "highlight_tokens": [
                "playing"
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
              "grammar_token": "playing",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces the gerund form while combining it with 3rd-person rules.",
              "mini_rule": "playing"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "playing.",
                  "uz": "o'ynashni",
                  "is_anchor": true,
                  "source_dialogue": "U03_L02_D01",
                  "source_line": 4,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: o'ynashni",
              "model_answer": "playing",
              "accepted_answers": [
                "playing",
                "playing.",
                "playing"
              ],
              "hints": [],
              "trap": {
                "trigger": "He likes play",
                "message": "Diqqat! To'g'ri javob: 'playing'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L02_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: o'ynashni. Inglizcha yozing.",
              "focus_pattern": "playing",
              "accepted_patterns": [
                "playing",
                "playing"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'playing' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L02_watching",
          "headword": "watching",
          "chunk": "watching",
          "en": "watching",
          "uz": "ko'rishni",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U03_L02",
          "photo_desc": "A person relaxing with popcorn, watching a movie on a screen.",
          "mirror": "ko'rishni",
          "dialogue_ref": {
            "dialogue_id": "U03_L02_D01",
            "line_index": 5,
            "speaker": "Nora",
            "bubble_text": "I don't like playing football. I love watching it\\!"
          },
          "trap_data": {
            "prompt_uz": "Biz ko'rishni yomon ko'ramiz.",
            "options": [
              {
                "text": "We hate watching",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "We hate watch",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "We watching hate",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "We are hate watching",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Strict enforcement of the gerund object."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: ko'rishni?",
              "audio": "",
              "uz_mirror_answer": "ko'rishni",
              "hybrid_answer": "**watching**.",
              "en_canonical": "watching.",
              "syntax_scaffold": "ko'rishni"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Biz ko'rishni yomon ko'ramiz.",
                  "options": [
                    {
                      "label": "We hate watching",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "We hate watch",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "We watching hate",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "We are hate watching",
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
              "sentence": "watching.",
              "highlight_tokens": [
                "watching"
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
              "grammar_token": "watching",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Strict enforcement of the gerund object.",
              "mini_rule": "watching"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "watching.",
                  "uz": "ko'rishni",
                  "is_anchor": true,
                  "source_dialogue": "U03_L02_D01",
                  "source_line": 5,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: ko'rishni",
              "model_answer": "watching",
              "accepted_answers": [
                "watching",
                "watching.",
                "watching"
              ],
              "hints": [],
              "trap": {
                "trigger": "We hate watch",
                "message": "Diqqat! To'g'ri javob: 'watching'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L02_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: ko'rishni. Inglizcha yozing.",
              "focus_pattern": "watching",
              "accepted_patterns": [
                "watching",
                "watching"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'watching' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L02_swimming",
          "headword": "swimming",
          "chunk": "swimming",
          "en": "swimming",
          "uz": "suzishni",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U03_L02",
          "photo_desc": "A person swimming freestyle in a clear blue pool.",
          "mirror": "suzishni",
          "dialogue_ref": {
            "dialogue_id": "U03_L02_D01",
            "line_index": 2,
            "speaker": "Daniel",
            "bubble_text": "My sister likes reading too. But she doesn't like swimming."
          },
          "trap_data": {
            "prompt_uz": "Men suzishni juda yaxshi ko'raman.",
            "options": [
              {
                "text": "I love swimming",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I love swim",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I swim love",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I am love swimming",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Strict enforcement of the gerund object."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: suzishni?",
              "audio": "",
              "uz_mirror_answer": "suzishni",
              "hybrid_answer": "**swimming**.",
              "en_canonical": "swimming.",
              "syntax_scaffold": "suzishni"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men suzishni juda yaxshi ko'raman.",
                  "options": [
                    {
                      "label": "I love swimming",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I love swim",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I swim love",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I am love swimming",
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
              "sentence": "swimming.",
              "highlight_tokens": [
                "swimming"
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
              "grammar_token": "swimming",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Strict enforcement of the gerund object.",
              "mini_rule": "swimming"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "swimming.",
                  "uz": "suzishni",
                  "is_anchor": true,
                  "source_dialogue": "U03_L02_D01",
                  "source_line": 2,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: suzishni",
              "model_answer": "swimming",
              "accepted_answers": [
                "swimming",
                "swimming.",
                "swimming"
              ],
              "hints": [],
              "trap": {
                "trigger": "I love swim",
                "message": "Diqqat! To'g'ri javob: 'swimming'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L02_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: suzishni. Inglizcha yozing.",
              "focus_pattern": "swimming",
              "accepted_patterns": [
                "swimming",
                "swimming"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'swimming' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L02_studying",
          "headword": "studying",
          "chunk": "studying",
          "en": "studying",
          "uz": "o'qishni (dars qilishni)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U03_L02",
          "photo_desc": "A student focused on textbooks and a laptop at a desk.",
          "mirror": "o'qishni",
          "dialogue_ref": {
            "dialogue_id": "U03_L02_D01",
            "line_index": 6,
            "speaker": "Daniel",
            "bubble_text": "Do you like studying on weekends?"
          },
          "trap_data": {
            "prompt_uz": "Ular dars qilishni yomon ko'radilar.",
            "options": [
              {
                "text": "They hate studying",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "They hate study",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "They studying hate",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "They hates studying",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Strict enforcement of the gerund object."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: o'qishni (dars qilishni)?",
              "audio": "",
              "uz_mirror_answer": "o'qishni",
              "hybrid_answer": "**studying**.",
              "en_canonical": "studying.",
              "syntax_scaffold": "o'qishni"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Ular dars qilishni yomon ko'radilar.",
                  "options": [
                    {
                      "label": "They hate studying",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "They hate study",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "They studying hate",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "They hates studying",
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
              "sentence": "studying.",
              "highlight_tokens": [
                "studying"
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
              "grammar_token": "studying",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Strict enforcement of the gerund object.",
              "mini_rule": "studying"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "studying.",
                  "uz": "o'qishni (dars qilishni)",
                  "is_anchor": true,
                  "source_dialogue": "U03_L02_D01",
                  "source_line": 6,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: o'qishni (dars qilishni)",
              "model_answer": "studying",
              "accepted_answers": [
                "studying",
                "studying.",
                "studying"
              ],
              "hints": [],
              "trap": {
                "trigger": "They hate study",
                "message": "Diqqat! To'g'ri javob: 'studying'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L02_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: o'qishni (dars qilishni). Inglizcha yozing.",
              "focus_pattern": "studying",
              "accepted_patterns": [
                "studying",
                "studying"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'studying' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L02_cooking",
          "headword": "cooking",
          "chunk": "cooking",
          "en": "cooking",
          "uz": "ovqat pishirishni",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U03_L02",
          "photo_desc": "A person cheerfully chopping vegetables and stirring a pot in the kitchen.",
          "mirror": "pishirishni",
          "dialogue_ref": {
            "dialogue_id": "U03_L02_D01",
            "line_index": 7,
            "speaker": "Nora",
            "bubble_text": "No, I hate studying\\! But I love cooking."
          },
          "trap_data": {
            "prompt_uz": "U ovqat pishirishni yaxshi ko'radi.",
            "options": [
              {
                "text": "She likes cooking",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "She likes cook",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "She like cooking",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "She cooking likes",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Strict enforcement of the gerund object."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: ovqat pishirishni?",
              "audio": "",
              "uz_mirror_answer": "pishirishni",
              "hybrid_answer": "**cooking**.",
              "en_canonical": "cooking.",
              "syntax_scaffold": "pishirishni"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U ovqat pishirishni yaxshi ko'radi.",
                  "options": [
                    {
                      "label": "She likes cooking",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "She likes cook",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "She like cooking",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "She cooking likes",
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
              "sentence": "cooking.",
              "highlight_tokens": [
                "cooking"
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
              "grammar_token": "cooking",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Strict enforcement of the gerund object.",
              "mini_rule": "cooking"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "cooking.",
                  "uz": "ovqat pishirishni",
                  "is_anchor": true,
                  "source_dialogue": "U03_L02_D01",
                  "source_line": 7,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: ovqat pishirishni",
              "model_answer": "cooking",
              "accepted_answers": [
                "cooking",
                "cooking.",
                "cooking"
              ],
              "hints": [],
              "trap": {
                "trigger": "She likes cook",
                "message": "Diqqat! To'g'ri javob: 'cooking'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L02_D01",
                "line_index": 7
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: ovqat pishirishni. Inglizcha yozing.",
              "focus_pattern": "cooking",
              "accepted_patterns": [
                "cooking",
                "cooking"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'cooking' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U03_L03": {
      "lesson_id": "U03_L03",
      "title": "Preferences with WH-Questions",
      "grammar_target": "Preferences with WH-Questions",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U03_L03_D01"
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
          "id": "V_U03_L03_do_you_like",
          "headword": "Do you like",
          "chunk": "Do you like",
          "en": "Do you like",
          "uz": "Sizga ... yoqadimi? (Siz yaxshi ko'rasizmi?)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U03_L03",
          "photo_desc": "A person holding out a plate of food, asking a question with a friendly expression.",
          "mirror": "[Sizga ... yoqadimi?] → Do you like",
          "dialogue_ref": {
            "dialogue_id": "U03_L03_D01",
            "line_index": 0,
            "speaker": "Adam",
            "bubble_text": "Good afternoon, Sara. Do you like the food here?"
          },
          "trap_data": {
            "prompt_uz": "Sizga pitsa yoqadimi?",
            "options": [
              {
                "text": "Do you like pizza?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "You like pizza?",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L4"
              },
              {
                "text": "Are you like pizza?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "You do like pizza?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the omission of the mandatory 'do' auxiliary in Present Simple questions."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Sizga ... yoqadimi? (Siz yaxshi ko'rasizmi?)?",
              "audio": "",
              "uz_mirror_answer": "[Sizga ... yoqadimi?] → Do you like",
              "hybrid_answer": "**Do you like**.",
              "en_canonical": "Do you like.",
              "syntax_scaffold": "[Sizga ... yoqadimi?] → Do you like"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Sizga pitsa yoqadimi?",
                  "options": [
                    {
                      "label": "Do you like pizza?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "You like pizza?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Are you like pizza?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "You do like pizza?",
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
              "sentence": "Do you like.",
              "highlight_tokens": [
                "Do you like"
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
              "grammar_token": "Do you like",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the omission of the mandatory 'do' auxiliary in Present Simple questions.",
              "mini_rule": "Do you like"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Do you like.",
                  "uz": "Sizga ... yoqadimi? (Siz yaxshi ko'rasizmi?)",
                  "is_anchor": true,
                  "source_dialogue": "U03_L03_D01",
                  "source_line": 0,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Sizga ... yoqadimi? (Siz yaxshi ko'rasizmi?)",
              "model_answer": "Do you like",
              "accepted_answers": [
                "Do you like",
                "Do you like.",
                "do you like"
              ],
              "hints": [],
              "trap": {
                "trigger": "You like pizza?",
                "message": "Diqqat! To'g'ri javob: 'Do you like'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L03_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Sizga ... yoqadimi? (Siz yaxshi ko'rasizmi?). Inglizcha yozing.",
              "focus_pattern": "Do you like",
              "accepted_patterns": [
                "Do you like",
                "do you like"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'Do you like' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L03_what_do_you_like",
          "headword": "What do you like",
          "chunk": "What do you like",
          "en": "What do you like",
          "uz": "Sizga nima yoqadi?",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U03_L03",
          "photo_desc": "A person looking at a large restaurant menu with a curious, thinking face.",
          "mirror": "[Sizga nima yoqadi?] → What do you like",
          "dialogue_ref": {
            "dialogue_id": "U03_L03_D01",
            "line_index": 1,
            "speaker": "Sara",
            "bubble_text": "Hello, Adam. Yes, I do. I usually eat laghman. What do you like?"
          },
          "trap_data": {
            "prompt_uz": "Sizga nima yoqadi?",
            "options": [
              {
                "text": "What do you like?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "What you like?",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L4"
              },
              {
                "text": "What are you like?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "You like what?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Enforces the WH + Aux + Subject + Verb question framework."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Sizga nima yoqadi??",
              "audio": "",
              "uz_mirror_answer": "[Sizga nima yoqadi?] → What do you like",
              "hybrid_answer": "**What do you like**.",
              "en_canonical": "What do you like.",
              "syntax_scaffold": "[Sizga nima yoqadi?] → What do you like"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Sizga nima yoqadi?",
                  "options": [
                    {
                      "label": "What do you like?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "What you like?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "What are you like?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "You like what?",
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
              "sentence": "What do you like.",
              "highlight_tokens": [
                "What do you like"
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
              "grammar_token": "What do you like",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Enforces the WH + Aux + Subject + Verb question framework.",
              "mini_rule": "What do you like"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "What do you like.",
                  "uz": "Sizga nima yoqadi?",
                  "is_anchor": true,
                  "source_dialogue": "U03_L03_D01",
                  "source_line": 1,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Sizga nima yoqadi?",
              "model_answer": "What do you like",
              "accepted_answers": [
                "What do you like",
                "What do you like.",
                "what do you like"
              ],
              "hints": [],
              "trap": {
                "trigger": "What you like?",
                "message": "Diqqat! To'g'ri javob: 'What do you like'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L03_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Sizga nima yoqadi?. Inglizcha yozing.",
              "focus_pattern": "What do you like",
              "accepted_patterns": [
                "What do you like",
                "what do you like"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'What do you like' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L03_does_she_like",
          "headword": "Does she like",
          "chunk": "Does she like",
          "en": "Does she like",
          "uz": "Unga ... yoqadimi? (Qiz bolaga)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U03_L03",
          "photo_desc": "Two people looking at a third woman who is examining a piece of clothing in a store.",
          "mirror": "[Unga ... yoqadimi?] → Does she like",
          "dialogue_ref": {
            "dialogue_id": "U03_L03_D01",
            "line_index": 4,
            "speaker": "Adam",
            "bubble_text": "Really? What does she like?"
          },
          "trap_data": {
            "prompt_uz": "Unga kitob o'qish yoqadimi?",
            "options": [
              {
                "text": "Does she like reading?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "She likes reading?",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L4"
              },
              {
                "text": "Does she likes reading?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Do she like reading?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets missing do-support in 3rd person questions."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Unga ... yoqadimi? (Qiz bolaga)?",
              "audio": "",
              "uz_mirror_answer": "[Unga ... yoqadimi?] → Does she like",
              "hybrid_answer": "**Does she like**.",
              "en_canonical": "Does she like.",
              "syntax_scaffold": "[Unga ... yoqadimi?] → Does she like"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Unga kitob o'qish yoqadimi?",
                  "options": [
                    {
                      "label": "Does she like reading?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "She likes reading?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Does she likes reading?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Do she like reading?",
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
              "sentence": "Does she like.",
              "highlight_tokens": [
                "Does she like"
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
              "grammar_token": "Does she like",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets missing do-support in 3rd person questions.",
              "mini_rule": "Does she like"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Does she like.",
                  "uz": "Unga ... yoqadimi? (Qiz bolaga)",
                  "is_anchor": true,
                  "source_dialogue": "U03_L03_D01",
                  "source_line": 4,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Unga ... yoqadimi? (Qiz bolaga)",
              "model_answer": "Does she like",
              "accepted_answers": [
                "Does she like",
                "Does she like.",
                "does she like"
              ],
              "hints": [],
              "trap": {
                "trigger": "She likes reading?",
                "message": "Diqqat! To'g'ri javob: 'Does she like'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L03_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Unga ... yoqadimi? (Qiz bolaga). Inglizcha yozing.",
              "focus_pattern": "Does she like",
              "accepted_patterns": [
                "Does she like",
                "does she like"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'Does she like' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L03_what_does_he_like",
          "headword": "What does he like",
          "chunk": "What does he like",
          "en": "What does he like",
          "uz": "Unga nima yoqadi? (O'g'il bolaga)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U03_L03",
          "photo_desc": "A person holding up two different gifts, wondering which one a boy would prefer.",
          "mirror": "[Unga nima yoqadi?] → What does he like",
          "dialogue_ref": {
            "dialogue_id": "U03_L03_D01",
            "line_index": 0,
            "speaker": "Adam",
            "bubble_text": "Good afternoon, Sara. Do you like the food here?"
          },
          "trap_data": {
            "prompt_uz": "Unga nima yoqadi?",
            "options": [
              {
                "text": "What does he like?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "What he likes?",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L4"
              },
              {
                "text": "What do he like?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "What does he likes?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Consolidates WH-question formation with 3rd-person singular rules."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Unga nima yoqadi? (O'g'il bolaga)?",
              "audio": "",
              "uz_mirror_answer": "[Unga nima yoqadi?] → What does he like",
              "hybrid_answer": "**What does he like**.",
              "en_canonical": "What does he like.",
              "syntax_scaffold": "[Unga nima yoqadi?] → What does he like"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Unga nima yoqadi?",
                  "options": [
                    {
                      "label": "What does he like?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "What he likes?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "What do he like?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "What does he likes?",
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
              "sentence": "What does he like.",
              "highlight_tokens": [
                "What does he like"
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
              "grammar_token": "What does he like",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Consolidates WH-question formation with 3rd-person singular rules.",
              "mini_rule": "What does he like"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "What does he like.",
                  "uz": "Unga nima yoqadi? (O'g'il bolaga)",
                  "is_anchor": true,
                  "source_dialogue": "U03_L03_D01",
                  "source_line": 0,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Unga nima yoqadi? (O'g'il bolaga)",
              "model_answer": "What does he like",
              "accepted_answers": [
                "What does he like",
                "What does he like.",
                "what does he like"
              ],
              "hints": [],
              "trap": {
                "trigger": "What he likes?",
                "message": "Diqqat! To'g'ri javob: 'What does he like'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L03_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Unga nima yoqadi? (O'g'il bolaga). Inglizcha yozing.",
              "focus_pattern": "What does he like",
              "accepted_patterns": [
                "What does he like",
                "what does he like"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'What does he like' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L03_yes_i_do",
          "headword": "Yes, I do",
          "chunk": "Yes, I do",
          "en": "Yes, I do",
          "uz": "Ha, menga yoqadi (Ha, men shunday qilaman)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U03_L03",
          "photo_desc": "A person giving an enthusiastic, definitive thumbs-up.",
          "mirror": "[Ha, menga yoqadi] → Yes, I do",
          "dialogue_ref": {
            "dialogue_id": "U03_L03_D01",
            "line_index": 1,
            "speaker": "Sara",
            "bubble_text": "Hello, Adam. Yes, I do. I usually eat laghman. What do you like?"
          },
          "trap_data": {
            "prompt_uz": "Ha, menga yoqadi.",
            "options": [
              {
                "text": "Yes, I do",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "Yes, I like",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "Yes, I am",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Yes, I does",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Forces the learner to use the auxiliary 'do' as a substitute for the main verb in short answers."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Ha, menga yoqadi (Ha, men shunday qilaman)?",
              "audio": "",
              "uz_mirror_answer": "[Ha, menga yoqadi] → Yes, I do",
              "hybrid_answer": "**Yes, I do**.",
              "en_canonical": "Yes, I do.",
              "syntax_scaffold": "[Ha, menga yoqadi] → Yes, I do"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Ha, menga yoqadi.",
                  "options": [
                    {
                      "label": "Yes, I do",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "Yes, I like",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Yes, I am",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Yes, I does",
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
              "sentence": "Yes, I do.",
              "highlight_tokens": [
                "Yes, I do"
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
              "grammar_token": "Yes, I do",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Forces the learner to use the auxiliary 'do' as a substitute for the main verb in short answers.",
              "mini_rule": "Yes, I do"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Yes, I do.",
                  "uz": "Ha, menga yoqadi (Ha, men shunday qilaman)",
                  "is_anchor": true,
                  "source_dialogue": "U03_L03_D01",
                  "source_line": 1,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Ha, menga yoqadi (Ha, men shunday qilaman)",
              "model_answer": "Yes, I do",
              "accepted_answers": [
                "Yes, I do",
                "Yes, I do.",
                "yes, i do"
              ],
              "hints": [],
              "trap": {
                "trigger": "Yes, I like",
                "message": "Diqqat! To'g'ri javob: 'Yes, I do'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L03_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Ha, menga yoqadi (Ha, men shunday qilaman). Inglizcha yozing.",
              "focus_pattern": "Yes, I do",
              "accepted_patterns": [
                "Yes, I do",
                "yes, i do"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'Yes, I do' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L03_no_i_don_t",
          "headword": "No, I don't",
          "chunk": "No, I don't",
          "en": "No, I don't",
          "uz": "Yo'q, menga yoqmaydi",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U03_L03",
          "photo_desc": "A person shaking their head and holding up a hand in polite refusal.",
          "mirror": "[Yo'q, menga yoqmaydi] → No, I don't",
          "dialogue_ref": {
            "dialogue_id": "U03_L03_D01",
            "line_index": 8,
            "speaker": "Adam",
            "bubble_text": "No, I don't like vegetables. I only like burgers and pizza!"
          },
          "trap_data": {
            "prompt_uz": "Yo'q, menga yoqmaydi.",
            "options": [
              {
                "text": "No, I don't",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "No, I not like",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "No, I don't like",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "No, I am not",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Enforces the negative auxiliary short answer rule."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Yo'q, menga yoqmaydi?",
              "audio": "",
              "uz_mirror_answer": "[Yo'q, menga yoqmaydi] → No, I don't",
              "hybrid_answer": "**No, I don't**.",
              "en_canonical": "No, I don't.",
              "syntax_scaffold": "[Yo'q, menga yoqmaydi] → No, I don't"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Yo'q, menga yoqmaydi.",
                  "options": [
                    {
                      "label": "No, I don't",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "No, I not like",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "No, I don't like",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "No, I am not",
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
              "sentence": "No, I don't.",
              "highlight_tokens": [
                "No, I don't"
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
              "grammar_token": "No, I don't",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Enforces the negative auxiliary short answer rule.",
              "mini_rule": "No, I don't"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "No, I don't.",
                  "uz": "Yo'q, menga yoqmaydi",
                  "is_anchor": true,
                  "source_dialogue": "U03_L03_D01",
                  "source_line": 8,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Yo'q, menga yoqmaydi",
              "model_answer": "No, I don't",
              "accepted_answers": [
                "No, I don't",
                "No, I don't.",
                "no, i don't"
              ],
              "hints": [],
              "trap": {
                "trigger": "No, I not like",
                "message": "Diqqat! To'g'ri javob: 'No, I don't'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L03_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Yo'q, menga yoqmaydi. Inglizcha yozing.",
              "focus_pattern": "No, I don't",
              "accepted_patterns": [
                "No, I don't",
                "no, i don't"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'No, I don't' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U03_L04": {
      "lesson_id": "U03_L04",
      "title": "Personality Preferences",
      "grammar_target": "Personality Preferences",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U03_L04_D01"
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
          "id": "V_U03_L04_friendly_people",
          "headword": "friendly people",
          "chunk": "friendly people",
          "en": "friendly people",
          "uz": "do'stona odamlar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U03_L04",
          "photo_desc": "A diverse group of people smiling and waving warmly at the camera.",
          "mirror": "do'stona odamlar",
          "dialogue_ref": {
            "dialogue_id": "U03_L04_D01",
            "line_index": 1,
            "speaker": "Daniel",
            "bubble_text": "Hi, Nora. Yes, I do. I like friendly people, and the students here are friendly."
          },
          "trap_data": {
            "prompt_uz": "U do'stona odamlarni yaxshi ko'radi.",
            "options": [
              {
                "text": "She likes friendly people",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "She friendly people likes",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L2"
              },
              {
                "text": "She likes people friendly",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "She likes friendlys people",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets Pattern L2 (SOV word order) when dealing with complex noun phrase objects."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: do'stona odamlar?",
              "audio": "",
              "uz_mirror_answer": "do'stona odamlar",
              "hybrid_answer": "**friendly people**.",
              "en_canonical": "friendly people.",
              "syntax_scaffold": "do'stona odamlar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U do'stona odamlarni yaxshi ko'radi.",
                  "options": [
                    {
                      "label": "She likes friendly people",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "She friendly people likes",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "She likes people friendly",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "She likes friendlys people",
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
              "sentence": "friendly people.",
              "highlight_tokens": [
                "friendly people"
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
              "grammar_token": "friendly people",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets Pattern L2 (SOV word order) when dealing with complex noun phrase objects.",
              "mini_rule": "friendly people"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "friendly people.",
                  "uz": "do'stona odamlar",
                  "is_anchor": true,
                  "source_dialogue": "U03_L04_D01",
                  "source_line": 1,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: do'stona odamlar",
              "model_answer": "friendly people",
              "accepted_answers": [
                "friendly people",
                "friendly people.",
                "friendly people"
              ],
              "hints": [],
              "trap": {
                "trigger": "She friendly people likes",
                "message": "Diqqat! To'g'ri javob: 'friendly people'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L04_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: do'stona odamlar. Inglizcha yozing.",
              "focus_pattern": "friendly people",
              "accepted_patterns": [
                "friendly people",
                "friendly people"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'friendly people' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L04_kind_teachers",
          "headword": "kind teachers",
          "chunk": "kind teachers",
          "en": "kind teachers",
          "uz": "mehribon o'qituvchilar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U03_L04",
          "photo_desc": "A teacher patiently and warmly helping a student with their desk work.",
          "mirror": "mehribon o'qituvchilar",
          "dialogue_ref": {
            "dialogue_id": "U03_L04_D01",
            "line_index": 2,
            "speaker": "Nora",
            "bubble_text": "That is true. I like kind teachers too. Mr. Joseph is very kind."
          },
          "trap_data": {
            "prompt_uz": "Men mehribon o'qituvchilarni yaxshi ko'raman.",
            "options": [
              {
                "text": "I like kind teachers",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I kind teachers like",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L2"
              },
              {
                "text": "I like kind",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I am like kind teachers",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces English SVO order against the natural Uzbek SOV tendency with new descriptors."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: mehribon o'qituvchilar?",
              "audio": "",
              "uz_mirror_answer": "mehribon o'qituvchilar",
              "hybrid_answer": "**kind teachers**.",
              "en_canonical": "kind teachers.",
              "syntax_scaffold": "mehribon o'qituvchilar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men mehribon o'qituvchilarni yaxshi ko'raman.",
                  "options": [
                    {
                      "label": "I like kind teachers",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I kind teachers like",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I like kind",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I am like kind teachers",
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
              "sentence": "kind teachers.",
              "highlight_tokens": [
                "kind teachers"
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
              "grammar_token": "kind teachers",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces English SVO order against the natural Uzbek SOV tendency with new descriptors.",
              "mini_rule": "kind teachers"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "kind teachers.",
                  "uz": "mehribon o'qituvchilar",
                  "is_anchor": true,
                  "source_dialogue": "U03_L04_D01",
                  "source_line": 2,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: mehribon o'qituvchilar",
              "model_answer": "kind teachers",
              "accepted_answers": [
                "kind teachers",
                "kind teachers.",
                "kind teachers"
              ],
              "hints": [],
              "trap": {
                "trigger": "I kind teachers like",
                "message": "Diqqat! To'g'ri javob: 'kind teachers'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L04_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: mehribon o'qituvchilar. Inglizcha yozing.",
              "focus_pattern": "kind teachers",
              "accepted_patterns": [
                "kind teachers",
                "kind teachers"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'kind teachers' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L04_funny_movies",
          "headword": "funny movies",
          "chunk": "funny movies",
          "en": "funny movies",
          "uz": "kulgili filmlar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U03_L04",
          "photo_desc": "People laughing out loud together while watching a screen in a dark room.",
          "mirror": "kulgili filmlar",
          "dialogue_ref": {
            "dialogue_id": "U03_L04_D01",
            "line_index": 3,
            "speaker": "Daniel",
            "bubble_text": "Yes, he is. But I hate homework! I usually watch funny movies on weekends."
          },
          "trap_data": {
            "prompt_uz": "Biz kulgili filmlarni juda yaxshi ko'ramiz.",
            "options": [
              {
                "text": "We love funny movies",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "We funny movies love",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L2"
              },
              {
                "text": "We love movies funny",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "We love funny",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Continuous reinforcement of SVO object placement."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: kulgili filmlar?",
              "audio": "",
              "uz_mirror_answer": "kulgili filmlar",
              "hybrid_answer": "**funny movies**.",
              "en_canonical": "funny movies.",
              "syntax_scaffold": "kulgili filmlar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Biz kulgili filmlarni juda yaxshi ko'ramiz.",
                  "options": [
                    {
                      "label": "We love funny movies",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "We funny movies love",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "We love movies funny",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "We love funny",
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
              "sentence": "funny movies.",
              "highlight_tokens": [
                "funny movies"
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
              "grammar_token": "funny movies",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Continuous reinforcement of SVO object placement.",
              "mini_rule": "funny movies"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "funny movies.",
                  "uz": "kulgili filmlar",
                  "is_anchor": true,
                  "source_dialogue": "U03_L04_D01",
                  "source_line": 3,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: kulgili filmlar",
              "model_answer": "funny movies",
              "accepted_answers": [
                "funny movies",
                "funny movies.",
                "funny movies"
              ],
              "hints": [],
              "trap": {
                "trigger": "We funny movies love",
                "message": "Diqqat! To'g'ri javob: 'funny movies'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L04_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: kulgili filmlar. Inglizcha yozing.",
              "focus_pattern": "funny movies",
              "accepted_patterns": [
                "funny movies",
                "funny movies"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'funny movies' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L04_smart_students",
          "headword": "smart students",
          "chunk": "smart students",
          "en": "smart students",
          "uz": "aqlli talabalar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U03_L04",
          "photo_desc": "A student looking bright and enthusiastically raising their hand in a classroom.",
          "mirror": "aqlli talabalar",
          "dialogue_ref": {
            "dialogue_id": "U03_L04_D01",
            "line_index": 5,
            "speaker": "Daniel",
            "bubble_text": "The library is boring. Adam and Sara always study there. They are smart students."
          },
          "trap_data": {
            "prompt_uz": "U aqlli talabalarni yomon ko'radi.",
            "options": [
              {
                "text": "He hates smart students",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "He smart students hates",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L2"
              },
              {
                "text": "He hate smart students",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "He hates smarts students",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Combines SOV error checking with 3rd-person singular verb agreement from earlier lessons."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: aqlli talabalar?",
              "audio": "",
              "uz_mirror_answer": "aqlli talabalar",
              "hybrid_answer": "**smart students**.",
              "en_canonical": "smart students.",
              "syntax_scaffold": "aqlli talabalar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U aqlli talabalarni yomon ko'radi.",
                  "options": [
                    {
                      "label": "He hates smart students",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "He smart students hates",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "He hate smart students",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "He hates smarts students",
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
              "sentence": "smart students.",
              "highlight_tokens": [
                "smart students"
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
              "grammar_token": "smart students",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Combines SOV error checking with 3rd-person singular verb agreement from earlier lessons.",
              "mini_rule": "smart students"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "smart students.",
                  "uz": "aqlli talabalar",
                  "is_anchor": true,
                  "source_dialogue": "U03_L04_D01",
                  "source_line": 5,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: aqlli talabalar",
              "model_answer": "smart students",
              "accepted_answers": [
                "smart students",
                "smart students.",
                "smart students"
              ],
              "hints": [],
              "trap": {
                "trigger": "He smart students hates",
                "message": "Diqqat! To'g'ri javob: 'smart students'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L04_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: aqlli talabalar. Inglizcha yozing.",
              "focus_pattern": "smart students",
              "accepted_patterns": [
                "smart students",
                "smart students"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'smart students' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L04_quiet_places",
          "headword": "quiet places",
          "chunk": "quiet places",
          "en": "quiet places",
          "uz": "tinch joylar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U03_L04",
          "photo_desc": "A peaceful, empty library or serene park corner with soft lighting.",
          "mirror": "tinch joylar",
          "dialogue_ref": {
            "dialogue_id": "U03_L04_D01",
            "line_index": 4,
            "speaker": "Nora",
            "bubble_text": "I never watch movies. I love quiet places. I like reading at the library."
          },
          "trap_data": {
            "prompt_uz": "Menga tinch joylar yoqadi.",
            "options": [
              {
                "text": "I like quiet places",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I quiet places like",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L2"
              },
              {
                "text": "I like quiet",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I likes quiet places",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Verifies SVO structure with abstract noun concepts."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: tinch joylar?",
              "audio": "",
              "uz_mirror_answer": "tinch joylar",
              "hybrid_answer": "**quiet places**.",
              "en_canonical": "quiet places.",
              "syntax_scaffold": "tinch joylar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Menga tinch joylar yoqadi.",
                  "options": [
                    {
                      "label": "I like quiet places",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I quiet places like",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I like quiet",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I likes quiet places",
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
              "sentence": "quiet places.",
              "highlight_tokens": [
                "quiet places"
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
              "grammar_token": "quiet places",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Verifies SVO structure with abstract noun concepts.",
              "mini_rule": "quiet places"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "quiet places.",
                  "uz": "tinch joylar",
                  "is_anchor": true,
                  "source_dialogue": "U03_L04_D01",
                  "source_line": 4,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: tinch joylar",
              "model_answer": "quiet places",
              "accepted_answers": [
                "quiet places",
                "quiet places.",
                "quiet places"
              ],
              "hints": [],
              "trap": {
                "trigger": "I quiet places like",
                "message": "Diqqat! To'g'ri javob: 'quiet places'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L04_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: tinch joylar. Inglizcha yozing.",
              "focus_pattern": "quiet places",
              "accepted_patterns": [
                "quiet places",
                "quiet places"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'quiet places' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U03_L04_helpful_friends",
          "headword": "helpful friends",
          "chunk": "helpful friends",
          "en": "helpful friends",
          "uz": "yordam beradigan do'stlar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U03_L04",
          "photo_desc": "One friend cheerfully helping another carry a heavy box.",
          "mirror": "yordam beradigan do'stlar",
          "dialogue_ref": {
            "dialogue_id": "U03_L04_D01",
            "line_index": 6,
            "speaker": "Nora",
            "bubble_text": "Yes, they are. And they are helpful friends. They always help me."
          },
          "trap_data": {
            "prompt_uz": "U yordam beradigan do'stlarni yaxshi ko'radi.",
            "options": [
              {
                "text": "She likes helpful friends",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "She helpful friends likes",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L2"
              },
              {
                "text": "She likes friends helpful",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "She like helpful friends",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Final check of SVO integration with complex noun phrase modifiers."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: yordam beradigan do'stlar?",
              "audio": "",
              "uz_mirror_answer": "yordam beradigan do'stlar",
              "hybrid_answer": "**helpful friends**.",
              "en_canonical": "helpful friends.",
              "syntax_scaffold": "yordam beradigan do'stlar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U yordam beradigan do'stlarni yaxshi ko'radi.",
                  "options": [
                    {
                      "label": "She likes helpful friends",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "She helpful friends likes",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "She likes friends helpful",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "She like helpful friends",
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
              "sentence": "helpful friends.",
              "highlight_tokens": [
                "helpful friends"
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
              "grammar_token": "helpful friends",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Final check of SVO integration with complex noun phrase modifiers.",
              "mini_rule": "helpful friends"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "helpful friends.",
                  "uz": "yordam beradigan do'stlar",
                  "is_anchor": true,
                  "source_dialogue": "U03_L04_D01",
                  "source_line": 6,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: yordam beradigan do'stlar",
              "model_answer": "helpful friends",
              "accepted_answers": [
                "helpful friends",
                "helpful friends.",
                "helpful friends"
              ],
              "hints": [],
              "trap": {
                "trigger": "She helpful friends likes",
                "message": "Diqqat! To'g'ri javob: 'helpful friends'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U03_L04_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: yordam beradigan do'stlar. Inglizcha yozing.",
              "focus_pattern": "helpful friends",
              "accepted_patterns": [
                "helpful friends",
                "helpful friends"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'helpful friends' iborasidan foydalaning."
            }
          ]
        }
      ]
    }
  }
};
