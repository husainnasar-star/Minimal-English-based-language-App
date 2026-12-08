window.VOCAB_CARDS_U01 = {
  "unit_id": "U01",
  "unit_title": "Identity & Introductions",
  "scalability_level": 1,
  "grammar_focus": "to be — 1st/2nd/3rd person",
  "recycling": {
    "mandatory": {},
    "ratio_target": {
      "min": 0.2,
      "max": 0.4
    }
  },
  "mission": {
    "mission_id": "U01_M01",
    "flow_model": "sandwich",
    "target_vocab": [
      "My name is",
      "I am",
      "a student",
      "I am a student",
      "nice to meet you",
      "you are",
      "a teacher",
      "he is",
      "she is",
      "your",
      "we are",
      "they are",
      "his father",
      "her mother",
      "my brother",
      "my sister"
    ],
    "stages": [
      {
        "stage": 1,
        "form": "affirmative",
        "target_vocab": [
          "My name is",
          "I am",
          "a student",
          "I am a student",
          "nice to meet you",
          "you are"
        ],
        "dialogue_id": "U01_L01_D01",
        "pressure_id": "U01_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 2,
        "form": "negative",
        "target_vocab": [
          "you are",
          "a teacher",
          "he is",
          "she is",
          "your",
          "we are"
        ],
        "dialogue_id": "U01_L01_D01",
        "pressure_id": "U01_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 3,
        "form": "interrogative",
        "target_vocab": [
          "we are",
          "they are",
          "his father",
          "her mother",
          "my brother",
          "my sister"
        ],
        "dialogue_id": "U01_L01_D01",
        "pressure_id": "U01_L01_D01_1",
        "mirror_mode": true
      }
    ],
    "mastery_dialogue_id": "U01_L01_D01_1"
  },
  "contrastive_turns": [
    {
      "stage": 1,
      "focus": "Expressing Identity (Subject/Verb Shift)",
      "dialogue_id": "U01_L01_D01",
      "speaker_a": {
        "text": "My name \\<blue\\>is\\</blue\\> Adam.",
        "speaker": "Adam"
      },
      "speaker_b": {
        "text": "I \\<red\\>am\\</red\\> Sara.",
        "speaker": "Sara"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "3rd Person Gender Pronouns (The 'U' Split)",
      "dialogue_id": "U01_L02_D01",
      "speaker_a": {
        "text": "Excuse me, is \\<blue\\>he\\</blue\\> a student?",
        "speaker": "Nora"
      },
      "speaker_b": {
        "text": "No, \\<red\\>he\\</red\\> is not. \\<red\\>He\\</red\\> is a teacher.",
        "speaker": "Daniel"
      },
      "highlights": []
    },
    {
      "stage": 1,
      "focus": "Possessive Gender Pronouns (The 'uning' split)",
      "dialogue_id": "U01_L03_D01",
      "speaker_a": {
        "text": "\\<blue\\>His\\</blue\\> father is a teacher.",
        "speaker": "Daniel"
      },
      "speaker_b": {
        "text": "\\<red\\>Her\\</red\\> mother is a teacher.",
        "speaker": "Daniel"
      },
      "highlights": []
    }
  ],
  "dialogues": {
    "U01_L01_D01": {
      "id": "U01_L01_D01",
      "title": "Identity & Introductions",
      "setting": "School hallway.",
      "characters": [
        "Adam",
        "Sara"
      ],
      "wsww": {
        "who": "Adam and Sara",
        "situation": "Meeting for the first time and struggling slightly with the language.",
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
          "line": "Excuse me. Hello\\!",
          "line_uz": "Kechirasiz. Salom\\!",
          "mirror": "Kechirasiz. Salom\\!",
          "target": [],
          "mastery_key": "U01_L01_D01_0",
          "audio_id": "U01_L01_D01_L0"
        },
        {
          "speaker": "Sara",
          "line": "Oh, hello. Good morning\\!",
          "line_uz": "Oh, salom. Xayrli tong\\!",
          "mirror": "Oh, salom. Xayrli tong\\!",
          "target": [],
          "mastery_key": "U01_L01_D01_1",
          "audio_id": "U01_L01_D01_L1"
        },
        {
          "speaker": "Adam",
          "line": "My name is Adam.",
          "line_uz": "Mening ismim Adam.",
          "mirror": "Mening ismim [is] Adam.",
          "target": [],
          "mastery_key": "U01_L01_D01_2",
          "audio_id": "U01_L01_D01_L2"
        },
        {
          "speaker": "Sara",
          "line": "Hello, Adam. I am Sara.",
          "line_uz": "Salom, Adam. Men Saraman.",
          "mirror": "Salom, Adam. Men [am] Sara.",
          "target": [],
          "mastery_key": "U01_L01_D01_3",
          "audio_id": "U01_L01_D01_L3"
        },
        {
          "speaker": "Adam",
          "line": "I am a student.",
          "line_uz": "Men talabaman.",
          "mirror": "Men [am] bir talaba.",
          "target": [],
          "mastery_key": "U01_L01_D01_4",
          "audio_id": "U01_L01_D01_L4"
        },
        {
          "speaker": "Sara",
          "line": "Sorry, I don't understand.",
          "line_uz": "Kechirasiz, men tushunmayapman.",
          "mirror": "Kechirasiz, [men tushunmayapman].",
          "target": [],
          "mastery_key": "U01_L01_D01_5",
          "audio_id": "U01_L01_D01_L5"
        },
        {
          "speaker": "Adam",
          "line": "I am a student.",
          "line_uz": "Men talabaman.",
          "mirror": "Men [am] bir talaba.",
          "target": [],
          "mastery_key": "U01_L01_D01_6",
          "audio_id": "U01_L01_D01_L6"
        },
        {
          "speaker": "Sara",
          "line": "Ah, yes\\! I am a student.",
          "line_uz": "A, ha\\! Men talabaman.",
          "mirror": "A, ha\\! Men [am] bir talaba.",
          "target": [],
          "mastery_key": "U01_L01_D01_7",
          "audio_id": "U01_L01_D01_L7"
        }
      ]
    },
    "U01_L02_D01": {
      "id": "U01_L02_D01",
      "title": "Interaction & Roles",
      "setting": "Inside a classroom.",
      "characters": [
        "Daniel",
        "Nora",
        "and Mr. Joseph"
      ],
      "wsww": {
        "who": "Daniel, Nora, and Mr. Joseph",
        "situation": "Introductions on the first day of class involving the teacher.",
        "where": "Inside a classroom.",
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
          "line": "Good morning. I am Daniel.",
          "line_uz": "Xayrli tong. Men Danielman.",
          "mirror": "Xayrli tong. Men [am] Daniel.",
          "target": [],
          "mastery_key": "U01_L02_D01_0",
          "audio_id": "U01_L02_D01_L0"
        },
        {
          "speaker": "Nora",
          "line": "Hello, Daniel. I am Nora.",
          "line_uz": "Salom, Daniel. Men Noraman.",
          "mirror": "Salom, Daniel. Men [am] Nora.",
          "target": [],
          "mastery_key": "U01_L02_D01_1",
          "audio_id": "U01_L02_D01_L1"
        },
        {
          "speaker": "Daniel",
          "line": "Nice to meet you, Nora.",
          "line_uz": "Tanishganimdan xursandman, Nora.",
          "mirror": "Tanishganimdan xursandman, Nora.",
          "target": [],
          "mastery_key": "U01_L02_D01_2",
          "audio_id": "U01_L02_D01_L2"
        },
        {
          "speaker": "Nora",
          "line": "Nice to meet you. Are you a student?",
          "line_uz": "Tanishganimdan xursandman. Siz talabasizmi?",
          "mirror": "Tanishganimdan xursandman. [Siz talabasizmi?]",
          "target": [],
          "mastery_key": "U01_L02_D01_3",
          "audio_id": "U01_L02_D01_L3"
        },
        {
          "speaker": "Daniel",
          "line": "Yes, I am a student. You are a student too.",
          "line_uz": "Ha, men talabaman. Siz ham talabasiz.",
          "mirror": "Ha, men [am] bir talaba. Siz [are] bir talaba ham.",
          "target": [],
          "mastery_key": "U01_L02_D01_4",
          "audio_id": "U01_L02_D01_L4"
        },
        {
          "speaker": "Nora",
          "line": "Excuse me, is he a student?",
          "line_uz": "Kechirasiz, u talabami?",
          "mirror": "Kechirasiz, [u talabami?]",
          "target": [],
          "mastery_key": "U01_L02_D01_5",
          "audio_id": "U01_L02_D01_L5"
        },
        {
          "speaker": "Daniel",
          "line": "No, he is not. He is a teacher.",
          "line_uz": "Yo'q, u unday emas. U o'qituvchi.",
          "mirror": "Yo'q, u [is] emas. U [is] bir o'qituvchi.",
          "target": [],
          "mastery_key": "U01_L02_D01_6",
          "audio_id": "U01_L02_D01_L6"
        },
        {
          "speaker": "Mr. Joseph",
          "line": "Hello\\! Yes, I am your teacher.",
          "line_uz": "Salom\\! Ha, men sizning o'qituvchingizman.",
          "mirror": "Salom\\! Ha, men [am] sizning o'qituvchi.",
          "target": [],
          "mastery_key": "U01_L02_D01_7",
          "audio_id": "U01_L02_D01_L7"
        },
        {
          "speaker": "Mr. Joseph",
          "line": "Sara is not here today. She is in my other class.",
          "line_uz": "Sara bugun bu yerda yo'q. U mening boshqa sinfimda.",
          "mirror": "Sara is not here today. [U] in my other class.",
          "target": ["she is"],
          "mastery_key": "U01_L02_D01_8",
          "audio_id": "U01_L02_D01_L8"
        }
      ]
    },
    "U01_L03_D01": {
      "id": "U01_L03_D01",
      "title": "Family & Plurals",
      "setting": "School cafeteria.",
      "characters": [
        "Nora",
        "Daniel"
      ],
      "wsww": {
        "who": "Nora and Daniel",
        "situation": "Looking at family photos and identifying people.",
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
          "speaker": "Nora",
          "line": "Good morning, Daniel. Who are they?",
          "line_uz": "Xayrli tong, Daniel. Ular kim?",
          "mirror": "Xayrli tong, Daniel. [Ular kim?]",
          "target": [],
          "mastery_key": "U01_L03_D01_0",
          "audio_id": "U01_L03_D01_L0"
        },
        {
          "speaker": "Daniel",
          "line": "Hello, Nora. They are my brother and my sister.",
          "line_uz": "Salom, Nora. Ular mening akam va mening singlim.",
          "mirror": "Salom, Nora. Ular [are] mening akam va mening singlim.",
          "target": [],
          "mastery_key": "U01_L03_D01_1",
          "audio_id": "U01_L03_D01_L1"
        },
        {
          "speaker": "Nora",
          "line": "Are they students? We are students.",
          "line_uz": "Ular talabalarmi? Biz talabamiz.",
          "mirror": "[Ular talabalarmi?] Biz [are] students.",
          "target": [],
          "mastery_key": "U01_L03_D01_2",
          "audio_id": "U01_L03_D01_L2"
        },
        {
          "speaker": "Daniel",
          "line": "Yes, they are students.",
          "line_uz": "Ha, ular talabalar.",
          "mirror": "Ha, ular [are] students.",
          "target": [],
          "mastery_key": "U01_L03_D01_3",
          "audio_id": "U01_L03_D01_L3"
        },
        {
          "speaker": "Nora",
          "line": "Look at Adam. Is Mr. Joseph his father?",
          "line_uz": "Adamga qarang. Janob Joseph uning otasimi?",
          "mirror": "Look at Adam. [Janob Joseph uning otasimi?]",
          "target": [],
          "mastery_key": "U01_L03_D01_4",
          "audio_id": "U01_L03_D01_L4"
        },
        {
          "speaker": "Daniel",
          "line": "Yes, his father is a teacher.",
          "line_uz": "Ha, uning otasi o'qituvchi.",
          "mirror": "Ha, uning otasi [is] bir o'qituvchi.",
          "target": [],
          "mastery_key": "U01_L03_D01_5",
          "audio_id": "U01_L03_D01_L5"
        },
        {
          "speaker": "Nora",
          "line": "And Sara? Is her mother a teacher?",
          "line_uz": "Va Sara? Uning onasi o'qituvchimi?",
          "mirror": "Va Sara? [Uning onasi o'qituvchimi?]",
          "target": [],
          "mastery_key": "U01_L03_D01_6",
          "audio_id": "U01_L03_D01_L6"
        },
        {
          "speaker": "Daniel",
          "line": "Yes, her mother is a teacher too.",
          "line_uz": "Ha, uning onasi ham o'qituvchi.",
          "mirror": "Ha, uning onasi [is] bir o'qituvchi ham.",
          "target": [],
          "mastery_key": "U01_L03_D01_7",
          "audio_id": "U01_L03_D01_L7"
        }
      ]
    }
  },
  "lessons": {
    "U01_L01": {
      "lesson_id": "U01_L01",
      "title": "Identity & Introductions",
      "grammar_target": "Identity & Introductions",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U01_L01_D01"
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
          "id": "V_U01_L01_my_name_is",
          "headword": "My name is",
          "chunk": "My name is",
          "en": "My name is",
          "uz": "Mening ismim",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U01_L01",
          "photo_desc": "A close-up of a young man pointing to a name tag on his shirt.",
          "mirror": "Mening ismim [is]",
          "dialogue_ref": {
            "dialogue_id": "U01_L01_D01",
            "line_index": 2,
            "speaker": "Adam",
            "bubble_text": "My name is Adam."
          },
          "trap_data": {
            "prompt_uz": "Mening ismim Adam.",
            "options": [
              {
                "text": "My name is Adam",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "My name Adam",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I name is Adam",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "My name are Adam",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Directly targets Pattern L1 (No copula)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Mening ismim?",
              "audio": "",
              "uz_mirror_answer": "Mening ismim [is]",
              "hybrid_answer": "**My name is**.",
              "en_canonical": "My name is.",
              "syntax_scaffold": "Mening ismim [is]"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Mening ismim Adam.",
                  "options": [
                    {
                      "label": "My name is Adam",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "My name Adam",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I name is Adam",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "My name are Adam",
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
              "sentence": "My name is.",
              "highlight_tokens": [
                "My name is"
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
              "grammar_token": "My name is",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Directly targets Pattern L1 (No copula).",
              "mini_rule": "My name is"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "My name is.",
                  "uz": "Mening ismim",
                  "is_anchor": true,
                  "source_dialogue": "U01_L01_D01",
                  "source_line": 2,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Mening ismim",
              "model_answer": "My name is",
              "accepted_answers": [
                "My name is",
                "My name is.",
                "my name is"
              ],
              "hints": [],
              "trap": {
                "trigger": "My name Adam",
                "message": "Diqqat! To'g'ri javob: 'My name is'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L01_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Mening ismim. Inglizcha yozing.",
              "focus_pattern": "My name is",
              "accepted_patterns": [
                "My name is",
                "my name is"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'My name is' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L01_i_am",
          "headword": "I am",
          "chunk": "I am",
          "en": "I am",
          "uz": "Men ...man",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U01_L01",
          "photo_desc": "A young woman smiling warmly and gesturing to herself.",
          "mirror": "Men [am]",
          "dialogue_ref": {
            "dialogue_id": "U01_L01_D01",
            "line_index": 3,
            "speaker": "Sara",
            "bubble_text": "Hello, Adam. I am Sara."
          },
          "trap_data": {
            "prompt_uz": "Men Saraman.",
            "options": [
              {
                "text": "I am Sara",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I Sara",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "My am Sara",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I is Sara",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Core diagnostic for Pattern L1 to enforce the English \"to be\" requirement."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Men ...man?",
              "audio": "",
              "uz_mirror_answer": "Men [am]",
              "hybrid_answer": "**I am**.",
              "en_canonical": "I am.",
              "syntax_scaffold": "Men [am]"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men Saraman.",
                  "options": [
                    {
                      "label": "I am Sara",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I Sara",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "My am Sara",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I is Sara",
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
              "sentence": "I am.",
              "highlight_tokens": [
                "I am"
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
              "grammar_token": "I am",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Core diagnostic for Pattern L1 to enforce the English \"to be\" requirement.",
              "mini_rule": "I am"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "I am.",
                  "uz": "Men ...man",
                  "is_anchor": true,
                  "source_dialogue": "U01_L01_D01",
                  "source_line": 3,
                  "speaker": "Sara"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Men ...man",
              "model_answer": "I am",
              "accepted_answers": [
                "I am",
                "I am.",
                "i am"
              ],
              "hints": [],
              "trap": {
                "trigger": "I Sara",
                "message": "Diqqat! To'g'ri javob: 'I am'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L01_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Men ...man. Inglizcha yozing.",
              "focus_pattern": "I am",
              "accepted_patterns": [
                "I am",
                "i am"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'I am' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L01_a_student",
          "headword": "a student",
          "chunk": "a student",
          "en": "a student",
          "uz": "talaba",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U01_L01",
          "photo_desc": "A young person carrying textbooks and a heavy backpack outside a school.",
          "mirror": "bir talaba",
          "dialogue_ref": {
            "dialogue_id": "U01_L01_D01",
            "line_index": 4,
            "speaker": "Adam",
            "bubble_text": "I am a student."
          },
          "trap_data": {
            "prompt_uz": "Talaba.",
            "options": [
              {
                "text": "a student",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "student",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "the student",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "an student",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets Pattern L3 (Missing Article)."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: talaba?",
              "audio": "",
              "uz_mirror_answer": "bir talaba",
              "hybrid_answer": "**a student**.",
              "en_canonical": "a student.",
              "syntax_scaffold": "bir talaba"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Talaba.",
                  "options": [
                    {
                      "label": "a student",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "student",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the student",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "an student",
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
              "sentence": "a student.",
              "highlight_tokens": [
                "a student"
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
              "grammar_token": "a student",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets Pattern L3 (Missing Article).",
              "mini_rule": "a student"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a student.",
                  "uz": "talaba",
                  "is_anchor": true,
                  "source_dialogue": "U01_L01_D01",
                  "source_line": 4,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: talaba",
              "model_answer": "a student",
              "accepted_answers": [
                "a student",
                "a student.",
                "a student"
              ],
              "hints": [],
              "trap": {
                "trigger": "student",
                "message": "Diqqat! To'g'ri javob: 'a student'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L01_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: talaba. Inglizcha yozing.",
              "focus_pattern": "a student",
              "accepted_patterns": [
                "a student",
                "a student"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a student' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L01_i_am_a_student",
          "headword": "I am a student",
          "chunk": "I am a student",
          "en": "I am a student",
          "uz": "Men talabaman",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U01_L01",
          "photo_desc": "A student sitting at a classroom desk raising their hand.",
          "mirror": "Men [am] bir talaba",
          "dialogue_ref": {
            "dialogue_id": "U01_L01_D01",
            "line_index": 4,
            "speaker": "Adam",
            "bubble_text": "I am a student."
          },
          "trap_data": {
            "prompt_uz": "Men talabaman.",
            "options": [
              {
                "text": "I am a student",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I student",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I am student",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I are a student",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Combines Pattern L1 and L3 for a full sentence syntactic check."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Men talabaman?",
              "audio": "",
              "uz_mirror_answer": "Men [am] bir talaba",
              "hybrid_answer": "**I am a student**.",
              "en_canonical": "I am a student.",
              "syntax_scaffold": "Men [am] bir talaba"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men talabaman.",
                  "options": [
                    {
                      "label": "I am a student",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I student",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I am student",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I are a student",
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
              "sentence": "I am a student.",
              "highlight_tokens": [
                "I am a student"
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
              "grammar_token": "I am a student",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Combines Pattern L1 and L3 for a full sentence syntactic check.",
              "mini_rule": "I am a student"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "I am a student.",
                  "uz": "Men talabaman",
                  "is_anchor": true,
                  "source_dialogue": "U01_L01_D01",
                  "source_line": 4,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Men talabaman",
              "model_answer": "I am a student",
              "accepted_answers": [
                "I am a student",
                "I am a student.",
                "i am a student"
              ],
              "hints": [],
              "trap": {
                "trigger": "I student",
                "message": "Diqqat! To'g'ri javob: 'I am a student'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L01_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Men talabaman. Inglizcha yozing.",
              "focus_pattern": "I am a student",
              "accepted_patterns": [
                "I am a student",
                "i am a student"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'I am a student' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U01_L02": {
      "lesson_id": "U01_L02",
      "title": "Interaction & Roles",
      "grammar_target": "Interaction & Roles",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U01_L02_D01"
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
          "id": "V_U01_L02_nice_to_meet_you",
          "headword": "nice to meet you",
          "chunk": "nice to meet you",
          "en": "nice to meet you",
          "uz": "Tanishganimdan xursandman",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U01_L02",
          "photo_desc": "Two people shaking hands warmly and smiling.",
          "mirror": "Tanishganimdan xursandman",
          "dialogue_ref": {
            "dialogue_id": "U01_L02_D01",
            "line_index": 2,
            "speaker": "Daniel",
            "bubble_text": "Nice to meet you, Nora."
          },
          "trap_data": {
            "prompt_uz": "Tanishganimdan xursandman.",
            "options": [
              {
                "text": "nice to meet you",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "nice meet you",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "good to meet you",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "nice to meet your",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Establishes a rigid social chunk before introducing 3rd person subjects."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Tanishganimdan xursandman?",
              "audio": "",
              "uz_mirror_answer": "Tanishganimdan xursandman",
              "hybrid_answer": "**nice to meet you**.",
              "en_canonical": "nice to meet you.",
              "syntax_scaffold": "Tanishganimdan xursandman"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Tanishganimdan xursandman.",
                  "options": [
                    {
                      "label": "nice to meet you",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "nice meet you",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "good to meet you",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "nice to meet your",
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
              "sentence": "nice to meet you.",
              "highlight_tokens": [
                "nice to meet you"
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
              "grammar_token": "nice to meet you",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Establishes a rigid social chunk before introducing 3rd person subjects.",
              "mini_rule": "nice to meet you"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "nice to meet you.",
                  "uz": "Tanishganimdan xursandman",
                  "is_anchor": true,
                  "source_dialogue": "U01_L02_D01",
                  "source_line": 2,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Tanishganimdan xursandman",
              "model_answer": "nice to meet you",
              "accepted_answers": [
                "nice to meet you",
                "nice to meet you.",
                "nice to meet you"
              ],
              "hints": [],
              "trap": {
                "trigger": "nice meet you",
                "message": "Diqqat! To'g'ri javob: 'nice to meet you'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L02_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Tanishganimdan xursandman. Inglizcha yozing.",
              "focus_pattern": "nice to meet you",
              "accepted_patterns": [
                "nice to meet you",
                "nice to meet you"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'nice to meet you' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L02_you_are",
          "headword": "you are",
          "chunk": "you are",
          "en": "you are",
          "uz": "Siz ...siz",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U01_L02",
          "photo_desc": "A person pointing directly at someone else in conversation.",
          "mirror": "Siz [are]",
          "dialogue_ref": {
            "dialogue_id": "U01_L02_D01",
            "line_index": 4,
            "speaker": "Daniel",
            "bubble_text": "Yes, I am a student. You are a student too."
          },
          "trap_data": {
            "prompt_uz": "Siz talabasiz.",
            "options": [
              {
                "text": "You are a student",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "You a student",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "You is a student",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Are you a student",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Expands Pattern L1 to the second-person pronoun."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Siz ...siz?",
              "audio": "",
              "uz_mirror_answer": "Siz [are]",
              "hybrid_answer": "**you are**.",
              "en_canonical": "you are.",
              "syntax_scaffold": "Siz [are]"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Siz talabasiz.",
                  "options": [
                    {
                      "label": "You are a student",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "You a student",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "You is a student",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Are you a student",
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
              "sentence": "you are.",
              "highlight_tokens": [
                "you are"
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
              "grammar_token": "you are",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Expands Pattern L1 to the second-person pronoun.",
              "mini_rule": "you are"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "you are.",
                  "uz": "Siz ...siz",
                  "is_anchor": true,
                  "source_dialogue": "U01_L02_D01",
                  "source_line": 4,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Siz ...siz",
              "model_answer": "you are",
              "accepted_answers": [
                "you are",
                "you are.",
                "you are"
              ],
              "hints": [],
              "trap": {
                "trigger": "You a student",
                "message": "Diqqat! To'g'ri javob: 'you are'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L02_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Siz ...siz. Inglizcha yozing.",
              "focus_pattern": "you are",
              "accepted_patterns": [
                "you are",
                "you are"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'you are' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L02_a_teacher",
          "headword": "a teacher",
          "chunk": "a teacher",
          "en": "a teacher",
          "uz": "o'qituvchi",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U01_L02",
          "photo_desc": "An adult standing in front of a chalkboard holding a piece of chalk.",
          "mirror": "bir o'qituvchi",
          "dialogue_ref": {
            "dialogue_id": "U01_L02_D01",
            "line_index": 8,
            "speaker": "Mr. Joseph",
            "bubble_text": "Sara is not here today. She is in my other class."
          },
          "trap_data": {
            "prompt_uz": "O'qituvchi.",
            "options": [
              {
                "text": "a teacher",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "teacher",
                "correct": false,
                "is_trap": true,
                "trap_pattern": "L3"
              },
              {
                "text": "the teacher",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "an teacher",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Continues to enforce the indefinite article rule for professions."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: o'qituvchi?",
              "audio": "",
              "uz_mirror_answer": "bir o'qituvchi",
              "hybrid_answer": "**a teacher**.",
              "en_canonical": "a teacher.",
              "syntax_scaffold": "bir o'qituvchi"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "O'qituvchi.",
                  "options": [
                    {
                      "label": "a teacher",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "teacher",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "the teacher",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "an teacher",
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
              "sentence": "a teacher.",
              "highlight_tokens": [
                "a teacher"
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
              "grammar_token": "a teacher",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Continues to enforce the indefinite article rule for professions.",
              "mini_rule": "a teacher"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "a teacher.",
                  "uz": "o'qituvchi",
                  "is_anchor": true,
                  "source_dialogue": "U01_L02_D01",
                  "source_line": 6,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: o'qituvchi",
              "model_answer": "a teacher",
              "accepted_answers": [
                "a teacher",
                "a teacher.",
                "a teacher"
              ],
              "hints": [],
              "trap": {
                "trigger": "teacher",
                "message": "Diqqat! To'g'ri javob: 'a teacher'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L02_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: o'qituvchi. Inglizcha yozing.",
              "focus_pattern": "a teacher",
              "accepted_patterns": [
                "a teacher",
                "a teacher"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'a teacher' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L02_he_is",
          "headword": "he is",
          "chunk": "he is",
          "en": "he is",
          "uz": "U ... (erkak kishiga nisbatan)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U01_L02",
          "photo_desc": "A person pointing to a man standing across the room.",
          "mirror": "U [is]",
          "dialogue_ref": {
            "dialogue_id": "U01_L02_D01",
            "line_index": 6,
            "speaker": "Daniel",
            "bubble_text": "No, he is not. He is a teacher."
          },
          "trap_data": {
            "prompt_uz": "U o'qituvchi.",
            "options": [
              {
                "text": "He is a teacher",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "He a teacher",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "She is a teacher",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "He are a teacher",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Targets Pattern L1 while diagnosing the Uzbek gender-neutral pronoun split."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: U ... (erkak kishiga nisbatan)?",
              "audio": "",
              "uz_mirror_answer": "U [is]",
              "hybrid_answer": "**he is**.",
              "en_canonical": "he is.",
              "syntax_scaffold": "U [is]"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U o'qituvchi.",
                  "options": [
                    {
                      "label": "He is a teacher",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "He a teacher",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "She is a teacher",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "He are a teacher",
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
              "sentence": "he is.",
              "highlight_tokens": [
                "he is"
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
              "grammar_token": "he is",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Targets Pattern L1 while diagnosing the Uzbek gender-neutral pronoun split.",
              "mini_rule": "he is"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "he is.",
                  "uz": "U ... (erkak kishiga nisbatan)",
                  "is_anchor": true,
                  "source_dialogue": "U01_L02_D01",
                  "source_line": 6,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: U ... (erkak kishiga nisbatan)",
              "model_answer": "he is",
              "accepted_answers": [
                "he is",
                "he is.",
                "he is"
              ],
              "hints": [],
              "trap": {
                "trigger": "He a teacher",
                "message": "Diqqat! To'g'ri javob: 'he is'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L02_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: U ... (erkak kishiga nisbatan). Inglizcha yozing.",
              "focus_pattern": "he is",
              "accepted_patterns": [
                "he is",
                "he is"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'he is' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L02_she_is",
          "headword": "she is",
          "chunk": "she is",
          "en": "she is",
          "uz": "U ... (ayol kishiga nisbatan)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U01_L02",
          "photo_desc": "A person pointing to a woman holding a book.",
          "mirror": "U [is]",
          "dialogue_ref": {
            "dialogue_id": "U01_L02_D01",
            "line_index": 6,
            "speaker": "Daniel",
            "bubble_text": "No, he is not. He is a teacher."
          },
          "trap_data": {
            "prompt_uz": "U talaba.",
            "options": [
              {
                "text": "She is a student",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "She a student",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "He is a student",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "She are a student",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Enforces the female branch of the Uzbek gender-neutral 'U' pronoun."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: U ... (ayol kishiga nisbatan)?",
              "audio": "",
              "uz_mirror_answer": "U [is]",
              "hybrid_answer": "**she is**.",
              "en_canonical": "she is.",
              "syntax_scaffold": "U [is]"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U talaba.",
                  "options": [
                    {
                      "label": "She is a student",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "She a student",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "He is a student",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "She are a student",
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
              "sentence": "she is.",
              "highlight_tokens": [
                "she is"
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
              "grammar_token": "she is",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Enforces the female branch of the Uzbek gender-neutral 'U' pronoun.",
              "mini_rule": "she is"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "she is.",
                  "uz": "U ... (ayol kishiga nisbatan)",
                  "is_anchor": true,
                  "source_dialogue": "U01_L02_D01",
                  "source_line": 8,
                  "speaker": "Mr. Joseph"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: U ... (ayol kishiga nisbatan)",
              "model_answer": "she is",
              "accepted_answers": [
                "she is",
                "she is.",
                "she is"
              ],
              "hints": [],
              "trap": {
                "trigger": "She a student",
                "message": "Diqqat! To'g'ri javob: 'she is'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L02_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: U ... (ayol kishiga nisbatan). Inglizcha yozing.",
              "focus_pattern": "she is",
              "accepted_patterns": [
                "she is",
                "she is"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'she is' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L02_your",
          "headword": "your",
          "chunk": "your",
          "en": "your",
          "uz": "sizning",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U01_L02",
          "photo_desc": "A teacher handing a graded notebook back to a student.",
          "mirror": "sizning",
          "dialogue_ref": {
            "dialogue_id": "U01_L02_D01",
            "line_index": 7,
            "speaker": "Mr. Joseph",
            "bubble_text": "Hello\\! Yes, I am your teacher."
          },
          "trap_data": {
            "prompt_uz": "Sizning o'qituvchingiz.",
            "options": [
              {
                "text": "your teacher",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "you teacher",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "yours teacher",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "the your teacher",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Establishes possessive mapping distinct from the subject pronoun."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: sizning?",
              "audio": "",
              "uz_mirror_answer": "sizning",
              "hybrid_answer": "**your**.",
              "en_canonical": "your.",
              "syntax_scaffold": "sizning"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Sizning o'qituvchingiz.",
                  "options": [
                    {
                      "label": "your teacher",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "you teacher",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "yours teacher",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "the your teacher",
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
              "sentence": "your.",
              "highlight_tokens": [
                "your"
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
              "grammar_token": "your",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Establishes possessive mapping distinct from the subject pronoun.",
              "mini_rule": "your"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "your.",
                  "uz": "sizning",
                  "is_anchor": true,
                  "source_dialogue": "U01_L02_D01",
                  "source_line": 7,
                  "speaker": "Mr. Joseph"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: sizning",
              "model_answer": "your",
              "accepted_answers": [
                "your",
                "your.",
                "your"
              ],
              "hints": [],
              "trap": {
                "trigger": "you teacher",
                "message": "Diqqat! To'g'ri javob: 'your'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L02_D01",
                "line_index": 7
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: sizning. Inglizcha yozing.",
              "focus_pattern": "your",
              "accepted_patterns": [
                "your",
                "your"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'your' iborasidan foydalaning."
            }
          ]
        }
      ]
    },
    "U01_L03": {
      "lesson_id": "U01_L03",
      "title": "Family & Plurals",
      "grammar_target": "Family & Plurals",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U01_L03_D01"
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
          "id": "V_U01_L03_we_are",
          "headword": "we are",
          "chunk": "we are",
          "en": "we are",
          "uz": "Biz ...miz",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U01_L03",
          "photo_desc": "A diverse group of students smiling and pointing to themselves.",
          "mirror": "Biz [are]",
          "dialogue_ref": {
            "dialogue_id": "U01_L03_D01",
            "line_index": 2,
            "speaker": "Nora",
            "bubble_text": "Are they students? We are students."
          },
          "trap_data": {
            "prompt_uz": "Biz talabamiz.",
            "options": [
              {
                "text": "We are students",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "We students",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "We is students",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Are we students",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Directly targets Pattern L1 (missing copula) for plural pronouns."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Biz ...miz?",
              "audio": "",
              "uz_mirror_answer": "Biz [are]",
              "hybrid_answer": "**we are**.",
              "en_canonical": "we are.",
              "syntax_scaffold": "Biz [are]"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Biz talabamiz.",
                  "options": [
                    {
                      "label": "We are students",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "We students",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "We is students",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Are we students",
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
              "sentence": "we are.",
              "highlight_tokens": [
                "we are"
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
              "grammar_token": "we are",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Directly targets Pattern L1 (missing copula) for plural pronouns.",
              "mini_rule": "we are"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "we are.",
                  "uz": "Biz ...miz",
                  "is_anchor": true,
                  "source_dialogue": "U01_L03_D01",
                  "source_line": 2,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Biz ...miz",
              "model_answer": "we are",
              "accepted_answers": [
                "we are",
                "we are.",
                "we are"
              ],
              "hints": [],
              "trap": {
                "trigger": "We students",
                "message": "Diqqat! To'g'ri javob: 'we are'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L03_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Biz ...miz. Inglizcha yozing.",
              "focus_pattern": "we are",
              "accepted_patterns": [
                "we are",
                "we are"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'we are' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L03_they_are",
          "headword": "they are",
          "chunk": "they are",
          "en": "they are",
          "uz": "Ular ...dirlar",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U01_L03",
          "photo_desc": "A person pointing to a group of people walking across the street.",
          "mirror": "Ular [are]",
          "dialogue_ref": {
            "dialogue_id": "U01_L03_D01",
            "line_index": 1,
            "speaker": "Daniel",
            "bubble_text": "Hello, Nora. They are my brother and my sister."
          },
          "trap_data": {
            "prompt_uz": "Ular o'qituvchilar.",
            "options": [
              {
                "text": "They are teachers",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "They teachers",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "They is teachers",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Their are teachers",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Reinforces the plural copula against direct Uzbek omission."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Ular ...dirlar?",
              "audio": "",
              "uz_mirror_answer": "Ular [are]",
              "hybrid_answer": "**they are**.",
              "en_canonical": "they are.",
              "syntax_scaffold": "Ular [are]"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Ular o'qituvchilar.",
                  "options": [
                    {
                      "label": "They are teachers",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "They teachers",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "They is teachers",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Their are teachers",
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
              "sentence": "they are.",
              "highlight_tokens": [
                "they are"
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
              "grammar_token": "they are",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Reinforces the plural copula against direct Uzbek omission.",
              "mini_rule": "they are"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "they are.",
                  "uz": "Ular ...dirlar",
                  "is_anchor": true,
                  "source_dialogue": "U01_L03_D01",
                  "source_line": 1,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Ular ...dirlar",
              "model_answer": "they are",
              "accepted_answers": [
                "they are",
                "they are.",
                "they are"
              ],
              "hints": [],
              "trap": {
                "trigger": "They teachers",
                "message": "Diqqat! To'g'ri javob: 'they are'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L03_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Ular ...dirlar. Inglizcha yozing.",
              "focus_pattern": "they are",
              "accepted_patterns": [
                "they are",
                "they are"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'they are' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L03_his_father",
          "headword": "his father",
          "chunk": "his father",
          "en": "his father",
          "uz": "uning otasi (o'g'il bolaning)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U01_L03",
          "photo_desc": "A young man standing next to his older father.",
          "mirror": "uning otasi",
          "dialogue_ref": {
            "dialogue_id": "U01_L03_D01",
            "line_index": 4,
            "speaker": "Nora",
            "bubble_text": "Look at Adam. Is Mr. Joseph his father?"
          },
          "trap_data": {
            "prompt_uz": "Uning otasi. (Adam haqida)",
            "options": [
              {
                "text": "his father",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "her father",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "he father",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "him father",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Forces the learner to split the gender-neutral Uzbek \"uning\" into the specific male English possessive."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: uning otasi (o'g'il bolaning)?",
              "audio": "",
              "uz_mirror_answer": "uning otasi",
              "hybrid_answer": "**his father**.",
              "en_canonical": "his father.",
              "syntax_scaffold": "uning otasi"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Uning otasi. (Adam haqida)",
                  "options": [
                    {
                      "label": "his father",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "her father",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "he father",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "him father",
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
              "sentence": "his father.",
              "highlight_tokens": [
                "his father"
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
              "grammar_token": "his father",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Forces the learner to split the gender-neutral Uzbek \"uning\" into the specific male English possessive.",
              "mini_rule": "his father"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "his father.",
                  "uz": "uning otasi (o'g'il bolaning)",
                  "is_anchor": true,
                  "source_dialogue": "U01_L03_D01",
                  "source_line": 4,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: uning otasi (o'g'il bolaning)",
              "model_answer": "his father",
              "accepted_answers": [
                "his father",
                "his father.",
                "his father"
              ],
              "hints": [],
              "trap": {
                "trigger": "her father",
                "message": "Diqqat! To'g'ri javob: 'his father'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L03_D01",
                "line_index": 4
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: uning otasi (o'g'il bolaning). Inglizcha yozing.",
              "focus_pattern": "his father",
              "accepted_patterns": [
                "his father",
                "his father"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'his father' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L03_her_mother",
          "headword": "her mother",
          "chunk": "her mother",
          "en": "her mother",
          "uz": "uning onasi (qiz bolaning)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U01_L03",
          "photo_desc": "A young woman affectionately hugging her mother.",
          "mirror": "uning onasi",
          "dialogue_ref": {
            "dialogue_id": "U01_L03_D01",
            "line_index": 6,
            "speaker": "Nora",
            "bubble_text": "And Sara? Is her mother a teacher?"
          },
          "trap_data": {
            "prompt_uz": "Uning onasi. (Sara haqida)",
            "options": [
              {
                "text": "her mother",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "his mother",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "she mother",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "hers mother",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Forces the learner to split the gender-neutral Uzbek \"uning\" into the specific female English possessive."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: uning onasi (qiz bolaning)?",
              "audio": "",
              "uz_mirror_answer": "uning onasi",
              "hybrid_answer": "**her mother**.",
              "en_canonical": "her mother.",
              "syntax_scaffold": "uning onasi"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Uning onasi. (Sara haqida)",
                  "options": [
                    {
                      "label": "her mother",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "his mother",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "she mother",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "hers mother",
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
              "sentence": "her mother.",
              "highlight_tokens": [
                "her mother"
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
              "grammar_token": "her mother",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Forces the learner to split the gender-neutral Uzbek \"uning\" into the specific female English possessive.",
              "mini_rule": "her mother"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "her mother.",
                  "uz": "uning onasi (qiz bolaning)",
                  "is_anchor": true,
                  "source_dialogue": "U01_L03_D01",
                  "source_line": 6,
                  "speaker": "Nora"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: uning onasi (qiz bolaning)",
              "model_answer": "her mother",
              "accepted_answers": [
                "her mother",
                "her mother.",
                "her mother"
              ],
              "hints": [],
              "trap": {
                "trigger": "his mother",
                "message": "Diqqat! To'g'ri javob: 'her mother'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L03_D01",
                "line_index": 6
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: uning onasi (qiz bolaning). Inglizcha yozing.",
              "focus_pattern": "her mother",
              "accepted_patterns": [
                "her mother",
                "her mother"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'her mother' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L03_my_brother",
          "headword": "my brother",
          "chunk": "my brother",
          "en": "my brother",
          "uz": "mening akam",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U01_L03",
          "photo_desc": "Two brothers sitting together and playing a video game.",
          "mirror": "mening akam",
          "dialogue_ref": {
            "dialogue_id": "U01_L03_D01",
            "line_index": 1,
            "speaker": "Daniel",
            "bubble_text": "Hello, Nora. They are my brother and my sister."
          },
          "trap_data": {
            "prompt_uz": "Mening akam.",
            "options": [
              {
                "text": "my brother",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I brother",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "me brother",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "brother my",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Establishes solid 1st-person possessive framing distinct from identity statements."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: mening akam?",
              "audio": "",
              "uz_mirror_answer": "mening akam",
              "hybrid_answer": "**my brother**.",
              "en_canonical": "my brother.",
              "syntax_scaffold": "mening akam"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Mening akam.",
                  "options": [
                    {
                      "label": "my brother",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I brother",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "me brother",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "brother my",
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
              "sentence": "my brother.",
              "highlight_tokens": [
                "my brother"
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
              "grammar_token": "my brother",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Establishes solid 1st-person possessive framing distinct from identity statements.",
              "mini_rule": "my brother"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "my brother.",
                  "uz": "mening akam",
                  "is_anchor": true,
                  "source_dialogue": "U01_L03_D01",
                  "source_line": 1,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: mening akam",
              "model_answer": "my brother",
              "accepted_answers": [
                "my brother",
                "my brother.",
                "my brother"
              ],
              "hints": [],
              "trap": {
                "trigger": "I brother",
                "message": "Diqqat! To'g'ri javob: 'my brother'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L03_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: mening akam. Inglizcha yozing.",
              "focus_pattern": "my brother",
              "accepted_patterns": [
                "my brother",
                "my brother"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'my brother' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U01_L03_my_sister",
          "headword": "my sister",
          "chunk": "my sister",
          "en": "my sister",
          "uz": "mening singlim",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U01_L03",
          "photo_desc": "Two sisters laughing together while sharing a book.",
          "mirror": "mening singlim",
          "dialogue_ref": {
            "dialogue_id": "U01_L03_D01",
            "line_index": 1,
            "speaker": "Daniel",
            "bubble_text": "Hello, Nora. They are my brother and my sister."
          },
          "trap_data": {
            "prompt_uz": "Mening singlim.",
            "options": [
              {
                "text": "my sister",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "mine sister",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "a my sister",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "sister",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Vocabulary acquisition and possessive reinforcement."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: mening singlim?",
              "audio": "",
              "uz_mirror_answer": "mening singlim",
              "hybrid_answer": "**my sister**.",
              "en_canonical": "my sister.",
              "syntax_scaffold": "mening singlim"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Mening singlim.",
                  "options": [
                    {
                      "label": "my sister",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "mine sister",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "a my sister",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "sister",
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
              "sentence": "my sister.",
              "highlight_tokens": [
                "my sister"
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
              "grammar_token": "my sister",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Vocabulary acquisition and possessive reinforcement.",
              "mini_rule": "my sister"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "my sister.",
                  "uz": "mening singlim",
                  "is_anchor": true,
                  "source_dialogue": "U01_L03_D01",
                  "source_line": 1,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: mening singlim",
              "model_answer": "my sister",
              "accepted_answers": [
                "my sister",
                "my sister.",
                "my sister"
              ],
              "hints": [],
              "trap": {
                "trigger": "mine sister",
                "message": "Diqqat! To'g'ri javob: 'my sister'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U01_L03_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: mening singlim. Inglizcha yozing.",
              "focus_pattern": "my sister",
              "accepted_patterns": [
                "my sister",
                "my sister"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'my sister' iborasidan foydalaning."
            }
          ]
        }
      ]
    }
  }
};
