window.VOCAB_CARDS_U09 = {
  "unit_id": "U09",
  "unit_title": "Clothing & Possession",
  "scalability_level": 4,
  "grammar_focus": "Possessive determiners & pronouns",
  "recycling": {
    "mandatory": {},
    "ratio_target": {
      "min": 0.2,
      "max": 0.4
    }
  },
  "mission": {
    "mission_id": "U09_M01",
    "flow_model": "sandwich",
    "target_vocab": [
      "This is my shirt",
      "These are his shoes",
      "your jacket",
      "her scarf",
      "our socks",
      "their pants",
      "The boots are leather",
      "My shirt is cotton",
      "The jumper is wool",
      "This is mine",
      "These are yours",
      "That is hers",
      "Whose scarf is this?",
      "It is mine",
      "Is this yours?",
      "It is hers",
      "These are ours",
      "Those are theirs"
    ],
    "stages": [
      {
        "stage": 1,
        "form": "affirmative",
        "target_vocab": [
          "This is my shirt",
          "These are his shoes",
          "your jacket",
          "her scarf",
          "our socks",
          "their pants",
          "The boots are leather"
        ],
        "dialogue_id": "U09_L01_D01",
        "pressure_id": "U09_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 2,
        "form": "negative",
        "target_vocab": [
          "The boots are leather",
          "My shirt is cotton",
          "The jumper is wool",
          "This is mine",
          "These are yours",
          "That is hers",
          "Whose scarf is this?"
        ],
        "dialogue_id": "U09_L01_D01",
        "pressure_id": "U09_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 3,
        "form": "interrogative",
        "target_vocab": [
          "Whose scarf is this?",
          "It is mine",
          "Is this yours?",
          "It is hers",
          "These are ours",
          "Those are theirs"
        ],
        "dialogue_id": "U09_L01_D01",
        "pressure_id": "U09_L01_D01_1",
        "mirror_mode": true
      }
    ],
    "mastery_dialogue_id": "U09_L01_D01_1"
  },
  "contrastive_turns": [
    {
      "stage": 1,
      "focus": "Singular vs Plural Demonstratives with Possession",
      "dialogue_id": "U09_L01_D01",
      "speaker_a": {
        "text": "Is \\<blue\\>this\\</blue\\> your jacket?",
        "speaker": "Nora"
      },
      "speaker_b": {
        "text": "Are \\<red\\>these\\</red\\> your shoes?",
        "speaker": "Nora"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "Possessive Determiner vs Standalone Possessive Pronoun",
      "dialogue_id": "U09_L02_D01",
      "speaker_a": {
        "text": "Is this shirt \\<blue\\>your shirt\\</blue\\>? (Implicit comparison to L01)",
        "speaker": "Daniel"
      },
      "speaker_b": {
        "text": "Is this shirt \\<red\\>yours\\</red\\>?",
        "speaker": "Daniel"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "Question Type (Whose vs. Yes/No)",
      "dialogue_id": "U09_L03_D01",
      "speaker_a": {
        "text": "\\<blue\\>Whose\\</blue\\> scarf is this?",
        "speaker": "Adam"
      },
      "speaker_b": {
        "text": "Is this jacket \\<red\\>yours\\</red\\>?",
        "speaker": "Adam"
      },
      "highlights": []
    }
  ],
  "dialogues": {
    "U09_L01_D01": {
      "id": "U09_L01_D01",
      "title": "Basic Clothing & Possessive Determiners",
      "setting": "School locker room/classroom.",
      "characters": [
        "Adam",
        "Nora"
      ],
      "wsww": {
        "who": "Adam and Nora",
        "situation": "Searching for misplaced clothes after a physical education class.",
        "where": "School locker room/classroom.",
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
          "line": "Excuse me, Nora. I can't find my shoes\\!",
          "line_uz": "Kechirasiz, Nora. Men poyabzallarimni topa olmayapman\\!",
          "mirror": "Excuse me, Nora. [Poyabzallarimni topa olmayapman]!",
          "target": [],
          "mastery_key": "U09_L01_D01_0",
          "audio_id": "U09_L01_D01_L0"
        },
        {
          "speaker": "Nora",
          "line": "Look, Adam. Are these your shoes under the chair?",
          "line_uz": "Qarang, Adam. Bular stul tagidagi sizning poyabzallaringizmi?",
          "mirror": "Look, Adam. [Bular stul tagidagi sizning poyabzallaringizmi?]",
          "target": [],
          "mastery_key": "U09_L01_D01_1",
          "audio_id": "U09_L01_D01_L1"
        },
        {
          "speaker": "Adam",
          "line": "No, they are not. These are his shoes. Daniel is looking for them.",
          "line_uz": "Yo'q, unday emas. Bular uning poyabzallari. Daniel ularni qidiryapti.",
          "mirror": "No, they are not. [Bular uning poyabzallari]. Daniel is looking for them.",
          "target": [],
          "mastery_key": "U09_L01_D01_2",
          "audio_id": "U09_L01_D01_L2"
        },
        {
          "speaker": "Nora",
          "line": "Oh, okay. Is this your jacket on the desk?",
          "line_uz": "Oh, tushunarli. Stol ustidagi bu sizning kurtkangizmi?",
          "mirror": "Oh, okay. [Stol ustidagi bu sizning kurtkangizmi?]",
          "target": [],
          "mastery_key": "U09_L01_D01_3",
          "audio_id": "U09_L01_D01_L3"
        },
        {
          "speaker": "Adam",
          "line": "Yes, this is my jacket\\! Thank you. I have it now.",
          "line_uz": "Ha, bu mening kurtkam\\! Rahmat. Hozir u menda.",
          "mirror": "Yes, [bu mening kurtkam]! Thank you. [U menda] now.",
          "target": [],
          "mastery_key": "U09_L01_D01_4",
          "audio_id": "U09_L01_D01_L4"
        },
        {
          "speaker": "Nora",
          "line": "That is her scarf on the floor. Is it Sara's?",
          "line_uz": "Poldagi anavi uning sharfi. U Saranikimi?",
          "mirror": "That is [uning sharfi] on the floor. [U Saranikimi?]",
          "target": [],
          "mastery_key": "U09_L01_D01_5",
          "audio_id": "U09_L01_D01_L5"
        },
        {
          "speaker": "Adam",
          "line": "Yes, it is. And look, there are our socks in the bag.",
          "line_uz": "Ha, shunday. Va qarang, sumkada bizning paypoqlarimiz bor.",
          "mirror": "Yes, it is. And look, [sumkada bizning paypoqlarimiz bor].",
          "target": [],
          "mastery_key": "U09_L01_D01_6",
          "audio_id": "U09_L01_D01_L6"
        },
        {
          "speaker": "Nora",
          "line": "Excellent. Now we can go home.",
          "line_uz": "Ajoyib. Endi biz uyga ketishimiz mumkin.",
          "mirror": "Excellent. Now we can go home.",
          "target": [],
          "mastery_key": "U09_L01_D01_7",
          "audio_id": "U09_L01_D01_L7"
        },
        {
          "speaker": "Adam",
          "line": "Wait, these are their pants. Daniel and Sara forgot them here.",
          "line_uz": "Kuting, bular ularning shimlari. Daniel va Sara ularni bu yerda unutib ketishdi.",
          "mirror": "Wait, these are [ularning shimlari]. Daniel and Sara forgot them here.",
          "target": ["their pants"],
          "mastery_key": "U09_L01_D01_8",
          "audio_id": "U09_L01_D01_L8"
        }
      ]
    },
    "U09_L02_D01": {
      "id": "U09_L02_D01",
      "title": "Materials & Possessive Pronouns",
      "setting": "School cafeteria.",
      "characters": [
        "Daniel",
        "Sara"
      ],
      "wsww": {
        "who": "Daniel and Sara",
        "situation": "Discussing new clothes and materials after shopping.",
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
          "speaker": "Daniel",
          "line": "Hello, Sara. I bought new boots yesterday. Look\\!",
          "line_uz": "Salom, Sara. Men kecha yangi etiklar sotib oldim. Qarang\\!",
          "mirror": "Hello, Sara. I [sotib oldim] new boots yesterday. Look!",
          "target": [],
          "mastery_key": "U09_L02_D01_0",
          "audio_id": "U09_L02_D01_L0"
        },
        {
          "speaker": "Sara",
          "line": "They are beautiful, Daniel. The boots are leather\\!",
          "line_uz": "Ular go'zal, Daniel. Etiklar charmdan\\!",
          "mirror": "They are beautiful, Daniel. [Etiklar charmdan]!",
          "target": [],
          "mastery_key": "U09_L02_D01_1",
          "audio_id": "U09_L02_D01_L1"
        },
        {
          "speaker": "Daniel",
          "line": "Yes, they are. They are very comfortable. Is this shirt yours?",
          "line_uz": "Ha, shunday. Ular juda qulay. Bu ko'ylak siznikimi?",
          "mirror": "Yes, they are. They are very comfortable. [Bu ko'ylak siznikimi?]",
          "target": [],
          "mastery_key": "U09_L02_D01_2",
          "audio_id": "U09_L02_D01_L2"
        },
        {
          "speaker": "Sara",
          "line": "No, it is not mine. My shirt is cotton.",
          "line_uz": "Yo'q, u meniki emas. Mening ko'ylagim paxtadan.",
          "mirror": "No, it is [meniki emas]. [Mening ko'ylagim paxtadan].",
          "target": [],
          "mastery_key": "U09_L02_D01_3",
          "audio_id": "U09_L02_D01_L3"
        },
        {
          "speaker": "Daniel",
          "line": "Oh, I see. I have a new jumper too. The jumper is wool.",
          "line_uz": "Oh, tushunaman. Menda ham yangi jemper bor. Jemper jundan.",
          "mirror": "Oh, I see. [Menda ham yangi jemper bor]. [Jemper jundan].",
          "target": [],
          "mastery_key": "U09_L02_D01_4",
          "audio_id": "U09_L02_D01_L4"
        },
        {
          "speaker": "Sara",
          "line": "It looks warm. I love wool in the winter.",
          "line_uz": "U issiq ko'rinadi. Men qishda junni yaxshi ko'raman.",
          "mirror": "It looks warm. I [yaxshi ko'raman] wool in the winter.",
          "target": [],
          "mastery_key": "U09_L02_D01_5",
          "audio_id": "U09_L02_D01_L5"
        },
        {
          "speaker": "Daniel",
          "line": "Wait, whose jacket is this? Is it hers?",
          "line_uz": "Shoshmang, bu kimning kurtkasi? U uniki (ayol)mi?",
          "mirror": "Wait, [bu kimning kurtkasi?] [U unikimi?]",
          "target": [],
          "mastery_key": "U09_L02_D01_6",
          "audio_id": "U09_L02_D01_L6"
        },
        {
          "speaker": "Sara",
          "line": "Yes, it is Nora's jacket. It is hers.",
          "line_uz": "Ha, bu Noraning kurtkasi. U uniki.",
          "mirror": "Yes, [bu Noraning kurtkasi]. [U uniki].",
          "target": [],
          "mastery_key": "U09_L02_D01_7",
          "audio_id": "U09_L02_D01_L7"
        }
      ]
    },
    "U09_L03_D01": {
      "id": "U09_L03_D01",
      "title": "Ownership Questions",
      "setting": "School cafeteria.",
      "characters": [
        "Adam",
        "Sara",
        "and Daniel"
      ],
      "wsww": {
        "who": "Adam, Sara, and Daniel",
        "situation": "Figuring out whose items are whose in the cafeteria after a trip.",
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
          "line": "Hello, Sara. Whose scarf is this on the table?",
          "line_uz": "Salom, Sara. Stol ustidagi bu kimning sharfi?",
          "mirror": "Hello, Sara. [Stol ustidagi bu kimning sharfi?]",
          "target": [],
          "mastery_key": "U09_L03_D01_0",
          "audio_id": "U09_L03_D01_L0"
        },
        {
          "speaker": "Sara",
          "line": "Oh, it is mine\\! Thank you, Adam.",
          "line_uz": "Oh, u meniki\\! Rahmat, Adam.",
          "mirror": "Oh, [u meniki]! Thank you, Adam.",
          "target": [],
          "mastery_key": "U09_L03_D01_1",
          "audio_id": "U09_L03_D01_L1"
        },
        {
          "speaker": "Adam",
          "line": "Is this leather jacket yours too?",
          "line_uz": "Bu charm kurtka ham siznikimi?",
          "mirror": "[Bu charm kurtka ham siznikimi?]",
          "target": [],
          "mastery_key": "U09_L03_D01_2",
          "audio_id": "U09_L03_D01_L2"
        },
        {
          "speaker": "Sara",
          "line": "No, it is not mine. It is hers. Nora left it here.",
          "line_uz": "Yo'q, u meniki emas. U uniki. Nora uni shu yerda qoldirdi.",
          "mirror": "No, it is [meniki emas]. [U uniki]. Nora left it here.",
          "target": [],
          "mastery_key": "U09_L03_D01_3",
          "audio_id": "U09_L03_D01_L3"
        },
        {
          "speaker": "Daniel",
          "line": "Adam, are these sunglasses ours? I have two pairs.",
          "line_uz": "Adam, bu quyosh ko'zoynaklari biznikimi? Menda ikki juft bor.",
          "mirror": "Adam, [bu quyosh ko'zoynaklari biznikimi?] [Menda ikki juft bor].",
          "target": [],
          "mastery_key": "U09_L03_D01_4",
          "audio_id": "U09_L03_D01_L4"
        },
        {
          "speaker": "Adam",
          "line": "Yes, these are ours. But look at those hats.",
          "line_uz": "Ha, bular bizniki. Lekin anavi shlyapalarga qarang.",
          "mirror": "Yes, [bular bizniki]. But look at those hats.",
          "target": [],
          "mastery_key": "U09_L03_D01_5",
          "audio_id": "U09_L03_D01_L5"
        },
        {
          "speaker": "Sara",
          "line": "Are they his? They look like Daniel's hats.",
          "line_uz": "Ular uniki (o'g'il bola)mi? Ular Danielning shlyapalariga o'xshaydi.",
          "mirror": "[Ular unikimi?] They look like Daniel's hats.",
          "target": [],
          "mastery_key": "U09_L03_D01_6",
          "audio_id": "U09_L03_D01_L6"
        },
        {
          "speaker": "Daniel",
          "line": "No, they are not his. Those are theirs. Adam's friends brought them.",
          "line_uz": "Yo'q, ular uniki emas. Anavilar ularniki. Ularni Adamning do'stlari olib kelishdi.",
          "mirror": "No, they are [uniki emas]. [Anavilar ularniki]. Adam's friends brought them.",
          "target": [],
          "mastery_key": "U09_L03_D01_7",
          "audio_id": "U09_L03_D01_L7"
        }
      ]
    }
  },
  "lessons": {
    "U09_L01": {
      "lesson_id": "U09_L01",
      "title": "Basic Clothing & Possessive Determiners",
      "grammar_target": "Basic Clothing & Possessive Determiners",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U09_L01_D01"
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
          "id": "V_U09_L01_this_is_my_shirt",
          "headword": "This is my shirt",
          "chunk": "This is my shirt",
          "en": "This is my shirt",
          "uz": "Bu mening ko'ylagim",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U09_L01",
          "photo_desc": "A person pointing to the shirt they are wearing.",
          "mirror": "Bu mening ko'ylagim",
          "dialogue_ref": {
            "dialogue_id": "U09_L01_D01",
            "line_index": 3,
            "speaker": "Nora",
            "bubble_text": "Oh, okay. Is this your jacket on the desk?"
          },
          "trap_data": {
            "prompt_uz": "Bu mening ko'ylagim.",
            "options": [
              {
                "text": "This is my shirt",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "This my shirt",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L1"
              },
              {
                "text": "This is mine shirt",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "This are my shirt",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Directly targets Pattern L1 (no copula) where Uzbek speakers omit \"is\"."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Bu mening ko'ylagim?",
              "audio": "",
              "uz_mirror_answer": "Bu mening ko'ylagim",
              "hybrid_answer": "**This is my shirt**.",
              "en_canonical": "This is my shirt.",
              "syntax_scaffold": "Bu mening ko'ylagim"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bu mening ko'ylagim.",
                  "options": [
                    {
                      "label": "This is my shirt",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "This my shirt",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "This is mine shirt",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "This are my shirt",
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
              "sentence": "This is my shirt.",
              "highlight_tokens": [
                "This is my shirt"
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
              "grammar_token": "This is my shirt",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Directly targets Pattern L1 (no copula) where Uzbek speakers omit \"is\".",
              "mini_rule": "This is my shirt"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "This is my shirt.",
                  "uz": "Bu mening ko'ylagim",
                  "is_anchor": true,
                  "source_dialogue": "U09_L01_D01",
                  "source_line": 3,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Bu mening ko'ylagim",
              "model_answer": "This is my shirt",
              "accepted_answers": [
                "This is my shirt",
                "This is my shirt.",
                "this is my shirt"
              ],
              "hints": [],
              "trap": {
                "trigger": "This my shirt",
                "message": "Diqqat! To'g'ri javob: 'This is my shirt'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L01_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Bu mening ko'ylagim. Inglizcha yozing.",
              "focus_pattern": "This is my shirt",
              "accepted_patterns": [
                "This is my shirt",
                "this is my shirt"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'This is my shirt' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L01_these_are_his_shoes",
          "headword": "These are his shoes",
          "chunk": "These are his shoes",
          "en": "These are his shoes",
          "uz": "Bular uning poyabzallari",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U09_L01",
          "photo_desc": "A pair of men's shoes on the floor.",
          "mirror": "Bular uning poyabzallari",
          "dialogue_ref": {
            "dialogue_id": "U09_L01_D01",
            "line_index": 2,
            "speaker": "Adam",
            "bubble_text": "No, they are not. These are his shoes. Daniel is looking for them."
          },
          "trap_data": {
            "prompt_uz": "Bular uning poyabzallari.",
            "options": [
              {
                "text": "These are his shoes",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "These his shoes",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L1"
              },
              {
                "text": "This is his shoes",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "These are he shoes",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the missing copula in a plural demonstrative structure."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Bular uning poyabzallari?",
              "audio": "",
              "uz_mirror_answer": "Bular uning poyabzallari",
              "hybrid_answer": "**These are his shoes**.",
              "en_canonical": "These are his shoes.",
              "syntax_scaffold": "Bular uning poyabzallari"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bular uning poyabzallari.",
                  "options": [
                    {
                      "label": "These are his shoes",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "These his shoes",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "This is his shoes",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "These are he shoes",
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
              "sentence": "These are his shoes.",
              "highlight_tokens": [
                "These are his shoes"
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
              "grammar_token": "These are his shoes",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the missing copula in a plural demonstrative structure.",
              "mini_rule": "These are his shoes"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "These are his shoes.",
                  "uz": "Bular uning poyabzallari",
                  "is_anchor": true,
                  "source_dialogue": "U09_L01_D01",
                  "source_line": 2,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Bular uning poyabzallari",
              "model_answer": "These are his shoes",
              "accepted_answers": [
                "These are his shoes",
                "These are his shoes.",
                "these are his shoes"
              ],
              "hints": [],
              "trap": {
                "trigger": "These his shoes",
                "message": "Diqqat! To'g'ri javob: 'These are his shoes'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L01_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Bular uning poyabzallari. Inglizcha yozing.",
              "focus_pattern": "These are his shoes",
              "accepted_patterns": [
                "These are his shoes",
                "these are his shoes"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'These are his shoes' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L01_your_jacket",
          "headword": "your jacket",
          "chunk": "your jacket",
          "en": "your jacket",
          "uz": "sizning kurtkangiz",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U09_L01",
          "photo_desc": "A person holding up a warm jacket.",
          "mirror": "sizning kurtka",
          "dialogue_ref": {
            "dialogue_id": "U09_L01_D01",
            "line_index": 3,
            "speaker": "Nora",
            "bubble_text": "Oh, okay. Is this your jacket on the desk?"
          },
          "trap_data": {
            "prompt_uz": "Bu sizning kurtkangiz.",
            "options": [
              {
                "text": "This is your jacket",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "This is you jacket",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "Your jacket is",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "This is yours jacket",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Tests the correct application of the possessive determiner \"your\"."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: sizning kurtkangiz?",
              "audio": "",
              "uz_mirror_answer": "sizning kurtka",
              "hybrid_answer": "**your jacket**.",
              "en_canonical": "your jacket.",
              "syntax_scaffold": "sizning kurtka"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bu sizning kurtkangiz.",
                  "options": [
                    {
                      "label": "This is your jacket",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "This is you jacket",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Your jacket is",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "This is yours jacket",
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
              "sentence": "your jacket.",
              "highlight_tokens": [
                "your jacket"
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
              "grammar_token": "your jacket",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Tests the correct application of the possessive determiner \"your\".",
              "mini_rule": "your jacket"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "your jacket.",
                  "uz": "sizning kurtkangiz",
                  "is_anchor": true,
                  "source_dialogue": "U09_L01_D01",
                  "source_line": 3,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: sizning kurtkangiz",
              "model_answer": "your jacket",
              "accepted_answers": [
                "your jacket",
                "your jacket.",
                "your jacket"
              ],
              "hints": [],
              "trap": {
                "trigger": "This is you jacket",
                "message": "Diqqat! To'g'ri javob: 'your jacket'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L01_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: sizning kurtkangiz. Inglizcha yozing.",
              "focus_pattern": "your jacket",
              "accepted_patterns": [
                "your jacket",
                "your jacket"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'your jacket' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L01_her_scarf",
          "headword": "her scarf",
          "chunk": "her scarf",
          "en": "her scarf",
          "uz": "uning sharfi",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U09_L01",
          "photo_desc": "A woman wearing a colorful scarf around her neck.",
          "mirror": "uning sharf",
          "dialogue_ref": {
            "dialogue_id": "U09_L01_D01",
            "line_index": 5,
            "speaker": "Nora",
            "bubble_text": "That is her scarf on the floor. Is it Sara's?"
          },
          "trap_data": {
            "prompt_uz": "Bu uning sharfi.",
            "options": [
              {
                "text": "This is her scarf",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "This is she scarf",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "Her scarf is",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "This is hers scarf",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Enforces the use of \"her\" as a determiner before a noun."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: uning sharfi?",
              "audio": "",
              "uz_mirror_answer": "uning sharf",
              "hybrid_answer": "**her scarf**.",
              "en_canonical": "her scarf.",
              "syntax_scaffold": "uning sharf"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bu uning sharfi.",
                  "options": [
                    {
                      "label": "This is her scarf",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "This is she scarf",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Her scarf is",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "This is hers scarf",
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
              "sentence": "her scarf.",
              "highlight_tokens": [
                "her scarf"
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
              "grammar_token": "her scarf",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Enforces the use of \"her\" as a determiner before a noun.",
              "mini_rule": "her scarf"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "her scarf.",
                  "uz": "uning sharfi",
                  "is_anchor": true,
                  "source_dialogue": "U09_L01_D01",
                  "source_line": 5,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: uning sharfi",
              "model_answer": "her scarf",
              "accepted_answers": [
                "her scarf",
                "her scarf.",
                "her scarf"
              ],
              "hints": [],
              "trap": {
                "trigger": "This is she scarf",
                "message": "Diqqat! To'g'ri javob: 'her scarf'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L01_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: uning sharfi. Inglizcha yozing.",
              "focus_pattern": "her scarf",
              "accepted_patterns": [
                "her scarf",
                "her scarf"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'her scarf' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L01_our_socks",
          "headword": "our socks",
          "chunk": "our socks",
          "en": "our socks",
          "uz": "bizning paypoqlarimiz",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U09_L01",
          "photo_desc": "Several pairs of socks neatly folded together.",
          "mirror": "bizning paypoqlar",
          "dialogue_ref": {
            "dialogue_id": "U09_L01_D01",
            "line_index": 6,
            "speaker": "Adam",
            "bubble_text": "Yes, it is. And look, there are our socks in the bag."
          },
          "trap_data": {
            "prompt_uz": "Bular bizning paypoqlarimiz.",
            "options": [
              {
                "text": "These are our socks",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "These our socks",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L1"
              },
              {
                "text": "This is our socks",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "These are we socks",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces plural \"be\" verb presence with possessive determiners."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: bizning paypoqlarimiz?",
              "audio": "",
              "uz_mirror_answer": "bizning paypoqlar",
              "hybrid_answer": "**our socks**.",
              "en_canonical": "our socks.",
              "syntax_scaffold": "bizning paypoqlar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bular bizning paypoqlarimiz.",
                  "options": [
                    {
                      "label": "These are our socks",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "These our socks",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "This is our socks",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "These are we socks",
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
              "sentence": "our socks.",
              "highlight_tokens": [
                "our socks"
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
              "grammar_token": "our socks",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces plural \"be\" verb presence with possessive determiners.",
              "mini_rule": "our socks"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "our socks.",
                  "uz": "bizning paypoqlarimiz",
                  "is_anchor": true,
                  "source_dialogue": "U09_L01_D01",
                  "source_line": 6,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: bizning paypoqlarimiz",
              "model_answer": "our socks",
              "accepted_answers": [
                "our socks",
                "our socks.",
                "our socks"
              ],
              "hints": [],
              "trap": {
                "trigger": "These our socks",
                "message": "Diqqat! To'g'ri javob: 'our socks'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L01_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: bizning paypoqlarimiz. Inglizcha yozing.",
              "focus_pattern": "our socks",
              "accepted_patterns": [
                "our socks",
                "our socks"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'our socks' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L01_their_pants",
          "headword": "their pants",
          "chunk": "their pants",
          "en": "their pants",
          "uz": "ularning shimlari",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U09_L01",
          "photo_desc": "A pair of trousers hanging on a hanger.",
          "mirror": "ularning shimlar",
          "dialogue_ref": {
            "dialogue_id": "U09_L01_D01",
            "line_index": 8,
            "speaker": "Adam",
            "bubble_text": "Wait, these are their pants. Daniel and Sara forgot them here."
          },
          "trap_data": {
            "prompt_uz": "Bular ularning shimlari.",
            "options": [
              {
                "text": "These are their pants",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "This is their pants",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "Their pants is",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "These their pants",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets noun-verb agreement for plural-only clothing items."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: ularning shimlari?",
              "audio": "",
              "uz_mirror_answer": "ularning shimlar",
              "hybrid_answer": "**their pants**.",
              "en_canonical": "their pants.",
              "syntax_scaffold": "ularning shimlar"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bular ularning shimlari.",
                  "options": [
                    {
                      "label": "These are their pants",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "This is their pants",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Their pants is",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "These their pants",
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
              "sentence": "their pants.",
              "highlight_tokens": [
                "their pants"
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
              "grammar_token": "their pants",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets noun-verb agreement for plural-only clothing items.",
              "mini_rule": "their pants"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "their pants.",
                  "uz": "ularning shimlari",
                  "is_anchor": true,
                  "source_dialogue": "U09_L01_D01",
                  "source_line": 8,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: ularning shimlari",
              "model_answer": "their pants",
              "accepted_answers": [
                "their pants",
                "their pants.",
                "their pants"
              ],
              "hints": [],
              "trap": {
                "trigger": "This is their pants",
                "message": "Diqqat! To'g'ri javob: 'their pants'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L01_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: ularning shimlari. Inglizcha yozing.",
              "focus_pattern": "their pants",
              "accepted_patterns": [
                "their pants",
                "their pants"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'their pants' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U09_L02": {
      "lesson_id": "U09_L02",
      "title": "Materials & Possessive Pronouns",
      "grammar_target": "Materials & Possessive Pronouns",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U09_L02_D01"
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
          "id": "V_U09_L02_the_boots_are_leather",
          "headword": "The boots are leather",
          "chunk": "The boots are leather",
          "en": "The boots are leather",
          "uz": "Etiklar charmdan",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U09_L02",
          "photo_desc": "A pair of sturdy brown leather boots.",
          "mirror": "Etiklar charmdan",
          "dialogue_ref": {
            "dialogue_id": "U09_L02_D01",
            "line_index": 1,
            "speaker": "Sara",
            "bubble_text": "They are beautiful, Daniel. The boots are leather\\!"
          },
          "trap_data": {
            "prompt_uz": "Etiklar charmdan.",
            "options": [
              {
                "text": "The boots are leather",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "The boots leather",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "The boots are from leather",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "Leather are the boots",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the omission of the copula when describing materials in a predicate position."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Etiklar charmdan?",
              "audio": "",
              "uz_mirror_answer": "Etiklar charmdan",
              "hybrid_answer": "**The boots are leather**.",
              "en_canonical": "The boots are leather.",
              "syntax_scaffold": "Etiklar charmdan"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Etiklar charmdan.",
                  "options": [
                    {
                      "label": "The boots are leather",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "The boots leather",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "The boots are from leather",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Leather are the boots",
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
              "sentence": "The boots are leather.",
              "highlight_tokens": [
                "The boots are leather"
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
              "grammar_token": "The boots are leather",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the omission of the copula when describing materials in a predicate position.",
              "mini_rule": "The boots are leather"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "The boots are leather.",
                  "uz": "Etiklar charmdan",
                  "is_anchor": true,
                  "source_dialogue": "U09_L02_D01",
                  "source_line": 1,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Etiklar charmdan",
              "model_answer": "The boots are leather",
              "accepted_answers": [
                "The boots are leather",
                "The boots are leather.",
                "the boots are leather"
              ],
              "hints": [],
              "trap": {
                "trigger": "The boots are from leather",
                "message": "Diqqat! To'g'ri javob: 'The boots are leather'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L02_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Etiklar charmdan. Inglizcha yozing.",
              "focus_pattern": "The boots are leather",
              "accepted_patterns": [
                "The boots are leather",
                "the boots are leather"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'The boots are leather' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L02_my_shirt_is_cotton",
          "headword": "My shirt is cotton",
          "chunk": "My shirt is cotton",
          "en": "My shirt is cotton",
          "uz": "Mening ko'ylagim paxtadan",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U09_L02",
          "photo_desc": "A close-up of soft white cotton fabric on a shirt.",
          "mirror": "Mening ko'ylagim paxtadan",
          "dialogue_ref": {
            "dialogue_id": "U09_L02_D01",
            "line_index": 3,
            "speaker": "Sara",
            "bubble_text": "No, it is not mine. My shirt is cotton."
          },
          "trap_data": {
            "prompt_uz": "Mening ko'ylagim paxtadan.",
            "options": [
              {
                "text": "My shirt is cotton",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "My shirt cotton",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "My shirt is made of cotton",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "My shirt is a cotton",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Enforces \"be + material\" structure as an adjectival predicate."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Mening ko'ylagim paxtadan?",
              "audio": "",
              "uz_mirror_answer": "Mening ko'ylagim paxtadan",
              "hybrid_answer": "**My shirt is cotton**.",
              "en_canonical": "My shirt is cotton.",
              "syntax_scaffold": "Mening ko'ylagim paxtadan"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Mening ko'ylagim paxtadan.",
                  "options": [
                    {
                      "label": "My shirt is cotton",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "My shirt cotton",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "My shirt is made of cotton",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "My shirt is a cotton",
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
              "sentence": "My shirt is cotton.",
              "highlight_tokens": [
                "My shirt is cotton"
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
              "grammar_token": "My shirt is cotton",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Enforces \"be + material\" structure as an adjectival predicate.",
              "mini_rule": "My shirt is cotton"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "My shirt is cotton.",
                  "uz": "Mening ko'ylagim paxtadan",
                  "is_anchor": true,
                  "source_dialogue": "U09_L02_D01",
                  "source_line": 3,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Mening ko'ylagim paxtadan",
              "model_answer": "My shirt is cotton",
              "accepted_answers": [
                "My shirt is cotton",
                "My shirt is cotton.",
                "my shirt is cotton"
              ],
              "hints": [],
              "trap": {
                "trigger": "My shirt cotton",
                "message": "Diqqat! To'g'ri javob: 'My shirt is cotton'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L02_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Mening ko'ylagim paxtadan. Inglizcha yozing.",
              "focus_pattern": "My shirt is cotton",
              "accepted_patterns": [
                "My shirt is cotton",
                "my shirt is cotton"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'My shirt is cotton' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L02_the_jumper_is_wool",
          "headword": "The jumper is wool",
          "chunk": "The jumper is wool",
          "en": "The jumper is wool",
          "uz": "Jemper jundan",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U09_L02",
          "photo_desc": "A thick, knitted wool sweater.",
          "mirror": "Jemper jundan",
          "dialogue_ref": {
            "dialogue_id": "U09_L02_D01",
            "line_index": 4,
            "speaker": "Daniel",
            "bubble_text": "Oh, I see. I have a new jumper too. The jumper is wool."
          },
          "trap_data": {
            "prompt_uz": "Jemper jundan.",
            "options": [
              {
                "text": "The jumper is wool",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "The jumper wool",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "The jumper are wool",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "The wool is jumper",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforced practice of material adjectives with the singular copula."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Jemper jundan?",
              "audio": "",
              "uz_mirror_answer": "Jemper jundan",
              "hybrid_answer": "**The jumper is wool**.",
              "en_canonical": "The jumper is wool.",
              "syntax_scaffold": "Jemper jundan"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Jemper jundan.",
                  "options": [
                    {
                      "label": "The jumper is wool",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "The jumper wool",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "The jumper are wool",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "The wool is jumper",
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
              "sentence": "The jumper is wool.",
              "highlight_tokens": [
                "The jumper is wool"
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
              "grammar_token": "The jumper is wool",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforced practice of material adjectives with the singular copula.",
              "mini_rule": "The jumper is wool"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "The jumper is wool.",
                  "uz": "Jemper jundan",
                  "is_anchor": true,
                  "source_dialogue": "U09_L02_D01",
                  "source_line": 4,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Jemper jundan",
              "model_answer": "The jumper is wool",
              "accepted_answers": [
                "The jumper is wool",
                "The jumper is wool.",
                "the jumper is wool"
              ],
              "hints": [],
              "trap": {
                "trigger": "The jumper wool",
                "message": "Diqqat! To'g'ri javob: 'The jumper is wool'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L02_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Jemper jundan. Inglizcha yozing.",
              "focus_pattern": "The jumper is wool",
              "accepted_patterns": [
                "The jumper is wool",
                "the jumper is wool"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'The jumper is wool' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L02_this_is_mine",
          "headword": "This is mine",
          "chunk": "This is mine",
          "en": "This is mine",
          "uz": "Bu meniki",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U09_L02",
          "photo_desc": "A person holding a bag close to them, showing ownership.",
          "mirror": "Bu meniki",
          "dialogue_ref": {
            "dialogue_id": "U09_L02_D01",
            "line_index": 2,
            "speaker": "Daniel",
            "bubble_text": "Yes, they are. They are very comfortable. Is this shirt yours?"
          },
          "trap_data": {
            "prompt_uz": "Bu meniki.",
            "options": [
              {
                "text": "This is mine",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "This is my",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "This mine",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "It's mine",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Specifically targets the distinction between \"my\" (determiner) and \"mine\" (pronoun)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Bu meniki?",
              "audio": "",
              "uz_mirror_answer": "Bu meniki",
              "hybrid_answer": "**This is mine**.",
              "en_canonical": "This is mine.",
              "syntax_scaffold": "Bu meniki"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bu meniki.",
                  "options": [
                    {
                      "label": "This is mine",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "This is my",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "This mine",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "It's mine",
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
              "sentence": "This is mine.",
              "highlight_tokens": [
                "This is mine"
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
              "grammar_token": "This is mine",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Specifically targets the distinction between \"my\" (determiner) and \"mine\" (pronoun).",
              "mini_rule": "This is mine"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "This is mine.",
                  "uz": "Bu meniki",
                  "is_anchor": true,
                  "source_dialogue": "U09_L02_D01",
                  "source_line": 2,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Bu meniki",
              "model_answer": "This is mine",
              "accepted_answers": [
                "This is mine",
                "This is mine.",
                "this is mine"
              ],
              "hints": [],
              "trap": {
                "trigger": "This is my",
                "message": "Diqqat! To'g'ri javob: 'This is mine'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L02_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Bu meniki. Inglizcha yozing.",
              "focus_pattern": "This is mine",
              "accepted_patterns": [
                "This is mine",
                "this is mine"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'This is mine' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L02_these_are_yours",
          "headword": "These are yours",
          "chunk": "These are yours",
          "en": "These are yours",
          "uz": "Bular sizniki",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U09_L02",
          "photo_desc": "A person handing over a pair of gloves to another person.",
          "mirror": "Bular sizniki",
          "dialogue_ref": {
            "dialogue_id": "U09_L02_D01",
            "line_index": 2,
            "speaker": "Daniel",
            "bubble_text": "Yes, they are. They are very comfortable. Is this shirt yours?"
          },
          "trap_data": {
            "prompt_uz": "Bular sizniki.",
            "options": [
              {
                "text": "These are yours",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "These are your",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "These yours",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "This is yours",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforced practice of standalone possessive pronouns."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Bular sizniki?",
              "audio": "",
              "uz_mirror_answer": "Bular sizniki",
              "hybrid_answer": "**These are yours**.",
              "en_canonical": "These are yours.",
              "syntax_scaffold": "Bular sizniki"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bular sizniki.",
                  "options": [
                    {
                      "label": "These are yours",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "These are your",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "These yours",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "This is yours",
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
              "sentence": "These are yours.",
              "highlight_tokens": [
                "These are yours"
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
              "grammar_token": "These are yours",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforced practice of standalone possessive pronouns.",
              "mini_rule": "These are yours"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "These are yours.",
                  "uz": "Bular sizniki",
                  "is_anchor": true,
                  "source_dialogue": "U09_L02_D01",
                  "source_line": 2,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Bular sizniki",
              "model_answer": "These are yours",
              "accepted_answers": [
                "These are yours",
                "These are yours.",
                "these are yours"
              ],
              "hints": [],
              "trap": {
                "trigger": "These are your",
                "message": "Diqqat! To'g'ri javob: 'These are yours'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L02_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Bular sizniki. Inglizcha yozing.",
              "focus_pattern": "These are yours",
              "accepted_patterns": [
                "These are yours",
                "these are yours"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'These are yours' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L02_that_is_hers",
          "headword": "That is hers",
          "chunk": "That is hers",
          "en": "That is hers",
          "uz": "Anavi uniki",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U09_L02",
          "photo_desc": "A person pointing to a coat on a chair belonging to a woman.",
          "mirror": "Anavi uniki",
          "dialogue_ref": {
            "dialogue_id": "U09_L02_D01",
            "line_index": 6,
            "speaker": "Daniel",
            "bubble_text": "Wait, whose jacket is this? Is it hers?"
          },
          "trap_data": {
            "prompt_uz": "Anavi uniki.",
            "options": [
              {
                "text": "That is hers",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "That is her",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "That is shes",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "That hers",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Focuses on the unique form of the 3rd person feminine possessive pronoun."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Anavi uniki?",
              "audio": "",
              "uz_mirror_answer": "Anavi uniki",
              "hybrid_answer": "**That is hers**.",
              "en_canonical": "That is hers.",
              "syntax_scaffold": "Anavi uniki"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Anavi uniki.",
                  "options": [
                    {
                      "label": "That is hers",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "That is her",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "That is shes",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "That hers",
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
              "sentence": "That is hers.",
              "highlight_tokens": [
                "That is hers"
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
              "grammar_token": "That is hers",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Focuses on the unique form of the 3rd person feminine possessive pronoun.",
              "mini_rule": "That is hers"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "That is hers.",
                  "uz": "Anavi uniki",
                  "is_anchor": true,
                  "source_dialogue": "U09_L02_D01",
                  "source_line": 6,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Anavi uniki",
              "model_answer": "That is hers",
              "accepted_answers": [
                "That is hers",
                "That is hers.",
                "that is hers"
              ],
              "hints": [],
              "trap": {
                "trigger": "That is her",
                "message": "Diqqat! To'g'ri javob: 'That is hers'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L02_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Anavi uniki. Inglizcha yozing.",
              "focus_pattern": "That is hers",
              "accepted_patterns": [
                "That is hers",
                "that is hers"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'That is hers' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U09_L03": {
      "lesson_id": "U09_L03",
      "title": "Ownership Questions & Standalone Possession",
      "grammar_target": "Ownership Questions & Standalone Possession",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U09_L03_D01"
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
          "id": "V_U09_L03_whose_scarf_is_this",
          "headword": "Whose scarf is this?",
          "chunk": "Whose scarf is this?",
          "en": "Whose scarf is this?",
          "uz": "Bu kimning sharfi?",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U09_L03",
          "photo_desc": "A person holding up a colorful scarf with a questioning expression.",
          "mirror": "Bu kimning sharfi?",
          "dialogue_ref": {
            "dialogue_id": "U09_L03_D01",
            "line_index": 0,
            "speaker": "Adam",
            "bubble_text": "Hello, Sara. Whose scarf is this on the table?"
          },
          "trap_data": {
            "prompt_uz": "Bu kimning sharfi?",
            "options": [
              {
                "text": "Whose scarf is this?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "Whose scarf this?",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L1"
              },
              {
                "text": "Who scarf is this?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Whose is scarf this?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the frequent omission of the copula \"is\" in Uzbek-to-English transfer."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Bu kimning sharfi??",
              "audio": "",
              "uz_mirror_answer": "Bu kimning sharfi?",
              "hybrid_answer": "**Whose scarf is this?**.",
              "en_canonical": "Whose scarf is this?.",
              "syntax_scaffold": "Bu kimning sharfi?"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bu kimning sharfi?",
                  "options": [
                    {
                      "label": "Whose scarf is this?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "Whose scarf this?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Who scarf is this?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Whose is scarf this?",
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
              "sentence": "Whose scarf is this?.",
              "highlight_tokens": [
                "Whose scarf is this?"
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
              "grammar_token": "Whose scarf is this?",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the frequent omission of the copula \"is\" in Uzbek-to-English transfer.",
              "mini_rule": "Whose scarf is this?"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Whose scarf is this?.",
                  "uz": "Bu kimning sharfi?",
                  "is_anchor": true,
                  "source_dialogue": "U09_L03_D01",
                  "source_line": 0,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Bu kimning sharfi?",
              "model_answer": "Whose scarf is this?",
              "accepted_answers": [
                "Whose scarf is this?",
                "Whose scarf is this?.",
                "whose scarf is this?"
              ],
              "hints": [],
              "trap": {
                "trigger": "Whose scarf this?",
                "message": "Diqqat! To'g'ri javob: 'Whose scarf is this?'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L03_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Bu kimning sharfi?. Inglizcha yozing.",
              "focus_pattern": "Whose scarf is this?",
              "accepted_patterns": [
                "Whose scarf is this?",
                "whose scarf is this?"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'Whose scarf is this?' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L03_it_is_mine",
          "headword": "It is mine",
          "chunk": "It is mine",
          "en": "It is mine",
          "uz": "U meniki",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U09_L03",
          "photo_desc": "A person pointing to themselves while holding a bag.",
          "mirror": "U meniki",
          "dialogue_ref": {
            "dialogue_id": "U09_L03_D01",
            "line_index": 1,
            "speaker": "Sara",
            "bubble_text": "Oh, it is mine\\! Thank you, Adam."
          },
          "trap_data": {
            "prompt_uz": "U meniki.",
            "options": [
              {
                "text": "It is mine",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "It is my",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "It mine",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "It is me",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Distinguishes between the possessive determiner \"my\" and standalone pronoun \"mine\"."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: U meniki?",
              "audio": "",
              "uz_mirror_answer": "U meniki",
              "hybrid_answer": "**It is mine**.",
              "en_canonical": "It is mine.",
              "syntax_scaffold": "U meniki"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U meniki.",
                  "options": [
                    {
                      "label": "It is mine",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "It is my",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "It mine",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "It is me",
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
              "sentence": "It is mine.",
              "highlight_tokens": [
                "It is mine"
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
              "grammar_token": "It is mine",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Distinguishes between the possessive determiner \"my\" and standalone pronoun \"mine\".",
              "mini_rule": "It is mine"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "It is mine.",
                  "uz": "U meniki",
                  "is_anchor": true,
                  "source_dialogue": "U09_L03_D01",
                  "source_line": 1,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: U meniki",
              "model_answer": "It is mine",
              "accepted_answers": [
                "It is mine",
                "It is mine.",
                "it is mine"
              ],
              "hints": [],
              "trap": {
                "trigger": "It is my",
                "message": "Diqqat! To'g'ri javob: 'It is mine'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L03_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: U meniki. Inglizcha yozing.",
              "focus_pattern": "It is mine",
              "accepted_patterns": [
                "It is mine",
                "it is mine"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'It is mine' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L03_is_this_yours",
          "headword": "Is this yours?",
          "chunk": "Is this yours?",
          "en": "Is this yours?",
          "uz": "Bu siznikimi?",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U09_L03",
          "photo_desc": "A person handing a set of keys to another person with an inquiring look.",
          "mirror": "Bu siznikimi?",
          "dialogue_ref": {
            "dialogue_id": "U09_L03_D01",
            "line_index": 0,
            "speaker": "Adam",
            "bubble_text": "Hello, Sara. Whose scarf is this on the table?"
          },
          "trap_data": {
            "prompt_uz": "Bu siznikimi?",
            "options": [
              {
                "text": "Is this yours?",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "This yours?",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L4"
              },
              {
                "text": "Is this your?",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Are this yours?",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets the lack of auxiliary/inversion in Uzbek question structures."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Bu siznikimi??",
              "audio": "",
              "uz_mirror_answer": "Bu siznikimi?",
              "hybrid_answer": "**Is this yours?**.",
              "en_canonical": "Is this yours?.",
              "syntax_scaffold": "Bu siznikimi?"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bu siznikimi?",
                  "options": [
                    {
                      "label": "Is this yours?",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "This yours?",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "Is this your?",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Are this yours?",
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
              "sentence": "Is this yours?.",
              "highlight_tokens": [
                "Is this yours?"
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
              "grammar_token": "Is this yours?",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets the lack of auxiliary/inversion in Uzbek question structures.",
              "mini_rule": "Is this yours?"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Is this yours?.",
                  "uz": "Bu siznikimi?",
                  "is_anchor": true,
                  "source_dialogue": "U09_L03_D01",
                  "source_line": 0,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Bu siznikimi?",
              "model_answer": "Is this yours?",
              "accepted_answers": [
                "Is this yours?",
                "Is this yours?.",
                "is this yours?"
              ],
              "hints": [],
              "trap": {
                "trigger": "This yours?",
                "message": "Diqqat! To'g'ri javob: 'Is this yours?'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L03_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Bu siznikimi?. Inglizcha yozing.",
              "focus_pattern": "Is this yours?",
              "accepted_patterns": [
                "Is this yours?",
                "is this yours?"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'Is this yours?' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L03_it_is_hers",
          "headword": "It is hers",
          "chunk": "It is hers",
          "en": "It is hers",
          "uz": "U uniki (qiz bola)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U09_L03",
          "photo_desc": "A person pointing to a coat resting on a woman's chair.",
          "mirror": "U uniki",
          "dialogue_ref": {
            "dialogue_id": "U09_L03_D01",
            "line_index": 3,
            "speaker": "Sara",
            "bubble_text": "No, it is not mine. It is hers. Nora left it here."
          },
          "trap_data": {
            "prompt_uz": "U uniki (ayol kishi).",
            "options": [
              {
                "text": "It is hers",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "It is her",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "It is shes",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "It hers",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces the specific form of the 3rd-person feminine possessive pronoun."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: U uniki (qiz bola)?",
              "audio": "",
              "uz_mirror_answer": "U uniki",
              "hybrid_answer": "**It is hers**.",
              "en_canonical": "It is hers.",
              "syntax_scaffold": "U uniki"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U uniki (ayol kishi).",
                  "options": [
                    {
                      "label": "It is hers",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "It is her",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "It is shes",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "It hers",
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
              "sentence": "It is hers.",
              "highlight_tokens": [
                "It is hers"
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
              "grammar_token": "It is hers",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces the specific form of the 3rd-person feminine possessive pronoun.",
              "mini_rule": "It is hers"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "It is hers.",
                  "uz": "U uniki (qiz bola)",
                  "is_anchor": true,
                  "source_dialogue": "U09_L03_D01",
                  "source_line": 3,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: U uniki (qiz bola)",
              "model_answer": "It is hers",
              "accepted_answers": [
                "It is hers",
                "It is hers.",
                "it is hers"
              ],
              "hints": [],
              "trap": {
                "trigger": "It is her",
                "message": "Diqqat! To'g'ri javob: 'It is hers'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L03_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: U uniki (qiz bola). Inglizcha yozing.",
              "focus_pattern": "It is hers",
              "accepted_patterns": [
                "It is hers",
                "it is hers"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'It is hers' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L03_these_are_ours",
          "headword": "These are ours",
          "chunk": "These are ours",
          "en": "These are ours",
          "uz": "Bular bizniki",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U09_L03",
          "photo_desc": "A group of people standing next to several suitcases.",
          "mirror": "Bular bizniki",
          "dialogue_ref": {
            "dialogue_id": "U09_L03_D01",
            "line_index": 5,
            "speaker": "Adam",
            "bubble_text": "Yes, these are ours. But look at those hats."
          },
          "trap_data": {
            "prompt_uz": "Bular bizniki.",
            "options": [
              {
                "text": "These are ours",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "These our",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "This is ours",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L3"
              },
              {
                "text": "These are our",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Enforces plural agreement and the correct possessive pronoun form."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Bular bizniki?",
              "audio": "",
              "uz_mirror_answer": "Bular bizniki",
              "hybrid_answer": "**These are ours**.",
              "en_canonical": "These are ours.",
              "syntax_scaffold": "Bular bizniki"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Bular bizniki.",
                  "options": [
                    {
                      "label": "These are ours",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "These our",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "This is ours",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "These are our",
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
              "sentence": "These are ours.",
              "highlight_tokens": [
                "These are ours"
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
              "grammar_token": "These are ours",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Enforces plural agreement and the correct possessive pronoun form.",
              "mini_rule": "These are ours"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "These are ours.",
                  "uz": "Bular bizniki",
                  "is_anchor": true,
                  "source_dialogue": "U09_L03_D01",
                  "source_line": 5,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Bular bizniki",
              "model_answer": "These are ours",
              "accepted_answers": [
                "These are ours",
                "These are ours.",
                "these are ours"
              ],
              "hints": [],
              "trap": {
                "trigger": "This is ours",
                "message": "Diqqat! To'g'ri javob: 'These are ours'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L03_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Bular bizniki. Inglizcha yozing.",
              "focus_pattern": "These are ours",
              "accepted_patterns": [
                "These are ours",
                "these are ours"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'These are ours' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U09_L03_those_are_theirs",
          "headword": "Those are theirs",
          "chunk": "Those are theirs",
          "en": "Those are theirs",
          "uz": "Anavilar ularniki",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U09_L03",
          "photo_desc": "A person pointing to a group of bicycles in the distance.",
          "mirror": "Anavilar ularniki",
          "dialogue_ref": {
            "dialogue_id": "U09_L03_D01",
            "line_index": 7,
            "speaker": "Daniel",
            "bubble_text": "No, they are not his. Those are theirs. Adam's friends brought them."
          },
          "trap_data": {
            "prompt_uz": "Anavilar ularniki.",
            "options": [
              {
                "text": "Those are theirs",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "Those are their",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "That is theirs",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Those theirs",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets distal plural demonstratives combined with possessive pronouns."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Anavilar ularniki?",
              "audio": "",
              "uz_mirror_answer": "Anavilar ularniki",
              "hybrid_answer": "**Those are theirs**.",
              "en_canonical": "Those are theirs.",
              "syntax_scaffold": "Anavilar ularniki"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Anavilar ularniki.",
                  "options": [
                    {
                      "label": "Those are theirs",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "Those are their",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "That is theirs",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Those theirs",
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
              "sentence": "Those are theirs.",
              "highlight_tokens": [
                "Those are theirs"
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
              "grammar_token": "Those are theirs",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets distal plural demonstratives combined with possessive pronouns.",
              "mini_rule": "Those are theirs"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "Those are theirs.",
                  "uz": "Anavilar ularniki",
                  "is_anchor": true,
                  "source_dialogue": "U09_L03_D01",
                  "source_line": 7,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Anavilar ularniki",
              "model_answer": "Those are theirs",
              "accepted_answers": [
                "Those are theirs",
                "Those are theirs.",
                "those are theirs"
              ],
              "hints": [],
              "trap": {
                "trigger": "Those are their",
                "message": "Diqqat! To'g'ri javob: 'Those are theirs'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U09_L03_D01",
                "line_index": 7
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Anavilar ularniki. Inglizcha yozing.",
              "focus_pattern": "Those are theirs",
              "accepted_patterns": [
                "Those are theirs",
                "those are theirs"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'Those are theirs' iborasidan foydalaning."
            }
          ]
        }
      ]
    }
  }
};
