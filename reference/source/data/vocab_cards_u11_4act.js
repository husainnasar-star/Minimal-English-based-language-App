window.VOCAB_CARDS_U11 = {
  "unit_id": "U11",
  "unit_title": "Life Experiences",
  "scalability_level": 5,
  "grammar_focus": "Present Perfect",
  "recycling": {
    "mandatory": {},
    "ratio_target": {
      "min": 0.2,
      "max": 0.4
    }
  },
  "mission": {
    "mission_id": "U11_M01",
    "flow_model": "sandwich",
    "target_vocab": [
      "I have visited",
      "She has eaten",
      "We have seen",
      "never",
      "before",
      "many times"
    ],
    "stages": [
      {
        "stage": 1,
        "form": "affirmative",
        "target_vocab": [
          "I have visited",
          "She has eaten",
          "We have seen"
        ],
        "dialogue_id": "U11_L01_D01",
        "pressure_id": "U11_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 2,
        "form": "negative",
        "target_vocab": [
          "We have seen",
          "never",
          "before"
        ],
        "dialogue_id": "U11_L01_D01",
        "pressure_id": "U11_L01_D01_1",
        "mirror_mode": true
      },
      {
        "stage": 3,
        "form": "interrogative",
        "target_vocab": [
          "before",
          "many times"
        ],
        "dialogue_id": "U11_L01_D01",
        "pressure_id": "U11_L01_D01_1",
        "mirror_mode": true
      }
    ],
    "mastery_dialogue_id": "U11_L01_D01_1"
  },
  "contrastive_turns": [
    {
      "stage": 1,
      "focus": "Past Simple vs Present Perfect",
      "dialogue_id": "U11_L01_D01",
      "speaker_a": {
        "text": "She \\<blue\\>liked\\</blue\\> it.",
        "speaker": "Adam"
      },
      "speaker_b": {
        "text": "I \\<red\\>have visited\\</red\\> London many times.",
        "speaker": "Daniel"
      },
      "highlights": []
    }
  ],
  "dialogues": {
    "U11_L01_D01": {
      "id": "U11_L01_D01",
      "title": "Life Experiences",
      "setting": "School",
      "characters": [
        "Daniel",
        "Adam"
      ],
      "wsww": {
        "who": "Daniel and Adam",
        "situation": "Discussing travel",
        "where": "School",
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
          "speaker": "Daniel",
          "line": "Hello, Adam. Have you visited London?",
          "line_uz": "Salom, Adam. Siz Londonga tashrif buyurganmisiz?",
          "mirror": "Hello, Adam. [Londonga tashrif buyurganmisiz?]",
          "target": [],
          "mastery_key": "U11_L01_D01_0",
          "audio_id": "U11_L01_D01_L0"
        },
        {
          "speaker": "Adam",
          "line": "Hi, Daniel. No, I haven't. I have never visited London.",
          "line_uz": "Salom, Daniel. Yo'q, bormaganman. Men hech qachon Londonga tashrif buyurmaganman.",
          "mirror": "Hi, Daniel. No, I haven't. I [hech qachon Londonga tashrif buyurmaganman].",
          "target": [],
          "mastery_key": "U11_L01_D01_1",
          "audio_id": "U11_L01_D01_L1"
        },
        {
          "speaker": "Daniel",
          "line": "Really? I have visited London many times. It is beautiful.",
          "line_uz": "Rostdanmi? Men Londonga ko'p marta tashrif buyurganman. U go'zal.",
          "mirror": "Really? I [ko'p marta Londonga tashrif buyurganman]. It is beautiful.",
          "target": [],
          "mastery_key": "U11_L01_D01_2",
          "audio_id": "U11_L01_D01_L2"
        },
        {
          "speaker": "Adam",
          "line": "My sister has visited London before. She liked it.",
          "line_uz": "Mening singlim oldin Londonga tashrif buyurgan. Unga yoqqan.",
          "mirror": "My sister [oldin Londonga tashrif buyurgan]. She liked it.",
          "target": [],
          "mastery_key": "U11_L01_D01_3",
          "audio_id": "U11_L01_D01_L3"
        },
        {
          "speaker": "Daniel",
          "line": "Have you seen the new movie about London?",
          "line_uz": "Siz London haqidagi yangi filmni ko'rganmisiz?",
          "mirror": "[London haqidagi yangi filmni ko'rganmisiz?]",
          "target": [],
          "mastery_key": "U11_L01_D01_4",
          "audio_id": "U11_L01_D01_L4"
        },
        {
          "speaker": "Adam",
          "line": "Yes, I have. We have seen it at school.",
          "line_uz": "Ha, ko'rganman. Biz uni maktabda ko'rganmiz.",
          "mirror": "Yes, I have. We [uni maktabda ko'rganmiz].",
          "target": [],
          "mastery_key": "U11_L01_D01_5",
          "audio_id": "U11_L01_D01_L5"
        },
        {
          "speaker": "Daniel",
          "line": "Is it good? I have never seen it.",
          "line_uz": "U yaxshimi? Men uni hech qachon ko'rmaganman.",
          "mirror": "Is it good? I [hech qachon ko'rmaganman] it.",
          "target": [],
          "mastery_key": "U11_L01_D01_6",
          "audio_id": "U11_L01_D01_L6"
        },
        {
          "speaker": "Adam",
          "line": "Yes, it is very good! You must watch it.",
          "line_uz": "Ha, u juda yaxshi! Siz uni ko'rishingiz kerak.",
          "mirror": "Yes, it is very good! You must watch it.",
          "target": [],
          "mastery_key": "U11_L01_D01_7",
          "audio_id": "U11_L01_D01_L7"
        },
        {
          "speaker": "Adam",
          "line": "Yes! She has eaten at many famous restaurants too. She loves London food.",
          "line_uz": "Ha! U Londonda ko'p mashhur restoranlarda ham ovqat yegan. U ingliz taomlarini yaxshi ko'radi.",
          "mirror": "Yes! [U ... ovqat yegan] at many famous restaurants too. She loves London food.",
          "target": ["She has eaten"],
          "mastery_key": "U11_L01_D01_8",
          "audio_id": "U11_L01_D01_L8"
        }
      ]
    }
  },
  "lessons": {
    "U11_L01": {
      "lesson_id": "U11_L01",
      "title": "Life Experiences",
      "grammar_target": "Life Experiences",
      "scalability_pattern": "A1",
      "source_dialogues": [
        "U11_L01_D01"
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
          "id": "V_U11_L01_i_have_visited",
          "headword": "I have visited",
          "chunk": "I have visited",
          "en": "I have visited",
          "uz": "Men tashrif buyurganman",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 1,
          "introduced_in": "U11_L01",
          "photo_desc": "A person looking at a map with pins in various cities.",
          "mirror": "[Men tashrif buyurganman] → I have visited",
          "dialogue_ref": {
            "dialogue_id": "U11_L01_D01",
            "line_index": 2,
            "speaker": "Daniel",
            "bubble_text": "Really? I have visited London many times. It is beautiful."
          },
          "trap_data": {
            "prompt_uz": "Men Londonga tashrif buyurganman.",
            "options": [
              {
                "text": "I have visited London",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I visited London",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I am visit London",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I have visit London",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Tense collapse. Uzbek speakers often use Simple Past for experiences."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Men tashrif buyurganman?",
              "audio": "",
              "uz_mirror_answer": "[Men tashrif buyurganman] → I have visited",
              "hybrid_answer": "**I have visited**.",
              "en_canonical": "I have visited.",
              "syntax_scaffold": "[Men tashrif buyurganman] → I have visited"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men Londonga tashrif buyurganman.",
                  "options": [
                    {
                      "label": "I have visited London",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I visited London",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I am visit London",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I have visit London",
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
              "sentence": "I have visited.",
              "highlight_tokens": [
                "I have visited"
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
              "grammar_token": "I have visited",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Tense collapse. Uzbek speakers often use Simple Past for experiences.",
              "mini_rule": "I have visited"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "I have visited.",
                  "uz": "Men tashrif buyurganman",
                  "is_anchor": true,
                  "source_dialogue": "U11_L01_D01",
                  "source_line": 2,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Men tashrif buyurganman",
              "model_answer": "I have visited",
              "accepted_answers": [
                "I have visited",
                "I have visited.",
                "i have visited"
              ],
              "hints": [],
              "trap": {
                "trigger": "I visited London",
                "message": "Diqqat! To'g'ri javob: 'I have visited'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U11_L01_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Men tashrif buyurganman. Inglizcha yozing.",
              "focus_pattern": "I have visited",
              "accepted_patterns": [
                "I have visited",
                "i have visited"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'I have visited' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U11_L01_she_has_eaten",
          "headword": "She has eaten",
          "chunk": "She has eaten",
          "en": "She has eaten",
          "uz": "U yegan (tatib ko'rgan)",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 2,
          "introduced_in": "U11_L01",
          "photo_desc": "A person remembering a delicious meal they tried once.",
          "mirror": "[U yegan] → She has eaten",
          "dialogue_ref": {
            "dialogue_id": "U11_L01_D01",
            "line_index": 8,
            "speaker": "Adam",
            "bubble_text": "Yes! She has eaten at many famous restaurants too. She loves London food."
          },
          "trap_data": {
            "prompt_uz": "U sushi yegan.",
            "options": [
              {
                "text": "She has eaten sushi",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "She have eaten sushi",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "She ate sushi",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "She has ate sushi",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Agreement error with auxiliary."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: U yegan (tatib ko'rgan)?",
              "audio": "",
              "uz_mirror_answer": "[U yegan] → She has eaten",
              "hybrid_answer": "**She has eaten**.",
              "en_canonical": "She has eaten.",
              "syntax_scaffold": "[U yegan] → She has eaten"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "U sushi yegan.",
                  "options": [
                    {
                      "label": "She has eaten sushi",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "She have eaten sushi",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "She ate sushi",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "She has ate sushi",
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
              "sentence": "She has eaten.",
              "highlight_tokens": [
                "She has eaten"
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
              "grammar_token": "She has eaten",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Agreement error with auxiliary.",
              "mini_rule": "She has eaten"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "She has eaten.",
                  "uz": "U yegan (tatib ko'rgan)",
                  "is_anchor": true,
                  "source_dialogue": "U11_L01_D01",
                  "source_line": 8,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: U yegan (tatib ko'rgan)",
              "model_answer": "She has eaten",
              "accepted_answers": [
                "She has eaten",
                "She has eaten.",
                "she has eaten"
              ],
              "hints": [],
              "trap": {
                "trigger": "She have eaten sushi",
                "message": "Diqqat! To'g'ri javob: 'She has eaten'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U11_L01_D01",
                "line_index": 0
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: U yegan (tatib ko'rgan). Inglizcha yozing.",
              "focus_pattern": "She has eaten",
              "accepted_patterns": [
                "She has eaten",
                "she has eaten"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'She has eaten' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U11_L01_we_have_seen",
          "headword": "We have seen",
          "chunk": "We have seen",
          "en": "We have seen",
          "uz": "Biz ko'rganmiz",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 3,
          "introduced_in": "U11_L01",
          "photo_desc": "Friends pointing at a famous landmark they recognize.",
          "mirror": "[Biz ko'rganmiz] → We have seen",
          "dialogue_ref": {
            "dialogue_id": "U11_L01_D01",
            "line_index": 5,
            "speaker": "Adam",
            "bubble_text": "Yes, I have. We have seen it at school."
          },
          "trap_data": {
            "prompt_uz": "Biz bu filmni ko'rganmiz.",
            "options": [
              {
                "text": "We have seen this movie",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "We saw this movie",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "We have saw this movie",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "We are seen this movie",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Tense collapse."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: Biz ko'rganmiz?",
              "audio": "",
              "uz_mirror_answer": "[Biz ko'rganmiz] → We have seen",
              "hybrid_answer": "**We have seen**.",
              "en_canonical": "We have seen.",
              "syntax_scaffold": "[Biz ko'rganmiz] → We have seen"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Biz bu filmni ko'rganmiz.",
                  "options": [
                    {
                      "label": "We have seen this movie",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "We saw this movie",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "We have saw this movie",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "We are seen this movie",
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
              "sentence": "We have seen.",
              "highlight_tokens": [
                "We have seen"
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
              "grammar_token": "We have seen",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Tense collapse.",
              "mini_rule": "We have seen"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "We have seen.",
                  "uz": "Biz ko'rganmiz",
                  "is_anchor": true,
                  "source_dialogue": "U11_L01_D01",
                  "source_line": 5,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: Biz ko'rganmiz",
              "model_answer": "We have seen",
              "accepted_answers": [
                "We have seen",
                "We have seen.",
                "we have seen"
              ],
              "hints": [],
              "trap": {
                "trigger": "We saw this movie",
                "message": "Diqqat! To'g'ri javob: 'We have seen'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U11_L01_D01",
                "line_index": 5
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: Biz ko'rganmiz. Inglizcha yozing.",
              "focus_pattern": "We have seen",
              "accepted_patterns": [
                "We have seen",
                "we have seen"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'We have seen' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U11_L01_never",
          "headword": "never",
          "chunk": "never",
          "en": "never",
          "uz": "hech qachon",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 4,
          "introduced_in": "U11_L01",
          "photo_desc": "A person shaking their head with their hands crossed.",
          "mirror": "hech qachon",
          "dialogue_ref": {
            "dialogue_id": "U11_L01_D01",
            "line_index": 1,
            "speaker": "Adam",
            "bubble_text": "Hi, Daniel. No, I haven't. I have never visited London."
          },
          "trap_data": {
            "prompt_uz": "Men hech qachon sushini tatib ko'rmaganman.",
            "options": [
              {
                "text": "I have never eaten sushi",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I haven't never eaten sushi",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I never ate sushi",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I don't never eat sushi",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Double negative."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: hech qachon?",
              "audio": "",
              "uz_mirror_answer": "hech qachon",
              "hybrid_answer": "**never**.",
              "en_canonical": "never.",
              "syntax_scaffold": "hech qachon"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men hech qachon sushini tatib ko'rmaganman.",
                  "options": [
                    {
                      "label": "I have never eaten sushi",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I haven't never eaten sushi",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I never ate sushi",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I don't never eat sushi",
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
              "sentence": "never.",
              "highlight_tokens": [
                "never"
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
              "grammar_token": "never",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Double negative.",
              "mini_rule": "never"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "never.",
                  "uz": "hech qachon",
                  "is_anchor": true,
                  "source_dialogue": "U11_L01_D01",
                  "source_line": 1,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: hech qachon",
              "model_answer": "never",
              "accepted_answers": [
                "never",
                "never.",
                "never"
              ],
              "hints": [],
              "trap": {
                "trigger": "I haven't never eaten sushi",
                "message": "Diqqat! To'g'ri javob: 'never'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U11_L01_D01",
                "line_index": 1
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: hech qachon. Inglizcha yozing.",
              "focus_pattern": "never",
              "accepted_patterns": [
                "never",
                "never"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'never' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U11_L01_before",
          "headword": "before",
          "chunk": "before",
          "en": "before",
          "uz": "oldin",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 5,
          "introduced_in": "U11_L01",
          "photo_desc": "An hourglass showing time passed.",
          "mirror": "oldin",
          "dialogue_ref": {
            "dialogue_id": "U11_L01_D01",
            "line_index": 3,
            "speaker": "Adam",
            "bubble_text": "My sister has visited London before. She liked it."
          },
          "trap_data": {
            "prompt_uz": "Men buni oldin ko'rganman.",
            "options": [
              {
                "text": "I have seen this before",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I have seen this ago",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I saw this before",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "Before I have seen this",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Confusion between 'ago' for past simple and 'before' for present perfect."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: oldin?",
              "audio": "",
              "uz_mirror_answer": "oldin",
              "hybrid_answer": "**before**.",
              "en_canonical": "before.",
              "syntax_scaffold": "oldin"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men buni oldin ko'rganman.",
                  "options": [
                    {
                      "label": "I have seen this before",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I have seen this ago",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I saw this before",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "Before I have seen this",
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
              "sentence": "before.",
              "highlight_tokens": [
                "before"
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
              "grammar_token": "before",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Confusion between 'ago' for past simple and 'before' for present perfect.",
              "mini_rule": "before"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "before.",
                  "uz": "oldin",
                  "is_anchor": true,
                  "source_dialogue": "U11_L01_D01",
                  "source_line": 3,
                  "speaker": "Adam"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: oldin",
              "model_answer": "before",
              "accepted_answers": [
                "before",
                "before.",
                "before"
              ],
              "hints": [],
              "trap": {
                "trigger": "I have seen this ago",
                "message": "Diqqat! To'g'ri javob: 'before'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U11_L01_D01",
                "line_index": 3
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: oldin. Inglizcha yozing.",
              "focus_pattern": "before",
              "accepted_patterns": [
                "before",
                "before"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'before' iborasidan foydalaning."
            }
          ]
        },
        {
          "id": "V_U11_L01_many_times",
          "headword": "many times",
          "chunk": "many times",
          "en": "many times",
          "uz": "ko'p marta",
          "pos": "phrase",
          "type": "core",
          "category": "grammar",
          "priority": 6,
          "introduced_in": "U11_L01",
          "photo_desc": "A passport filled with multiple stamps.",
          "mirror": "ko'p marta",
          "dialogue_ref": {
            "dialogue_id": "U11_L01_D01",
            "line_index": 2,
            "speaker": "Daniel",
            "bubble_text": "Really? I have visited London many times. It is beautiful."
          },
          "trap_data": {
            "prompt_uz": "Men u yerga ko'p marta borganman.",
            "options": [
              {
                "text": "I have been there many times",
                "correct": true,
                "is_trap": false
              },
              {
                "text": "I went there many times",
                "correct": false,
                "is_trap": true
              },
              {
                "text": "I have been there much times",
                "correct": false,
                "is_trap": false
              },
              {
                "text": "I was there many times",
                "correct": false,
                "is_trap": false
              }
            ],
            "trap_reason": "Tense collapse."
          },
          "slides": [
            {
              "phase": "presentation",
              "uz_context": "Ingliz tilida qanday aytamiz: ko'p marta?",
              "audio": "",
              "uz_mirror_answer": "ko'p marta",
              "hybrid_answer": "**many times**.",
              "en_canonical": "many times.",
              "syntax_scaffold": "ko'p marta"
            },
            {
              "phase": "practice",
              "type": "concept_check",
              "instruction": "To'g'ri javobni tanlang:",
              "exercise": {
                "type": "mcq",
                "data": {
                  "sentence": "Men u yerga ko'p marta borganman.",
                  "options": [
                    {
                      "label": "I have been there many times",
                      "value": "1",
                      "correct": true
                    },
                    {
                      "label": "I went there many times",
                      "value": "2",
                      "correct": false
                    },
                    {
                      "label": "I have been there much times",
                      "value": "3",
                      "correct": false
                    },
                    {
                      "label": "I was there many times",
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
              "sentence": "many times.",
              "highlight_tokens": [
                "many times"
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
              "grammar_token": "many times",
              "form_focus": "chunk_pattern",
              "why_prompt": "Bu iborani qachon ishlatamiz?",
              "explanation_uz": "Tense collapse.",
              "mini_rule": "many times"
            },
            {
              "phase": "practice",
              "type": "drill_list",
              "en_examples": [
                {
                  "en": "many times.",
                  "uz": "ko'p marta",
                  "is_anchor": true,
                  "source_dialogue": "U11_L01_D01",
                  "source_line": 2,
                  "speaker": "Daniel"
                }
              ]
            },
            {
              "phase": "production",
              "uz_prompt": "Ingliz tilida ayting: ko'p marta",
              "model_answer": "many times",
              "accepted_answers": [
                "many times",
                "many times.",
                "many times"
              ],
              "hints": [],
              "trap": {
                "trigger": "I went there many times",
                "message": "Diqqat! To'g'ri javob: 'many times'."
              },
              "on_success": {
                "unlock_bubble": true,
                "dialogue_id": "U11_L01_D01",
                "line_index": 2
              }
            },
            {
              "phase": "production",
              "type": "personalization",
              "uz_prompt": "O'zingiz haqingizda gapiring: ko'p marta. Inglizcha yozing.",
              "focus_pattern": "many times",
              "accepted_patterns": [
                "many times",
                "many times"
              ],
              "on_success": {
                "unlock_next": true,
                "message": "Ajoyib!"
              },
              "fail_msg": "'many times' iborasidan foydalaning."
            }
          ]
        }
      ]
    }
  }
};
