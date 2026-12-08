window.VOCAB_CARDS_U01_PLUS = {
  "unit_id": "U01_PLUS",
  "unit_title": "Possession with HAVE/HAS",
  "scalability_level": 1,
  "grammar_focus": "have/has — affirmative, negative, interrogative",
  "recycling": {
    "mandatory": {},
    "ratio_target": {
      "min": 0.2,
      "max": 0.4
    }
  },
  "mission": {
    "mission_id": "U01_PLUS_M01",
    "flow_model": "sandwich",
    "target_vocab": [
      "I have",
      "he has",
      "a book",
      "a bag",
      "a car",
      "a house",
      "I don't have",
      "he doesn't have",
      "a pen",
      "a phone",
      "a computer",
      "a dog",
      "Do you have",
      "Does she have",
      "Yes, I do",
      "No, I don't",
      "a cat",
      "a pet"
    ],
    "stages": [
      {
        "stage": 1,
        "form": "affirmative",
        "target_vocab": [
          "I have",
          "he has",
          "a book",
          "a bag",
          "a car",
          "a house",
          "I don't have"
        ],
        "dialogue_id": "U01_PLUS_L01_D01",
        "pressure_id": "U01_PLUS_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 2,
        "form": "negative",
        "target_vocab": [
          "I don't have",
          "he doesn't have",
          "a pen",
          "a phone",
          "a computer",
          "a dog",
          "Do you have"
        ],
        "dialogue_id": "U01_PLUS_L01_D01",
        "pressure_id": "U01_PLUS_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 3,
        "form": "interrogative",
        "target_vocab": [
          "Do you have",
          "Does she have",
          "Yes, I do",
          "No, I don't",
          "a cat",
          "a pet"
        ],
        "dialogue_id": "U01_PLUS_L01_D01",
        "pressure_id": "U01_PLUS_L01_D01_1",
        "mirror_mode": true
      }
    ],
    "mastery_dialogue_id": "U01_PLUS_L01_D01_1"
  },
  "contrastive_turns": [
    {
      "stage": 1,
      "focus": "1st Person vs 3rd Person Possession Forms",
      "dialogue_id": "U01_PLUS_L01_D01",
      "speaker_a": {
        "text": "\\<blue\\>I have\\</blue\\> a bag too.",
        "speaker": "Daniel"
      },
      "speaker_b": {
        "text": "\\<red\\>He has\\</red\\> a car.",
        "speaker": "Adam"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "Affirmative vs Negative Possession",
      "dialogue_id": "U01_PLUS_L02_D01",
      "speaker_a": {
        "text": "\\<blue\\>I have\\</blue\\> a computer.",
        "speaker": "Daniel"
      },
      "speaker_b": {
        "text": "\\<red\\>I don't have\\</red\\> a pen.",
        "speaker": "Daniel"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "2nd Person vs 3rd Person Auxiliary Question Forms",
      "dialogue_id": "U01_PLUS_L03_D01",
      "speaker_a": {
        "text": "\\<blue\\>Do you\\</blue\\> have a pet?",
        "speaker": "Nora"
      },
      "speaker_b": {
        "text": "\\<red\\>Does Sara\\</red\\> have a pet?",
        "speaker": "Adam"
      },
      "highlights": []
    }
  ],
  "dialogues": {
    "U01_PLUS_L01_D01": {
      "id": "U01_PLUS_L01_D01",
      "title": "Possession with HAVE/HAS",
      "setting": "School hallway.",
      "characters": [
        "Adam",
        "Daniel"
      ],
      "wsww": {
        "who": "Adam and Daniel",
        "situation": "Comparing what they brought to school and observing the teacher.",
        "where": "School hallway.",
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
          "speaker": "Adam",
          "line": "Good morning, Daniel. I have a book and a bag.",
          "line_uz": "Xayrli tong, Daniel. Menda kitob va sumka bor.",
          "mirror": "Good morning, Daniel. [Menda bor] a book and a bag.",
          "target": [],
          "mastery_key": "U01_PLUS_L01_D01_0",
          "audio_id": "U01_PLUS_L01_D01_L0"
        },
        {
          "speaker": "Daniel",
          "line": "Hello, Adam. I have a bag too.",
          "line_uz": "Salom, Adam. Menda ham sumka bor.",
          "mirror": "Hello, Adam. [Menda bor] a bag too.",
          "target": [],
          "mastery_key": "U01_PLUS_L01_D01_1",
          "audio_id": "U01_PLUS_L01_D01_L1"
        },
        {
          "speaker": "Adam",
          "line": "Look at Mr. Joseph. He has a car.",
          "line_uz": "Janob Josephga qarang. Unda mashina bor.",
          "mirror": "Look at Mr. Joseph. [Unda bor] a car.",
          "target": [],
          "mastery_key": "U01_PLUS_L01_D01_2",
          "audio_id": "U01_PLUS_L01_D01_L2"
        },
        {
          "speaker": "Daniel",
          "line": "Yes, he is a teacher. He has a house and a car.",
          "line_uz": "Ha, u o'qituvchi. Unda uy va mashina bor.",
          "mirror": "Yes, he is a teacher. [Unda bor] a house and a car.",
          "target": [],
          "mastery_key": "U01_PLUS_L01_D01_3",
          "audio_id": "U01_PLUS_L01_D01_L3"
        },
        {
          "speaker": "Adam",
          "line": "We are students. We have books.",
          "line_uz": "Biz talabamiz. Bizda kitoblar bor.",
          "mirror": "We are students. [Bizda bor] books.",
          "target": [],
          "mastery_key": "U01_PLUS_L01_D01_4",
          "audio_id": "U01_PLUS_L01_D01_L4"
        },
        {
          "speaker": "Daniel",
          "line": "Sara is a student too. She has a book.",
          "line_uz": "Sara ham talaba. Unda kitob bor.",
          "mirror": "Sara is a student too. [Unda bor] a book.",
          "target": [],
          "mastery_key": "U01_PLUS_L01_D01_5",
          "audio_id": "U01_PLUS_L01_D01_L5"
        },
        {
          "speaker": "Adam",
          "line": "Yes. They have a car, and we have books\\!",
          "line_uz": "Ha. Ularda mashina bor, va bizda kitoblar bor\\!",
          "mirror": "Yes. [Ularda bor] a car, and [bizda bor] books\\!",
          "target": [],
          "mastery_key": "U01_PLUS_L01_D01_6",
          "audio_id": "U01_PLUS_L01_D01_L6"
        },
        {
          "speaker": "Daniel",
          "line": "That is good. Goodbye.",
          "line_uz": "Bu yaxshi. Xayr.",
          "mirror": "That is good. Xayr.",
          "target": [],
          "mastery_key": "U01_PLUS_L01_D01_7",
          "audio_id": "U01_PLUS_L01_D01_L7"
        }
      ]
    },
    "U01_PLUS_L02_D01": {
      "id": "U01_PLUS_L02_D01",
      "title": "Negative Possession",
      "setting": "Inside the classroom.",
      "characters": [
        "Sara",
        "Daniel"
      ],
      "wsww": {
        "who": "Sara and Daniel",
        "situation": "Preparing for class and realizing they are missing supplies.",
        "where": "Inside the classroom.",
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
          "line": "Good morning, Daniel. Excuse me, I don't have a pen.",
          "line_uz": "Xayrli tong, Daniel. Kechirasiz, menda ruchka yo'q.",
          "mirror": "Good morning, Daniel. Excuse me, [menda yo'q] a pen.",
          "target": [],
          "mastery_key": "U01_PLUS_L02_D01_0",
          "audio_id": "U01_PLUS_L02_D01_L0"
        },
        {
          "speaker": "Daniel",
          "line": "Hello, Sara. Sorry\\! I don't have a pen. I have a computer.",
          "line_uz": "Salom, Sara. Kechirasiz\\! Menda ruchka yo'q. Menda kompyuter bor.",
          "mirror": "Hello, Sara. Sorry\\! [Menda yo'q] a pen. [Menda bor] a computer.",
          "target": [],
          "mastery_key": "U01_PLUS_L02_D01_1",
          "audio_id": "U01_PLUS_L02_D01_L1"
        },
        {
          "speaker": "Sara",
          "line": "I have a computer too.",
          "line_uz": "Menda ham kompyuter bor.",
          "mirror": "[Menda bor] a computer too.",
          "target": [],
          "mastery_key": "U01_PLUS_L02_D01_2",
          "audio_id": "U01_PLUS_L02_D01_L2"
        },
        {
          "speaker": "Daniel",
          "line": "Look at Adam. He has a bag.",
          "line_uz": "Adamga qarang. Unda sumka bor.",
          "mirror": "Look at Adam. [Unda bor] a bag.",
          "target": [],
          "mastery_key": "U01_PLUS_L02_D01_3",
          "audio_id": "U01_PLUS_L02_D01_L3"
        },
        {
          "speaker": "Sara",
          "line": "Yes. He has a bag and a phone.",
          "line_uz": "Ha. Unda sumka va telefon bor.",
          "mirror": "Yes. [Unda bor] a bag and a phone.",
          "target": [],
          "mastery_key": "U01_PLUS_L02_D01_4",
          "audio_id": "U01_PLUS_L02_D01_L4"
        },
        {
          "speaker": "Daniel",
          "line": "But he doesn't have a book\\!",
          "line_uz": "Lekin unda kitob yo'q\\!",
          "mirror": "But [unda yo'q] a book\\!",
          "target": [],
          "mastery_key": "U01_PLUS_L02_D01_5",
          "audio_id": "U01_PLUS_L02_D01_L5"
        },
        {
          "speaker": "Sara",
          "line": "Yes, he doesn't have a book. He is a student, but he doesn't have a book.",
          "line_uz": "Ha, unda kitob yo'q. U talaba, lekin unda kitob yo'q.",
          "mirror": "Yes, [unda yo'q] a book. He is a student, but [unda yo'q] a book.",
          "target": [],
          "mastery_key": "U01_PLUS_L02_D01_6",
          "audio_id": "U01_PLUS_L02_D01_L6"
        },
        {
          "speaker": "Daniel",
          "line": "I have a book, but I don't have a pen.",
          "line_uz": "Menda kitob bor, lekin menda ruchka yo'q.",
          "mirror": "[Menda bor] a book, but [menda yo'q] a pen.",
          "target": [],
          "mastery_key": "U01_PLUS_L02_D01_7",
          "audio_id": "U01_PLUS_L02_D01_L7"
        },
        {
          "speaker": "Sara",
          "line": "And I have a dog at home, but I don't have a cat!",
          "line_uz": "Menda uyda it bor, lekin mushuk yo'q!",
          "mirror": "And [Menda] a dog at home, but [menda yo'q] a cat!",
          "target": ["a dog"],
          "mastery_key": "U01_PLUS_L02_D01_8",
          "audio_id": "U01_PLUS_L02_D01_L8"
        }
      ]
    },
    "U01_PLUS_L03_D01": {
      "id": "U01_PLUS_L03_D01",
      "title": "Questions with HAVE",
      "setting": "School hallway.",
      "characters": [
        "Nora",
        "Adam"
      ],
      "wsww": {
        "who": "Nora and Adam",
        "situation": "Discussing animals during a break.",
        "where": "School hallway.",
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
          "line": "Hello, Adam. I have a dog. Do you have a pet?",
          "line_uz": "Salom, Adam. Menda it bor. Sizda uy hayvoni bormi?",
          "mirror": "Hello, Adam. [Menda bor] a dog. [Sizda bormi?] a pet?",
          "target": [],
          "mastery_key": "U01_PLUS_L03_D01_0",
          "audio_id": "U01_PLUS_L03_D01_L0"
        },
        {
          "speaker": "Adam",
          "line": "Yes, I do. I have a cat.",
          "line_uz": "Ha, menda bor. Menda mushuk bor.",
          "mirror": "[Ha, menda bor]. [Menda bor] a cat.",
          "target": [],
          "mastery_key": "U01_PLUS_L03_D01_1",
          "audio_id": "U01_PLUS_L03_D01_L1"
        },
        {
          "speaker": "Nora",
          "line": "A cat? That is good. I love my dog.",
          "line_uz": "Mushukmi? Bu yaxshi. Men itimni yaxshi ko'raman.",
          "mirror": "A cat? That is good. I love my dog.",
          "target": [],
          "mastery_key": "U01_PLUS_L03_D01_2",
          "audio_id": "U01_PLUS_L03_D01_L2"
        },
        {
          "speaker": "Adam",
          "line": "Does Sara have a pet?",
          "line_uz": "Sarada uy hayvoni bormi?",
          "mirror": "[Sarada bormi?] a pet?",
          "target": [],
          "mastery_key": "U01_PLUS_L03_D01_3",
          "audio_id": "U01_PLUS_L03_D01_L3"
        },
        {
          "speaker": "Nora",
          "line": "No, she doesn't. She doesn't have a dog, and she doesn't have a cat.",
          "line_uz": "Yo'q, unda yo'q. Unda it ham yo'q, va unda mushuk ham yo'q.",
          "mirror": "No, [unda yo'q]. [Unda yo'q] a dog, and [unda yo'q] a cat.",
          "target": [],
          "mastery_key": "U01_PLUS_L03_D01_4",
          "audio_id": "U01_PLUS_L03_D01_L4"
        },
        {
          "speaker": "Adam",
          "line": "Look at Mr. Joseph. Does he have a pet?",
          "line_uz": "Janob Josephga qarang. Unda uy hayvoni bormi?",
          "mirror": "Look at Mr. Joseph. [Unda bormi?] a pet?",
          "target": [],
          "mastery_key": "U01_PLUS_L03_D01_5",
          "audio_id": "U01_PLUS_L03_D01_L5"
        },
        {
          "speaker": "Nora",
          "line": "Sorry, I don't know.",
          "line_uz": "Kechirasiz, men bilmayman.",
          "mirror": "Sorry, I don't know.",
          "target": [],
          "mastery_key": "U01_PLUS_L03_D01_6",
          "audio_id": "U01_PLUS_L03_D01_L6"
        },
        {
          "speaker": "Adam",
          "line": "Excuse me, Mr. Joseph\\! Do you have a dog?",
          "line_uz": "Kechirasiz, Janob Joseph\\! Sizda it bormi?",
          "mirror": "Excuse me, Mr. Joseph\\! [Sizda bormi?] a dog?",
          "target": [],
          "mastery_key": "U01_PLUS_L03_D01_7",
          "audio_id": "U01_PLUS_L03_D01_L7"
        },
        {
          "speaker": "Mr. Joseph",
          "line": "Yes, I do\\! I have a dog and a cat.",
          "line_uz": "Ha, menda bor\\! Menda it va mushuk bor.",
          "mirror": "[Ha, menda bor\\!] [Menda bor] a dog and a cat.",
          "target": [],
          "mastery_key": "U01_PLUS_L03_D01_8",
          "audio_id": "U01_PLUS_L03_D01_L8"
        }
      ]
    }
  },
  "lessons": {
    "U01_PLUS_L01": {
      "lesson_id": "U01_PLUS_L01",
      "title": "Possession with HAVE/HAS",
      "grammar_target": "Possession with HAVE/HAS",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U01_PLUS_L01_D01"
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
          "id": "V_U01_PLUS_L01_i_have",
          "headword": "I have",
          "chunk": "I have",
          "en": "I have",
          "uz": "Menda bor",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U01_PLUS_L01",
          "photo_desc": "A person proudly holding up a new book.",
          "mirror": "[Menda bor] → I have",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L01_D01",
            "line_index": 0,
            "speaker": "Adam",
            "bubble_text": "Good morning, Daniel. I have a book and a bag."
          },
          "trap_data": {
            "prompt_uz": "Menda kitob bor.",
            "options": [
              {
                "text": "I have a book",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "In me is a book",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I has a book",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I am have a book",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Extremely diagnostic. Corrects the fundamental structural mismatch between Uzbek locative possession and English active possession."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Menda bor?",
              "audio": "",
              "uz_mirror_answer": "[Menda bor] → I have",
              "hybrid_answer": "**I have**.",
              "en_canonical": "I have.",
              "syntax_scaffold": "[Menda bor] → I have"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Menda kitob bor.",
                  "options": [
                    {
                      "label": "I have a book",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "In me is a book",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I has a book",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I am have a book",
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
              "sentence": "I have.",
              "highlight_tokens": [
                "I have"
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
              "grammar_token": "I have",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Extremely diagnostic. Corrects the fundamental structural mismatch between Uzbek locative possession and English active possession.",
              "mini_rule": "I have"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "I have.",
                  "uz": "Menda bor",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L01_D01",
                  "source_line": 0,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Menda bor",
              "model_answer": "I have",
              "accepted_answers": [
                "I have",
                "I have.",
                "i have"
              ],
              "hints": [],
              "trap": {
                "trigger": "In me is a book",
                "message": "Diqqat! To'g'ri javob: 'I have'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L01_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Menda bor. Inglizcha yozing.",
              "focus_pattern": "I have",
              "accepted_patterns": [
                "I have",
                "i have"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'I have' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L01_he_has",
          "headword": "he has",
          "chunk": "he has",
          "en": "he has",
          "uz": "Unda bor (erkak kishida)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U01_PLUS_L01",
          "photo_desc": "A man holding out the keys to a new car.",
          "mirror": "[Unda bor] → he has",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L01_D01",
            "line_index": 2,
            "speaker": "Adam",
            "bubble_text": "Look at Mr. Joseph. He has a car."
          },
          "trap_data": {
            "prompt_uz": "Unda mashina bor.",
            "options": [
              {
                "text": "He has a car",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "He have a car",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "In him is a car",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "She has a car",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Tests both the SVO possession shift and the 3rd person irregular conjugation."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Unda bor (erkak kishida)?",
              "audio": "",
              "uz_mirror_answer": "[Unda bor] → he has",
              "hybrid_answer": "**he has**.",
              "en_canonical": "he has.",
              "syntax_scaffold": "[Unda bor] → he has"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Unda mashina bor.",
                  "options": [
                    {
                      "label": "He has a car",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "He have a car",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "In him is a car",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "She has a car",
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
              "sentence": "he has.",
              "highlight_tokens": [
                "he has"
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
              "grammar_token": "he has",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Tests both the SVO possession shift and the 3rd person irregular conjugation.",
              "mini_rule": "he has"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "he has.",
                  "uz": "Unda bor (erkak kishida)",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L01_D01",
                  "source_line": 2,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Unda bor (erkak kishida)",
              "model_answer": "he has",
              "accepted_answers": [
                "he has",
                "he has.",
                "he has"
              ],
              "hints": [],
              "trap": {
                "trigger": "He have a car",
                "message": "Diqqat! To'g'ri javob: 'he has'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L01_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Unda bor (erkak kishida). Inglizcha yozing.",
              "focus_pattern": "he has",
              "accepted_patterns": [
                "he has",
                "he has"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'he has' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L01_a_book",
          "headword": "a book",
          "chunk": "a book",
          "en": "a book",
          "uz": "kitob",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U01_PLUS_L01",
          "photo_desc": "A thick, open textbook resting on a wooden desk.",
          "mirror": "bir kitob",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L01_D01",
            "line_index": 0,
            "speaker": "Adam",
            "bubble_text": "Good morning, Daniel. I have a book and a bag."
          },
          "trap_data": {
            "prompt_uz": "Kitob.",
            "options": [
              {
                "text": "a book",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "book",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "the book",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "an book",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Consistent enforcement of Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: kitob?",
              "audio": "",
              "uz_mirror_answer": "bir kitob",
              "hybrid_answer": "**a book**.",
              "en_canonical": "a book.",
              "syntax_scaffold": "bir kitob"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Kitob.",
                  "options": [
                    {
                      "label": "a book",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "book",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the book",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "an book",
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
              "sentence": "a book.",
              "highlight_tokens": [
                "a book"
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
              "grammar_token": "a book",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Consistent enforcement of Pattern L3 (Article Omission).",
              "mini_rule": "a book"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a book.",
                  "uz": "kitob",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L01_D01",
                  "source_line": 0,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: kitob",
              "model_answer": "a book",
              "accepted_answers": [
                "a book",
                "a book.",
                "a book"
              ],
              "hints": [],
              "trap": {
                "trigger": "book",
                "message": "Diqqat! To'g'ri javob: 'a book'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L01_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: kitob. Inglizcha yozing.",
              "focus_pattern": "a book",
              "accepted_patterns": [
                "a book",
                "a book"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a book' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L01_a_bag",
          "headword": "a bag",
          "chunk": "a bag",
          "en": "a bag",
          "uz": "sumka",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U01_PLUS_L01",
          "photo_desc": "A sturdy school backpack hanging on the back of a chair.",
          "mirror": "bir sumka",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L01_D01",
            "line_index": 0,
            "speaker": "Adam",
            "bubble_text": "Good morning, Daniel. I have a book and a bag."
          },
          "trap_data": {
            "prompt_uz": "Sumka.",
            "options": [
              {
                "text": "a bag",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "bag",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "the bag",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "an bag",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: sumka?",
              "audio": "",
              "uz_mirror_answer": "bir sumka",
              "hybrid_answer": "**a bag**.",
              "en_canonical": "a bag.",
              "syntax_scaffold": "bir sumka"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Sumka.",
                  "options": [
                    {
                      "label": "a bag",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "bag",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the bag",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "an bag",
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
              "sentence": "a bag.",
              "highlight_tokens": [
                "a bag"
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
              "grammar_token": "a bag",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces Pattern L3 (Article Omission).",
              "mini_rule": "a bag"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a bag.",
                  "uz": "sumka",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L01_D01",
                  "source_line": 0,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: sumka",
              "model_answer": "a bag",
              "accepted_answers": [
                "a bag",
                "a bag.",
                "a bag"
              ],
              "hints": [],
              "trap": {
                "trigger": "bag",
                "message": "Diqqat! To'g'ri javob: 'a bag'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L01_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: sumka. Inglizcha yozing.",
              "focus_pattern": "a bag",
              "accepted_patterns": [
                "a bag",
                "a bag"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a bag' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L01_a_car",
          "headword": "a car",
          "chunk": "a car",
          "en": "a car",
          "uz": "mashina",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U01_PLUS_L01",
          "photo_desc": "A sleek, modern car parked on a quiet street.",
          "mirror": "bir mashina",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L01_D01",
            "line_index": 2,
            "speaker": "Adam",
            "bubble_text": "Look at Mr. Joseph. He has a car."
          },
          "trap_data": {
            "prompt_uz": "Mashina.",
            "options": [
              {
                "text": "a car",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "car",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "the car",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "an car",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: mashina?",
              "audio": "",
              "uz_mirror_answer": "bir mashina",
              "hybrid_answer": "**a car**.",
              "en_canonical": "a car.",
              "syntax_scaffold": "bir mashina"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Mashina.",
                  "options": [
                    {
                      "label": "a car",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "car",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the car",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "an car",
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
              "sentence": "a car.",
              "highlight_tokens": [
                "a car"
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
              "grammar_token": "a car",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces Pattern L3 (Article Omission).",
              "mini_rule": "a car"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a car.",
                  "uz": "mashina",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L01_D01",
                  "source_line": 2,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: mashina",
              "model_answer": "a car",
              "accepted_answers": [
                "a car",
                "a car.",
                "a car"
              ],
              "hints": [],
              "trap": {
                "trigger": "car",
                "message": "Diqqat! To'g'ri javob: 'a car'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L01_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: mashina. Inglizcha yozing.",
              "focus_pattern": "a car",
              "accepted_patterns": [
                "a car",
                "a car"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a car' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L01_a_house",
          "headword": "a house",
          "chunk": "a house",
          "en": "a house",
          "uz": "uy",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U01_PLUS_L01",
          "photo_desc": "A comfortable two-story home with a green front yard.",
          "mirror": "bir uy",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L01_D01",
            "line_index": 3,
            "speaker": "Daniel",
            "bubble_text": "Yes, he is a teacher. He has a house and a car."
          },
          "trap_data": {
            "prompt_uz": "Uy.",
            "options": [
              {
                "text": "a house",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "house",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "an house",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "the house",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: uy?",
              "audio": "",
              "uz_mirror_answer": "bir uy",
              "hybrid_answer": "**a house**.",
              "en_canonical": "a house.",
              "syntax_scaffold": "bir uy"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Uy.",
                  "options": [
                    {
                      "label": "a house",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "house",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "an house",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "the house",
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
              "sentence": "a house.",
              "highlight_tokens": [
                "a house"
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
              "grammar_token": "a house",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces Pattern L3 (Article Omission).",
              "mini_rule": "a house"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a house.",
                  "uz": "uy",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L01_D01",
                  "source_line": 3,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: uy",
              "model_answer": "a house",
              "accepted_answers": [
                "a house",
                "a house.",
                "a house"
              ],
              "hints": [],
              "trap": {
                "trigger": "house",
                "message": "Diqqat! To'g'ri javob: 'a house'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L01_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: uy. Inglizcha yozing.",
              "focus_pattern": "a house",
              "accepted_patterns": [
                "a house",
                "a house"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a house' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U01_PLUS_L02": {
      "lesson_id": "U01_PLUS_L02",
      "title": "Negative Possession",
      "grammar_target": "Negative Possession",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U01_PLUS_L02_D01"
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
          "id": "V_U01_PLUS_L02_i_don_t_have",
          "headword": "I don't have",
          "chunk": "I don't have",
          "en": "I don't have",
          "uz": "Menda yo'q",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U01_PLUS_L02",
          "photo_desc": "A person shrugging their shoulders with empty hands facing upwards.",
          "mirror": "[Menda yo'q] → I don't have",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L02_D01",
            "line_index": 0,
            "speaker": "Sara",
            "bubble_text": "Good morning, Daniel. Excuse me, I don't have a pen."
          },
          "trap_data": {
            "prompt_uz": "Menda kompyuter yo'q.",
            "options": [
              {
                "text": "I don't have a computer",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I no have a computer",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "In me no computer",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I am not have a computer",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the missing \"do\" auxiliary in negative formations (Pattern L4)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Menda yo'q?",
              "audio": "",
              "uz_mirror_answer": "[Menda yo'q] → I don't have",
              "hybrid_answer": "**I don't have**.",
              "en_canonical": "I don't have.",
              "syntax_scaffold": "[Menda yo'q] → I don't have"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Menda kompyuter yo'q.",
                  "options": [
                    {
                      "label": "I don't have a computer",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I no have a computer",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "In me no computer",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I am not have a computer",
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
              "sentence": "I don't have.",
              "highlight_tokens": [
                "I don't have"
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
              "grammar_token": "I don't have",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the missing \"do\" auxiliary in negative formations (Pattern L4).",
              "mini_rule": "I don't have"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "I don't have.",
                  "uz": "Menda yo'q",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L02_D01",
                  "source_line": 0,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Menda yo'q",
              "model_answer": "I don't have",
              "accepted_answers": [
                "I don't have",
                "I don't have.",
                "i don't have"
              ],
              "hints": [],
              "trap": {
                "trigger": "I no have a computer",
                "message": "Diqqat! To'g'ri javob: 'I don't have'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L02_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Menda yo'q. Inglizcha yozing.",
              "focus_pattern": "I don't have",
              "accepted_patterns": [
                "I don't have",
                "i don't have"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'I don't have' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L02_he_doesn_t_have",
          "headword": "he doesn't have",
          "chunk": "he doesn't have",
          "en": "he doesn't have",
          "uz": "Unda yo'q (erkak kishida)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U01_PLUS_L02",
          "photo_desc": "A man searching his empty pockets looking confused.",
          "mirror": "[Unda yo'q] → he doesn't have",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L02_D01",
            "line_index": 5,
            "speaker": "Daniel",
            "bubble_text": "But he doesn't have a book\\!"
          },
          "trap_data": {
            "prompt_uz": "Unda telefon yo'q.",
            "options": [
              {
                "text": "He doesn't have a phone",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "He doesn't has a phone",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "He don't have a phone",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "He no has a phone",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Core diagnostic for the Double-Conjugation L1 transfer error."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Unda yo'q (erkak kishida)?",
              "audio": "",
              "uz_mirror_answer": "[Unda yo'q] → he doesn't have",
              "hybrid_answer": "**he doesn't have**.",
              "en_canonical": "he doesn't have.",
              "syntax_scaffold": "[Unda yo'q] → he doesn't have"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Unda telefon yo'q.",
                  "options": [
                    {
                      "label": "He doesn't have a phone",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "He doesn't has a phone",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "He don't have a phone",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "He no has a phone",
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
              "sentence": "he doesn't have.",
              "highlight_tokens": [
                "he doesn't have"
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
              "grammar_token": "he doesn't have",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Core diagnostic for the Double-Conjugation L1 transfer error.",
              "mini_rule": "he doesn't have"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "he doesn't have.",
                  "uz": "Unda yo'q (erkak kishida)",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L02_D01",
                  "source_line": 5,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Unda yo'q (erkak kishida)",
              "model_answer": "he doesn't have",
              "accepted_answers": [
                "he doesn't have",
                "he doesn't have.",
                "he doesn't have"
              ],
              "hints": [],
              "trap": {
                "trigger": "He doesn't has a phone",
                "message": "Diqqat! To'g'ri javob: 'he doesn't have'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L02_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Unda yo'q (erkak kishida). Inglizcha yozing.",
              "focus_pattern": "he doesn't have",
              "accepted_patterns": [
                "he doesn't have",
                "he doesn't have"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'he doesn't have' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L02_a_pen",
          "headword": "a pen",
          "chunk": "a pen",
          "en": "a pen",
          "uz": "ruchka",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U01_PLUS_L02",
          "photo_desc": "A single blue ink pen resting on a notebook.",
          "mirror": "bir ruchka",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L02_D01",
            "line_index": 0,
            "speaker": "Sara",
            "bubble_text": "Good morning, Daniel. Excuse me, I don't have a pen."
          },
          "trap_data": {
            "prompt_uz": "Ruchka.",
            "options": [
              {
                "text": "a pen",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "pen",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "the pen",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "an pen",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: ruchka?",
              "audio": "",
              "uz_mirror_answer": "bir ruchka",
              "hybrid_answer": "**a pen**.",
              "en_canonical": "a pen.",
              "syntax_scaffold": "bir ruchka"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Ruchka.",
                  "options": [
                    {
                      "label": "a pen",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "pen",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the pen",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "an pen",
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
              "sentence": "a pen.",
              "highlight_tokens": [
                "a pen"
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
              "grammar_token": "a pen",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces Pattern L3 (Article Omission).",
              "mini_rule": "a pen"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a pen.",
                  "uz": "ruchka",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L02_D01",
                  "source_line": 0,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: ruchka",
              "model_answer": "a pen",
              "accepted_answers": [
                "a pen",
                "a pen.",
                "a pen"
              ],
              "hints": [],
              "trap": {
                "trigger": "pen",
                "message": "Diqqat! To'g'ri javob: 'a pen'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L02_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: ruchka. Inglizcha yozing.",
              "focus_pattern": "a pen",
              "accepted_patterns": [
                "a pen",
                "a pen"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a pen' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L02_a_phone",
          "headword": "a phone",
          "chunk": "a phone",
          "en": "a phone",
          "uz": "telefon",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U01_PLUS_L02",
          "photo_desc": "A modern smartphone with a dark screen.",
          "mirror": "bir telefon",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L02_D01",
            "line_index": 4,
            "speaker": "Sara",
            "bubble_text": "Yes. He has a bag and a phone."
          },
          "trap_data": {
            "prompt_uz": "Telefon.",
            "options": [
              {
                "text": "a phone",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "phone",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "the phone",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "an phone",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: telefon?",
              "audio": "",
              "uz_mirror_answer": "bir telefon",
              "hybrid_answer": "**a phone**.",
              "en_canonical": "a phone.",
              "syntax_scaffold": "bir telefon"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Telefon.",
                  "options": [
                    {
                      "label": "a phone",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "phone",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the phone",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "an phone",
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
              "sentence": "a phone.",
              "highlight_tokens": [
                "a phone"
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
              "grammar_token": "a phone",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces Pattern L3 (Article Omission).",
              "mini_rule": "a phone"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a phone.",
                  "uz": "telefon",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L02_D01",
                  "source_line": 4,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: telefon",
              "model_answer": "a phone",
              "accepted_answers": [
                "a phone",
                "a phone.",
                "a phone"
              ],
              "hints": [],
              "trap": {
                "trigger": "phone",
                "message": "Diqqat! To'g'ri javob: 'a phone'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L02_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: telefon. Inglizcha yozing.",
              "focus_pattern": "a phone",
              "accepted_patterns": [
                "a phone",
                "a phone"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a phone' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L02_a_computer",
          "headword": "a computer",
          "chunk": "a computer",
          "en": "a computer",
          "uz": "kompyuter",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U01_PLUS_L02",
          "photo_desc": "A laptop open on a clean desk.",
          "mirror": "bir kompyuter",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L02_D01",
            "line_index": 1,
            "speaker": "Daniel",
            "bubble_text": "Hello, Sara. Sorry\\! I don't have a pen. I have a computer."
          },
          "trap_data": {
            "prompt_uz": "Kompyuter.",
            "options": [
              {
                "text": "a computer",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "computer",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "the computer",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "a computers",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: kompyuter?",
              "audio": "",
              "uz_mirror_answer": "bir kompyuter",
              "hybrid_answer": "**a computer**.",
              "en_canonical": "a computer.",
              "syntax_scaffold": "bir kompyuter"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Kompyuter.",
                  "options": [
                    {
                      "label": "a computer",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "computer",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the computer",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "a computers",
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
              "sentence": "a computer.",
              "highlight_tokens": [
                "a computer"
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
              "grammar_token": "a computer",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces Pattern L3 (Article Omission).",
              "mini_rule": "a computer"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a computer.",
                  "uz": "kompyuter",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L02_D01",
                  "source_line": 1,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: kompyuter",
              "model_answer": "a computer",
              "accepted_answers": [
                "a computer",
                "a computer.",
                "a computer"
              ],
              "hints": [],
              "trap": {
                "trigger": "computer",
                "message": "Diqqat! To'g'ri javob: 'a computer'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L02_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: kompyuter. Inglizcha yozing.",
              "focus_pattern": "a computer",
              "accepted_patterns": [
                "a computer",
                "a computer"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a computer' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L02_a_dog",
          "headword": "a dog",
          "chunk": "a dog",
          "en": "a dog",
          "uz": "it (kuchuk)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U01_PLUS_L02",
          "photo_desc": "A friendly golden retriever sitting patiently.",
          "mirror": "bir it",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L02_D01",
            "line_index": 8,
            "speaker": "Sara",
            "bubble_text": "And I have a dog at home, but I don't have a cat!"
          },
          "trap_data": {
            "prompt_uz": "It.",
            "options": [
              {
                "text": "a dog",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "dog",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "the dog",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "an dog",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: it (kuchuk)?",
              "audio": "",
              "uz_mirror_answer": "bir it",
              "hybrid_answer": "**a dog**.",
              "en_canonical": "a dog.",
              "syntax_scaffold": "bir it"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "It.",
                  "options": [
                    {
                      "label": "a dog",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "dog",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the dog",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "an dog",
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
              "sentence": "a dog.",
              "highlight_tokens": [
                "a dog"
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
              "grammar_token": "a dog",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces Pattern L3 (Article Omission).",
              "mini_rule": "a dog"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a dog.",
                  "uz": "it (kuchuk)",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L02_D01",
                  "source_line": 8,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: it (kuchuk)",
              "model_answer": "a dog",
              "accepted_answers": [
                "a dog",
                "a dog.",
                "a dog"
              ],
              "hints": [],
              "trap": {
                "trigger": "dog",
                "message": "Diqqat! To'g'ri javob: 'a dog'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L02_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: it (kuchuk). Inglizcha yozing.",
              "focus_pattern": "a dog",
              "accepted_patterns": [
                "a dog",
                "a dog"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a dog' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U01_PLUS_L03": {
      "lesson_id": "U01_PLUS_L03",
      "title": "Questions with HAVE",
      "grammar_target": "Questions with HAVE",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U01_PLUS_L03_D01"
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
          "id": "V_U01_PLUS_L03_do_you_have",
          "headword": "Do you have",
          "chunk": "Do you have",
          "en": "Do you have",
          "uz": "Sizda bormi",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U01_PLUS_L03",
          "photo_desc": "A person looking inquiringly at someone while pointing to an empty hand.",
          "mirror": "[Sizda bormi?] → Do you have",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L03_D01",
            "line_index": 0,
            "speaker": "Nora",
            "bubble_text": "Hello, Adam. I have a dog. Do you have a pet?"
          },
          "trap_data": {
            "prompt_uz": "Sizda telefon bormi?",
            "options": [
              {
                "text": "Do you have a phone?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "You have a phone?",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "Are you have a phone?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Have you a phone?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Enforces the mandatory 'do' auxiliary for forming questions."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Sizda bormi?",
              "audio": "",
              "uz_mirror_answer": "[Sizda bormi?] → Do you have",
              "hybrid_answer": "**Do you have**.",
              "en_canonical": "Do you have.",
              "syntax_scaffold": "[Sizda bormi?] → Do you have"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Sizda telefon bormi?",
                  "options": [
                    {
                      "label": "Do you have a phone?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "You have a phone?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Are you have a phone?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Have you a phone?",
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
              "sentence": "Do you have.",
              "highlight_tokens": [
                "Do you have"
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
              "grammar_token": "Do you have",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Enforces the mandatory 'do' auxiliary for forming questions.",
              "mini_rule": "Do you have"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Do you have.",
                  "uz": "Sizda bormi",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L03_D01",
                  "source_line": 0,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Sizda bormi",
              "model_answer": "Do you have",
              "accepted_answers": [
                "Do you have",
                "Do you have.",
                "do you have"
              ],
              "hints": [],
              "trap": {
                "trigger": "You have a phone?",
                "message": "Diqqat! To'g'ri javob: 'Do you have'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L03_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Sizda bormi. Inglizcha yozing.",
              "focus_pattern": "Do you have",
              "accepted_patterns": [
                "Do you have",
                "do you have"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'Do you have' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L03_does_she_have",
          "headword": "Does she have",
          "chunk": "Does she have",
          "en": "Does she have",
          "uz": "Unda bormi (ayol kishida)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U01_PLUS_L03",
          "photo_desc": "A person pointing to a woman nearby, asking a question.",
          "mirror": "[Unda bormi?] → Does she have",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L03_D01",
            "line_index": 0,
            "speaker": "Nora",
            "bubble_text": "Hello, Adam. I have a dog. Do you have a pet?"
          },
          "trap_data": {
            "prompt_uz": "Unda kompyuter bormi?",
            "options": [
              {
                "text": "Does she have a computer?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "Does she has a computer?",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "Do she have a computer?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "She has a computer?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Secondary diagnostic for the Double-Conjugation error in the interrogative form."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Unda bormi (ayol kishida)?",
              "audio": "",
              "uz_mirror_answer": "[Unda bormi?] → Does she have",
              "hybrid_answer": "**Does she have**.",
              "en_canonical": "Does she have.",
              "syntax_scaffold": "[Unda bormi?] → Does she have"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Unda kompyuter bormi?",
                  "options": [
                    {
                      "label": "Does she have a computer?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "Does she has a computer?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Do she have a computer?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "She has a computer?",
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
              "sentence": "Does she have.",
              "highlight_tokens": [
                "Does she have"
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
              "grammar_token": "Does she have",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Secondary diagnostic for the Double-Conjugation error in the interrogative form.",
              "mini_rule": "Does she have"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Does she have.",
                  "uz": "Unda bormi (ayol kishida)",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L03_D01",
                  "source_line": 0,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Unda bormi (ayol kishida)",
              "model_answer": "Does she have",
              "accepted_answers": [
                "Does she have",
                "Does she have.",
                "does she have"
              ],
              "hints": [],
              "trap": {
                "trigger": "Does she has a computer?",
                "message": "Diqqat! To'g'ri javob: 'Does she have'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L03_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Unda bormi (ayol kishida). Inglizcha yozing.",
              "focus_pattern": "Does she have",
              "accepted_patterns": [
                "Does she have",
                "does she have"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'Does she have' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L03_yes_i_do",
          "headword": "Yes, I do",
          "chunk": "Yes, I do",
          "en": "Yes, I do",
          "uz": "Ha, menda bor",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U01_PLUS_L03",
          "photo_desc": "A person nodding enthusiastically with a smile.",
          "mirror": "[Ha, menda bor] → Yes, I do",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L03_D01",
            "line_index": 1,
            "speaker": "Adam",
            "bubble_text": "Yes, I do. I have a cat."
          },
          "trap_data": {
            "prompt_uz": "Ha, menda bor. (Qisqa javob)",
            "options": [
              {
                "text": "Yes, I do",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "Yes, I have",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "Yes, I am",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Yes, in me",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the specific English mechanism of short answers utilizing auxiliaries instead of repeating the main verb."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Ha, menda bor?",
              "audio": "",
              "uz_mirror_answer": "[Ha, menda bor] → Yes, I do",
              "hybrid_answer": "**Yes, I do**.",
              "en_canonical": "Yes, I do.",
              "syntax_scaffold": "[Ha, menda bor] → Yes, I do"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Ha, menda bor. (Qisqa javob)",
                  "options": [
                    {
                      "label": "Yes, I do",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "Yes, I have",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Yes, I am",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Yes, in me",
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
              "explanation_uz": "Targets the specific English mechanism of short answers utilizing auxiliaries instead of repeating the main verb.",
              "mini_rule": "Yes, I do"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Yes, I do.",
                  "uz": "Ha, menda bor",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L03_D01",
                  "source_line": 1,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Ha, menda bor",
              "model_answer": "Yes, I do",
              "accepted_answers": [
                "Yes, I do",
                "Yes, I do.",
                "yes, i do"
              ],
              "hints": [],
              "trap": {
                "trigger": "Yes, I have",
                "message": "Diqqat! To'g'ri javob: 'Yes, I do'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L03_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Ha, menda bor. Inglizcha yozing.",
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
          "id": "V_U01_PLUS_L03_no_i_don_t",
          "headword": "No, I don't",
          "chunk": "No, I don't",
          "en": "No, I don't",
          "uz": "Yo'q, menda yo'q",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U01_PLUS_L03",
          "photo_desc": "A person shaking their head to indicate \"no.\"",
          "mirror": "[Yo'q, menda yo'q] → No, I don't",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L03_D01",
            "line_index": 6,
            "speaker": "Nora",
            "bubble_text": "Sorry, I don't know."
          },
          "trap_data": {
            "prompt_uz": "Yo'q, menda yo'q. (Qisqa javob)",
            "options": [
              {
                "text": "No, I don't",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "No, I don't have",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "No, I not",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "No, I haven't",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Standardizes the negative short answer format."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Yo'q, menda yo'q?",
              "audio": "",
              "uz_mirror_answer": "[Yo'q, menda yo'q] → No, I don't",
              "hybrid_answer": "**No, I don't**.",
              "en_canonical": "No, I don't.",
              "syntax_scaffold": "[Yo'q, menda yo'q] → No, I don't"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Yo'q, menda yo'q. (Qisqa javob)",
                  "options": [
                    {
                      "label": "No, I don't",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "No, I don't have",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "No, I not",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "No, I haven't",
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
              "explanation_uz": "Standardizes the negative short answer format.",
              "mini_rule": "No, I don't"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "No, I don't.",
                  "uz": "Yo'q, menda yo'q",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L03_D01",
                  "source_line": 6,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Yo'q, menda yo'q",
              "model_answer": "No, I don't",
              "accepted_answers": [
                "No, I don't",
                "No, I don't.",
                "no, i don't"
              ],
              "hints": [],
              "trap": {
                "trigger": "No, I don't have",
                "message": "Diqqat! To'g'ri javob: 'No, I don't'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L03_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Yo'q, menda yo'q. Inglizcha yozing.",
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
        },
        {
          "id": "V_U01_PLUS_L03_a_cat",
          "headword": "a cat",
          "chunk": "a cat",
          "en": "a cat",
          "uz": "mushuk",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U01_PLUS_L03",
          "photo_desc": "A small, fluffy cat resting on a windowsill.",
          "mirror": "bir mushuk",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L03_D01",
            "line_index": 1,
            "speaker": "Adam",
            "bubble_text": "Yes, I do. I have a cat."
          },
          "trap_data": {
            "prompt_uz": "Mushuk.",
            "options": [
              {
                "text": "a cat",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "cat",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "the cat",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "an cat",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: mushuk?",
              "audio": "",
              "uz_mirror_answer": "bir mushuk",
              "hybrid_answer": "**a cat**.",
              "en_canonical": "a cat.",
              "syntax_scaffold": "bir mushuk"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Mushuk.",
                  "options": [
                    {
                      "label": "a cat",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "cat",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the cat",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "an cat",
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
              "sentence": "a cat.",
              "highlight_tokens": [
                "a cat"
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
              "grammar_token": "a cat",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces Pattern L3 (Article Omission).",
              "mini_rule": "a cat"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a cat.",
                  "uz": "mushuk",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L03_D01",
                  "source_line": 1,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: mushuk",
              "model_answer": "a cat",
              "accepted_answers": [
                "a cat",
                "a cat.",
                "a cat"
              ],
              "hints": [],
              "trap": {
                "trigger": "cat",
                "message": "Diqqat! To'g'ri javob: 'a cat'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L03_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: mushuk. Inglizcha yozing.",
              "focus_pattern": "a cat",
              "accepted_patterns": [
                "a cat",
                "a cat"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a cat' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_PLUS_L03_a_pet",
          "headword": "a pet",
          "chunk": "a pet",
          "en": "a pet",
          "uz": "uy hayvoni",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U01_PLUS_L03",
          "photo_desc": "A dog and a cat sitting together peacefully.",
          "mirror": "bir uy hayvoni",
          "dialogue_ref": {
            "dialogue_id": "U01_PLUS_L03_D01",
            "line_index": 0,
            "speaker": "Nora",
            "bubble_text": "Hello, Adam. I have a dog. Do you have a pet?"
          },
          "trap_data": {
            "prompt_uz": "Uy hayvoni.",
            "options": [
              {
                "text": "a pet",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "pet",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "an pet",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "the pet",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces Pattern L3 (Article Omission)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: uy hayvoni?",
              "audio": "",
              "uz_mirror_answer": "bir uy hayvoni",
              "hybrid_answer": "**a pet**.",
              "en_canonical": "a pet.",
              "syntax_scaffold": "bir uy hayvoni"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Uy hayvoni.",
                  "options": [
                    {
                      "label": "a pet",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "pet",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "an pet",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "the pet",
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
              "sentence": "a pet.",
              "highlight_tokens": [
                "a pet"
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
              "grammar_token": "a pet",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces Pattern L3 (Article Omission).",
              "mini_rule": "a pet"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a pet.",
                  "uz": "uy hayvoni",
                  "is_anchor": true,
                  "source_dialogue": "U01_PLUS_L03_D01",
                  "source_line": 0,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: uy hayvoni",
              "model_answer": "a pet",
              "accepted_answers": [
                "a pet",
                "a pet.",
                "a pet"
              ],
              "hints": [],
              "trap": {
                "trigger": "pet",
                "message": "Diqqat! To'g'ri javob: 'a pet'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_PLUS_L03_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: uy hayvoni. Inglizcha yozing.",
              "focus_pattern": "a pet",
              "accepted_patterns": [
                "a pet",
                "a pet"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a pet' iborasidan foydalaning."
            }
          ]
        }
      ]
    }
  }
};
