# Curriculum and teaching-content handbook

Every imported lesson, dialogue, target, and activity is listed below. Text is preserved as supplied; no pedagogical repairs are silently authored. Exact original fields are in raw-unit JSON. “UZ” is the source field label and does not guarantee the value is translated.

## U00 — Greetings & Basics

Grammar focus: Fixed Phrases

### U00_L01 — Greetings & Basics

Grammar target: Greetings & Basics

#### Dialogue U00_L01_D01

Setting: School entrance.

Context: {"who": "Adam and Sara", "situation": "Crossing paths briefly.", "where": "School entrance.", "when": "Morning."}

- **0. Adam** — Hello.
  - UZ: Salom.
  - Mirror: Salom.
  - Audio ID: U00_L01_D01_L0
- **1. Sara** — Hello! Good morning.
  - UZ: Salom! Xayrli tong.
  - Mirror: Salom! Xayrli tong.
  - Audio ID: U00_L01_D01_L1
- **2. Adam** — Yes, good morning.
  - UZ: Ha, xayrli tong.
  - Mirror: Ha, xayrli tong.
  - Audio ID: U00_L01_D01_L2
- **3. Sara** — Good evening?
  - UZ: Xayrli kechmi?
  - Mirror: [Xayrli kechmi?]
  - Audio ID: U00_L01_D01_L3
- **4. Adam** — No. Good morning.
  - UZ: Yo'q. Xayrli tong.
  - Mirror: Yo'q. Xayrli tong.
  - Audio ID: U00_L01_D01_L4
- **5. Sara** — Yes. Yes.
  - UZ: Ha. Ha.
  - Mirror: Ha. Ha.
  - Audio ID: U00_L01_D01_L5
- **6. Adam** — Goodbye.
  - UZ: Xayr.
  - Mirror: Xayr.
  - Audio ID: U00_L01_D01_L6
- **7. Sara** — Goodbye.
  - UZ: Xayr.
  - Mirror: Xayr.
  - Audio ID: U00_L01_D01_L7

#### Target V_U00_L01_hello

Hello — Salom

Dialogue reference: {"dialogue_id": "U00_L01_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Hello."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Salom?",
  "audio": "",
  "uz_mirror_answer": "Salom",
  "hybrid_answer": "**Hello**.",
  "en_canonical": "Hello.",
  "syntax_scaffold": "Salom"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Salom.",
      "options": [
        {
          "label": "Hello",
          "value": "1",
          "correct": true
        },
        {
          "label": "I hello",
          "value": "2",
          "correct": false
        },
        {
          "label": "Is hello",
          "value": "3",
          "correct": false
        },
        {
          "label": "Good hello",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Hello.",
  "highlight_tokens": [
    "Hello"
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
  "grammar_token": "Hello",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Pronoun confusion. Early learners sometimes attach pronouns unnecessarily.",
  "mini_rule": "Hello"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Hello.",
      "uz": "Salom",
      "is_anchor": true,
      "source_dialogue": "U00_L01_D01",
      "source_line": 0,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Salom",
  "model_answer": "Hello",
  "accepted_answers": [
    "Hello",
    "Hello.",
    "hello"
  ],
  "hints": [],
  "trap": {
    "trigger": "I hello",
    "message": "Diqqat! To'g'ri javob: 'Hello'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U00_L01_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Salom. Inglizcha yozing.",
  "focus_pattern": "Hello",
  "accepted_patterns": [
    "Hello",
    "hello"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Hello' iborasidan foydalaning."
}
```

#### Target V_U00_L01_good_morning

Good morning — Xayrli tong

Dialogue reference: {"dialogue_id": "U00_L01_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hello! Good morning."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Xayrli tong?",
  "audio": "",
  "uz_mirror_answer": "Xayrli tong",
  "hybrid_answer": "**Good morning**.",
  "en_canonical": "Good morning.",
  "syntax_scaffold": "Xayrli tong"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Xayrli tong.",
      "options": [
        {
          "label": "Good morning",
          "value": "1",
          "correct": true
        },
        {
          "label": "Morning good",
          "value": "2",
          "correct": false
        },
        {
          "label": "Good evening",
          "value": "3",
          "correct": false
        },
        {
          "label": "The good morning",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Good morning.",
  "highlight_tokens": [
    "Good morning"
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
  "grammar_token": "Good morning",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Adjective-noun reversal based on direct translation.",
  "mini_rule": "Good morning"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Good morning.",
      "uz": "Xayrli tong",
      "is_anchor": true,
      "source_dialogue": "U00_L01_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Xayrli tong",
  "model_answer": "Good morning",
  "accepted_answers": [
    "Good morning",
    "Good morning.",
    "good morning"
  ],
  "hints": [],
  "trap": {
    "trigger": "Morning good",
    "message": "Diqqat! To'g'ri javob: 'Good morning'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U00_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Xayrli tong. Inglizcha yozing.",
  "focus_pattern": "Good morning",
  "accepted_patterns": [
    "Good morning",
    "good morning"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Good morning' iborasidan foydalaning."
}
```

#### Target V_U00_L01_yes

Yes — Ha

Dialogue reference: {"dialogue_id": "U00_L01_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "Yes, good morning."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ha?",
  "audio": "",
  "uz_mirror_answer": "Ha",
  "hybrid_answer": "**Yes**.",
  "en_canonical": "Yes.",
  "syntax_scaffold": "Ha"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ha.",
      "options": [
        {
          "label": "Yes",
          "value": "1",
          "correct": true
        },
        {
          "label": "Yeah",
          "value": "2",
          "correct": false
        },
        {
          "label": "No",
          "value": "3",
          "correct": false
        },
        {
          "label": "Is",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Yes.",
  "highlight_tokens": [
    "Yes"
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
  "grammar_token": "Yes",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Register error. Forces A1 learners to lock in the standard baseline.",
  "mini_rule": "Yes"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Yes.",
      "uz": "Ha",
      "is_anchor": true,
      "source_dialogue": "U00_L01_D01",
      "source_line": 2,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Ha",
  "model_answer": "Yes",
  "accepted_answers": [
    "Yes",
    "Yes.",
    "yes"
  ],
  "hints": [],
  "trap": {
    "trigger": "Yeah",
    "message": "Diqqat! To'g'ri javob: 'Yes'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U00_L01_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Ha. Inglizcha yozing.",
  "focus_pattern": "Yes",
  "accepted_patterns": [
    "Yes",
    "yes"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Yes' iborasidan foydalaning."
}
```

#### Target V_U00_L01_no

No — Yo'q

Dialogue reference: {"dialogue_id": "U00_L01_D01", "line_index": 4, "speaker": "Adam", "bubble_text": "No. Good morning."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Yo'q?",
  "audio": "",
  "uz_mirror_answer": "Yo'q",
  "hybrid_answer": "**No**.",
  "en_canonical": "No.",
  "syntax_scaffold": "Yo'q"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Yo'q.",
      "options": [
        {
          "label": "No",
          "value": "1",
          "correct": true
        },
        {
          "label": "Not",
          "value": "2",
          "correct": false
        },
        {
          "label": "Yes",
          "value": "3",
          "correct": false
        },
        {
          "label": "Don't",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "No.",
  "highlight_tokens": [
    "No"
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
  "grammar_token": "No",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Grammatical function confusion. Uzbek uses \"yo'q\" for both \"no\" and \"not\".",
  "mini_rule": "No"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "No.",
      "uz": "Yo'q",
      "is_anchor": true,
      "source_dialogue": "U00_L01_D01",
      "source_line": 4,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Yo'q",
  "model_answer": "No",
  "accepted_answers": [
    "No",
    "No.",
    "no"
  ],
  "hints": [],
  "trap": {
    "trigger": "Not",
    "message": "Diqqat! To'g'ri javob: 'No'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U00_L01_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Yo'q. Inglizcha yozing.",
  "focus_pattern": "No",
  "accepted_patterns": [
    "No",
    "no"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'No' iborasidan foydalaning."
}
```

#### Target V_U00_L01_goodbye

Goodbye — Xayr

Dialogue reference: {"dialogue_id": "U00_L01_D01", "line_index": 6, "speaker": "Adam", "bubble_text": "Goodbye."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Xayr?",
  "audio": "",
  "uz_mirror_answer": "Xayr",
  "hybrid_answer": "**Goodbye**.",
  "en_canonical": "Goodbye.",
  "syntax_scaffold": "Xayr"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Xayr.",
      "options": [
        {
          "label": "Goodbye",
          "value": "1",
          "correct": true
        },
        {
          "label": "Good bye",
          "value": "2",
          "correct": false
        },
        {
          "label": "Bye good",
          "value": "3",
          "correct": false
        },
        {
          "label": "Hello",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Goodbye.",
  "highlight_tokens": [
    "Goodbye"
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
  "grammar_token": "Goodbye",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Spelling fragmentation. Uzbek learners segment the compound word when reading English.",
  "mini_rule": "Goodbye"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Goodbye.",
      "uz": "Xayr",
      "is_anchor": true,
      "source_dialogue": "U00_L01_D01",
      "source_line": 6,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Xayr",
  "model_answer": "Goodbye",
  "accepted_answers": [
    "Goodbye",
    "Goodbye.",
    "goodbye"
  ],
  "hints": [],
  "trap": {
    "trigger": "Good bye",
    "message": "Diqqat! To'g'ri javob: 'Goodbye'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U00_L01_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Xayr. Inglizcha yozing.",
  "focus_pattern": "Goodbye",
  "accepted_patterns": [
    "Goodbye",
    "goodbye"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Goodbye' iborasidan foydalaning."
}
```

#### Target V_U00_L01_good_evening

Good evening — Xayrli kech

Dialogue reference: {"dialogue_id": "U00_L01_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "Good evening?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Xayrli kech?",
  "audio": "",
  "uz_mirror_answer": "Xayrli kech",
  "hybrid_answer": "**Good evening**.",
  "en_canonical": "Good evening.",
  "syntax_scaffold": "Xayrli kech"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Xayrli kech.",
      "options": [
        {
          "label": "Good evening",
          "value": "1",
          "correct": true
        },
        {
          "label": "Good night",
          "value": "2",
          "correct": false
        },
        {
          "label": "Evening good",
          "value": "3",
          "correct": false
        },
        {
          "label": "Good morning",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Good evening.",
  "highlight_tokens": [
    "Good evening"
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
  "grammar_token": "Good evening",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Pragmatic transfer. Uzbek learners often use \"Good night\" as a greeting.",
  "mini_rule": "Good evening"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Good evening.",
      "uz": "Xayrli kech",
      "is_anchor": true,
      "source_dialogue": "U00_L01_D01",
      "source_line": 3,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Xayrli kech",
  "model_answer": "Good evening",
  "accepted_answers": [
    "Good evening",
    "Good evening.",
    "good evening"
  ],
  "hints": [],
  "trap": {
    "trigger": "Good night",
    "message": "Diqqat! To'g'ri javob: 'Good evening'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U00_L01_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Xayrli kech. Inglizcha yozing.",
  "focus_pattern": "Good evening",
  "accepted_patterns": [
    "Good evening",
    "good evening"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Good evening' iborasidan foydalaning."
}
```

## U01 — Identity & Introductions

Grammar focus: to be — 1st/2nd/3rd person

### U01_L01 — Identity & Introductions

Grammar target: Identity & Introductions

#### Dialogue U01_L01_D01

Setting: School hallway.

Context: {"who": "Adam and Sara", "situation": "Meeting for the first time and struggling slightly with the language.", "where": "School hallway.", "when": "Morning."}

- **0. Adam** — Excuse me. Hello\!
  - UZ: Kechirasiz. Salom\!
  - Mirror: Kechirasiz. Salom\!
  - Audio ID: U01_L01_D01_L0
- **1. Sara** — Oh, hello. Good morning\!
  - UZ: Oh, salom. Xayrli tong\!
  - Mirror: Oh, salom. Xayrli tong\!
  - Audio ID: U01_L01_D01_L1
- **2. Adam** — My name is Adam.
  - UZ: Mening ismim Adam.
  - Mirror: Mening ismim [is] Adam.
  - Audio ID: U01_L01_D01_L2
- **3. Sara** — Hello, Adam. I am Sara.
  - UZ: Salom, Adam. Men Saraman.
  - Mirror: Salom, Adam. Men [am] Sara.
  - Audio ID: U01_L01_D01_L3
- **4. Adam** — I am a student.
  - UZ: Men talabaman.
  - Mirror: Men [am] bir talaba.
  - Audio ID: U01_L01_D01_L4
- **5. Sara** — Sorry, I don't understand.
  - UZ: Kechirasiz, men tushunmayapman.
  - Mirror: Kechirasiz, [men tushunmayapman].
  - Audio ID: U01_L01_D01_L5
- **6. Adam** — I am a student.
  - UZ: Men talabaman.
  - Mirror: Men [am] bir talaba.
  - Audio ID: U01_L01_D01_L6
- **7. Sara** — Ah, yes\! I am a student.
  - UZ: A, ha\! Men talabaman.
  - Mirror: A, ha\! Men [am] bir talaba.
  - Audio ID: U01_L01_D01_L7

#### Target V_U01_L01_my_name_is

My name is — Mening ismim

Dialogue reference: {"dialogue_id": "U01_L01_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "My name is Adam."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Mening ismim?",
  "audio": "",
  "uz_mirror_answer": "Mening ismim [is]",
  "hybrid_answer": "**My name is**.",
  "en_canonical": "My name is.",
  "syntax_scaffold": "Mening ismim [is]"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L01_i_am

I am — Men ...man

Dialogue reference: {"dialogue_id": "U01_L01_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "Hello, Adam. I am Sara."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men ...man?",
  "audio": "",
  "uz_mirror_answer": "Men [am]",
  "hybrid_answer": "**I am**.",
  "en_canonical": "I am.",
  "syntax_scaffold": "Men [am]"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L01_a_student

a student — talaba

Dialogue reference: {"dialogue_id": "U01_L01_D01", "line_index": 4, "speaker": "Adam", "bubble_text": "I am a student."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: talaba?",
  "audio": "",
  "uz_mirror_answer": "bir talaba",
  "hybrid_answer": "**a student**.",
  "en_canonical": "a student.",
  "syntax_scaffold": "bir talaba"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L01_i_am_a_student

I am a student — Men talabaman

Dialogue reference: {"dialogue_id": "U01_L01_D01", "line_index": 4, "speaker": "Adam", "bubble_text": "I am a student."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men talabaman?",
  "audio": "",
  "uz_mirror_answer": "Men [am] bir talaba",
  "hybrid_answer": "**I am a student**.",
  "en_canonical": "I am a student.",
  "syntax_scaffold": "Men [am] bir talaba"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U01_L02 — Interaction & Roles

Grammar target: Interaction & Roles

#### Dialogue U01_L02_D01

Setting: Inside a classroom.

Context: {"who": "Daniel, Nora, and Mr. Joseph", "situation": "Introductions on the first day of class involving the teacher.", "where": "Inside a classroom.", "when": "Morning."}

- **0. Daniel** — Good morning. I am Daniel.
  - UZ: Xayrli tong. Men Danielman.
  - Mirror: Xayrli tong. Men [am] Daniel.
  - Audio ID: U01_L02_D01_L0
- **1. Nora** — Hello, Daniel. I am Nora.
  - UZ: Salom, Daniel. Men Noraman.
  - Mirror: Salom, Daniel. Men [am] Nora.
  - Audio ID: U01_L02_D01_L1
- **2. Daniel** — Nice to meet you, Nora.
  - UZ: Tanishganimdan xursandman, Nora.
  - Mirror: Tanishganimdan xursandman, Nora.
  - Audio ID: U01_L02_D01_L2
- **3. Nora** — Nice to meet you. Are you a student?
  - UZ: Tanishganimdan xursandman. Siz talabasizmi?
  - Mirror: Tanishganimdan xursandman. [Siz talabasizmi?]
  - Audio ID: U01_L02_D01_L3
- **4. Daniel** — Yes, I am a student. You are a student too.
  - UZ: Ha, men talabaman. Siz ham talabasiz.
  - Mirror: Ha, men [am] bir talaba. Siz [are] bir talaba ham.
  - Audio ID: U01_L02_D01_L4
- **5. Nora** — Excuse me, is he a student?
  - UZ: Kechirasiz, u talabami?
  - Mirror: Kechirasiz, [u talabami?]
  - Audio ID: U01_L02_D01_L5
- **6. Daniel** — No, he is not. He is a teacher.
  - UZ: Yo'q, u unday emas. U o'qituvchi.
  - Mirror: Yo'q, u [is] emas. U [is] bir o'qituvchi.
  - Audio ID: U01_L02_D01_L6
- **7. Mr. Joseph** — Hello\! Yes, I am your teacher.
  - UZ: Salom\! Ha, men sizning o'qituvchingizman.
  - Mirror: Salom\! Ha, men [am] sizning o'qituvchi.
  - Audio ID: U01_L02_D01_L7
- **8. Mr. Joseph** — Sara is not here today. She is in my other class.
  - UZ: Sara bugun bu yerda yo'q. U mening boshqa sinfimda.
  - Mirror: Sara is not here today. [U] in my other class.
  - Audio ID: U01_L02_D01_L8

#### Target V_U01_L02_nice_to_meet_you

nice to meet you — Tanishganimdan xursandman

Dialogue reference: {"dialogue_id": "U01_L02_D01", "line_index": 2, "speaker": "Daniel", "bubble_text": "Nice to meet you, Nora."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Tanishganimdan xursandman?",
  "audio": "",
  "uz_mirror_answer": "Tanishganimdan xursandman",
  "hybrid_answer": "**nice to meet you**.",
  "en_canonical": "nice to meet you.",
  "syntax_scaffold": "Tanishganimdan xursandman"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L02_you_are

you are — Siz ...siz

Dialogue reference: {"dialogue_id": "U01_L02_D01", "line_index": 4, "speaker": "Daniel", "bubble_text": "Yes, I am a student. You are a student too."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Siz ...siz?",
  "audio": "",
  "uz_mirror_answer": "Siz [are]",
  "hybrid_answer": "**you are**.",
  "en_canonical": "you are.",
  "syntax_scaffold": "Siz [are]"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L02_a_teacher

a teacher — o'qituvchi

Dialogue reference: {"dialogue_id": "U01_L02_D01", "line_index": 8, "speaker": "Mr. Joseph", "bubble_text": "Sara is not here today. She is in my other class."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: o'qituvchi?",
  "audio": "",
  "uz_mirror_answer": "bir o'qituvchi",
  "hybrid_answer": "**a teacher**.",
  "en_canonical": "a teacher.",
  "syntax_scaffold": "bir o'qituvchi"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L02_he_is

he is — U ... (erkak kishiga nisbatan)

Dialogue reference: {"dialogue_id": "U01_L02_D01", "line_index": 6, "speaker": "Daniel", "bubble_text": "No, he is not. He is a teacher."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U ... (erkak kishiga nisbatan)?",
  "audio": "",
  "uz_mirror_answer": "U [is]",
  "hybrid_answer": "**he is**.",
  "en_canonical": "he is.",
  "syntax_scaffold": "U [is]"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L02_she_is

she is — U ... (ayol kishiga nisbatan)

Dialogue reference: {"dialogue_id": "U01_L02_D01", "line_index": 6, "speaker": "Daniel", "bubble_text": "No, he is not. He is a teacher."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U ... (ayol kishiga nisbatan)?",
  "audio": "",
  "uz_mirror_answer": "U [is]",
  "hybrid_answer": "**she is**.",
  "en_canonical": "she is.",
  "syntax_scaffold": "U [is]"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L02_your

your — sizning

Dialogue reference: {"dialogue_id": "U01_L02_D01", "line_index": 7, "speaker": "Mr. Joseph", "bubble_text": "Hello\\! Yes, I am your teacher."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: sizning?",
  "audio": "",
  "uz_mirror_answer": "sizning",
  "hybrid_answer": "**your**.",
  "en_canonical": "your.",
  "syntax_scaffold": "sizning"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U01_L03 — Family & Plurals

Grammar target: Family & Plurals

#### Dialogue U01_L03_D01

Setting: School cafeteria.

Context: {"who": "Nora and Daniel", "situation": "Looking at family photos and identifying people.", "where": "School cafeteria.", "when": "Morning."}

- **0. Nora** — Good morning, Daniel. Who are they?
  - UZ: Xayrli tong, Daniel. Ular kim?
  - Mirror: Xayrli tong, Daniel. [Ular kim?]
  - Audio ID: U01_L03_D01_L0
- **1. Daniel** — Hello, Nora. They are my brother and my sister.
  - UZ: Salom, Nora. Ular mening akam va mening singlim.
  - Mirror: Salom, Nora. Ular [are] mening akam va mening singlim.
  - Audio ID: U01_L03_D01_L1
- **2. Nora** — Are they students? We are students.
  - UZ: Ular talabalarmi? Biz talabamiz.
  - Mirror: [Ular talabalarmi?] Biz [are] students.
  - Audio ID: U01_L03_D01_L2
- **3. Daniel** — Yes, they are students.
  - UZ: Ha, ular talabalar.
  - Mirror: Ha, ular [are] students.
  - Audio ID: U01_L03_D01_L3
- **4. Nora** — Look at Adam. Is Mr. Joseph his father?
  - UZ: Adamga qarang. Janob Joseph uning otasimi?
  - Mirror: Look at Adam. [Janob Joseph uning otasimi?]
  - Audio ID: U01_L03_D01_L4
- **5. Daniel** — Yes, his father is a teacher.
  - UZ: Ha, uning otasi o'qituvchi.
  - Mirror: Ha, uning otasi [is] bir o'qituvchi.
  - Audio ID: U01_L03_D01_L5
- **6. Nora** — And Sara? Is her mother a teacher?
  - UZ: Va Sara? Uning onasi o'qituvchimi?
  - Mirror: Va Sara? [Uning onasi o'qituvchimi?]
  - Audio ID: U01_L03_D01_L6
- **7. Daniel** — Yes, her mother is a teacher too.
  - UZ: Ha, uning onasi ham o'qituvchi.
  - Mirror: Ha, uning onasi [is] bir o'qituvchi ham.
  - Audio ID: U01_L03_D01_L7

#### Target V_U01_L03_we_are

we are — Biz ...miz

Dialogue reference: {"dialogue_id": "U01_L03_D01", "line_index": 2, "speaker": "Nora", "bubble_text": "Are they students? We are students."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Biz ...miz?",
  "audio": "",
  "uz_mirror_answer": "Biz [are]",
  "hybrid_answer": "**we are**.",
  "en_canonical": "we are.",
  "syntax_scaffold": "Biz [are]"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L03_they_are

they are — Ular ...dirlar

Dialogue reference: {"dialogue_id": "U01_L03_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hello, Nora. They are my brother and my sister."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ular ...dirlar?",
  "audio": "",
  "uz_mirror_answer": "Ular [are]",
  "hybrid_answer": "**they are**.",
  "en_canonical": "they are.",
  "syntax_scaffold": "Ular [are]"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L03_his_father

his father — uning otasi (o'g'il bolaning)

Dialogue reference: {"dialogue_id": "U01_L03_D01", "line_index": 4, "speaker": "Nora", "bubble_text": "Look at Adam. Is Mr. Joseph his father?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: uning otasi (o'g'il bolaning)?",
  "audio": "",
  "uz_mirror_answer": "uning otasi",
  "hybrid_answer": "**his father**.",
  "en_canonical": "his father.",
  "syntax_scaffold": "uning otasi"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L03_her_mother

her mother — uning onasi (qiz bolaning)

Dialogue reference: {"dialogue_id": "U01_L03_D01", "line_index": 6, "speaker": "Nora", "bubble_text": "And Sara? Is her mother a teacher?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: uning onasi (qiz bolaning)?",
  "audio": "",
  "uz_mirror_answer": "uning onasi",
  "hybrid_answer": "**her mother**.",
  "en_canonical": "her mother.",
  "syntax_scaffold": "uning onasi"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L03_my_brother

my brother — mening akam

Dialogue reference: {"dialogue_id": "U01_L03_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hello, Nora. They are my brother and my sister."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: mening akam?",
  "audio": "",
  "uz_mirror_answer": "mening akam",
  "hybrid_answer": "**my brother**.",
  "en_canonical": "my brother.",
  "syntax_scaffold": "mening akam"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_L03_my_sister

my sister — mening singlim

Dialogue reference: {"dialogue_id": "U01_L03_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hello, Nora. They are my brother and my sister."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: mening singlim?",
  "audio": "",
  "uz_mirror_answer": "mening singlim",
  "hybrid_answer": "**my sister**.",
  "en_canonical": "my sister.",
  "syntax_scaffold": "mening singlim"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

## U01_PLUS — Possession with HAVE/HAS

Grammar focus: have/has — affirmative, negative, interrogative

### U01_PLUS_L01 — Possession with HAVE/HAS

Grammar target: Possession with HAVE/HAS

#### Dialogue U01_PLUS_L01_D01

Setting: School hallway.

Context: {"who": "Adam and Daniel", "situation": "Comparing what they brought to school and observing the teacher.", "where": "School hallway.", "when": "Morning."}

- **0. Adam** — Good morning, Daniel. I have a book and a bag.
  - UZ: Xayrli tong, Daniel. Menda kitob va sumka bor.
  - Mirror: Good morning, Daniel. [Menda bor] a book and a bag.
  - Audio ID: U01_PLUS_L01_D01_L0
- **1. Daniel** — Hello, Adam. I have a bag too.
  - UZ: Salom, Adam. Menda ham sumka bor.
  - Mirror: Hello, Adam. [Menda bor] a bag too.
  - Audio ID: U01_PLUS_L01_D01_L1
- **2. Adam** — Look at Mr. Joseph. He has a car.
  - UZ: Janob Josephga qarang. Unda mashina bor.
  - Mirror: Look at Mr. Joseph. [Unda bor] a car.
  - Audio ID: U01_PLUS_L01_D01_L2
- **3. Daniel** — Yes, he is a teacher. He has a house and a car.
  - UZ: Ha, u o'qituvchi. Unda uy va mashina bor.
  - Mirror: Yes, he is a teacher. [Unda bor] a house and a car.
  - Audio ID: U01_PLUS_L01_D01_L3
- **4. Adam** — We are students. We have books.
  - UZ: Biz talabamiz. Bizda kitoblar bor.
  - Mirror: We are students. [Bizda bor] books.
  - Audio ID: U01_PLUS_L01_D01_L4
- **5. Daniel** — Sara is a student too. She has a book.
  - UZ: Sara ham talaba. Unda kitob bor.
  - Mirror: Sara is a student too. [Unda bor] a book.
  - Audio ID: U01_PLUS_L01_D01_L5
- **6. Adam** — Yes. They have a car, and we have books\!
  - UZ: Ha. Ularda mashina bor, va bizda kitoblar bor\!
  - Mirror: Yes. [Ularda bor] a car, and [bizda bor] books\!
  - Audio ID: U01_PLUS_L01_D01_L6
- **7. Daniel** — That is good. Goodbye.
  - UZ: Bu yaxshi. Xayr.
  - Mirror: That is good. Xayr.
  - Audio ID: U01_PLUS_L01_D01_L7

#### Target V_U01_PLUS_L01_i_have

I have — Menda bor

Dialogue reference: {"dialogue_id": "U01_PLUS_L01_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Good morning, Daniel. I have a book and a bag."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Menda bor?",
  "audio": "",
  "uz_mirror_answer": "[Menda bor] → I have",
  "hybrid_answer": "**I have**.",
  "en_canonical": "I have.",
  "syntax_scaffold": "[Menda bor] → I have"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L01_he_has

he has — Unda bor (erkak kishida)

Dialogue reference: {"dialogue_id": "U01_PLUS_L01_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "Look at Mr. Joseph. He has a car."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Unda bor (erkak kishida)?",
  "audio": "",
  "uz_mirror_answer": "[Unda bor] → he has",
  "hybrid_answer": "**he has**.",
  "en_canonical": "he has.",
  "syntax_scaffold": "[Unda bor] → he has"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L01_a_book

a book — kitob

Dialogue reference: {"dialogue_id": "U01_PLUS_L01_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Good morning, Daniel. I have a book and a bag."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: kitob?",
  "audio": "",
  "uz_mirror_answer": "bir kitob",
  "hybrid_answer": "**a book**.",
  "en_canonical": "a book.",
  "syntax_scaffold": "bir kitob"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L01_a_bag

a bag — sumka

Dialogue reference: {"dialogue_id": "U01_PLUS_L01_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Good morning, Daniel. I have a book and a bag."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: sumka?",
  "audio": "",
  "uz_mirror_answer": "bir sumka",
  "hybrid_answer": "**a bag**.",
  "en_canonical": "a bag.",
  "syntax_scaffold": "bir sumka"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L01_a_car

a car — mashina

Dialogue reference: {"dialogue_id": "U01_PLUS_L01_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "Look at Mr. Joseph. He has a car."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: mashina?",
  "audio": "",
  "uz_mirror_answer": "bir mashina",
  "hybrid_answer": "**a car**.",
  "en_canonical": "a car.",
  "syntax_scaffold": "bir mashina"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L01_a_house

a house — uy

Dialogue reference: {"dialogue_id": "U01_PLUS_L01_D01", "line_index": 3, "speaker": "Daniel", "bubble_text": "Yes, he is a teacher. He has a house and a car."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: uy?",
  "audio": "",
  "uz_mirror_answer": "bir uy",
  "hybrid_answer": "**a house**.",
  "en_canonical": "a house.",
  "syntax_scaffold": "bir uy"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U01_PLUS_L02 — Negative Possession

Grammar target: Negative Possession

#### Dialogue U01_PLUS_L02_D01

Setting: Inside the classroom.

Context: {"who": "Sara and Daniel", "situation": "Preparing for class and realizing they are missing supplies.", "where": "Inside the classroom.", "when": "Morning."}

- **0. Sara** — Good morning, Daniel. Excuse me, I don't have a pen.
  - UZ: Xayrli tong, Daniel. Kechirasiz, menda ruchka yo'q.
  - Mirror: Good morning, Daniel. Excuse me, [menda yo'q] a pen.
  - Audio ID: U01_PLUS_L02_D01_L0
- **1. Daniel** — Hello, Sara. Sorry\! I don't have a pen. I have a computer.
  - UZ: Salom, Sara. Kechirasiz\! Menda ruchka yo'q. Menda kompyuter bor.
  - Mirror: Hello, Sara. Sorry\! [Menda yo'q] a pen. [Menda bor] a computer.
  - Audio ID: U01_PLUS_L02_D01_L1
- **2. Sara** — I have a computer too.
  - UZ: Menda ham kompyuter bor.
  - Mirror: [Menda bor] a computer too.
  - Audio ID: U01_PLUS_L02_D01_L2
- **3. Daniel** — Look at Adam. He has a bag.
  - UZ: Adamga qarang. Unda sumka bor.
  - Mirror: Look at Adam. [Unda bor] a bag.
  - Audio ID: U01_PLUS_L02_D01_L3
- **4. Sara** — Yes. He has a bag and a phone.
  - UZ: Ha. Unda sumka va telefon bor.
  - Mirror: Yes. [Unda bor] a bag and a phone.
  - Audio ID: U01_PLUS_L02_D01_L4
- **5. Daniel** — But he doesn't have a book\!
  - UZ: Lekin unda kitob yo'q\!
  - Mirror: But [unda yo'q] a book\!
  - Audio ID: U01_PLUS_L02_D01_L5
- **6. Sara** — Yes, he doesn't have a book. He is a student, but he doesn't have a book.
  - UZ: Ha, unda kitob yo'q. U talaba, lekin unda kitob yo'q.
  - Mirror: Yes, [unda yo'q] a book. He is a student, but [unda yo'q] a book.
  - Audio ID: U01_PLUS_L02_D01_L6
- **7. Daniel** — I have a book, but I don't have a pen.
  - UZ: Menda kitob bor, lekin menda ruchka yo'q.
  - Mirror: [Menda bor] a book, but [menda yo'q] a pen.
  - Audio ID: U01_PLUS_L02_D01_L7
- **8. Sara** — And I have a dog at home, but I don't have a cat!
  - UZ: Menda uyda it bor, lekin mushuk yo'q!
  - Mirror: And [Menda] a dog at home, but [menda yo'q] a cat!
  - Audio ID: U01_PLUS_L02_D01_L8

#### Target V_U01_PLUS_L02_i_don_t_have

I don't have — Menda yo'q

Dialogue reference: {"dialogue_id": "U01_PLUS_L02_D01", "line_index": 0, "speaker": "Sara", "bubble_text": "Good morning, Daniel. Excuse me, I don't have a pen."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Menda yo'q?",
  "audio": "",
  "uz_mirror_answer": "[Menda yo'q] → I don't have",
  "hybrid_answer": "**I don't have**.",
  "en_canonical": "I don't have.",
  "syntax_scaffold": "[Menda yo'q] → I don't have"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L02_he_doesn_t_have

he doesn't have — Unda yo'q (erkak kishida)

Dialogue reference: {"dialogue_id": "U01_PLUS_L02_D01", "line_index": 5, "speaker": "Daniel", "bubble_text": "But he doesn't have a book\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Unda yo'q (erkak kishida)?",
  "audio": "",
  "uz_mirror_answer": "[Unda yo'q] → he doesn't have",
  "hybrid_answer": "**he doesn't have**.",
  "en_canonical": "he doesn't have.",
  "syntax_scaffold": "[Unda yo'q] → he doesn't have"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L02_a_pen

a pen — ruchka

Dialogue reference: {"dialogue_id": "U01_PLUS_L02_D01", "line_index": 0, "speaker": "Sara", "bubble_text": "Good morning, Daniel. Excuse me, I don't have a pen."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ruchka?",
  "audio": "",
  "uz_mirror_answer": "bir ruchka",
  "hybrid_answer": "**a pen**.",
  "en_canonical": "a pen.",
  "syntax_scaffold": "bir ruchka"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L02_a_phone

a phone — telefon

Dialogue reference: {"dialogue_id": "U01_PLUS_L02_D01", "line_index": 4, "speaker": "Sara", "bubble_text": "Yes. He has a bag and a phone."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: telefon?",
  "audio": "",
  "uz_mirror_answer": "bir telefon",
  "hybrid_answer": "**a phone**.",
  "en_canonical": "a phone.",
  "syntax_scaffold": "bir telefon"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L02_a_computer

a computer — kompyuter

Dialogue reference: {"dialogue_id": "U01_PLUS_L02_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hello, Sara. Sorry\\! I don't have a pen. I have a computer."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: kompyuter?",
  "audio": "",
  "uz_mirror_answer": "bir kompyuter",
  "hybrid_answer": "**a computer**.",
  "en_canonical": "a computer.",
  "syntax_scaffold": "bir kompyuter"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L02_a_dog

a dog — it (kuchuk)

Dialogue reference: {"dialogue_id": "U01_PLUS_L02_D01", "line_index": 8, "speaker": "Sara", "bubble_text": "And I have a dog at home, but I don't have a cat!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: it (kuchuk)?",
  "audio": "",
  "uz_mirror_answer": "bir it",
  "hybrid_answer": "**a dog**.",
  "en_canonical": "a dog.",
  "syntax_scaffold": "bir it"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U01_PLUS_L03 — Questions with HAVE

Grammar target: Questions with HAVE

#### Dialogue U01_PLUS_L03_D01

Setting: School hallway.

Context: {"who": "Nora and Adam", "situation": "Discussing animals during a break.", "where": "School hallway.", "when": "Morning."}

- **0. Nora** — Hello, Adam. I have a dog. Do you have a pet?
  - UZ: Salom, Adam. Menda it bor. Sizda uy hayvoni bormi?
  - Mirror: Hello, Adam. [Menda bor] a dog. [Sizda bormi?] a pet?
  - Audio ID: U01_PLUS_L03_D01_L0
- **1. Adam** — Yes, I do. I have a cat.
  - UZ: Ha, menda bor. Menda mushuk bor.
  - Mirror: [Ha, menda bor]. [Menda bor] a cat.
  - Audio ID: U01_PLUS_L03_D01_L1
- **2. Nora** — A cat? That is good. I love my dog.
  - UZ: Mushukmi? Bu yaxshi. Men itimni yaxshi ko'raman.
  - Mirror: A cat? That is good. I love my dog.
  - Audio ID: U01_PLUS_L03_D01_L2
- **3. Adam** — Does Sara have a pet?
  - UZ: Sarada uy hayvoni bormi?
  - Mirror: [Sarada bormi?] a pet?
  - Audio ID: U01_PLUS_L03_D01_L3
- **4. Nora** — No, she doesn't. She doesn't have a dog, and she doesn't have a cat.
  - UZ: Yo'q, unda yo'q. Unda it ham yo'q, va unda mushuk ham yo'q.
  - Mirror: No, [unda yo'q]. [Unda yo'q] a dog, and [unda yo'q] a cat.
  - Audio ID: U01_PLUS_L03_D01_L4
- **5. Adam** — Look at Mr. Joseph. Does he have a pet?
  - UZ: Janob Josephga qarang. Unda uy hayvoni bormi?
  - Mirror: Look at Mr. Joseph. [Unda bormi?] a pet?
  - Audio ID: U01_PLUS_L03_D01_L5
- **6. Nora** — Sorry, I don't know.
  - UZ: Kechirasiz, men bilmayman.
  - Mirror: Sorry, I don't know.
  - Audio ID: U01_PLUS_L03_D01_L6
- **7. Adam** — Excuse me, Mr. Joseph\! Do you have a dog?
  - UZ: Kechirasiz, Janob Joseph\! Sizda it bormi?
  - Mirror: Excuse me, Mr. Joseph\! [Sizda bormi?] a dog?
  - Audio ID: U01_PLUS_L03_D01_L7
- **8. Mr. Joseph** — Yes, I do\! I have a dog and a cat.
  - UZ: Ha, menda bor\! Menda it va mushuk bor.
  - Mirror: [Ha, menda bor\!] [Menda bor] a dog and a cat.
  - Audio ID: U01_PLUS_L03_D01_L8

#### Target V_U01_PLUS_L03_do_you_have

Do you have — Sizda bormi

Dialogue reference: {"dialogue_id": "U01_PLUS_L03_D01", "line_index": 0, "speaker": "Nora", "bubble_text": "Hello, Adam. I have a dog. Do you have a pet?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Sizda bormi?",
  "audio": "",
  "uz_mirror_answer": "[Sizda bormi?] → Do you have",
  "hybrid_answer": "**Do you have**.",
  "en_canonical": "Do you have.",
  "syntax_scaffold": "[Sizda bormi?] → Do you have"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L03_does_she_have

Does she have — Unda bormi (ayol kishida)

Dialogue reference: {"dialogue_id": "U01_PLUS_L03_D01", "line_index": 0, "speaker": "Nora", "bubble_text": "Hello, Adam. I have a dog. Do you have a pet?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Unda bormi (ayol kishida)?",
  "audio": "",
  "uz_mirror_answer": "[Unda bormi?] → Does she have",
  "hybrid_answer": "**Does she have**.",
  "en_canonical": "Does she have.",
  "syntax_scaffold": "[Unda bormi?] → Does she have"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L03_yes_i_do

Yes, I do — Ha, menda bor

Dialogue reference: {"dialogue_id": "U01_PLUS_L03_D01", "line_index": 1, "speaker": "Adam", "bubble_text": "Yes, I do. I have a cat."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ha, menda bor?",
  "audio": "",
  "uz_mirror_answer": "[Ha, menda bor] → Yes, I do",
  "hybrid_answer": "**Yes, I do**.",
  "en_canonical": "Yes, I do.",
  "syntax_scaffold": "[Ha, menda bor] → Yes, I do"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L03_no_i_don_t

No, I don't — Yo'q, menda yo'q

Dialogue reference: {"dialogue_id": "U01_PLUS_L03_D01", "line_index": 6, "speaker": "Nora", "bubble_text": "Sorry, I don't know."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Yo'q, menda yo'q?",
  "audio": "",
  "uz_mirror_answer": "[Yo'q, menda yo'q] → No, I don't",
  "hybrid_answer": "**No, I don't**.",
  "en_canonical": "No, I don't.",
  "syntax_scaffold": "[Yo'q, menda yo'q] → No, I don't"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L03_a_cat

a cat — mushuk

Dialogue reference: {"dialogue_id": "U01_PLUS_L03_D01", "line_index": 1, "speaker": "Adam", "bubble_text": "Yes, I do. I have a cat."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: mushuk?",
  "audio": "",
  "uz_mirror_answer": "bir mushuk",
  "hybrid_answer": "**a cat**.",
  "en_canonical": "a cat.",
  "syntax_scaffold": "bir mushuk"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U01_PLUS_L03_a_pet

a pet — uy hayvoni

Dialogue reference: {"dialogue_id": "U01_PLUS_L03_D01", "line_index": 0, "speaker": "Nora", "bubble_text": "Hello, Adam. I have a dog. Do you have a pet?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: uy hayvoni?",
  "audio": "",
  "uz_mirror_answer": "bir uy hayvoni",
  "hybrid_answer": "**a pet**.",
  "en_canonical": "a pet.",
  "syntax_scaffold": "bir uy hayvoni"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

## U02 — Daily Routines

Grammar focus: Present Simple

### U02_L01 — Morning Routine

Grammar target: Morning Routine

#### Dialogue U02_L01_D01

Setting: School hallway.

Context: {"who": "Adam and Daniel", "situation": "Talking about their morning habits.", "where": "School hallway.", "when": "Morning."}

- **0. Adam** — Hello, Daniel. Are you tired?
  - UZ: Salom, Daniel. Siz charchaganmisiz?
  - Mirror: Salom, Daniel. Siz charchaganmisiz?
  - Audio ID: U02_L01_D01_L0
- **1. Daniel** — Good morning. Yes, I am tired. I wake up at seven.
  - UZ: Xayrli tong. Ha, men charchaganman. Men soat yettida uyg'onaman.
  - Mirror: Good morning. Yes, I am tired. I [uyg'onaman] [soat yettida].
  - Audio ID: U02_L01_D01_L1
- **2. Adam** — At seven? I wake up in the morning, but not at seven!
  - UZ: Soat yettidami? Men ertalab uyg'onaman, lekin soat yettida emas!
  - Mirror: [Soat yettida?] I [uyg'onaman] [ertalab], but not [soat yettida]!
  - Audio ID: U02_L01_D01_L2
- **3. Daniel** — My father wakes up at seven too. He leaves the house early.
  - UZ: Mening otam ham soat yettida uyg'onadi. U uydan erta chiqadi.
  - Mirror: My father [uyg'onadi] [soat yettida] too. He [chiqadi] the house early.
  - Audio ID: U02_L01_D01_L3
- **4. Adam** — I get dressed, and I have breakfast.
  - UZ: Men kiyinaman va men nonushta qilaman.
  - Mirror: I [kiyinaman], and I [nonushta qilaman].
  - Audio ID: U02_L01_D01_L4
- **5. Daniel** — Is your breakfast good?
  - UZ: Sizning nonushtangiz yaxshimi?
  - Mirror: Is your breakfast good?
  - Audio ID: U02_L01_D01_L5
- **6. Adam** — Yes. Then I leave the house.
  - UZ: Ha. Keyin men uydan chiqaman.
  - Mirror: Yes. Then I [uydan chiqaman].
  - Audio ID: U02_L01_D01_L6
- **7. Daniel** — You are lucky.
  - UZ: Siz omadlisiz.
  - Mirror: You are lucky.
  - Audio ID: U02_L01_D01_L7

#### Target V_U02_L01_i_wake_up

I wake up — Men uyg'onaman

Dialogue reference: {"dialogue_id": "U02_L01_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Good morning. Yes, I am tired. I wake up at seven."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men uyg'onaman?",
  "audio": "",
  "uz_mirror_answer": "Men uyg'onaman",
  "hybrid_answer": "**I wake up**.",
  "en_canonical": "I wake up.",
  "syntax_scaffold": "Men uyg'onaman"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U uyg'onadi.",
      "options": [
        {
          "label": "He wakes up",
          "value": "1",
          "correct": true
        },
        {
          "label": "He wake up",
          "value": "2",
          "correct": false
        },
        {
          "label": "He is wake up",
          "value": "3",
          "correct": false
        },
        {
          "label": "He waking up",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I wake up.",
  "highlight_tokens": [
    "I wake up"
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
  "grammar_token": "I wake up",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L5 — 3rd person singular agreement drop.",
  "mini_rule": "I wake up"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I wake up.",
      "uz": "Men uyg'onaman",
      "is_anchor": true,
      "source_dialogue": "U02_L01_D01",
      "source_line": 1,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men uyg'onaman",
  "model_answer": "I wake up",
  "accepted_answers": [
    "I wake up",
    "I wake up.",
    "i wake up"
  ],
  "hints": [],
  "trap": {
    "trigger": "He wake up",
    "message": "Diqqat! To'g'ri javob: 'I wake up'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men uyg'onaman. Inglizcha yozing.",
  "focus_pattern": "I wake up",
  "accepted_patterns": [
    "I wake up",
    "i wake up"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I wake up' iborasidan foydalaning."
}
```

#### Target V_U02_L01_i_get_dressed

I get dressed — Men kiyinaman

Dialogue reference: {"dialogue_id": "U02_L01_D01", "line_index": 4, "speaker": "Adam", "bubble_text": "I get dressed, and I have breakfast."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men kiyinaman?",
  "audio": "",
  "uz_mirror_answer": "Men kiyinaman",
  "hybrid_answer": "**I get dressed**.",
  "en_canonical": "I get dressed.",
  "syntax_scaffold": "Men kiyinaman"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U kiyinadi.",
      "options": [
        {
          "label": "She gets dressed",
          "value": "1",
          "correct": true
        },
        {
          "label": "She get dressed",
          "value": "2",
          "correct": false
        },
        {
          "label": "She is get dressed",
          "value": "3",
          "correct": false
        },
        {
          "label": "She getting dressed",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I get dressed.",
  "highlight_tokens": [
    "I get dressed"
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
  "grammar_token": "I get dressed",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L5 — 3rd person singular agreement drop.",
  "mini_rule": "I get dressed"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I get dressed.",
      "uz": "Men kiyinaman",
      "is_anchor": true,
      "source_dialogue": "U02_L01_D01",
      "source_line": 4,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men kiyinaman",
  "model_answer": "I get dressed",
  "accepted_answers": [
    "I get dressed",
    "I get dressed.",
    "i get dressed"
  ],
  "hints": [],
  "trap": {
    "trigger": "She get dressed",
    "message": "Diqqat! To'g'ri javob: 'I get dressed'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L01_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men kiyinaman. Inglizcha yozing.",
  "focus_pattern": "I get dressed",
  "accepted_patterns": [
    "I get dressed",
    "i get dressed"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I get dressed' iborasidan foydalaning."
}
```

#### Target V_U02_L01_i_have_breakfast

I have breakfast — Men nonushta qilaman

Dialogue reference: {"dialogue_id": "U02_L01_D01", "line_index": 4, "speaker": "Adam", "bubble_text": "I get dressed, and I have breakfast."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men nonushta qilaman?",
  "audio": "",
  "uz_mirror_answer": "[Men nonushta qilaman] → I have breakfast",
  "hybrid_answer": "**I have breakfast**.",
  "en_canonical": "I have breakfast.",
  "syntax_scaffold": "[Men nonushta qilaman] → I have breakfast"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U nonushta qiladi.",
      "options": [
        {
          "label": "He has breakfast",
          "value": "1",
          "correct": true
        },
        {
          "label": "He have breakfast",
          "value": "2",
          "correct": false
        },
        {
          "label": "He is have breakfast",
          "value": "3",
          "correct": false
        },
        {
          "label": "He having breakfast",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I have breakfast.",
  "highlight_tokens": [
    "I have breakfast"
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
  "grammar_token": "I have breakfast",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L5 — 3rd person singular agreement drop.",
  "mini_rule": "I have breakfast"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I have breakfast.",
      "uz": "Men nonushta qilaman",
      "is_anchor": true,
      "source_dialogue": "U02_L01_D01",
      "source_line": 4,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men nonushta qilaman",
  "model_answer": "I have breakfast",
  "accepted_answers": [
    "I have breakfast",
    "I have breakfast.",
    "i have breakfast"
  ],
  "hints": [],
  "trap": {
    "trigger": "He have breakfast",
    "message": "Diqqat! To'g'ri javob: 'I have breakfast'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L01_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men nonushta qilaman. Inglizcha yozing.",
  "focus_pattern": "I have breakfast",
  "accepted_patterns": [
    "I have breakfast",
    "i have breakfast"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I have breakfast' iborasidan foydalaning."
}
```

#### Target V_U02_L01_i_leave_the_house

I leave the house — Men uydan chiqaman

Dialogue reference: {"dialogue_id": "U02_L01_D01", "line_index": 6, "speaker": "Adam", "bubble_text": "Yes. Then I leave the house."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men uydan chiqaman?",
  "audio": "",
  "uz_mirror_answer": "[Men uydan chiqaman] → I leave the house",
  "hybrid_answer": "**I leave the house**.",
  "en_canonical": "I leave the house.",
  "syntax_scaffold": "[Men uydan chiqaman] → I leave the house"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U uydan chiqadi.",
      "options": [
        {
          "label": "She leaves the house",
          "value": "1",
          "correct": true
        },
        {
          "label": "She leave the house",
          "value": "2",
          "correct": false
        },
        {
          "label": "She is leave the house",
          "value": "3",
          "correct": false
        },
        {
          "label": "She leaving the house",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I leave the house.",
  "highlight_tokens": [
    "I leave the house"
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
  "grammar_token": "I leave the house",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L5 — 3rd person singular agreement drop.",
  "mini_rule": "I leave the house"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I leave the house.",
      "uz": "Men uydan chiqaman",
      "is_anchor": true,
      "source_dialogue": "U02_L01_D01",
      "source_line": 6,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men uydan chiqaman",
  "model_answer": "I leave the house",
  "accepted_answers": [
    "I leave the house",
    "I leave the house.",
    "i leave the house"
  ],
  "hints": [],
  "trap": {
    "trigger": "She leave the house",
    "message": "Diqqat! To'g'ri javob: 'I leave the house'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L01_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men uydan chiqaman. Inglizcha yozing.",
  "focus_pattern": "I leave the house",
  "accepted_patterns": [
    "I leave the house",
    "i leave the house"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I leave the house' iborasidan foydalaning."
}
```

#### Target V_U02_L01_in_the_morning

in the morning — ertalab

Dialogue reference: {"dialogue_id": "U02_L01_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "At seven? I wake up in the morning, but not at seven!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ertalab?",
  "audio": "",
  "uz_mirror_answer": "[ertalab] → in the morning",
  "hybrid_answer": "**in the morning**.",
  "en_canonical": "in the morning.",
  "syntax_scaffold": "[ertalab] → in the morning"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ertalab.",
      "options": [
        {
          "label": "in the morning",
          "value": "1",
          "correct": true
        },
        {
          "label": "on the morning",
          "value": "2",
          "correct": false
        },
        {
          "label": "at the morning",
          "value": "3",
          "correct": false
        },
        {
          "label": "the morning",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "in the morning.",
  "highlight_tokens": [
    "in the morning"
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
  "grammar_token": "in the morning",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets preposition selection for time expressions — no direct Uzbek equivalent to English 'in/on/at'.",
  "mini_rule": "in the morning"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "in the morning.",
      "uz": "ertalab",
      "is_anchor": true,
      "source_dialogue": "U02_L01_D01",
      "source_line": 2,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: ertalab",
  "model_answer": "in the morning",
  "accepted_answers": [
    "in the morning",
    "in the morning.",
    "in the morning"
  ],
  "hints": [],
  "trap": {
    "trigger": "on the morning",
    "message": "Diqqat! To'g'ri javob: 'in the morning'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L01_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: ertalab. Inglizcha yozing.",
  "focus_pattern": "in the morning",
  "accepted_patterns": [
    "in the morning",
    "in the morning"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'in the morning' iborasidan foydalaning."
}
```

#### Target V_U02_L01_at_seven

at seven — soat yettida

Dialogue reference: {"dialogue_id": "U02_L01_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Good morning. Yes, I am tired. I wake up at seven."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: soat yettida?",
  "audio": "",
  "uz_mirror_answer": "[soat yettida] → at seven",
  "hybrid_answer": "**at seven**.",
  "en_canonical": "at seven.",
  "syntax_scaffold": "[soat yettida] → at seven"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Soat yettida.",
      "options": [
        {
          "label": "at seven",
          "value": "1",
          "correct": true
        },
        {
          "label": "in seven",
          "value": "2",
          "correct": false
        },
        {
          "label": "on seven",
          "value": "3",
          "correct": false
        },
        {
          "label": "seven o'clock",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "at seven.",
  "highlight_tokens": [
    "at seven"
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
  "grammar_token": "at seven",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces 'at' for clock times specifically, separating it from 'in the morning'.",
  "mini_rule": "at seven"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "at seven.",
      "uz": "soat yettida",
      "is_anchor": true,
      "source_dialogue": "U02_L01_D01",
      "source_line": 1,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: soat yettida",
  "model_answer": "at seven",
  "accepted_answers": [
    "at seven",
    "at seven.",
    "at seven"
  ],
  "hints": [],
  "trap": {
    "trigger": "in seven",
    "message": "Diqqat! To'g'ri javob: 'at seven'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: soat yettida. Inglizcha yozing.",
  "focus_pattern": "at seven",
  "accepted_patterns": [
    "at seven",
    "at seven"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'at seven' iborasidan foydalaning."
}
```

### U02_L02 — Actions Happening Now

Grammar target: Actions Happening Now

#### Dialogue U02_L02_D01

Setting: Phone call.

Context: {"who": "Sara and Nora", "situation": "Sara is calling Nora.", "where": "Phone call.", "when": "Saturday morning."}

- **0. Sara** — Hello, Nora. Where are you?
  - UZ: Salom, Nora. Siz qayerdasiz?
  - Mirror: Salom, Nora. Siz qayerdasiz?
  - Audio ID: U02_L02_D01_L0
- **1. Nora** — Hello, Sara. I am at school.
  - UZ: Salom, Sara. Men maktabdaman.
  - Mirror: Hello, Sara. I am [maktabda].
  - Audio ID: U02_L02_D01_L1
- **2. Sara** — At school? Are you studying?
  - UZ: Maktabdami? Siz o'qiyapsizmi?
  - Mirror: [Maktabda?] Are you [o'qiyapsiz?]
  - Audio ID: U02_L02_D01_L2
- **3. Nora** — Yes, I am studying now.
  - UZ: Ha, men hozir o'qiyapman.
  - Mirror: Yes, I am [o'qiyapman] now.
  - Audio ID: U02_L02_D01_L3
- **4. Sara** — I read in the morning, but I am watching TV now!
  - UZ: Men ertalab o'qiyman, lekin men hozir televizor ko'ryapman!
  - Mirror: I read in the morning, but I am [televizor ko'ryapman] now!
  - Audio ID: U02_L02_D01_L4
- **5. Nora** — Is Adam at home?
  - UZ: Adam uydami?
  - Mirror: Is Adam at home?
  - Audio ID: U02_L02_D01_L5
- **6. Sara** — Yes, he is. He is working.
  - UZ: Ha, u uyda. U ishlayapti.
  - Mirror: Yes, he is. He is [ishlayapti].
  - Audio ID: U02_L02_D01_L6
- **7. Nora** — Okay, I am reading now. Goodbye!
  - UZ: Yaxshi, men hozir o'qiyapman. Xayr!
  - Mirror: Okay, I am [o'qiyapman] now. Goodbye!
  - Audio ID: U02_L02_D01_L7

#### Target V_U02_L02_i_am_working

I am working — Men ishlayapman

Dialogue reference: {"dialogue_id": "U02_L02_D01", "line_index": 6, "speaker": "Sara", "bubble_text": "Yes, he is. He is working."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men ishlayapman?",
  "audio": "",
  "uz_mirror_answer": "[Men ishlayapman] → I am working",
  "hybrid_answer": "**I am working**.",
  "en_canonical": "I am working.",
  "syntax_scaffold": "[Men ishlayapman] → I am working"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men ishlayapman.",
      "options": [
        {
          "label": "I am working",
          "value": "1",
          "correct": true
        },
        {
          "label": "I working",
          "value": "2",
          "correct": false
        },
        {
          "label": "I work now",
          "value": "3",
          "correct": false
        },
        {
          "label": "I is working",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I am working.",
  "highlight_tokens": [
    "I am working"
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
  "grammar_token": "I am working",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L1 — omission of the 'be' auxiliary in progressive forms.",
  "mini_rule": "I am working"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I am working.",
      "uz": "Men ishlayapman",
      "is_anchor": true,
      "source_dialogue": "U02_L02_D01",
      "source_line": 6,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men ishlayapman",
  "model_answer": "I am working",
  "accepted_answers": [
    "I am working",
    "I am working.",
    "i am working"
  ],
  "hints": [],
  "trap": {
    "trigger": "I working",
    "message": "Diqqat! To'g'ri javob: 'I am working'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L02_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men ishlayapman. Inglizcha yozing.",
  "focus_pattern": "I am working",
  "accepted_patterns": [
    "I am working",
    "i am working"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I am working' iborasidan foydalaning."
}
```

#### Target V_U02_L02_i_am_studying

I am studying — Men o'qiyapman

Dialogue reference: {"dialogue_id": "U02_L02_D01", "line_index": 3, "speaker": "Nora", "bubble_text": "Yes, I am studying now."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men o'qiyapman?",
  "audio": "",
  "uz_mirror_answer": "[Men o'qiyapman] → I am studying",
  "hybrid_answer": "**I am studying**.",
  "en_canonical": "I am studying.",
  "syntax_scaffold": "[Men o'qiyapman] → I am studying"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men o'qiyapman.",
      "options": [
        {
          "label": "I am studying",
          "value": "1",
          "correct": true
        },
        {
          "label": "I studying",
          "value": "2",
          "correct": false
        },
        {
          "label": "I study",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am study",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I am studying.",
  "highlight_tokens": [
    "I am studying"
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
  "grammar_token": "I am studying",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L1 — auxiliary drop in progressive forms.",
  "mini_rule": "I am studying"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I am studying.",
      "uz": "Men o'qiyapman",
      "is_anchor": true,
      "source_dialogue": "U02_L02_D01",
      "source_line": 3,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men o'qiyapman",
  "model_answer": "I am studying",
  "accepted_answers": [
    "I am studying",
    "I am studying.",
    "i am studying"
  ],
  "hints": [],
  "trap": {
    "trigger": "I studying",
    "message": "Diqqat! To'g'ri javob: 'I am studying'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L02_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men o'qiyapman. Inglizcha yozing.",
  "focus_pattern": "I am studying",
  "accepted_patterns": [
    "I am studying",
    "i am studying"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I am studying' iborasidan foydalaning."
}
```

#### Target V_U02_L02_i_am_watching_tv

I am watching TV — Men televizor ko'ryapman

Dialogue reference: {"dialogue_id": "U02_L02_D01", "line_index": 4, "speaker": "Sara", "bubble_text": "I read in the morning, but I am watching TV now!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men televizor ko'ryapman?",
  "audio": "",
  "uz_mirror_answer": "[Men televizor ko'ryapman] → I am watching TV",
  "hybrid_answer": "**I am watching TV**.",
  "en_canonical": "I am watching TV.",
  "syntax_scaffold": "[Men televizor ko'ryapman] → I am watching TV"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men televizor ko'ryapman.",
      "options": [
        {
          "label": "I am watching TV",
          "value": "1",
          "correct": true
        },
        {
          "label": "I watching TV",
          "value": "2",
          "correct": false
        },
        {
          "label": "I am watch TV",
          "value": "3",
          "correct": false
        },
        {
          "label": "I watch TV",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I am watching TV.",
  "highlight_tokens": [
    "I am watching TV"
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
  "grammar_token": "I am watching TV",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L1 — auxiliary drop in progressive forms.",
  "mini_rule": "I am watching TV"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I am watching TV.",
      "uz": "Men televizor ko'ryapman",
      "is_anchor": true,
      "source_dialogue": "U02_L02_D01",
      "source_line": 4,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men televizor ko'ryapman",
  "model_answer": "I am watching TV",
  "accepted_answers": [
    "I am watching TV",
    "I am watching TV.",
    "i am watching tv"
  ],
  "hints": [],
  "trap": {
    "trigger": "I watching TV",
    "message": "Diqqat! To'g'ri javob: 'I am watching TV'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L02_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men televizor ko'ryapman. Inglizcha yozing.",
  "focus_pattern": "I am watching TV",
  "accepted_patterns": [
    "I am watching TV",
    "i am watching tv"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I am watching TV' iborasidan foydalaning."
}
```

#### Target V_U02_L02_i_am_reading

I am reading — Men o'qiyapman

Dialogue reference: {"dialogue_id": "U02_L02_D01", "line_index": 7, "speaker": "Nora", "bubble_text": "Okay, I am reading now. Goodbye!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men o'qiyapman?",
  "audio": "",
  "uz_mirror_answer": "[Men o'qiyapman] → I am reading",
  "hybrid_answer": "**I am reading**.",
  "en_canonical": "I am reading.",
  "syntax_scaffold": "[Men o'qiyapman] → I am reading"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men o'qiyapman.",
      "options": [
        {
          "label": "I am reading",
          "value": "1",
          "correct": true
        },
        {
          "label": "I reading",
          "value": "2",
          "correct": false
        },
        {
          "label": "I read",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am read",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I am reading.",
  "highlight_tokens": [
    "I am reading"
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
  "grammar_token": "I am reading",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L1 — auxiliary drop in progressive forms.",
  "mini_rule": "I am reading"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I am reading.",
      "uz": "Men o'qiyapman",
      "is_anchor": true,
      "source_dialogue": "U02_L02_D01",
      "source_line": 7,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men o'qiyapman",
  "model_answer": "I am reading",
  "accepted_answers": [
    "I am reading",
    "I am reading.",
    "i am reading"
  ],
  "hints": [],
  "trap": {
    "trigger": "I reading",
    "message": "Diqqat! To'g'ri javob: 'I am reading'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L02_D01",
    "line_index": 7
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men o'qiyapman. Inglizcha yozing.",
  "focus_pattern": "I am reading",
  "accepted_patterns": [
    "I am reading",
    "i am reading"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I am reading' iborasidan foydalaning."
}
```

#### Target V_U02_L02_now

now — hozir

Dialogue reference: {"dialogue_id": "U02_L02_D01", "line_index": 3, "speaker": "Nora", "bubble_text": "Yes, I am studying now."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: hozir?",
  "audio": "",
  "uz_mirror_answer": "hozir",
  "hybrid_answer": "**now**.",
  "en_canonical": "now.",
  "syntax_scaffold": "hozir"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Hozir.",
      "options": [
        {
          "label": "now",
          "value": "1",
          "correct": true
        },
        {
          "label": "today",
          "value": "2",
          "correct": false
        },
        {
          "label": "every day",
          "value": "3",
          "correct": false
        },
        {
          "label": "yesterday",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "now.",
  "highlight_tokens": [
    "now"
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
  "grammar_token": "now",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Locks in the time marker for present continuous and separates it from routine time markers.",
  "mini_rule": "now"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "now.",
      "uz": "hozir",
      "is_anchor": true,
      "source_dialogue": "U02_L02_D01",
      "source_line": 3,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: hozir",
  "model_answer": "now",
  "accepted_answers": [
    "now",
    "now.",
    "now"
  ],
  "hints": [],
  "trap": {
    "trigger": "today",
    "message": "Diqqat! To'g'ri javob: 'now'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L02_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: hozir. Inglizcha yozing.",
  "focus_pattern": "now",
  "accepted_patterns": [
    "now",
    "now"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'now' iborasidan foydalaning."
}
```

#### Target V_U02_L02_at_school

at school — maktabda

Dialogue reference: {"dialogue_id": "U02_L02_D01", "line_index": 1, "speaker": "Nora", "bubble_text": "Hello, Sara. I am at school."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: maktabda?",
  "audio": "",
  "uz_mirror_answer": "[maktabda] → at school",
  "hybrid_answer": "**at school**.",
  "en_canonical": "at school.",
  "syntax_scaffold": "[maktabda] → at school"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Maktabda.",
      "options": [
        {
          "label": "at school",
          "value": "1",
          "correct": true
        },
        {
          "label": "in school",
          "value": "2",
          "correct": false
        },
        {
          "label": "on school",
          "value": "3",
          "correct": false
        },
        {
          "label": "to school",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "at school.",
  "highlight_tokens": [
    "at school"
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
  "grammar_token": "at school",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets preposition selection for institutional locations — 'at' not 'in'.",
  "mini_rule": "at school"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "at school.",
      "uz": "maktabda",
      "is_anchor": true,
      "source_dialogue": "U02_L02_D01",
      "source_line": 1,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: maktabda",
  "model_answer": "at school",
  "accepted_answers": [
    "at school",
    "at school.",
    "at school"
  ],
  "hints": [],
  "trap": {
    "trigger": "in school",
    "message": "Diqqat! To'g'ri javob: 'at school'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L02_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: maktabda. Inglizcha yozing.",
  "focus_pattern": "at school",
  "accepted_patterns": [
    "at school",
    "at school"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'at school' iborasidan foydalaning."
}
```

### U02_L03 — Habits & Frequency

Grammar target: Habits & Frequency

#### Dialogue U02_L03_D01

Setting: School gym.

Context: {"who": "Nora and Daniel", "situation": "Discussing daily physical activities and habits.", "where": "School gym.", "when": "Afternoon."}

- **0. Nora** — Hello, Daniel. Do you play sports?
  - UZ: Salom, Daniel. Siz sport o'ynaysizmi?
  - Mirror: Salom, Daniel. [Siz sport o'ynaysizmi?]
  - Audio ID: U02_L03_D01_L0
- **1. Daniel** — Hi, Nora. Yes, I usually play sports in the afternoon.
  - UZ: Salom, Nora. Ha, men odatda tushdan keyin sport o'ynayman.
  - Mirror: Hi, Nora. Yes, I [odatda] play sports in the afternoon.
  - Audio ID: U02_L03_D01_L1
- **2. Nora** — I never play sports. I am usually tired.
  - UZ: Men hech qachon sport o'ynamayman. Men odatda charchaganman.
  - Mirror: I [hech qachon] play sports. I am [odatda] tired.
  - Audio ID: U02_L03_D01_L2
- **3. Daniel** — That is bad! I play sports every day.
  - UZ: Bu yomon! Men har kuni sport o'ynayman.
  - Mirror: That is bad! I play sports [har kuni].
  - Audio ID: U02_L03_D01_L3
- **4. Nora** — Every day? You are very active.
  - UZ: Har kunimi? Siz juda faolsiz.
  - Mirror: [Har kuni?] You are very active.
  - Audio ID: U02_L03_D01_L4
- **5. Daniel** — Yes. I always play football, and I sometimes play tennis.
  - UZ: Ha. Men doim futbol o'ynayman va men ba'zida tennis o'ynayman.
  - Mirror: Yes. I [doim] play football, and I [ba'zida] play tennis.
  - Audio ID: U02_L03_D01_L5
- **6. Nora** — I sometimes watch football on TV.
  - UZ: Men ba'zida televizorda futbol ko'raman.
  - Mirror: I [ba'zida] watch football on TV.
  - Audio ID: U02_L03_D01_L6
- **7. Daniel** — Watching is good, but playing is better!
  - UZ: Ko'rish yaxshi, lekin o'ynash yaxshiroq!
  - Mirror: Watching is good, but playing is better!
  - Audio ID: U02_L03_D01_L7

#### Target V_U02_L03_always

always — doim

Dialogue reference: {"dialogue_id": "U02_L03_D01", "line_index": 5, "speaker": "Daniel", "bubble_text": "Yes. I always play football, and I sometimes play tennis."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: doim?",
  "audio": "",
  "uz_mirror_answer": "doim",
  "hybrid_answer": "**always**.",
  "en_canonical": "always.",
  "syntax_scaffold": "doim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men doim o'qiyman.",
      "options": [
        {
          "label": "I always study",
          "value": "1",
          "correct": true
        },
        {
          "label": "I study always",
          "value": "2",
          "correct": false
        },
        {
          "label": "Always I study",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am always study",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "always.",
  "highlight_tokens": [
    "always"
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
  "grammar_token": "always",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L2 — adverb placement before the main verb in English.",
  "mini_rule": "always"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "always.",
      "uz": "doim",
      "is_anchor": true,
      "source_dialogue": "U02_L03_D01",
      "source_line": 5,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: doim",
  "model_answer": "always",
  "accepted_answers": [
    "always",
    "always.",
    "always"
  ],
  "hints": [],
  "trap": {
    "trigger": "I study always",
    "message": "Diqqat! To'g'ri javob: 'always'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L03_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: doim. Inglizcha yozing.",
  "focus_pattern": "always",
  "accepted_patterns": [
    "always",
    "always"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'always' iborasidan foydalaning."
}
```

#### Target V_U02_L03_usually

usually — odatda

Dialogue reference: {"dialogue_id": "U02_L03_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hi, Nora. Yes, I usually play sports in the afternoon."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: odatda?",
  "audio": "",
  "uz_mirror_answer": "odatda",
  "hybrid_answer": "**usually**.",
  "en_canonical": "usually.",
  "syntax_scaffold": "odatda"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U odatda ishlaydi.",
      "options": [
        {
          "label": "She usually works",
          "value": "1",
          "correct": true
        },
        {
          "label": "She works usually",
          "value": "2",
          "correct": false
        },
        {
          "label": "Usually she work",
          "value": "3",
          "correct": false
        },
        {
          "label": "She is usually works",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "usually.",
  "highlight_tokens": [
    "usually"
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
  "grammar_token": "usually",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L2 — mid-position adverb placement before the main verb.",
  "mini_rule": "usually"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "usually.",
      "uz": "odatda",
      "is_anchor": true,
      "source_dialogue": "U02_L03_D01",
      "source_line": 1,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: odatda",
  "model_answer": "usually",
  "accepted_answers": [
    "usually",
    "usually.",
    "usually"
  ],
  "hints": [],
  "trap": {
    "trigger": "She works usually",
    "message": "Diqqat! To'g'ri javob: 'usually'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L03_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: odatda. Inglizcha yozing.",
  "focus_pattern": "usually",
  "accepted_patterns": [
    "usually",
    "usually"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'usually' iborasidan foydalaning."
}
```

#### Target V_U02_L03_sometimes

sometimes — ba'zida

Dialogue reference: {"dialogue_id": "U02_L03_D01", "line_index": 5, "speaker": "Daniel", "bubble_text": "Yes. I always play football, and I sometimes play tennis."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ba'zida?",
  "audio": "",
  "uz_mirror_answer": "ba'zida",
  "hybrid_answer": "**sometimes**.",
  "en_canonical": "sometimes.",
  "syntax_scaffold": "ba'zida"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz ba'zida televizor ko'ramiz.",
      "options": [
        {
          "label": "We sometimes watch TV",
          "value": "1",
          "correct": true
        },
        {
          "label": "We watch sometimes TV",
          "value": "2",
          "correct": false
        },
        {
          "label": "We watch TV sometimes",
          "value": "3",
          "correct": false
        },
        {
          "label": "Sometimes we watching TV",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "sometimes.",
  "highlight_tokens": [
    "sometimes"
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
  "grammar_token": "sometimes",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L2 — adverb must sit before the main verb, not between verb and object.",
  "mini_rule": "sometimes"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "sometimes.",
      "uz": "ba'zida",
      "is_anchor": true,
      "source_dialogue": "U02_L03_D01",
      "source_line": 5,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: ba'zida",
  "model_answer": "sometimes",
  "accepted_answers": [
    "sometimes",
    "sometimes.",
    "sometimes"
  ],
  "hints": [],
  "trap": {
    "trigger": "We watch sometimes TV",
    "message": "Diqqat! To'g'ri javob: 'sometimes'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L03_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: ba'zida. Inglizcha yozing.",
  "focus_pattern": "sometimes",
  "accepted_patterns": [
    "sometimes",
    "sometimes"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'sometimes' iborasidan foydalaning."
}
```

#### Target V_U02_L03_never

never — hech qachon

Dialogue reference: {"dialogue_id": "U02_L03_D01", "line_index": 2, "speaker": "Nora", "bubble_text": "I never play sports. I am usually tired."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: hech qachon?",
  "audio": "",
  "uz_mirror_answer": "hech qachon",
  "hybrid_answer": "**never**.",
  "en_canonical": "never.",
  "syntax_scaffold": "hech qachon"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men hech qachon kofe ichmayman.",
      "options": [
        {
          "label": "I never drink coffee",
          "value": "1",
          "correct": true
        },
        {
          "label": "I never don't drink coffee",
          "value": "2",
          "correct": false
        },
        {
          "label": "I drink never coffee",
          "value": "3",
          "correct": false
        },
        {
          "label": "I don't never drink coffee",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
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
  "explanation_uz": "Targets the double-negative error — 'never' makes the auxiliary negative redundant.",
  "mini_rule": "never"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "never.",
      "uz": "hech qachon",
      "is_anchor": true,
      "source_dialogue": "U02_L03_D01",
      "source_line": 2,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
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
    "trigger": "I never don't drink coffee",
    "message": "Diqqat! To'g'ri javob: 'never'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L03_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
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
```

#### Target V_U02_L03_play_sports

play sports — sport o'ynamoq

Dialogue reference: {"dialogue_id": "U02_L03_D01", "line_index": 0, "speaker": "Nora", "bubble_text": "Hello, Daniel. Do you play sports?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: sport o'ynamoq?",
  "audio": "",
  "uz_mirror_answer": "sport o'ynamoq",
  "hybrid_answer": "**play sports**.",
  "en_canonical": "play sports.",
  "syntax_scaffold": "sport o'ynamoq"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ular sport o'ynaydilar.",
      "options": [
        {
          "label": "They play sports",
          "value": "1",
          "correct": true
        },
        {
          "label": "They make sports",
          "value": "2",
          "correct": false
        },
        {
          "label": "They do sports",
          "value": "3",
          "correct": false
        },
        {
          "label": "They play sport",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "play sports.",
  "highlight_tokens": [
    "play sports"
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
  "grammar_token": "play sports",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the fixed collocation 'play sports'.",
  "mini_rule": "play sports"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "play sports.",
      "uz": "sport o'ynamoq",
      "is_anchor": true,
      "source_dialogue": "U02_L03_D01",
      "source_line": 0,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: sport o'ynamoq",
  "model_answer": "play sports",
  "accepted_answers": [
    "play sports",
    "play sports.",
    "play sports"
  ],
  "hints": [],
  "trap": {
    "trigger": "They make sports",
    "message": "Diqqat! To'g'ri javob: 'play sports'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L03_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: sport o'ynamoq. Inglizcha yozing.",
  "focus_pattern": "play sports",
  "accepted_patterns": [
    "play sports",
    "play sports"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'play sports' iborasidan foydalaning."
}
```

#### Target V_U02_L03_every_day

every day — har kuni

Dialogue reference: {"dialogue_id": "U02_L03_D01", "line_index": 3, "speaker": "Daniel", "bubble_text": "That is bad! I play sports every day."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: har kuni?",
  "audio": "",
  "uz_mirror_answer": "har kuni",
  "hybrid_answer": "**every day**.",
  "en_canonical": "every day.",
  "syntax_scaffold": "har kuni"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men har kuni o'qiyman.",
      "options": [
        {
          "label": "I study every day",
          "value": "1",
          "correct": true
        },
        {
          "label": "I every day study",
          "value": "2",
          "correct": false
        },
        {
          "label": "Every days I study",
          "value": "3",
          "correct": false
        },
        {
          "label": "I study always day",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "every day.",
  "highlight_tokens": [
    "every day"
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
  "grammar_token": "every day",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets time expression placement at the end of the clause in English.",
  "mini_rule": "every day"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "every day.",
      "uz": "har kuni",
      "is_anchor": true,
      "source_dialogue": "U02_L03_D01",
      "source_line": 3,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: har kuni",
  "model_answer": "every day",
  "accepted_answers": [
    "every day",
    "every day.",
    "every day"
  ],
  "hints": [],
  "trap": {
    "trigger": "I every day study",
    "message": "Diqqat! To'g'ri javob: 'every day'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L03_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: har kuni. Inglizcha yozing.",
  "focus_pattern": "every day",
  "accepted_patterns": [
    "every day",
    "every day"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'every day' iborasidan foydalaning."
}
```

### U02_L04 — Questions & Negatives

Grammar target: Questions & Negatives

#### Dialogue U02_L04_D01

Setting: School cafeteria.

Context: {"who": "Sara and Adam", "situation": "Discussing sleep habits because Adam looks exhausted.", "where": "School cafeteria.", "when": "Morning."}

- **0. Sara** — Good morning, Adam. You look tired. Do you go to sleep early?
  - UZ: Xayrli tong, Adam. Siz charchagan ko'rinasiz. Siz erta uxlagani borasizmi?
  - Mirror: Good morning, Adam. You look tired. [Siz erta uxlagani borasizmi?]
  - Audio ID: U02_L04_D01_L0
- **1. Adam** — No, I don't. I don't go to sleep early.
  - UZ: Yo'q, men unday qilmayman. Men erta uxlagani bormayman.
  - Mirror: No, I don't. I don't [go to sleep] early.
  - Audio ID: U02_L04_D01_L1
- **2. Sara** — Why not? Does your brother go to sleep early?
  - UZ: Nega yo'q? Akangiz erta uxlagani boradimi?
  - Mirror: Why not? [Akangiz erta uxlagani boradimi?]
  - Audio ID: U02_L04_D01_L2
- **3. Adam** — Yes, he does. He always goes to sleep at ten.
  - UZ: Ha, shunday. U doim soat o'nda uxlagani boradi.
  - Mirror: Yes, he does. He [doim] [goes to sleep] [soat o'nda].
  - Audio ID: U02_L04_D01_L3
- **4. Sara** — But he doesn't wake up early\!
  - UZ: Lekin u erta uyg'onmaydi\!
  - Mirror: But he doesn't [uyg'onadi] early\!
  - Audio ID: U02_L04_D01_L4
- **5. Adam** — True. He doesn't wake up at seven. I wake up at seven.
  - UZ: To'g'ri. U soat yettida uyg'onmaydi. Men soat yettida uyg'onaman.
  - Mirror: True. He doesn't [uyg'onadi] [soat yettida]. I [uyg'onaman] [soat yettida].
  - Audio ID: U02_L04_D01_L5
- **6. Sara** — I don't wake up at seven. I wake up at eight.
  - UZ: Men soat yettida uyg'onmayman. Men soat sakkizda uyg'onaman.
  - Mirror: I don't [uyg'onaman] [soat yettida]. I [uyg'onaman] [soat sakkizda].
  - Audio ID: U02_L04_D01_L6
- **7. Adam** — You are lucky\! I am tired every day.
  - UZ: Omadingiz bor\! Men har kuni charchaganman.
  - Mirror: You are lucky\! I am tired [har kuni].
  - Audio ID: U02_L04_D01_L7

#### Target V_U02_L04_i_don_t

I don't — Men ...-mayman (yo'q)

Dialogue reference: {"dialogue_id": "U02_L04_D01", "line_index": 1, "speaker": "Adam", "bubble_text": "No, I don't. I don't go to sleep early."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men ...-mayman (yo'q)?",
  "audio": "",
  "uz_mirror_answer": "Men yo'q",
  "hybrid_answer": "**I don't**.",
  "en_canonical": "I don't.",
  "syntax_scaffold": "Men yo'q"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men ishlamayman.",
      "options": [
        {
          "label": "I don't work",
          "value": "1",
          "correct": true
        },
        {
          "label": "I no work",
          "value": "2",
          "correct": false
        },
        {
          "label": "I am not work",
          "value": "3",
          "correct": false
        },
        {
          "label": "I not work",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I don't.",
  "highlight_tokens": [
    "I don't"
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
  "grammar_token": "I don't",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the missing auxiliary 'do' in negative formations.",
  "mini_rule": "I don't"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I don't.",
      "uz": "Men ...-mayman (yo'q)",
      "is_anchor": true,
      "source_dialogue": "U02_L04_D01",
      "source_line": 1,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men ...-mayman (yo'q)",
  "model_answer": "I don't",
  "accepted_answers": [
    "I don't",
    "I don't.",
    "i don't"
  ],
  "hints": [],
  "trap": {
    "trigger": "I no work",
    "message": "Diqqat! To'g'ri javob: 'I don't'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L04_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men ...-mayman (yo'q). Inglizcha yozing.",
  "focus_pattern": "I don't",
  "accepted_patterns": [
    "I don't",
    "i don't"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I don't' iborasidan foydalaning."
}
```

#### Target V_U02_L04_he_doesn_t

He doesn't — U ...-maydi (yo'q)

Dialogue reference: {"dialogue_id": "U02_L04_D01", "line_index": 4, "speaker": "Sara", "bubble_text": "But he doesn't wake up early\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U ...-maydi (yo'q)?",
  "audio": "",
  "uz_mirror_answer": "U yo'q",
  "hybrid_answer": "**He doesn't**.",
  "en_canonical": "He doesn't.",
  "syntax_scaffold": "U yo'q"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U ishlamaydi.",
      "options": [
        {
          "label": "He doesn't work",
          "value": "1",
          "correct": true
        },
        {
          "label": "He doesn't works",
          "value": "2",
          "correct": false
        },
        {
          "label": "He don't work",
          "value": "3",
          "correct": false
        },
        {
          "label": "He no works",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "He doesn't.",
  "highlight_tokens": [
    "He doesn't"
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
  "grammar_token": "He doesn't",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Core diagnostic check for the Double-Conjugation L1 transfer error.",
  "mini_rule": "He doesn't"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "He doesn't.",
      "uz": "U ...-maydi (yo'q)",
      "is_anchor": true,
      "source_dialogue": "U02_L04_D01",
      "source_line": 4,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U ...-maydi (yo'q)",
  "model_answer": "He doesn't",
  "accepted_answers": [
    "He doesn't",
    "He doesn't.",
    "he doesn't"
  ],
  "hints": [],
  "trap": {
    "trigger": "He doesn't works",
    "message": "Diqqat! To'g'ri javob: 'He doesn't'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L04_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U ...-maydi (yo'q). Inglizcha yozing.",
  "focus_pattern": "He doesn't",
  "accepted_patterns": [
    "He doesn't",
    "he doesn't"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'He doesn't' iborasidan foydalaning."
}
```

#### Target V_U02_L04_do_you

Do you — Siz ...-misiz?

Dialogue reference: {"dialogue_id": "U02_L04_D01", "line_index": 0, "speaker": "Sara", "bubble_text": "Good morning, Adam. You look tired. Do you go to sleep early?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Siz ...-misiz??",
  "audio": "",
  "uz_mirror_answer": "Qilasizmi siz",
  "hybrid_answer": "**Do you**.",
  "en_canonical": "Do you.",
  "syntax_scaffold": "Qilasizmi siz"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Siz ishlaysizmi?",
      "options": [
        {
          "label": "Do you work?",
          "value": "1",
          "correct": true
        },
        {
          "label": "You work?",
          "value": "2",
          "correct": false
        },
        {
          "label": "Are you work?",
          "value": "3",
          "correct": false
        },
        {
          "label": "You do work?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Do you.",
  "highlight_tokens": [
    "Do you"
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
  "grammar_token": "Do you",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the mandatory auxiliary inclusion at the start of the question.",
  "mini_rule": "Do you"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Do you.",
      "uz": "Siz ...-misiz?",
      "is_anchor": true,
      "source_dialogue": "U02_L04_D01",
      "source_line": 0,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Siz ...-misiz?",
  "model_answer": "Do you",
  "accepted_answers": [
    "Do you",
    "Do you.",
    "do you"
  ],
  "hints": [],
  "trap": {
    "trigger": "You work?",
    "message": "Diqqat! To'g'ri javob: 'Do you'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L04_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Siz ...-misiz?. Inglizcha yozing.",
  "focus_pattern": "Do you",
  "accepted_patterns": [
    "Do you",
    "do you"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Do you' iborasidan foydalaning."
}
```

#### Target V_U02_L04_does_she

Does she — U ...-mid?

Dialogue reference: {"dialogue_id": "U02_L04_D01", "line_index": 2, "speaker": "Sara", "bubble_text": "Why not? Does your brother go to sleep early?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U ...-mid??",
  "audio": "",
  "uz_mirror_answer": "Qiladimi u",
  "hybrid_answer": "**Does she**.",
  "en_canonical": "Does she.",
  "syntax_scaffold": "Qiladimi u"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U ishlaydimi?",
      "options": [
        {
          "label": "Does she work?",
          "value": "1",
          "correct": true
        },
        {
          "label": "Does she works?",
          "value": "2",
          "correct": false
        },
        {
          "label": "Do she work?",
          "value": "3",
          "correct": false
        },
        {
          "label": "She works?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Does she.",
  "highlight_tokens": [
    "Does she"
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
  "grammar_token": "Does she",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Secondary diagnostic check for the Double-Conjugation error in the interrogative form.",
  "mini_rule": "Does she"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Does she.",
      "uz": "U ...-mid?",
      "is_anchor": true,
      "source_dialogue": "U02_L04_D01",
      "source_line": 2,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U ...-mid?",
  "model_answer": "Does she",
  "accepted_answers": [
    "Does she",
    "Does she.",
    "does she"
  ],
  "hints": [],
  "trap": {
    "trigger": "Does she works?",
    "message": "Diqqat! To'g'ri javob: 'Does she'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L04_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U ...-mid?. Inglizcha yozing.",
  "focus_pattern": "Does she",
  "accepted_patterns": [
    "Does she",
    "does she"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Does she' iborasidan foydalaning."
}
```

#### Target V_U02_L04_go_to_sleep

go to sleep — uxlagani bormoq

Dialogue reference: {"dialogue_id": "U02_L04_D01", "line_index": 0, "speaker": "Sara", "bubble_text": "Good morning, Adam. You look tired. Do you go to sleep early?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: uxlagani bormoq?",
  "audio": "",
  "uz_mirror_answer": "bormoq ga uyqu",
  "hybrid_answer": "**go to sleep**.",
  "en_canonical": "go to sleep.",
  "syntax_scaffold": "bormoq ga uyqu"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men uxlagani boraman.",
      "options": [
        {
          "label": "I go to sleep",
          "value": "1",
          "correct": true
        },
        {
          "label": "I go sleep",
          "value": "2",
          "correct": false
        },
        {
          "label": "I am go to sleep",
          "value": "3",
          "correct": false
        },
        {
          "label": "I sleep to go",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "go to sleep.",
  "highlight_tokens": [
    "go to sleep"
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
  "grammar_token": "go to sleep",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests the full multi-word chunk integrity.",
  "mini_rule": "go to sleep"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "go to sleep.",
      "uz": "uxlagani bormoq",
      "is_anchor": true,
      "source_dialogue": "U02_L04_D01",
      "source_line": 0,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: uxlagani bormoq",
  "model_answer": "go to sleep",
  "accepted_answers": [
    "go to sleep",
    "go to sleep.",
    "go to sleep"
  ],
  "hints": [],
  "trap": {
    "trigger": "I go sleep",
    "message": "Diqqat! To'g'ri javob: 'go to sleep'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L04_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: uxlagani bormoq. Inglizcha yozing.",
  "focus_pattern": "go to sleep",
  "accepted_patterns": [
    "go to sleep",
    "go to sleep"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'go to sleep' iborasidan foydalaning."
}
```

#### Target V_U02_L04_early

early — erta

Dialogue reference: {"dialogue_id": "U02_L04_D01", "line_index": 0, "speaker": "Sara", "bubble_text": "Good morning, Adam. You look tired. Do you go to sleep early?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: erta?",
  "audio": "",
  "uz_mirror_answer": "erta",
  "hybrid_answer": "**early**.",
  "en_canonical": "early.",
  "syntax_scaffold": "erta"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Erta.",
      "options": [
        {
          "label": "early",
          "value": "1",
          "correct": true
        },
        {
          "label": "late",
          "value": "2",
          "correct": false
        },
        {
          "label": "morning",
          "value": "3",
          "correct": false
        },
        {
          "label": "fast",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "early.",
  "highlight_tokens": [
    "early"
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
  "grammar_token": "early",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Pure vocabulary recognition to contrast with time elements.",
  "mini_rule": "early"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "early.",
      "uz": "erta",
      "is_anchor": true,
      "source_dialogue": "U02_L04_D01",
      "source_line": 0,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: erta",
  "model_answer": "early",
  "accepted_answers": [
    "early",
    "early.",
    "early"
  ],
  "hints": [],
  "trap": {
    "trigger": "late",
    "message": "Diqqat! To'g'ri javob: 'early'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U02_L04_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: erta. Inglizcha yozing.",
  "focus_pattern": "early",
  "accepted_patterns": [
    "early",
    "early"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'early' iborasidan foydalaning."
}
```

## U03 — Likes & Preferences

Grammar focus: like/love/hate + noun/verb-ing

### U03_L01 — Preferences for Things

Grammar target: Preferences for Things

#### Dialogue U03_L01_D01

Setting: School cafeteria.

Context: {"who": "Adam and Sara", "situation": "Eating lunch together and discussing food.", "where": "School cafeteria.", "when": "Afternoon."}

- **0. Adam** — Hello, Sara. Do you like the food here?
  - UZ: Salom, Sara. Siz bu yerdagi ovqatni yaxshi ko'rasizmi?
  - Mirror: Hello, Sara. [Yaxshi ko'rasizmi] the food here?
  - Audio ID: U03_L01_D01_L0
- **1. Sara** — Hi, Adam. No, I don't. I hate the food here\!
  - UZ: Salom, Adam. Yo'q, men unday qilmayman. Men bu yerdagi ovqatni yomon ko'raman\!
  - Mirror: Hi, Adam. No, I don't. I [yomon ko'raman] the food here!
  - Audio ID: U03_L01_D01_L1
- **2. Adam** — Me too. But I like pizza. Is the pizza good?
  - UZ: Men ham. Lekin men pitsani yaxshi ko'raman. Pitsa yaxshimi?
  - Mirror: Me too. But I [yaxshi ko'raman] pizza. Is the pizza good?
  - Audio ID: U03_L01_D01_L2
- **3. Sara** — Yes, the pizza is delicious. I love pizza.
  - UZ: Ha, pitsa mazali. Men pitsani juda yaxshi ko'raman.
  - Mirror: Yes, the pizza is delicious. I [juda yaxshi ko'raman] pizza.
  - Audio ID: U03_L01_D01_L3
- **4. Adam** — I love pizza too. Do you like chocolate?
  - UZ: Men ham pitsani juda yaxshi ko'raman. Siz shokoladni yaxshi ko'rasizmi?
  - Mirror: I [juda yaxshi ko'raman] pizza too. [Shokoladni yaxshi ko'rasizmi?]
  - Audio ID: U03_L01_D01_L4
- **5. Sara** — Yes, I love chocolate. I eat chocolate every day.
  - UZ: Ha, men shokoladni juda yaxshi ko'raman. Men har kuni shokolad yeyman.
  - Mirror: Yes, I [juda yaxshi ko'raman] chocolate. I eat chocolate every day.
  - Audio ID: U03_L01_D01_L5
- **6. Adam** — Every day? You are lucky.
  - UZ: Har kunimi? Siz omadlisiz.
  - Mirror: Every day? You are lucky.
  - Audio ID: U03_L01_D01_L6
- **7. Sara** — Yes, I am. The chocolate here is delicious.
  - UZ: Ha, shundayman. Bu yerdagi shokolad mazali.
  - Mirror: Yes, I am. The chocolate here is delicious.
  - Audio ID: U03_L01_D01_L7

#### Target V_U03_L01_i_like_pizza

I like pizza — Men pitsani yaxshi ko'raman

Dialogue reference: {"dialogue_id": "U03_L01_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "Me too. But I like pizza. Is the pizza good?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men pitsani yaxshi ko'raman?",
  "audio": "",
  "uz_mirror_answer": "Men yaxshi ko'raman pitsani",
  "hybrid_answer": "**I like pizza**.",
  "en_canonical": "I like pizza.",
  "syntax_scaffold": "Men yaxshi ko'raman pitsani"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L01_i_love_chocolate

I love chocolate — Men shokoladni juda yaxshi ko'raman

Dialogue reference: {"dialogue_id": "U03_L01_D01", "line_index": 5, "speaker": "Sara", "bubble_text": "Yes, I love chocolate. I eat chocolate every day."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men shokoladni juda yaxshi ko'raman?",
  "audio": "",
  "uz_mirror_answer": "Men juda yaxshi ko'raman shokoladni",
  "hybrid_answer": "**I love chocolate**.",
  "en_canonical": "I love chocolate.",
  "syntax_scaffold": "Men juda yaxshi ko'raman shokoladni"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L01_i_hate

I hate... — Men yomon ko'raman

Dialogue reference: {"dialogue_id": "U03_L01_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Adam. No, I don't. I hate the food here\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men yomon ko'raman?",
  "audio": "",
  "uz_mirror_answer": "Men yomon ko'raman",
  "hybrid_answer": "**I hate**.",
  "en_canonical": "I hate.",
  "syntax_scaffold": "Men yomon ko'raman"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L01_pizza

pizza — pitsa

Dialogue reference: {"dialogue_id": "U03_L01_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "Me too. But I like pizza. Is the pizza good?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: pitsa?",
  "audio": "",
  "uz_mirror_answer": "pitsa",
  "hybrid_answer": "**pizza**.",
  "en_canonical": "pizza.",
  "syntax_scaffold": "pitsa"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L01_chocolate

chocolate — shokolad

Dialogue reference: {"dialogue_id": "U03_L01_D01", "line_index": 4, "speaker": "Adam", "bubble_text": "I love pizza too. Do you like chocolate?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: shokolad?",
  "audio": "",
  "uz_mirror_answer": "shokolad",
  "hybrid_answer": "**chocolate**.",
  "en_canonical": "chocolate.",
  "syntax_scaffold": "shokolad"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L01_delicious

delicious — mazali

Dialogue reference: {"dialogue_id": "U03_L01_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "Yes, the pizza is delicious. I love pizza."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: mazali?",
  "audio": "",
  "uz_mirror_answer": "mazali",
  "hybrid_answer": "**is delicious**.",
  "en_canonical": "is delicious.",
  "syntax_scaffold": "mazali"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U03_L02 — Preferences for Activities

Grammar target: Preferences for Activities

#### Dialogue U03_L02_D01

Setting: A park.

Context: {"who": "Daniel and Nora", "situation": "Discussing their weekend hobbies and activities.", "where": "A park.", "when": "Saturday morning."}

- **0. Daniel** — Good morning, Nora. What do you do on weekends?
  - UZ: Xayrli tong, Nora. Siz hafta oxirida nima qilasiz?
  - Mirror: Good morning, Nora. [Siz hafta oxirida nima qilasiz?]
  - Audio ID: U03_L02_D01_L0
- **1. Nora** — Hi, Daniel. I like reading in the morning.
  - UZ: Salom, Daniel. Men ertalab kitob o'qishni yaxshi ko'raman.
  - Mirror: Hi, Daniel. I [yaxshi ko'raman] reading in the morning.
  - Audio ID: U03_L02_D01_L1
- **2. Daniel** — My sister likes reading too. But she doesn't like swimming.
  - UZ: Mening singlim ham kitob o'qishni yaxshi ko'radi. Lekin u suzishni yaxshi ko'rmaydi.
  - Mirror: My sister [yaxshi ko'radi] reading too. But she [yaxshi ko'rmaydi] swimming.
  - Audio ID: U03_L02_D01_L2
- **3. Nora** — Really? I love swimming. I swim every day.
  - UZ: Rostdanmi? Men suzishni juda yaxshi ko'raman. Men har kuni suzaman.
  - Mirror: Really? I [juda yaxshi ko'raman] swimming. I swim every day.
  - Audio ID: U03_L02_D01_L3
- **4. Daniel** — I hate swimming. I love playing football.
  - UZ: Men suzishni yomon ko'raman. Men futbol o'ynashni juda yaxshi ko'raman.
  - Mirror: I [yomon ko'raman] swimming. I [juda yaxshi ko'raman] playing football.
  - Audio ID: U03_L02_D01_L4
- **5. Nora** — I don't like playing football. I love watching it\!
  - UZ: Men futbol o'ynashni yaxshi ko'rmayman. Men uni ko'rishni juda yaxshi ko'raman\!
  - Mirror: I [yaxshi ko'rmayman] playing football. I [juda yaxshi ko'raman] watching it!
  - Audio ID: U03_L02_D01_L5
- **6. Daniel** — Do you like studying on weekends?
  - UZ: Siz hafta oxirida dars qilishni yaxshi ko'rasizmi?
  - Mirror: [Yaxshi ko'rasizmi] studying on weekends?
  - Audio ID: U03_L02_D01_L6
- **7. Nora** — No, I hate studying\! But I love cooking.
  - UZ: Yo'q, men dars qilishni yomon ko'raman\! Lekin men ovqat pishirishni juda yaxshi ko'raman.
  - Mirror: No, I [yomon ko'raman] studying! But I [juda yaxshi ko'raman] cooking.
  - Audio ID: U03_L02_D01_L7

#### Target V_U03_L02_i_like_reading

I like reading — Men kitob o'qishni yaxshi ko'raman

Dialogue reference: {"dialogue_id": "U03_L02_D01", "line_index": 1, "speaker": "Nora", "bubble_text": "Hi, Daniel. I like reading in the morning."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men kitob o'qishni yaxshi ko'raman?",
  "audio": "",
  "uz_mirror_answer": "Men yaxshi ko'raman o'qishni",
  "hybrid_answer": "**I like reading**.",
  "en_canonical": "I like reading.",
  "syntax_scaffold": "Men yaxshi ko'raman o'qishni"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L02_playing

playing — o'ynashni

Dialogue reference: {"dialogue_id": "U03_L02_D01", "line_index": 4, "speaker": "Daniel", "bubble_text": "I hate swimming. I love playing football."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: o'ynashni?",
  "audio": "",
  "uz_mirror_answer": "o'ynashni",
  "hybrid_answer": "**playing**.",
  "en_canonical": "playing.",
  "syntax_scaffold": "o'ynashni"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L02_watching

watching — ko'rishni

Dialogue reference: {"dialogue_id": "U03_L02_D01", "line_index": 5, "speaker": "Nora", "bubble_text": "I don't like playing football. I love watching it\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ko'rishni?",
  "audio": "",
  "uz_mirror_answer": "ko'rishni",
  "hybrid_answer": "**watching**.",
  "en_canonical": "watching.",
  "syntax_scaffold": "ko'rishni"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L02_swimming

swimming — suzishni

Dialogue reference: {"dialogue_id": "U03_L02_D01", "line_index": 2, "speaker": "Daniel", "bubble_text": "My sister likes reading too. But she doesn't like swimming."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: suzishni?",
  "audio": "",
  "uz_mirror_answer": "suzishni",
  "hybrid_answer": "**swimming**.",
  "en_canonical": "swimming.",
  "syntax_scaffold": "suzishni"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L02_studying

studying — o'qishni (dars qilishni)

Dialogue reference: {"dialogue_id": "U03_L02_D01", "line_index": 6, "speaker": "Daniel", "bubble_text": "Do you like studying on weekends?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: o'qishni (dars qilishni)?",
  "audio": "",
  "uz_mirror_answer": "o'qishni",
  "hybrid_answer": "**studying**.",
  "en_canonical": "studying.",
  "syntax_scaffold": "o'qishni"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L02_cooking

cooking — ovqat pishirishni

Dialogue reference: {"dialogue_id": "U03_L02_D01", "line_index": 7, "speaker": "Nora", "bubble_text": "No, I hate studying\\! But I love cooking."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ovqat pishirishni?",
  "audio": "",
  "uz_mirror_answer": "pishirishni",
  "hybrid_answer": "**cooking**.",
  "en_canonical": "cooking.",
  "syntax_scaffold": "pishirishni"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U03_L03 — Preferences with WH-Questions

Grammar target: Preferences with WH-Questions

#### Dialogue U03_L03_D01

Setting: School cafeteria.

Context: {"who": "Adam and Sara", "situation": "Discussing lunch options and their friends' food preferences.", "where": "School cafeteria.", "when": "Lunchtime."}

- **0. Adam** — Good afternoon, Sara. Do you like the food here?
  - UZ: Xayrli tush, Sara. Sizga bu yerdagi ovqat yoqadimi?
  - Mirror: Good afternoon, Sara. [Sizga bu yerdagi ovqat yoqadimi?]
  - Audio ID: U03_L03_D01_L0
- **1. Sara** — Hello, Adam. Yes, I do. I usually eat laghman. What do you like?
  - UZ: Salom, Adam. Ha, menga yoqadi. Men odatda lag'mon yeyman. Sizga nima yoqadi?
  - Mirror: Hello, Adam. [Ha, menga yoqadi]. I [odatda] eat laghman. [Sizga nima yoqadi?]
  - Audio ID: U03_L03_D01_L1
- **2. Adam** — I love laghman! But I usually eat pizza. Does Nora like pizza?
  - UZ: Men lag'monni juda yaxshi ko'raman! Lekin men odatda pitsa yeyman. Noraga pitsa yoqadimi?
  - Mirror: I love laghman! But I [odatda] eat pizza. [Noraga pitsa yoqadimi?]
  - Audio ID: U03_L03_D01_L2
- **3. Sara** — No, she doesn't. She hates pizza.
  - UZ: Yo'q, unga yoqmaydi. U pitsani yomon ko'radi.
  - Mirror: No, [unga yoqmaydi]. She hates pizza.
  - Audio ID: U03_L03_D01_L3
- **4. Adam** — Really? What does she like?
  - UZ: Rostdanmi? Unga nima yoqadi?
  - Mirror: Really? [Unga nima yoqadi?]
  - Audio ID: U03_L03_D01_L4
- **5. Sara** — She likes reading! She never eats here.
  - UZ: Unga kitob o'qish yoqadi! U hech qachon bu yerda yemaydi.
  - Mirror: She likes reading! She [hech qachon] eats here.
  - Audio ID: U03_L03_D01_L5
- **6. Adam** — Ah, okay. What does Daniel like?
  - UZ: A, tushunarli. Danielga nima yoqadi?
  - Mirror: Ah, okay. [Danielga nima yoqadi?]
  - Audio ID: U03_L03_D01_L6
- **7. Sara** — He loves burgers. He eats burgers every day.
  - UZ: U burgerlarni juda yaxshi ko'radi. U har kuni burger yeydi.
  - Mirror: He loves burgers. He eats burgers [har kuni].
  - Audio ID: U03_L03_D01_L7
- **8. Adam** — No, I don't like vegetables. I only like burgers and pizza!
  - UZ: Yo'q, men sabzavotlarni yoqtirmayman. Men faqat burger va pizza yaxshi ko'raman!
  - Mirror: [Yo'q, men ... yoqtirmayman] → No, I don't
  - Audio ID: U03_L03_D01_L8

#### Target V_U03_L03_do_you_like

Do you like — Sizga ... yoqadimi? (Siz yaxshi ko'rasizmi?)

Dialogue reference: {"dialogue_id": "U03_L03_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Good afternoon, Sara. Do you like the food here?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Sizga ... yoqadimi? (Siz yaxshi ko'rasizmi?)?",
  "audio": "",
  "uz_mirror_answer": "[Sizga ... yoqadimi?] → Do you like",
  "hybrid_answer": "**Do you like**.",
  "en_canonical": "Do you like.",
  "syntax_scaffold": "[Sizga ... yoqadimi?] → Do you like"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L03_what_do_you_like

What do you like — Sizga nima yoqadi?

Dialogue reference: {"dialogue_id": "U03_L03_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hello, Adam. Yes, I do. I usually eat laghman. What do you like?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Sizga nima yoqadi??",
  "audio": "",
  "uz_mirror_answer": "[Sizga nima yoqadi?] → What do you like",
  "hybrid_answer": "**What do you like**.",
  "en_canonical": "What do you like.",
  "syntax_scaffold": "[Sizga nima yoqadi?] → What do you like"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L03_does_she_like

Does she like — Unga ... yoqadimi? (Qiz bolaga)

Dialogue reference: {"dialogue_id": "U03_L03_D01", "line_index": 4, "speaker": "Adam", "bubble_text": "Really? What does she like?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Unga ... yoqadimi? (Qiz bolaga)?",
  "audio": "",
  "uz_mirror_answer": "[Unga ... yoqadimi?] → Does she like",
  "hybrid_answer": "**Does she like**.",
  "en_canonical": "Does she like.",
  "syntax_scaffold": "[Unga ... yoqadimi?] → Does she like"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L03_what_does_he_like

What does he like — Unga nima yoqadi? (O'g'il bolaga)

Dialogue reference: {"dialogue_id": "U03_L03_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Good afternoon, Sara. Do you like the food here?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Unga nima yoqadi? (O'g'il bolaga)?",
  "audio": "",
  "uz_mirror_answer": "[Unga nima yoqadi?] → What does he like",
  "hybrid_answer": "**What does he like**.",
  "en_canonical": "What does he like.",
  "syntax_scaffold": "[Unga nima yoqadi?] → What does he like"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L03_yes_i_do

Yes, I do — Ha, menga yoqadi (Ha, men shunday qilaman)

Dialogue reference: {"dialogue_id": "U03_L03_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hello, Adam. Yes, I do. I usually eat laghman. What do you like?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ha, menga yoqadi (Ha, men shunday qilaman)?",
  "audio": "",
  "uz_mirror_answer": "[Ha, menga yoqadi] → Yes, I do",
  "hybrid_answer": "**Yes, I do**.",
  "en_canonical": "Yes, I do.",
  "syntax_scaffold": "[Ha, menga yoqadi] → Yes, I do"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L03_no_i_don_t

No, I don't — Yo'q, menga yoqmaydi

Dialogue reference: {"dialogue_id": "U03_L03_D01", "line_index": 8, "speaker": "Adam", "bubble_text": "No, I don't like vegetables. I only like burgers and pizza!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Yo'q, menga yoqmaydi?",
  "audio": "",
  "uz_mirror_answer": "[Yo'q, menga yoqmaydi] → No, I don't",
  "hybrid_answer": "**No, I don't**.",
  "en_canonical": "No, I don't.",
  "syntax_scaffold": "[Yo'q, menga yoqmaydi] → No, I don't"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U03_L04 — Personality Preferences

Grammar target: Personality Preferences

#### Dialogue U03_L04_D01

Setting: A park bench.

Context: {"who": "Nora and Daniel", "situation": "Discussing their classmates, the new school, and weekend activities.", "where": "A park bench.", "when": "Weekend afternoon."}

- **0. Nora** — Hello, Daniel. Do you like the new school?
  - UZ: Salom, Daniel. Yangi maktab sizga yoqadimi?
  - Mirror: Hello, Daniel. [Yangi maktab sizga yoqadimi?]
  - Audio ID: U03_L04_D01_L0
- **1. Daniel** — Hi, Nora. Yes, I do. I like friendly people, and the students here are friendly.
  - UZ: Salom, Nora. Ha, menga yoqadi. Men do'stona odamlarni yaxshi ko'raman va bu yerdagi talabalar do'stona.
  - Mirror: Hi, Nora. Yes, I do. I like [do'stona odamlar], and the students here are friendly.
  - Audio ID: U03_L04_D01_L1
- **2. Nora** — That is true. I like kind teachers too. Mr. Joseph is very kind.
  - UZ: Bu to'g'ri. Men mehribon o'qituvchilarni ham yaxshi ko'raman. Janob Jozef juda mehribon.
  - Mirror: That is true. I like [mehribon o'qituvchilar] too. Mr. Joseph is very kind.
  - Audio ID: U03_L04_D01_L2
- **3. Daniel** — Yes, he is. But I hate homework! I usually watch funny movies on weekends.
  - UZ: Ha, shunday. Lekin men uy vazifasini yomon ko'raman! Men odatda hafta oxirida kulgili filmlar ko'raman.
  - Mirror: Yes, he is. But I hate homework! I usually watch [kulgili filmlar] on weekends.
  - Audio ID: U03_L04_D01_L3
- **4. Nora** — I never watch movies. I love quiet places. I like reading at the library.
  - UZ: Men hech qachon kino ko'rmayman. Men tinch joylarni juda yaxshi ko'raman. Men kutubxonada kitob o'qishni yaxshi ko'raman.
  - Mirror: I never watch movies. I love [tinch joylar]. I like reading at the library.
  - Audio ID: U03_L04_D01_L4
- **5. Daniel** — The library is boring. Adam and Sara always study there. They are smart students.
  - UZ: Kutubxona zerikarli. Adam va Sara doim u yerda dars qilishadi. Ular aqlli talabalar.
  - Mirror: The library is boring. Adam and Sara always study there. They are [aqlli talabalar].
  - Audio ID: U03_L04_D01_L5
- **6. Nora** — Yes, they are. And they are helpful friends. They always help me.
  - UZ: Ha, shunday. Va ular yordam beradigan do'stlar. Ular menga doim yordam berishadi.
  - Mirror: Yes, they are. And they are [yordam beradigan do'stlar]. They always help me.
  - Audio ID: U03_L04_D01_L6
- **7. Daniel** — Okay, I need helpful friends! I have homework now. Goodbye!
  - UZ: Yaxshi, menga yordam beradigan do'stlar kerak! Menda hozir uy vazifasi bor. Xayr!
  - Mirror: Okay, I need [yordam beradigan do'stlar]! I have homework now. Goodbye!
  - Audio ID: U03_L04_D01_L7

#### Target V_U03_L04_friendly_people

friendly people — do'stona odamlar

Dialogue reference: {"dialogue_id": "U03_L04_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hi, Nora. Yes, I do. I like friendly people, and the students here are friendly."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: do'stona odamlar?",
  "audio": "",
  "uz_mirror_answer": "do'stona odamlar",
  "hybrid_answer": "**friendly people**.",
  "en_canonical": "friendly people.",
  "syntax_scaffold": "do'stona odamlar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L04_kind_teachers

kind teachers — mehribon o'qituvchilar

Dialogue reference: {"dialogue_id": "U03_L04_D01", "line_index": 2, "speaker": "Nora", "bubble_text": "That is true. I like kind teachers too. Mr. Joseph is very kind."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: mehribon o'qituvchilar?",
  "audio": "",
  "uz_mirror_answer": "mehribon o'qituvchilar",
  "hybrid_answer": "**kind teachers**.",
  "en_canonical": "kind teachers.",
  "syntax_scaffold": "mehribon o'qituvchilar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L04_funny_movies

funny movies — kulgili filmlar

Dialogue reference: {"dialogue_id": "U03_L04_D01", "line_index": 3, "speaker": "Daniel", "bubble_text": "Yes, he is. But I hate homework! I usually watch funny movies on weekends."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: kulgili filmlar?",
  "audio": "",
  "uz_mirror_answer": "kulgili filmlar",
  "hybrid_answer": "**funny movies**.",
  "en_canonical": "funny movies.",
  "syntax_scaffold": "kulgili filmlar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L04_smart_students

smart students — aqlli talabalar

Dialogue reference: {"dialogue_id": "U03_L04_D01", "line_index": 5, "speaker": "Daniel", "bubble_text": "The library is boring. Adam and Sara always study there. They are smart students."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: aqlli talabalar?",
  "audio": "",
  "uz_mirror_answer": "aqlli talabalar",
  "hybrid_answer": "**smart students**.",
  "en_canonical": "smart students.",
  "syntax_scaffold": "aqlli talabalar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L04_quiet_places

quiet places — tinch joylar

Dialogue reference: {"dialogue_id": "U03_L04_D01", "line_index": 4, "speaker": "Nora", "bubble_text": "I never watch movies. I love quiet places. I like reading at the library."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: tinch joylar?",
  "audio": "",
  "uz_mirror_answer": "tinch joylar",
  "hybrid_answer": "**quiet places**.",
  "en_canonical": "quiet places.",
  "syntax_scaffold": "tinch joylar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U03_L04_helpful_friends

helpful friends — yordam beradigan do'stlar

Dialogue reference: {"dialogue_id": "U03_L04_D01", "line_index": 6, "speaker": "Nora", "bubble_text": "Yes, they are. And they are helpful friends. They always help me."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: yordam beradigan do'stlar?",
  "audio": "",
  "uz_mirror_answer": "yordam beradigan do'stlar",
  "hybrid_answer": "**helpful friends**.",
  "en_canonical": "helpful friends.",
  "syntax_scaffold": "yordam beradigan do'stlar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

## U04 — Past States

Grammar focus: was/were

### U04_L01 — Basic Past States

Grammar target: Basic Past States

#### Dialogue U04_L01_D01

Setting: School hallway.

Context: {"who": "Adam and Daniel", "situation": "Discussing a school sports match from the previous day.", "where": "School hallway.", "when": "Morning."}

- **0. Adam** — Good morning, Daniel. You look tired today.
  - UZ: Xayrli tong, Daniel. Bugun charchagan ko'rinasiz.
  - Mirror: Good morning, Daniel. You look tired today.
  - Audio ID: U04_L01_D01_L0
- **1. Daniel** — Hi, Adam. Yes, I am tired today. But I was happy yesterday\!
  - UZ: Salom, Adam. Ha, men bugun charchaganman. Lekin men kecha xursand edim\!
  - Mirror: Hi, Adam. Yes, I am [charchagan] today. But I [xursand edim] yesterday!
  - Audio ID: U04_L01_D01_L1
- **2. Adam** — I was happy yesterday too. I always play computer games on Sundays.
  - UZ: Men ham kecha xursand edim. Men har yakshanba kompyuter o'yinlarini o'ynayman.
  - Mirror: I [xursand edim] yesterday too. I always play computer games on Sundays.
  - Audio ID: U04_L01_D01_L2
- **3. Daniel** — I usually play football. We were excited yesterday.
  - UZ: Men odatda futbol o'ynayman. Biz kecha hayajonlangan edik.
  - Mirror: I usually play football. We [hayajonlangan edik] yesterday.
  - Audio ID: U04_L01_D01_L3
- **4. Adam** — I hate football. But my brother loves it. He was nervous yesterday.
  - UZ: Men futbolni yomon ko'raman. Lekin mening akam uni juda yaxshi ko'radi. U kecha asabiy edi.
  - Mirror: I hate football. But my brother loves it. He [asabiy edi] yesterday.
  - Audio ID: U04_L01_D01_L4
- **5. Daniel** — Really? I wasn't nervous.
  - UZ: Rostdanmi? Men asabiy emas edim.
  - Mirror: Really? I [asabiy emas edim].
  - Audio ID: U04_L01_D01_L5
- **6. Adam** — He plays for the school team. But they weren't sad.
  - UZ: U maktab jamoasida o'ynaydi. Lekin ular g'amgin emas edilar.
  - Mirror: He plays for the school team. But they [g'amgin emas edilar].
  - Audio ID: U04_L01_D01_L6
- **7. Daniel** — That is good. I have class now. Goodbye\!
  - UZ: Bu yaxshi. Menda hozir dars bor. Xayr\!
  - Mirror: That is good. [Menda hozir dars bor]. Goodbye!
  - Audio ID: U04_L01_D01_L7

#### Target V_U04_L01_i_was_happy

I was happy — Men xursand edim

Dialogue reference: {"dialogue_id": "U04_L01_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hi, Adam. Yes, I am tired today. But I was happy yesterday\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men xursand edim?",
  "audio": "",
  "uz_mirror_answer": "Men xursand edim",
  "hybrid_answer": "**I was happy**.",
  "en_canonical": "I was happy.",
  "syntax_scaffold": "Men xursand edim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men xursand edim.",
      "options": [
        {
          "label": "I was happy",
          "value": "1",
          "correct": true
        },
        {
          "label": "I happy",
          "value": "2",
          "correct": false
        },
        {
          "label": "I am happy",
          "value": "3",
          "correct": false
        },
        {
          "label": "I were happy",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I was happy.",
  "highlight_tokens": [
    "I was happy"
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
  "grammar_token": "I was happy",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Directly targets Pattern L1 (missing copula). Uzbek learners will naturally drop the past \"was\" because \"edim\" acts as a suffix-like marker in their L1.",
  "mini_rule": "I was happy"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I was happy.",
      "uz": "Men xursand edim",
      "is_anchor": true,
      "source_dialogue": "U04_L01_D01",
      "source_line": 1,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men xursand edim",
  "model_answer": "I was happy",
  "accepted_answers": [
    "I was happy",
    "I was happy.",
    "i was happy"
  ],
  "hints": [],
  "trap": {
    "trigger": "I happy",
    "message": "Diqqat! To'g'ri javob: 'I was happy'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men xursand edim. Inglizcha yozing.",
  "focus_pattern": "I was happy",
  "accepted_patterns": [
    "I was happy",
    "i was happy"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I was happy' iborasidan foydalaning."
}
```

#### Target V_U04_L01_she_was_tired

She was tired — U charchagan edi

Dialogue reference: {"dialogue_id": "U04_L01_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Good morning, Daniel. You look tired today."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U charchagan edi?",
  "audio": "",
  "uz_mirror_answer": "U charchagan edi",
  "hybrid_answer": "**She was tired**.",
  "en_canonical": "She was tired.",
  "syntax_scaffold": "U charchagan edi"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U charchagan edi.",
      "options": [
        {
          "label": "She was tired",
          "value": "1",
          "correct": true
        },
        {
          "label": "She tired",
          "value": "2",
          "correct": false
        },
        {
          "label": "She is tired",
          "value": "3",
          "correct": false
        },
        {
          "label": "She were tired",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "She was tired.",
  "highlight_tokens": [
    "She was tired"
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
  "grammar_token": "She was tired",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces the mandatory copula inclusion for 3rd person singular past states.",
  "mini_rule": "She was tired"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "She was tired.",
      "uz": "U charchagan edi",
      "is_anchor": true,
      "source_dialogue": "U04_L01_D01",
      "source_line": 0,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U charchagan edi",
  "model_answer": "She was tired",
  "accepted_answers": [
    "She was tired",
    "She was tired.",
    "she was tired"
  ],
  "hints": [],
  "trap": {
    "trigger": "She tired",
    "message": "Diqqat! To'g'ri javob: 'She was tired'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L01_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U charchagan edi. Inglizcha yozing.",
  "focus_pattern": "She was tired",
  "accepted_patterns": [
    "She was tired",
    "she was tired"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'She was tired' iborasidan foydalaning."
}
```

#### Target V_U04_L01_we_were_excited

We were excited — Biz hayajonlangan edik

Dialogue reference: {"dialogue_id": "U04_L01_D01", "line_index": 3, "speaker": "Daniel", "bubble_text": "I usually play football. We were excited yesterday."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Biz hayajonlangan edik?",
  "audio": "",
  "uz_mirror_answer": "Biz hayajonlangan edik",
  "hybrid_answer": "**We were excited**.",
  "en_canonical": "We were excited.",
  "syntax_scaffold": "Biz hayajonlangan edik"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz hayajonlangan edik.",
      "options": [
        {
          "label": "We were excited",
          "value": "1",
          "correct": true
        },
        {
          "label": "We excited",
          "value": "2",
          "correct": false
        },
        {
          "label": "We was excited",
          "value": "3",
          "correct": false
        },
        {
          "label": "We are excited",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "We were excited.",
  "highlight_tokens": [
    "We were excited"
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
  "grammar_token": "We were excited",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Shifts to the plural \"were\" while continuing to strictly enforce the presence of the copula.",
  "mini_rule": "We were excited"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "We were excited.",
      "uz": "Biz hayajonlangan edik",
      "is_anchor": true,
      "source_dialogue": "U04_L01_D01",
      "source_line": 3,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Biz hayajonlangan edik",
  "model_answer": "We were excited",
  "accepted_answers": [
    "We were excited",
    "We were excited.",
    "we were excited"
  ],
  "hints": [],
  "trap": {
    "trigger": "We excited",
    "message": "Diqqat! To'g'ri javob: 'We were excited'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L01_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Biz hayajonlangan edik. Inglizcha yozing.",
  "focus_pattern": "We were excited",
  "accepted_patterns": [
    "We were excited",
    "we were excited"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'We were excited' iborasidan foydalaning."
}
```

#### Target V_U04_L01_he_wasn_t_nervous

He wasn't nervous — U asabiy emas edi

Dialogue reference: {"dialogue_id": "U04_L01_D01", "line_index": 4, "speaker": "Adam", "bubble_text": "I hate football. But my brother loves it. He was nervous yesterday."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U asabiy emas edi?",
  "audio": "",
  "uz_mirror_answer": "U asabiy emas edi",
  "hybrid_answer": "**He wasn't nervous**.",
  "en_canonical": "He wasn't nervous.",
  "syntax_scaffold": "U asabiy emas edi"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U asabiy emas edi.",
      "options": [
        {
          "label": "He wasn't nervous",
          "value": "1",
          "correct": true
        },
        {
          "label": "He not nervous",
          "value": "2",
          "correct": false
        },
        {
          "label": "He isn't nervous",
          "value": "3",
          "correct": false
        },
        {
          "label": "He weren't nervous",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "He wasn't nervous.",
  "highlight_tokens": [
    "He wasn't nervous"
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
  "grammar_token": "He wasn't nervous",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests the integration of the negative marker with the past copula, preventing learners from just using \"not\".",
  "mini_rule": "He wasn't nervous"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "He wasn't nervous.",
      "uz": "U asabiy emas edi",
      "is_anchor": true,
      "source_dialogue": "U04_L01_D01",
      "source_line": 4,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U asabiy emas edi",
  "model_answer": "He wasn't nervous",
  "accepted_answers": [
    "He wasn't nervous",
    "He wasn't nervous.",
    "he wasn't nervous"
  ],
  "hints": [],
  "trap": {
    "trigger": "He not nervous",
    "message": "Diqqat! To'g'ri javob: 'He wasn't nervous'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L01_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U asabiy emas edi. Inglizcha yozing.",
  "focus_pattern": "He wasn't nervous",
  "accepted_patterns": [
    "He wasn't nervous",
    "he wasn't nervous"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'He wasn't nervous' iborasidan foydalaning."
}
```

#### Target V_U04_L01_they_weren_t_sad

They weren't sad — Ular g'amgin emas edilar

Dialogue reference: {"dialogue_id": "U04_L01_D01", "line_index": 6, "speaker": "Adam", "bubble_text": "He plays for the school team. But they weren't sad."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ular g'amgin emas edilar?",
  "audio": "",
  "uz_mirror_answer": "Ular g'amgin emas edilar",
  "hybrid_answer": "**They weren't sad**.",
  "en_canonical": "They weren't sad.",
  "syntax_scaffold": "Ular g'amgin emas edilar"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ular g'amgin emas edilar.",
      "options": [
        {
          "label": "They weren't sad",
          "value": "1",
          "correct": true
        },
        {
          "label": "They no sad",
          "value": "2",
          "correct": false
        },
        {
          "label": "They wasn't sad",
          "value": "3",
          "correct": false
        },
        {
          "label": "They aren't sad",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "They weren't sad.",
  "highlight_tokens": [
    "They weren't sad"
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
  "grammar_token": "They weren't sad",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the plural negative past copula against the L1 tendency to drop the verb entirely.",
  "mini_rule": "They weren't sad"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "They weren't sad.",
      "uz": "Ular g'amgin emas edilar",
      "is_anchor": true,
      "source_dialogue": "U04_L01_D01",
      "source_line": 6,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Ular g'amgin emas edilar",
  "model_answer": "They weren't sad",
  "accepted_answers": [
    "They weren't sad",
    "They weren't sad.",
    "they weren't sad"
  ],
  "hints": [],
  "trap": {
    "trigger": "They no sad",
    "message": "Diqqat! To'g'ri javob: 'They weren't sad'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L01_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Ular g'amgin emas edilar. Inglizcha yozing.",
  "focus_pattern": "They weren't sad",
  "accepted_patterns": [
    "They weren't sad",
    "they weren't sad"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'They weren't sad' iborasidan foydalaning."
}
```

#### Target V_U04_L01_yesterday

yesterday — kecha

Dialogue reference: {"dialogue_id": "U04_L01_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hi, Adam. Yes, I am tired today. But I was happy yesterday\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: kecha?",
  "audio": "",
  "uz_mirror_answer": "kecha",
  "hybrid_answer": "**yesterday**.",
  "en_canonical": "yesterday.",
  "syntax_scaffold": "kecha"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Kecha.",
      "options": [
        {
          "label": "yesterday",
          "value": "1",
          "correct": true
        },
        {
          "label": "tomorrow",
          "value": "2",
          "correct": false
        },
        {
          "label": "today",
          "value": "3",
          "correct": false
        },
        {
          "label": "every day",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "yesterday.",
  "highlight_tokens": [
    "yesterday"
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
  "grammar_token": "yesterday",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Pure vocabulary recognition to anchor the past tense shift.",
  "mini_rule": "yesterday"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "yesterday.",
      "uz": "kecha",
      "is_anchor": true,
      "source_dialogue": "U04_L01_D01",
      "source_line": 1,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: kecha",
  "model_answer": "yesterday",
  "accepted_answers": [
    "yesterday",
    "yesterday.",
    "yesterday"
  ],
  "hints": [],
  "trap": {
    "trigger": "tomorrow",
    "message": "Diqqat! To'g'ri javob: 'yesterday'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: kecha. Inglizcha yozing.",
  "focus_pattern": "yesterday",
  "accepted_patterns": [
    "yesterday",
    "yesterday"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'yesterday' iborasidan foydalaning."
}
```

### U04_L02 — Past Locations

Grammar target: Past Locations

#### Dialogue U04_L02_D01

Setting: The school library.

Context: {"who": "Sara and Nora", "situation": "Discussing where they spent their time over the weekend.", "where": "The school library.", "when": "Monday morning."}

- **0. Sara** — Hello, Nora. I am at the library now, but I was at the museum yesterday evening.
  - UZ: Salom, Nora. Men hozir kutubxonadaman, lekin men kecha kechqurun muzeyda edim.
  - Mirror: Hello, Nora. I am at the library now, but I [muzeyda edim] yesterday evening.
  - Audio ID: U04_L02_D01_L0
- **1. Nora** — Hi, Sara. I love the library. But I never go to the museum.
  - UZ: Salom, Sara. Men kutubxonani juda yaxshi ko'raman. Lekin men muzeyga hech qachon bormayman.
  - Mirror: Hi, Sara. I [juda yaxshi ko'raman] the library. But I never go to the museum.
  - Audio ID: U04_L02_D01_L1
- **2. Sara** — The museum is very interesting. Where do you usually go?
  - UZ: Muzey juda qiziqarli. Siz odatda qayerga borasiz?
  - Mirror: The museum is very interesting. [Siz odatda qayerga borasiz?]
  - Audio ID: U04_L02_D01_L2
- **3. Nora** — I usually go to the park. My friends like the park. They were at the park yesterday.
  - UZ: Men odatda bog'ga boraman. Mening do'stlarim bog'ni yaxshi ko'rishadi. Ular kecha bog'da edilar.
  - Mirror: I usually go to the park. My friends like the park. They [bog'da edilar] yesterday.
  - Audio ID: U04_L02_D01_L3
- **4. Sara** — Daniel likes the park too.
  - UZ: Daniel ham bog'ni yaxshi ko'radi.
  - Mirror: Daniel likes the park too.
  - Audio ID: U04_L02_D01_L4
- **5. Nora** — Yes, but he was at the party yesterday evening.
  - UZ: Ha, lekin u kecha kechqurun ziyofatda edi.
  - Mirror: Yes, but he [ziyofatda edi] yesterday evening.
  - Audio ID: U04_L02_D01_L5
- **6. Sara** — I know. My sister was at the party too. We were at the beach last week.
  - UZ: Men bilaman. Mening singlim ham ziyofatda edi. Biz o'tgan hafta sohilda edik.
  - Mirror: I know. My sister [ziyofatda edi] too. We [sohilda edik] last week.
  - Audio ID: U04_L02_D01_L6
- **7. Nora** — The beach is beautiful. I want to go to the beach.
  - UZ: Sohil go'zal. Men sohilga borishni xohlayman.
  - Mirror: The beach is beautiful. I want to go to the beach.
  - Audio ID: U04_L02_D01_L7

#### Target V_U04_L02_i_was_at_the_museum

I was at the museum — Men muzeyda edim

Dialogue reference: {"dialogue_id": "U04_L02_D01", "line_index": 0, "speaker": "Sara", "bubble_text": "Hello, Nora. I am at the library now, but I was at the museum yesterday evening."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men muzeyda edim?",
  "audio": "",
  "uz_mirror_answer": "Men muzeyda edim",
  "hybrid_answer": "**I was at the museum**.",
  "en_canonical": "I was at the museum.",
  "syntax_scaffold": "Men muzeyda edim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men muzeyda edim.",
      "options": [
        {
          "label": "I was at the museum",
          "value": "1",
          "correct": true
        },
        {
          "label": "I at the museum",
          "value": "2",
          "correct": false
        },
        {
          "label": "I museum was",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am at the museum",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I was at the museum.",
  "highlight_tokens": [
    "I was at the museum"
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
  "grammar_token": "I was at the museum",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the missing copula error specifically in locative phrases, heavily influenced by the Uzbek '-da' suffix.",
  "mini_rule": "I was at the museum"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I was at the museum.",
      "uz": "Men muzeyda edim",
      "is_anchor": true,
      "source_dialogue": "U04_L02_D01",
      "source_line": 0,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men muzeyda edim",
  "model_answer": "I was at the museum",
  "accepted_answers": [
    "I was at the museum",
    "I was at the museum.",
    "i was at the museum"
  ],
  "hints": [],
  "trap": {
    "trigger": "I at the museum",
    "message": "Diqqat! To'g'ri javob: 'I was at the museum'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L02_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men muzeyda edim. Inglizcha yozing.",
  "focus_pattern": "I was at the museum",
  "accepted_patterns": [
    "I was at the museum",
    "i was at the museum"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I was at the museum' iborasidan foydalaning."
}
```

#### Target V_U04_L02_she_was_at_the_party

She was at the party — U ziyofatda edi

Dialogue reference: {"dialogue_id": "U04_L02_D01", "line_index": 5, "speaker": "Nora", "bubble_text": "Yes, but he was at the party yesterday evening."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U ziyofatda edi?",
  "audio": "",
  "uz_mirror_answer": "U ziyofatda edi",
  "hybrid_answer": "**She was at the party**.",
  "en_canonical": "She was at the party.",
  "syntax_scaffold": "U ziyofatda edi"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U ziyofatda edi.",
      "options": [
        {
          "label": "She was at the party",
          "value": "1",
          "correct": true
        },
        {
          "label": "She at the party",
          "value": "2",
          "correct": false
        },
        {
          "label": "She was party",
          "value": "3",
          "correct": false
        },
        {
          "label": "She were at the party",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "She was at the party.",
  "highlight_tokens": [
    "She was at the party"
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
  "grammar_token": "She was at the party",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces the mandatory copula alongside the spatial preposition 'at'.",
  "mini_rule": "She was at the party"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "She was at the party.",
      "uz": "U ziyofatda edi",
      "is_anchor": true,
      "source_dialogue": "U04_L02_D01",
      "source_line": 5,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U ziyofatda edi",
  "model_answer": "She was at the party",
  "accepted_answers": [
    "She was at the party",
    "She was at the party.",
    "she was at the party"
  ],
  "hints": [],
  "trap": {
    "trigger": "She at the party",
    "message": "Diqqat! To'g'ri javob: 'She was at the party'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L02_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U ziyofatda edi. Inglizcha yozing.",
  "focus_pattern": "She was at the party",
  "accepted_patterns": [
    "She was at the party",
    "she was at the party"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'She was at the party' iborasidan foydalaning."
}
```

#### Target V_U04_L02_we_were_at_the_beach

We were at the beach — Biz sohilda edik

Dialogue reference: {"dialogue_id": "U04_L02_D01", "line_index": 6, "speaker": "Sara", "bubble_text": "I know. My sister was at the party too. We were at the beach last week."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Biz sohilda edik?",
  "audio": "",
  "uz_mirror_answer": "Biz sohilda edik",
  "hybrid_answer": "**We were at the beach**.",
  "en_canonical": "We were at the beach.",
  "syntax_scaffold": "Biz sohilda edik"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz sohilda edik.",
      "options": [
        {
          "label": "We were at the beach",
          "value": "1",
          "correct": true
        },
        {
          "label": "We at the beach",
          "value": "2",
          "correct": false
        },
        {
          "label": "We was at the beach",
          "value": "3",
          "correct": false
        },
        {
          "label": "We beach were",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "We were at the beach.",
  "highlight_tokens": [
    "We were at the beach"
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
  "grammar_token": "We were at the beach",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Scales the locative copula rule to the plural 'were'.",
  "mini_rule": "We were at the beach"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "We were at the beach.",
      "uz": "Biz sohilda edik",
      "is_anchor": true,
      "source_dialogue": "U04_L02_D01",
      "source_line": 6,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Biz sohilda edik",
  "model_answer": "We were at the beach",
  "accepted_answers": [
    "We were at the beach",
    "We were at the beach.",
    "we were at the beach"
  ],
  "hints": [],
  "trap": {
    "trigger": "We at the beach",
    "message": "Diqqat! To'g'ri javob: 'We were at the beach'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L02_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Biz sohilda edik. Inglizcha yozing.",
  "focus_pattern": "We were at the beach",
  "accepted_patterns": [
    "We were at the beach",
    "we were at the beach"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'We were at the beach' iborasidan foydalaning."
}
```

#### Target V_U04_L02_they_were_at_the_park

They were at the park — Ular bog'da edilar

Dialogue reference: {"dialogue_id": "U04_L02_D01", "line_index": 3, "speaker": "Nora", "bubble_text": "I usually go to the park. My friends like the park. They were at the park yesterday."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ular bog'da edilar?",
  "audio": "",
  "uz_mirror_answer": "Ular bog'da edilar",
  "hybrid_answer": "**They were at the park**.",
  "en_canonical": "They were at the park.",
  "syntax_scaffold": "Ular bog'da edilar"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ular bog'da edilar.",
      "options": [
        {
          "label": "They were at the park",
          "value": "1",
          "correct": true
        },
        {
          "label": "They at the park",
          "value": "2",
          "correct": false
        },
        {
          "label": "They was at the park",
          "value": "3",
          "correct": false
        },
        {
          "label": "They are at the park",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "They were at the park.",
  "highlight_tokens": [
    "They were at the park"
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
  "grammar_token": "They were at the park",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Final plural locative check targeting the missing \"to be\" verb.",
  "mini_rule": "They were at the park"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "They were at the park.",
      "uz": "Ular bog'da edilar",
      "is_anchor": true,
      "source_dialogue": "U04_L02_D01",
      "source_line": 3,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Ular bog'da edilar",
  "model_answer": "They were at the park",
  "accepted_answers": [
    "They were at the park",
    "They were at the park.",
    "they were at the park"
  ],
  "hints": [],
  "trap": {
    "trigger": "They at the park",
    "message": "Diqqat! To'g'ri javob: 'They were at the park'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L02_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Ular bog'da edilar. Inglizcha yozing.",
  "focus_pattern": "They were at the park",
  "accepted_patterns": [
    "They were at the park",
    "they were at the park"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'They were at the park' iborasidan foydalaning."
}
```

#### Target V_U04_L02_yesterday_evening

yesterday evening — kecha kechqurun

Dialogue reference: {"dialogue_id": "U04_L02_D01", "line_index": 0, "speaker": "Sara", "bubble_text": "Hello, Nora. I am at the library now, but I was at the museum yesterday evening."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: kecha kechqurun?",
  "audio": "",
  "uz_mirror_answer": "kecha kechqurun",
  "hybrid_answer": "**yesterday evening**.",
  "en_canonical": "yesterday evening.",
  "syntax_scaffold": "kecha kechqurun"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Kecha kechqurun.",
      "options": [
        {
          "label": "yesterday evening",
          "value": "1",
          "correct": true
        },
        {
          "label": "tomorrow evening",
          "value": "2",
          "correct": false
        },
        {
          "label": "today evening",
          "value": "3",
          "correct": false
        },
        {
          "label": "yesterday morning",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "yesterday evening.",
  "highlight_tokens": [
    "yesterday evening"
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
  "grammar_token": "yesterday evening",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Extends simple time adverbs to multi-word time phrases.",
  "mini_rule": "yesterday evening"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "yesterday evening.",
      "uz": "kecha kechqurun",
      "is_anchor": true,
      "source_dialogue": "U04_L02_D01",
      "source_line": 0,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: kecha kechqurun",
  "model_answer": "yesterday evening",
  "accepted_answers": [
    "yesterday evening",
    "yesterday evening.",
    "yesterday evening"
  ],
  "hints": [],
  "trap": {
    "trigger": "tomorrow evening",
    "message": "Diqqat! To'g'ri javob: 'yesterday evening'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L02_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: kecha kechqurun. Inglizcha yozing.",
  "focus_pattern": "yesterday evening",
  "accepted_patterns": [
    "yesterday evening",
    "yesterday evening"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'yesterday evening' iborasidan foydalaning."
}
```

#### Target V_U04_L02_last_week

last week — o'tgan hafta

Dialogue reference: {"dialogue_id": "U04_L02_D01", "line_index": 6, "speaker": "Sara", "bubble_text": "I know. My sister was at the party too. We were at the beach last week."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: o'tgan hafta?",
  "audio": "",
  "uz_mirror_answer": "o'tgan hafta",
  "hybrid_answer": "**last week**.",
  "en_canonical": "last week.",
  "syntax_scaffold": "o'tgan hafta"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "O'tgan hafta.",
      "options": [
        {
          "label": "last week",
          "value": "1",
          "correct": true
        },
        {
          "label": "yesterday week",
          "value": "2",
          "correct": false
        },
        {
          "label": "this week",
          "value": "3",
          "correct": false
        },
        {
          "label": "next week",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "last week.",
  "highlight_tokens": [
    "last week"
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
  "grammar_token": "last week",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Introduces the 'last + time' collocation crucial for past tense anchoring.",
  "mini_rule": "last week"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "last week.",
      "uz": "o'tgan hafta",
      "is_anchor": true,
      "source_dialogue": "U04_L02_D01",
      "source_line": 6,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: o'tgan hafta",
  "model_answer": "last week",
  "accepted_answers": [
    "last week",
    "last week.",
    "last week"
  ],
  "hints": [],
  "trap": {
    "trigger": "yesterday week",
    "message": "Diqqat! To'g'ri javob: 'last week'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L02_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: o'tgan hafta. Inglizcha yozing.",
  "focus_pattern": "last week",
  "accepted_patterns": [
    "last week",
    "last week"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'last week' iborasidan foydalaning."
}
```

### U04_L03 — Past Time Expressions & Durations

Grammar target: Past Time Expressions & Durations

#### Dialogue U04_L03_D01

Setting: School cafeteria.

Context: {"who": "Sara and Nora", "situation": "Discussing how busy their previous day was.", "where": "School cafeteria.", "when": "Morning."}

- **0. Sara** — Hello, Nora. You look tired today.
  - UZ: Salom, Nora. Bugun charchagan ko'rinasiz.
  - Mirror: Hello, Nora. You look tired today.
  - Audio ID: U04_L03_D01_L0
- **1. Nora** — Hi, Sara. Yes, I was at the library all evening.
  - UZ: Salom, Sara. Ha, men butun oqshom kutubxonada edim.
  - Mirror: Hi, Sara. Yes, I [kutubxonada edim] [butun oqshom].
  - Audio ID: U04_L03_D01_L1
- **2. Sara** — All evening? I was at home yesterday afternoon. It was peaceful.
  - UZ: Butun oqshommi? Men kecha tushdan keyin uyda edim. U tinch edi.
  - Mirror: All evening? I [uyda edim] yesterday afternoon. It was peaceful.
  - Audio ID: U04_L03_D01_L2
- **3. Nora** — I know. You are always at home. But I was busy all day.
  - UZ: Men bilaman. Siz doim uydasiz. Lekin men butun kun band edim.
  - Mirror: I know. You are always at home. But I [band edim] [butun kun].
  - Audio ID: U04_L03_D01_L3
- **4. Sara** — My brother was busy all day too. He was at work.
  - UZ: Mening akam ham butun kun band edi. U ishda edi.
  - Mirror: My brother [band edi] all day too. He [ishda edi].
  - Audio ID: U04_L03_D01_L4
- **5. Nora** — I was at the museum last week. It was very interesting.
  - UZ: Men o'tgan hafta muzeyda edim. U juda qiziqarli edi.
  - Mirror: I [muzeyda edim] [o'tgan hafta]. It was very interesting.
  - Audio ID: U04_L03_D01_L5
- **6. Sara** — That is nice. I was at the park last night.
  - UZ: Bu yaxshi. Men kecha tunda bog'da edim.
  - Mirror: That is nice. I [bog'da edim] [kecha tunda].
  - Audio ID: U04_L03_D01_L6
- **7. Nora** — The park is beautiful at night. But I was tired all morning\!
  - UZ: Bog' tunda go'zal. Lekin men butun ertalab charchagan edim\!
  - Mirror: The park is beautiful at night. But I [charchagan edim] [butun ertalab]!
  - Audio ID: U04_L03_D01_L7

#### Target V_U04_L03_all_morning

all morning — butun ertalab

Dialogue reference: {"dialogue_id": "U04_L03_D01", "line_index": 7, "speaker": "Nora", "bubble_text": "The park is beautiful at night. But I was tired all morning\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: butun ertalab?",
  "audio": "",
  "uz_mirror_answer": "butun ertalab",
  "hybrid_answer": "**all morning**.",
  "en_canonical": "all morning.",
  "syntax_scaffold": "butun ertalab"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U butun ertalab charchagan edi.",
      "options": [
        {
          "label": "She was tired all morning",
          "value": "1",
          "correct": true
        },
        {
          "label": "She tired all morning",
          "value": "2",
          "correct": false
        },
        {
          "label": "She is tired all morning",
          "value": "3",
          "correct": false
        },
        {
          "label": "She was all morning tired",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "all morning.",
  "highlight_tokens": [
    "all morning"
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
  "grammar_token": "all morning",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L1 (missing copula) when a long duration phrase distracts the learner from the core verb.",
  "mini_rule": "all morning"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "all morning.",
      "uz": "butun ertalab",
      "is_anchor": true,
      "source_dialogue": "U04_L03_D01",
      "source_line": 7,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: butun ertalab",
  "model_answer": "all morning",
  "accepted_answers": [
    "all morning",
    "all morning.",
    "all morning"
  ],
  "hints": [],
  "trap": {
    "trigger": "She tired all morning",
    "message": "Diqqat! To'g'ri javob: 'all morning'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L03_D01",
    "line_index": 7
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: butun ertalab. Inglizcha yozing.",
  "focus_pattern": "all morning",
  "accepted_patterns": [
    "all morning",
    "all morning"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'all morning' iborasidan foydalaning."
}
```

#### Target V_U04_L03_all_day

all day — butun kun

Dialogue reference: {"dialogue_id": "U04_L03_D01", "line_index": 3, "speaker": "Nora", "bubble_text": "I know. You are always at home. But I was busy all day."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: butun kun?",
  "audio": "",
  "uz_mirror_answer": "butun kun",
  "hybrid_answer": "**all day**.",
  "en_canonical": "all day.",
  "syntax_scaffold": "butun kun"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men butun kun band edim.",
      "options": [
        {
          "label": "I was busy all day",
          "value": "1",
          "correct": true
        },
        {
          "label": "I busy all day",
          "value": "2",
          "correct": false
        },
        {
          "label": "I was all day busy",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am busy all day",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "all day.",
  "highlight_tokens": [
    "all day"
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
  "grammar_token": "all day",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Continuous enforcement of the past copula with duration chunks.",
  "mini_rule": "all day"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "all day.",
      "uz": "butun kun",
      "is_anchor": true,
      "source_dialogue": "U04_L03_D01",
      "source_line": 3,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: butun kun",
  "model_answer": "all day",
  "accepted_answers": [
    "all day",
    "all day.",
    "all day"
  ],
  "hints": [],
  "trap": {
    "trigger": "I busy all day",
    "message": "Diqqat! To'g'ri javob: 'all day'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L03_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: butun kun. Inglizcha yozing.",
  "focus_pattern": "all day",
  "accepted_patterns": [
    "all day",
    "all day"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'all day' iborasidan foydalaning."
}
```

#### Target V_U04_L03_all_evening

all evening — butun oqshom

Dialogue reference: {"dialogue_id": "U04_L03_D01", "line_index": 1, "speaker": "Nora", "bubble_text": "Hi, Sara. Yes, I was at the library all evening."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: butun oqshom?",
  "audio": "",
  "uz_mirror_answer": "butun oqshom",
  "hybrid_answer": "**all evening**.",
  "en_canonical": "all evening.",
  "syntax_scaffold": "butun oqshom"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz butun oqshom uyda edik.",
      "options": [
        {
          "label": "We were at home all evening",
          "value": "1",
          "correct": true
        },
        {
          "label": "We at home all evening",
          "value": "2",
          "correct": false
        },
        {
          "label": "We was at home all evening",
          "value": "3",
          "correct": false
        },
        {
          "label": "We are at home all evening",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "all evening.",
  "highlight_tokens": [
    "all evening"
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
  "grammar_token": "all evening",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Combines plural agreement (were) with locative and duration, checking if the copula drops under cognitive load.",
  "mini_rule": "all evening"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "all evening.",
      "uz": "butun oqshom",
      "is_anchor": true,
      "source_dialogue": "U04_L03_D01",
      "source_line": 1,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: butun oqshom",
  "model_answer": "all evening",
  "accepted_answers": [
    "all evening",
    "all evening.",
    "all evening"
  ],
  "hints": [],
  "trap": {
    "trigger": "We at home all evening",
    "message": "Diqqat! To'g'ri javob: 'all evening'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L03_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: butun oqshom. Inglizcha yozing.",
  "focus_pattern": "all evening",
  "accepted_patterns": [
    "all evening",
    "all evening"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'all evening' iborasidan foydalaning."
}
```

#### Target V_U04_L03_last_night

last night — kecha tunda

Dialogue reference: {"dialogue_id": "U04_L03_D01", "line_index": 6, "speaker": "Sara", "bubble_text": "That is nice. I was at the park last night."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: kecha tunda?",
  "audio": "",
  "uz_mirror_answer": "kecha tunda",
  "hybrid_answer": "**last night**.",
  "en_canonical": "last night.",
  "syntax_scaffold": "kecha tunda"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U kecha tunda asabiy edi.",
      "options": [
        {
          "label": "He was nervous last night",
          "value": "1",
          "correct": true
        },
        {
          "label": "He nervous last night",
          "value": "2",
          "correct": false
        },
        {
          "label": "He is nervous last night",
          "value": "3",
          "correct": false
        },
        {
          "label": "He was nervous yesterday night",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "last night.",
  "highlight_tokens": [
    "last night"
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
  "grammar_token": "last night",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests the specific English collocation \"last night\" instead of \"yesterday night\".",
  "mini_rule": "last night"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "last night.",
      "uz": "kecha tunda",
      "is_anchor": true,
      "source_dialogue": "U04_L03_D01",
      "source_line": 6,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: kecha tunda",
  "model_answer": "last night",
  "accepted_answers": [
    "last night",
    "last night.",
    "last night"
  ],
  "hints": [],
  "trap": {
    "trigger": "He nervous last night",
    "message": "Diqqat! To'g'ri javob: 'last night'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L03_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: kecha tunda. Inglizcha yozing.",
  "focus_pattern": "last night",
  "accepted_patterns": [
    "last night",
    "last night"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'last night' iborasidan foydalaning."
}
```

#### Target V_U04_L03_last_week

last week — o'tgan hafta

Dialogue reference: {"dialogue_id": "U04_L03_D01", "line_index": 5, "speaker": "Nora", "bubble_text": "I was at the museum last week. It was very interesting."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: o'tgan hafta?",
  "audio": "",
  "uz_mirror_answer": "o'tgan hafta",
  "hybrid_answer": "**last week**.",
  "en_canonical": "last week.",
  "syntax_scaffold": "o'tgan hafta"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ular o'tgan hafta maktabda edilar.",
      "options": [
        {
          "label": "They were at school last week",
          "value": "1",
          "correct": true
        },
        {
          "label": "They at school last week",
          "value": "2",
          "correct": false
        },
        {
          "label": "They was at school last week",
          "value": "3",
          "correct": false
        },
        {
          "label": "They are at school last week",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "last week.",
  "highlight_tokens": [
    "last week"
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
  "grammar_token": "last week",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Verifies plural copula retention with a broader past time frame.",
  "mini_rule": "last week"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "last week.",
      "uz": "o'tgan hafta",
      "is_anchor": true,
      "source_dialogue": "U04_L03_D01",
      "source_line": 5,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: o'tgan hafta",
  "model_answer": "last week",
  "accepted_answers": [
    "last week",
    "last week.",
    "last week"
  ],
  "hints": [],
  "trap": {
    "trigger": "They at school last week",
    "message": "Diqqat! To'g'ri javob: 'last week'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L03_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: o'tgan hafta. Inglizcha yozing.",
  "focus_pattern": "last week",
  "accepted_patterns": [
    "last week",
    "last week"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'last week' iborasidan foydalaning."
}
```

#### Target V_U04_L03_yesterday_afternoon

yesterday afternoon — kecha tushdan keyin

Dialogue reference: {"dialogue_id": "U04_L03_D01", "line_index": 2, "speaker": "Sara", "bubble_text": "All evening? I was at home yesterday afternoon. It was peaceful."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: kecha tushdan keyin?",
  "audio": "",
  "uz_mirror_answer": "kecha tushdan keyin",
  "hybrid_answer": "**yesterday afternoon**.",
  "en_canonical": "yesterday afternoon.",
  "syntax_scaffold": "kecha tushdan keyin"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Kecha tushdan keyin men kutubxonada edim.",
      "options": [
        {
          "label": "I was at the library yesterday afternoon",
          "value": "1",
          "correct": true
        },
        {
          "label": "I at the library yesterday afternoon",
          "value": "2",
          "correct": false
        },
        {
          "label": "I was library yesterday afternoon",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am at the library yesterday afternoon",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "yesterday afternoon.",
  "highlight_tokens": [
    "yesterday afternoon"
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
  "grammar_token": "yesterday afternoon",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Final check of SVO + Place + Time ordering with the mandatory copula.",
  "mini_rule": "yesterday afternoon"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "yesterday afternoon.",
      "uz": "kecha tushdan keyin",
      "is_anchor": true,
      "source_dialogue": "U04_L03_D01",
      "source_line": 2,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: kecha tushdan keyin",
  "model_answer": "yesterday afternoon",
  "accepted_answers": [
    "yesterday afternoon",
    "yesterday afternoon.",
    "yesterday afternoon"
  ],
  "hints": [],
  "trap": {
    "trigger": "I at the library yesterday afternoon",
    "message": "Diqqat! To'g'ri javob: 'yesterday afternoon'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L03_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: kecha tushdan keyin. Inglizcha yozing.",
  "focus_pattern": "yesterday afternoon",
  "accepted_patterns": [
    "yesterday afternoon",
    "yesterday afternoon"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'yesterday afternoon' iborasidan foydalaning."
}
```

### U04_L04 — Past State Questions & Negation

Grammar target: Past State Questions & Negation

#### Dialogue U04_L04_D01

Setting: School cafeteria.

Context: {"who": "Adam and Sara", "situation": "Discussing a party they missed the night before.", "where": "School cafeteria.", "when": "Lunchtime."}

- **0. Adam** — Hello, Sara. Were you at the party last night?
  - UZ: Salom, Sara. Siz kecha tunda ziyofatda edingizmi?
  - Mirror: Hello, Sara. [Siz kecha tunda ziyofatda edingizmi?]
  - Audio ID: U04_L04_D01_L0
- **1. Sara** — Hi, Adam. No, I wasn't. I was at home all evening.
  - UZ: Salom, Adam. Yo'q, men emas edim. Men butun oqshom uyda edim.
  - Mirror: Hi, Adam. No, I [emas edim]. I [uyda edim] all evening.
  - Audio ID: U04_L04_D01_L1
- **2. Adam** — I was at home too. I wasn't excited about the party.
  - UZ: Men ham uyda edim. Men ziyofat haqida hayajonlanmagan edim.
  - Mirror: I [uyda edim] too. I [hayajonlanmagan edim] about the party.
  - Audio ID: U04_L04_D01_L2
- **3. Sara** — Was Daniel at the party?
  - UZ: Daniel ziyofatda edimi?
  - Mirror: [Daniel ziyofatda edimi?]
  - Audio ID: U04_L04_D01_L3
- **4. Adam** — No, he wasn't. He was at work. Were you tired?
  - UZ: Yo'q, u emas edi. U ishda edi. Siz charchagan edingizmi?
  - Mirror: No, he [emas edi]. He [ishda edi]. [Charchagan edingizmi?]
  - Audio ID: U04_L04_D01_L4
- **5. Sara** — Yes, I was. I was very tired yesterday afternoon.
  - UZ: Ha, men edim. Men kecha tushdan keyin juda charchagan edim.
  - Mirror: Yes, I was. I [juda charchagan edim] yesterday afternoon.
  - Audio ID: U04_L04_D01_L5
- **6. Adam** — My friends weren't tired. They were at the beach.
  - UZ: Mening do'stlarim charchagan emas edilar. Ular sohilda edilar.
  - Mirror: My friends [charchagan emas edilar]. They [sohilda edilar].
  - Audio ID: U04_L04_D01_L6
- **7. Sara** — The beach is nice. But the party wasn't fun.
  - UZ: Sohil yaxshi. Lekin ziyofat qiziqarli emas edi.
  - Mirror: The beach is nice. But the party [qiziqarli emas edi].
  - Audio ID: U04_L04_D01_L7

#### Target V_U04_L04_wasn_t

wasn't — emas edi

Dialogue reference: {"dialogue_id": "U04_L04_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Adam. No, I wasn't. I was at home all evening."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: emas edi?",
  "audio": "",
  "uz_mirror_answer": "emas edi",
  "hybrid_answer": "**wasn't**.",
  "en_canonical": "wasn't.",
  "syntax_scaffold": "emas edi"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U kecha asabiy emas edi.",
      "options": [
        {
          "label": "He wasn't nervous yesterday",
          "value": "1",
          "correct": true
        },
        {
          "label": "He not nervous yesterday",
          "value": "2",
          "correct": false
        },
        {
          "label": "He isn't nervous yesterday",
          "value": "3",
          "correct": false
        },
        {
          "label": "He weren't nervous yesterday",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "wasn't.",
  "highlight_tokens": [
    "wasn't"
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
  "grammar_token": "wasn't",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the L1 tendency to use \"not\" without the required \"to be\" auxiliary verb in negative states.",
  "mini_rule": "wasn't"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "wasn't.",
      "uz": "emas edi",
      "is_anchor": true,
      "source_dialogue": "U04_L04_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: emas edi",
  "model_answer": "wasn't",
  "accepted_answers": [
    "wasn't",
    "wasn't.",
    "wasn't"
  ],
  "hints": [],
  "trap": {
    "trigger": "He not nervous yesterday",
    "message": "Diqqat! To'g'ri javob: 'wasn't'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L04_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: emas edi. Inglizcha yozing.",
  "focus_pattern": "wasn't",
  "accepted_patterns": [
    "wasn't",
    "wasn't"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'wasn't' iborasidan foydalaning."
}
```

#### Target V_U04_L04_weren_t

weren't — emas edilar

Dialogue reference: {"dialogue_id": "U04_L04_D01", "line_index": 6, "speaker": "Adam", "bubble_text": "My friends weren't tired. They were at the beach."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: emas edilar?",
  "audio": "",
  "uz_mirror_answer": "emas edilar",
  "hybrid_answer": "**weren't**.",
  "en_canonical": "weren't.",
  "syntax_scaffold": "emas edilar"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz kasal emas edik.",
      "options": [
        {
          "label": "We weren't sick",
          "value": "1",
          "correct": true
        },
        {
          "label": "We no sick",
          "value": "2",
          "correct": false
        },
        {
          "label": "We wasn't sick",
          "value": "3",
          "correct": false
        },
        {
          "label": "We aren't sick",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "weren't.",
  "highlight_tokens": [
    "weren't"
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
  "grammar_token": "weren't",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the plural negative past copula.",
  "mini_rule": "weren't"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "weren't.",
      "uz": "emas edilar",
      "is_anchor": true,
      "source_dialogue": "U04_L04_D01",
      "source_line": 6,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: emas edilar",
  "model_answer": "weren't",
  "accepted_answers": [
    "weren't",
    "weren't.",
    "weren't"
  ],
  "hints": [],
  "trap": {
    "trigger": "We no sick",
    "message": "Diqqat! To'g'ri javob: 'weren't'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L04_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: emas edilar. Inglizcha yozing.",
  "focus_pattern": "weren't",
  "accepted_patterns": [
    "weren't",
    "weren't"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'weren't' iborasidan foydalaning."
}
```

#### Target V_U04_L04_was_he

Was he — U ... edimi?

Dialogue reference: {"dialogue_id": "U04_L04_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "Was Daniel at the party?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U ... edimi??",
  "audio": "",
  "uz_mirror_answer": "Edimi u",
  "hybrid_answer": "**Was he**.",
  "en_canonical": "Was he.",
  "syntax_scaffold": "Edimi u"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U kutubxonada edimi?",
      "options": [
        {
          "label": "Was he at the library?",
          "value": "1",
          "correct": true
        },
        {
          "label": "He was at the library?",
          "value": "2",
          "correct": false
        },
        {
          "label": "He at the library?",
          "value": "3",
          "correct": false
        },
        {
          "label": "Is he at the library?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Was he.",
  "highlight_tokens": [
    "Was he"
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
  "grammar_token": "Was he",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Core diagnostic check for the Subject-Verb inversion rule in English questions.",
  "mini_rule": "Was he"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Was he.",
      "uz": "U ... edimi?",
      "is_anchor": true,
      "source_dialogue": "U04_L04_D01",
      "source_line": 3,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U ... edimi?",
  "model_answer": "Was he",
  "accepted_answers": [
    "Was he",
    "Was he.",
    "was he"
  ],
  "hints": [],
  "trap": {
    "trigger": "He was at the library?",
    "message": "Diqqat! To'g'ri javob: 'Was he'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L04_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U ... edimi?. Inglizcha yozing.",
  "focus_pattern": "Was he",
  "accepted_patterns": [
    "Was he",
    "was he"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Was he' iborasidan foydalaning."
}
```

#### Target V_U04_L04_were_you

Were you — Siz ... edingizmi?

Dialogue reference: {"dialogue_id": "U04_L04_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Hello, Sara. Were you at the party last night?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Siz ... edingizmi??",
  "audio": "",
  "uz_mirror_answer": "Edingizmi siz",
  "hybrid_answer": "**Were you**.",
  "en_canonical": "Were you.",
  "syntax_scaffold": "Edingizmi siz"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Siz xursand edingizmi?",
      "options": [
        {
          "label": "Were you happy?",
          "value": "1",
          "correct": true
        },
        {
          "label": "You were happy?",
          "value": "2",
          "correct": false
        },
        {
          "label": "You happy?",
          "value": "3",
          "correct": false
        },
        {
          "label": "Are you happy?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Were you.",
  "highlight_tokens": [
    "Were you"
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
  "grammar_token": "Were you",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces question inversion with the second-person/plural copula form.",
  "mini_rule": "Were you"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Were you.",
      "uz": "Siz ... edingizmi?",
      "is_anchor": true,
      "source_dialogue": "U04_L04_D01",
      "source_line": 0,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Siz ... edingizmi?",
  "model_answer": "Were you",
  "accepted_answers": [
    "Were you",
    "Were you.",
    "were you"
  ],
  "hints": [],
  "trap": {
    "trigger": "You were happy?",
    "message": "Diqqat! To'g'ri javob: 'Were you'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L04_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Siz ... edingizmi?. Inglizcha yozing.",
  "focus_pattern": "Were you",
  "accepted_patterns": [
    "Were you",
    "were you"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Were you' iborasidan foydalaning."
}
```

#### Target V_U04_L04_yes_i_was

Yes, I was — Ha, men edim

Dialogue reference: {"dialogue_id": "U04_L04_D01", "line_index": 5, "speaker": "Sara", "bubble_text": "Yes, I was. I was very tired yesterday afternoon."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ha, men edim?",
  "audio": "",
  "uz_mirror_answer": "Ha, men edim",
  "hybrid_answer": "**Yes, I was**.",
  "en_canonical": "Yes, I was.",
  "syntax_scaffold": "Ha, men edim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ha, men edim.",
      "options": [
        {
          "label": "Yes, I was",
          "value": "1",
          "correct": true
        },
        {
          "label": "Yes, I",
          "value": "2",
          "correct": false
        },
        {
          "label": "Yes, I am",
          "value": "3",
          "correct": false
        },
        {
          "label": "Yes, I were",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Yes, I was.",
  "highlight_tokens": [
    "Yes, I was"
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
  "grammar_token": "Yes, I was",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Forces the learner to use the required auxiliary/copula in short answers.",
  "mini_rule": "Yes, I was"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Yes, I was.",
      "uz": "Ha, men edim",
      "is_anchor": true,
      "source_dialogue": "U04_L04_D01",
      "source_line": 5,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Ha, men edim",
  "model_answer": "Yes, I was",
  "accepted_answers": [
    "Yes, I was",
    "Yes, I was.",
    "yes, i was"
  ],
  "hints": [],
  "trap": {
    "trigger": "Yes, I",
    "message": "Diqqat! To'g'ri javob: 'Yes, I was'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L04_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Ha, men edim. Inglizcha yozing.",
  "focus_pattern": "Yes, I was",
  "accepted_patterns": [
    "Yes, I was",
    "yes, i was"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Yes, I was' iborasidan foydalaning."
}
```

#### Target V_U04_L04_no_i_wasn_t

No, I wasn't — Yo'q, men emas edim

Dialogue reference: {"dialogue_id": "U04_L04_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Adam. No, I wasn't. I was at home all evening."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Yo'q, men emas edim?",
  "audio": "",
  "uz_mirror_answer": "Yo'q, men emas edim",
  "hybrid_answer": "**No, I wasn't**.",
  "en_canonical": "No, I wasn't.",
  "syntax_scaffold": "Yo'q, men emas edim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Yo'q, men emas edim.",
      "options": [
        {
          "label": "No, I wasn't",
          "value": "1",
          "correct": true
        },
        {
          "label": "No, I not",
          "value": "2",
          "correct": false
        },
        {
          "label": "No, I don't",
          "value": "3",
          "correct": false
        },
        {
          "label": "No, I wasn't not",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "No, I wasn't.",
  "highlight_tokens": [
    "No, I wasn't"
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
  "grammar_token": "No, I wasn't",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the negative auxiliary short answer rule.",
  "mini_rule": "No, I wasn't"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "No, I wasn't.",
      "uz": "Yo'q, men emas edim",
      "is_anchor": true,
      "source_dialogue": "U04_L04_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Yo'q, men emas edim",
  "model_answer": "No, I wasn't",
  "accepted_answers": [
    "No, I wasn't",
    "No, I wasn't.",
    "no, i wasn't"
  ],
  "hints": [],
  "trap": {
    "trigger": "No, I not",
    "message": "Diqqat! To'g'ri javob: 'No, I wasn't'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L04_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Yo'q, men emas edim. Inglizcha yozing.",
  "focus_pattern": "No, I wasn't",
  "accepted_patterns": [
    "No, I wasn't",
    "no, i wasn't"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'No, I wasn't' iborasidan foydalaning."
}
```

### U04_L05 — Complex Past Narratives

Grammar target: Complex Past Narratives

#### Dialogue U04_L05_D01

Setting: School classroom.

Context: {"who": "Nora and Daniel", "situation": "Discussing a very difficult test they took the previous day.", "where": "School classroom.", "when": "Morning."}

- **0. Nora** — Hello, Daniel. How was the exam yesterday?
  - UZ: Salom, Daniel. Kechagi imtihon qanday edi?
  - Mirror: Hello, Daniel. [Kechagi imtihon qanday edi?]
  - Audio ID: U04_L05_D01_L0
- **1. Daniel** — Hi, Nora. I was worried because the exam was difficult.
  - UZ: Salom, Nora. Men xavotirda edim, chunki imtihon qiyin edi.
  - Mirror: Hi, Nora. I [xavotirda edim] because the exam [qiyin edi].
  - Audio ID: U04_L05_D01_L1
- **2. Nora** — I was surprised\! The exam was very difficult, and I was upset.
  - UZ: Men hayron edim\! Imtihon juda qiyin edi va men xafa edim.
  - Mirror: I [hayron edim]! The exam was very difficult, and I [xafa edim].
  - Audio ID: U04_L05_D01_L2
- **3. Daniel** — Were you at home yesterday evening?
  - UZ: Siz kecha kechqurun uyda edingizmi?
  - Mirror: [Siz kecha kechqurun uyda edingizmi?]
  - Audio ID: U04_L05_D01_L3
- **4. Nora** — Yes, I was at home, and I was angry.
  - UZ: Ha, men uyda edim va men g'azablangan edim.
  - Mirror: Yes, I [uyda edim], and I [g'azablangan edim].
  - Audio ID: U04_L05_D01_L4
- **5. Daniel** — Why were you angry?
  - UZ: Nega g'azablangan edingiz?
  - Mirror: [Nega g'azablangan edingiz?]
  - Audio ID: U04_L05_D01_L5
- **6. Nora** — I was angry because I was very tired\!
  - UZ: Men g'azablangan edim, chunki men juda charchagan edim\!
  - Mirror: I [g'azablangan edim] because I [juda charchagan edim]!
  - Audio ID: U04_L05_D01_L6
- **7. Daniel** — I know\! I was tired, and I was upset too.
  - UZ: Men bilaman\! Men charchagan edim va men ham xafa edim.
  - Mirror: I know! I [charchagan edim], and I [xafa edim] too.
  - Audio ID: U04_L05_D01_L7

#### Target V_U04_L05_i_was_angry

I was angry — Men g'azablangan edim

Dialogue reference: {"dialogue_id": "U04_L05_D01", "line_index": 4, "speaker": "Nora", "bubble_text": "Yes, I was at home, and I was angry."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men g'azablangan edim?",
  "audio": "",
  "uz_mirror_answer": "Men g'azablangan edim",
  "hybrid_answer": "**I was angry**.",
  "en_canonical": "I was angry.",
  "syntax_scaffold": "Men g'azablangan edim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men g'azablangan edim.",
      "options": [
        {
          "label": "I was angry",
          "value": "1",
          "correct": true
        },
        {
          "label": "I angry",
          "value": "2",
          "correct": false
        },
        {
          "label": "I am angry",
          "value": "3",
          "correct": false
        },
        {
          "label": "I were angry",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I was angry.",
  "highlight_tokens": [
    "I was angry"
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
  "grammar_token": "I was angry",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the mandatory past copula, testing Pattern L1 directly.",
  "mini_rule": "I was angry"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I was angry.",
      "uz": "Men g'azablangan edim",
      "is_anchor": true,
      "source_dialogue": "U04_L05_D01",
      "source_line": 4,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men g'azablangan edim",
  "model_answer": "I was angry",
  "accepted_answers": [
    "I was angry",
    "I was angry.",
    "i was angry"
  ],
  "hints": [],
  "trap": {
    "trigger": "I angry",
    "message": "Diqqat! To'g'ri javob: 'I was angry'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L05_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men g'azablangan edim. Inglizcha yozing.",
  "focus_pattern": "I was angry",
  "accepted_patterns": [
    "I was angry",
    "i was angry"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I was angry' iborasidan foydalaning."
}
```

#### Target V_U04_L05_i_was_upset

I was upset — Men xafa edim

Dialogue reference: {"dialogue_id": "U04_L05_D01", "line_index": 2, "speaker": "Nora", "bubble_text": "I was surprised\\! The exam was very difficult, and I was upset."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men xafa edim?",
  "audio": "",
  "uz_mirror_answer": "Men xafa edim",
  "hybrid_answer": "**I was upset**.",
  "en_canonical": "I was upset.",
  "syntax_scaffold": "Men xafa edim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men xafa edim.",
      "options": [
        {
          "label": "I was upset",
          "value": "1",
          "correct": true
        },
        {
          "label": "I upset",
          "value": "2",
          "correct": false
        },
        {
          "label": "I was upsetted",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am upset",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I was upset.",
  "highlight_tokens": [
    "I was upset"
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
  "grammar_token": "I was upset",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Continues reinforcing the past copula with a new emotional state.",
  "mini_rule": "I was upset"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I was upset.",
      "uz": "Men xafa edim",
      "is_anchor": true,
      "source_dialogue": "U04_L05_D01",
      "source_line": 2,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men xafa edim",
  "model_answer": "I was upset",
  "accepted_answers": [
    "I was upset",
    "I was upset.",
    "i was upset"
  ],
  "hints": [],
  "trap": {
    "trigger": "I upset",
    "message": "Diqqat! To'g'ri javob: 'I was upset'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L05_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men xafa edim. Inglizcha yozing.",
  "focus_pattern": "I was upset",
  "accepted_patterns": [
    "I was upset",
    "i was upset"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I was upset' iborasidan foydalaning."
}
```

#### Target V_U04_L05_i_was_worried

I was worried — Men xavotirda edim

Dialogue reference: {"dialogue_id": "U04_L05_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hi, Nora. I was worried because the exam was difficult."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men xavotirda edim?",
  "audio": "",
  "uz_mirror_answer": "Men xavotirda edim",
  "hybrid_answer": "**I was worried**.",
  "en_canonical": "I was worried.",
  "syntax_scaffold": "Men xavotirda edim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men xavotirda edim.",
      "options": [
        {
          "label": "I was worried",
          "value": "1",
          "correct": true
        },
        {
          "label": "I worried",
          "value": "2",
          "correct": false
        },
        {
          "label": "I worry",
          "value": "3",
          "correct": false
        },
        {
          "label": "I are worried",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I was worried.",
  "highlight_tokens": [
    "I was worried"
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
  "grammar_token": "I was worried",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Clarifies that \"worried\" functions as a state adjective requiring the \"was\" copula, neutralizing direct verb transfer.",
  "mini_rule": "I was worried"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I was worried.",
      "uz": "Men xavotirda edim",
      "is_anchor": true,
      "source_dialogue": "U04_L05_D01",
      "source_line": 1,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men xavotirda edim",
  "model_answer": "I was worried",
  "accepted_answers": [
    "I was worried",
    "I was worried.",
    "i was worried"
  ],
  "hints": [],
  "trap": {
    "trigger": "I worried",
    "message": "Diqqat! To'g'ri javob: 'I was worried'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L05_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men xavotirda edim. Inglizcha yozing.",
  "focus_pattern": "I was worried",
  "accepted_patterns": [
    "I was worried",
    "i was worried"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I was worried' iborasidan foydalaning."
}
```

#### Target V_U04_L05_i_was_surprised

I was surprised — Men hayron edim

Dialogue reference: {"dialogue_id": "U04_L05_D01", "line_index": 2, "speaker": "Nora", "bubble_text": "I was surprised\\! The exam was very difficult, and I was upset."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men hayron edim?",
  "audio": "",
  "uz_mirror_answer": "Men hayron edim",
  "hybrid_answer": "**I was surprised**.",
  "en_canonical": "I was surprised.",
  "syntax_scaffold": "Men hayron edim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men hayron edim.",
      "options": [
        {
          "label": "I was surprised",
          "value": "1",
          "correct": true
        },
        {
          "label": "I surprised",
          "value": "2",
          "correct": false
        },
        {
          "label": "I was surprise",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am surprised",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I was surprised.",
  "highlight_tokens": [
    "I was surprised"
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
  "grammar_token": "I was surprised",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces the copula rule with another pseudo-participle adjective.",
  "mini_rule": "I was surprised"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I was surprised.",
      "uz": "Men hayron edim",
      "is_anchor": true,
      "source_dialogue": "U04_L05_D01",
      "source_line": 2,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men hayron edim",
  "model_answer": "I was surprised",
  "accepted_answers": [
    "I was surprised",
    "I was surprised.",
    "i was surprised"
  ],
  "hints": [],
  "trap": {
    "trigger": "I surprised",
    "message": "Diqqat! To'g'ri javob: 'I was surprised'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L05_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men hayron edim. Inglizcha yozing.",
  "focus_pattern": "I was surprised",
  "accepted_patterns": [
    "I was surprised",
    "i was surprised"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I was surprised' iborasidan foydalaning."
}
```

#### Target V_U04_L05_because

because — chunki

Dialogue reference: {"dialogue_id": "U04_L05_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hi, Nora. I was worried because the exam was difficult."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: chunki?",
  "audio": "",
  "uz_mirror_answer": "chunki",
  "hybrid_answer": "**because**.",
  "en_canonical": "because.",
  "syntax_scaffold": "chunki"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men xafa edim chunki men charchagan edim.",
      "options": [
        {
          "label": "I was upset because I was tired",
          "value": "1",
          "correct": true
        },
        {
          "label": "I was upset because I tired",
          "value": "2",
          "correct": false
        },
        {
          "label": "Because I was tired I was upset",
          "value": "3",
          "correct": false
        },
        {
          "label": "I was upset and I was tired",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "because.",
  "highlight_tokens": [
    "because"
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
  "grammar_token": "because",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Ensures learners don't suffer cognitive overload and drop the copula in the second clause.",
  "mini_rule": "because"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "because.",
      "uz": "chunki",
      "is_anchor": true,
      "source_dialogue": "U04_L05_D01",
      "source_line": 1,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: chunki",
  "model_answer": "because",
  "accepted_answers": [
    "because",
    "because.",
    "because"
  ],
  "hints": [],
  "trap": {
    "trigger": "I was upset because I tired",
    "message": "Diqqat! To'g'ri javob: 'because'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L05_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: chunki. Inglizcha yozing.",
  "focus_pattern": "because",
  "accepted_patterns": [
    "because",
    "because"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'because' iborasidan foydalaning."
}
```

#### Target V_U04_L05_and

and — va

Dialogue reference: {"dialogue_id": "U04_L05_D01", "line_index": 2, "speaker": "Nora", "bubble_text": "I was surprised\\! The exam was very difficult, and I was upset."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: va?",
  "audio": "",
  "uz_mirror_answer": "va",
  "hybrid_answer": "**and**.",
  "en_canonical": "and.",
  "syntax_scaffold": "va"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men uyda edim va men xursand edim.",
      "options": [
        {
          "label": "I was at home and I was happy",
          "value": "1",
          "correct": true
        },
        {
          "label": "I was at home and I happy",
          "value": "2",
          "correct": false
        },
        {
          "label": "I was at home because I was happy",
          "value": "3",
          "correct": false
        },
        {
          "label": "I was at home and am happy",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "and.",
  "highlight_tokens": [
    "and"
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
  "grammar_token": "and",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Forces retention of the full S+V structure after the coordinating conjunction.",
  "mini_rule": "and"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "and.",
      "uz": "va",
      "is_anchor": true,
      "source_dialogue": "U04_L05_D01",
      "source_line": 2,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: va",
  "model_answer": "and",
  "accepted_answers": [
    "and",
    "and.",
    "and"
  ],
  "hints": [],
  "trap": {
    "trigger": "I was at home and I happy",
    "message": "Diqqat! To'g'ri javob: 'and'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U04_L05_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: va. Inglizcha yozing.",
  "focus_pattern": "and",
  "accepted_patterns": [
    "and",
    "and"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'and' iborasidan foydalaning."
}
```

## U05 — Regular Past Actions

Grammar focus: Past Simple — regular verbs

### U05_L01 — Regular Past Actions

Grammar target: Regular Past Actions

#### Dialogue U05_L01_D01

Setting: School hallway.

Context: {"who": "Adam and Sara", "situation": "Talking about what they did over the weekend.", "where": "School hallway.", "when": "Monday morning."}

- **0. Adam** — Good morning, Sara. Were you busy yesterday?
  - UZ: Xayrli tong, Sara. Kecha band edingizmi?
  - Mirror: Good morning, Sara. [Kecha band edingizmi?]
  - Audio ID: U05_L01_D01_L0
- **1. Sara** — Hi, Adam. Yes, I was busy. I walked home, and I cleaned my room.
  - UZ: Salom, Adam. Ha, men band edim. Men uyga yurdim va men xonamni tozaladim.
  - Mirror: Hi, Adam. Yes, I was busy. I [yurdim] home, and I [tozaladim] my room.
  - Audio ID: U05_L01_D01_L1
- **2. Adam** — I play football on Sundays. Yesterday, I played football with my friends.
  - UZ: Men yakshanba kunlari futbol o'ynayman. Kecha, men do'stlarim bilan futbol o'ynadim.
  - Mirror: I play football on Sundays. Yesterday, I [o'ynadim] football with my friends.
  - Audio ID: U05_L01_D01_L2
- **3. Sara** — That is fun\! I visited the museum with my family.
  - UZ: Bu qiziqarli\! Men oilam bilan muzeyga tashrif buyurdim.
  - Mirror: That is fun! I [tashrif buyurdim] the museum with my family.
  - Audio ID: U05_L01_D01_L3
- **4. Adam** — Was the museum interesting?
  - UZ: Muzey qiziqarli edimi?
  - Mirror: [Muzey qiziqarli edimi?]
  - Audio ID: U05_L01_D01_L4
- **5. Sara** — Yes, it was very interesting. Then, I watched TV at home.
  - UZ: Ha, u juda qiziqarli edi. Keyin, men uyda televizor ko'rdim.
  - Mirror: Yes, it was very interesting. Then, I [ko'rdim] TV at home.
  - Audio ID: U05_L01_D01_L5
- **6. Adam** — I talked to my friends yesterday evening. We were tired.
  - UZ: Men kecha kechqurun do'stlarim bilan gaplashdim. Biz charchagan edik.
  - Mirror: I [gaplashdim] my friends yesterday evening. We [charchagan edik].
  - Audio ID: U05_L01_D01_L6
- **7. Sara** — I was tired too\! I have class now. Goodbye\!
  - UZ: Men ham charchagan edim\! Menda hozir dars bor. Xayr\!
  - Mirror: I [charchagan edim] too! I have class now. Goodbye!
  - Audio ID: U05_L01_D01_L7

#### Target V_U05_L01_i_played_football

I played football — Men futbol o'ynadim

Dialogue reference: {"dialogue_id": "U05_L01_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "I play football on Sundays. Yesterday, I played football with my friends."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men futbol o'ynadim?",
  "audio": "",
  "uz_mirror_answer": "Men futbol o'ynadim",
  "hybrid_answer": "**I played football**.",
  "en_canonical": "I played football.",
  "syntax_scaffold": "Men futbol o'ynadim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men futbol o'ynadim.",
      "options": [
        {
          "label": "I played football",
          "value": "1",
          "correct": true
        },
        {
          "label": "I football played",
          "value": "2",
          "correct": false
        },
        {
          "label": "I play football",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am play football",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I played football.",
  "highlight_tokens": [
    "I played football"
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
  "grammar_token": "I played football",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Directly targets Pattern L2 (SOV word order) while simultaneously establishing the regular '-ed' past suffix.",
  "mini_rule": "I played football"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I played football.",
      "uz": "Men futbol o'ynadim",
      "is_anchor": true,
      "source_dialogue": "U05_L01_D01",
      "source_line": 2,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men futbol o'ynadim",
  "model_answer": "I played football",
  "accepted_answers": [
    "I played football",
    "I played football.",
    "i played football"
  ],
  "hints": [],
  "trap": {
    "trigger": "I football played",
    "message": "Diqqat! To'g'ri javob: 'I played football'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L01_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men futbol o'ynadim. Inglizcha yozing.",
  "focus_pattern": "I played football",
  "accepted_patterns": [
    "I played football",
    "i played football"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I played football' iborasidan foydalaning."
}
```

#### Target V_U05_L01_i_watched_tv

I watched TV — Men televizor ko'rdim

Dialogue reference: {"dialogue_id": "U05_L01_D01", "line_index": 5, "speaker": "Sara", "bubble_text": "Yes, it was very interesting. Then, I watched TV at home."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men televizor ko'rdim?",
  "audio": "",
  "uz_mirror_answer": "Men ko'rdim televizorni",
  "hybrid_answer": "**I watched TV**.",
  "en_canonical": "I watched TV.",
  "syntax_scaffold": "Men ko'rdim televizorni"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men televizor ko'rdim.",
      "options": [
        {
          "label": "I watched TV",
          "value": "1",
          "correct": true
        },
        {
          "label": "I TV watched",
          "value": "2",
          "correct": false
        },
        {
          "label": "I watch TV",
          "value": "3",
          "correct": false
        },
        {
          "label": "I watched the TV",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I watched TV.",
  "highlight_tokens": [
    "I watched TV"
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
  "grammar_token": "I watched TV",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Continues enforcing strict SVO structure against the natural Uzbek SOV tendency with a new regular verb.",
  "mini_rule": "I watched TV"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I watched TV.",
      "uz": "Men televizor ko'rdim",
      "is_anchor": true,
      "source_dialogue": "U05_L01_D01",
      "source_line": 5,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men televizor ko'rdim",
  "model_answer": "I watched TV",
  "accepted_answers": [
    "I watched TV",
    "I watched TV.",
    "i watched tv"
  ],
  "hints": [],
  "trap": {
    "trigger": "I TV watched",
    "message": "Diqqat! To'g'ri javob: 'I watched TV'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L01_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men televizor ko'rdim. Inglizcha yozing.",
  "focus_pattern": "I watched TV",
  "accepted_patterns": [
    "I watched TV",
    "i watched tv"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I watched TV' iborasidan foydalaning."
}
```

#### Target V_U05_L01_i_visited_the_museum

I visited the museum — Men muzeyga tashrif buyurdim

Dialogue reference: {"dialogue_id": "U05_L01_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "That is fun\\! I visited the museum with my family."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men muzeyga tashrif buyurdim?",
  "audio": "",
  "uz_mirror_answer": "Men tashrif buyurdim muzeyga",
  "hybrid_answer": "**I visited the museum**.",
  "en_canonical": "I visited the museum.",
  "syntax_scaffold": "Men tashrif buyurdim muzeyga"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U muzeyga tashrif buyurdi.",
      "options": [
        {
          "label": "He visited the museum",
          "value": "1",
          "correct": true
        },
        {
          "label": "He the museum visited",
          "value": "2",
          "correct": false
        },
        {
          "label": "He visits the museum",
          "value": "3",
          "correct": false
        },
        {
          "label": "He visit the museum",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I visited the museum.",
  "highlight_tokens": [
    "I visited the museum"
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
  "grammar_token": "I visited the museum",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Introduces a 3rd person subject to prove that past regular verbs do not take an '-s' suffix, while maintaining the SOV trap.",
  "mini_rule": "I visited the museum"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I visited the museum.",
      "uz": "Men muzeyga tashrif buyurdim",
      "is_anchor": true,
      "source_dialogue": "U05_L01_D01",
      "source_line": 3,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men muzeyga tashrif buyurdim",
  "model_answer": "I visited the museum",
  "accepted_answers": [
    "I visited the museum",
    "I visited the museum.",
    "i visited the museum"
  ],
  "hints": [],
  "trap": {
    "trigger": "He the museum visited",
    "message": "Diqqat! To'g'ri javob: 'I visited the museum'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L01_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men muzeyga tashrif buyurdim. Inglizcha yozing.",
  "focus_pattern": "I visited the museum",
  "accepted_patterns": [
    "I visited the museum",
    "i visited the museum"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I visited the museum' iborasidan foydalaning."
}
```

#### Target V_U05_L01_i_walked_home

I walked home — Men uyga yurdim

Dialogue reference: {"dialogue_id": "U05_L01_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Adam. Yes, I was busy. I walked home, and I cleaned my room."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men uyga yurdim?",
  "audio": "",
  "uz_mirror_answer": "Men yurdim uyga",
  "hybrid_answer": "**I walked home**.",
  "en_canonical": "I walked home.",
  "syntax_scaffold": "Men yurdim uyga"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz uyga yurdik.",
      "options": [
        {
          "label": "We walked home",
          "value": "1",
          "correct": true
        },
        {
          "label": "We home walked",
          "value": "2",
          "correct": false
        },
        {
          "label": "We walked to home",
          "value": "3",
          "correct": false
        },
        {
          "label": "We walk home",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I walked home.",
  "highlight_tokens": [
    "I walked home"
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
  "grammar_token": "I walked home",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests SVO structure and the exception that \"home\" does not take a directional preposition.",
  "mini_rule": "I walked home"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I walked home.",
      "uz": "Men uyga yurdim",
      "is_anchor": true,
      "source_dialogue": "U05_L01_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men uyga yurdim",
  "model_answer": "I walked home",
  "accepted_answers": [
    "I walked home",
    "I walked home.",
    "i walked home"
  ],
  "hints": [],
  "trap": {
    "trigger": "We home walked",
    "message": "Diqqat! To'g'ri javob: 'I walked home'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men uyga yurdim. Inglizcha yozing.",
  "focus_pattern": "I walked home",
  "accepted_patterns": [
    "I walked home",
    "i walked home"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I walked home' iborasidan foydalaning."
}
```

#### Target V_U05_L01_i_talked_to_my_friends

I talked to my friends — Men do'stlarim bilan gaplashdim

Dialogue reference: {"dialogue_id": "U05_L01_D01", "line_index": 6, "speaker": "Adam", "bubble_text": "I talked to my friends yesterday evening. We were tired."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men do'stlarim bilan gaplashdim?",
  "audio": "",
  "uz_mirror_answer": "Men gaplashdim bilan mening do'stlarim",
  "hybrid_answer": "**I talked to my friends**.",
  "en_canonical": "I talked to my friends.",
  "syntax_scaffold": "Men gaplashdim bilan mening do'stlarim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men do'stlarim bilan gaplashdim.",
      "options": [
        {
          "label": "I talked to my friends",
          "value": "1",
          "correct": true
        },
        {
          "label": "I to my friends talked",
          "value": "2",
          "correct": false
        },
        {
          "label": "I talked my friends",
          "value": "3",
          "correct": false
        },
        {
          "label": "I talk to my friends",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I talked to my friends.",
  "highlight_tokens": [
    "I talked to my friends"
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
  "grammar_token": "I talked to my friends",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces SVO when the \"object\" is an indirect target requiring a preposition.",
  "mini_rule": "I talked to my friends"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I talked to my friends.",
      "uz": "Men do'stlarim bilan gaplashdim",
      "is_anchor": true,
      "source_dialogue": "U05_L01_D01",
      "source_line": 6,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men do'stlarim bilan gaplashdim",
  "model_answer": "I talked to my friends",
  "accepted_answers": [
    "I talked to my friends",
    "I talked to my friends.",
    "i talked to my friends"
  ],
  "hints": [],
  "trap": {
    "trigger": "I to my friends talked",
    "message": "Diqqat! To'g'ri javob: 'I talked to my friends'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L01_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men do'stlarim bilan gaplashdim. Inglizcha yozing.",
  "focus_pattern": "I talked to my friends",
  "accepted_patterns": [
    "I talked to my friends",
    "i talked to my friends"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I talked to my friends' iborasidan foydalaning."
}
```

#### Target V_U05_L01_i_cleaned_my_room

I cleaned my room — Men xonamni tozaladim

Dialogue reference: {"dialogue_id": "U05_L01_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Adam. Yes, I was busy. I walked home, and I cleaned my room."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men xonamni tozaladim?",
  "audio": "",
  "uz_mirror_answer": "Men tozaladim mening xonamni",
  "hybrid_answer": "**I cleaned my room**.",
  "en_canonical": "I cleaned my room.",
  "syntax_scaffold": "Men tozaladim mening xonamni"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U xonasini tozaladi.",
      "options": [
        {
          "label": "She cleaned her room",
          "value": "1",
          "correct": true
        },
        {
          "label": "She her room cleaned",
          "value": "2",
          "correct": false
        },
        {
          "label": "She clean her room",
          "value": "3",
          "correct": false
        },
        {
          "label": "She cleaned she room",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I cleaned my room.",
  "highlight_tokens": [
    "I cleaned my room"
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
  "grammar_token": "I cleaned my room",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Final SOV check utilizing a possessive noun phrase as the direct object.",
  "mini_rule": "I cleaned my room"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I cleaned my room.",
      "uz": "Men xonamni tozaladim",
      "is_anchor": true,
      "source_dialogue": "U05_L01_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men xonamni tozaladim",
  "model_answer": "I cleaned my room",
  "accepted_answers": [
    "I cleaned my room",
    "I cleaned my room.",
    "i cleaned my room"
  ],
  "hints": [],
  "trap": {
    "trigger": "She her room cleaned",
    "message": "Diqqat! To'g'ri javob: 'I cleaned my room'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men xonamni tozaladim. Inglizcha yozing.",
  "focus_pattern": "I cleaned my room",
  "accepted_patterns": [
    "I cleaned my room",
    "i cleaned my room"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I cleaned my room' iborasidan foydalaning."
}
```

### U05_L02 — Past Questions & Negatives

Grammar target: Past Questions & Negatives

#### Dialogue U05_L02_D01

Setting: School hallway.

Context: {"who": "Daniel and Sara", "situation": "Discussing their weekend activities.", "where": "School hallway.", "when": "Monday morning."}

- **0. Daniel** — Hello, Sara. Did you work at the office yesterday?
  - UZ: Salom, Sara. Siz kecha ofisda ishladingizmi?
  - Mirror: Hello, Sara. [Siz kecha ofisda ishladingizmi?]
  - Audio ID: U05_L02_D01_L0
- **1. Sara** — Hi, Daniel. No, I didn't. I didn't work. I visited the museum.
  - UZ: Salom, Daniel. Yo'q, men qilmadim. Men ishlamadim. Men muzeyga tashrif buyurdim.
  - Mirror: Hi, Daniel. [Yo'q, men qilmadim]. [Men ishlamadim]. I visited the museum.
  - Audio ID: U05_L02_D01_L1
- **2. Daniel** — That is great! Did you visit the museum with Adam?
  - UZ: Bu ajoyib! Siz Adam bilan muzeyga tashrif buyurdingizmi?
  - Mirror: That is great! [Siz Adam bilan muzeyga tashrif buyurdingizmi?]
  - Audio ID: U05_L02_D01_L2
- **3. Sara** — No, I didn't. Adam didn't visit the museum. He played football.
  - UZ: Yo'q, men qilmadim. Adam muzeyga tashrif buyurmadi. U futbol o'ynadi.
  - Mirror: [Yo'q, men qilmadim]. [Adam muzeyga tashrif buyurmadi]. He played football.
  - Audio ID: U05_L02_D01_L3
- **4. Daniel** — Did he play football at the park?
  - UZ: U parkda futbol o'ynadimi?
  - Mirror: [U parkda futbol o'ynadimi?]
  - Audio ID: U05_L02_D01_L4
- **5. Sara** — Yes, he did. He played with his friends. Did they watch TV in the evening?
  - UZ: Ha, u qildi. U do'stlari bilan o'ynadi. Ular kechqurun televizor ko'rdilarmi?
  - Mirror: [Ha, u qildi]. He played with his friends. [Ular kechqurun televizor ko'rdilarmi?]
  - Audio ID: U05_L02_D01_L5
- **6. Daniel** — No, they didn't. They studied English.
  - UZ: Yo'q, ular qilmadilar. Ular ingliz tilini o'qishdi.
  - Mirror: [Yo'q, ular qilmadilar]. They studied English.
  - Audio ID: U05_L02_D01_L6
- **7. Sara** — I studied English too. Then I cleaned my room.
  - UZ: Men ham ingliz tilini o'qidim. Keyin men xonamni tozaladim.
  - Mirror: I [o'qidim] English too. Then I [tozaladim] my room.
  - Audio ID: U05_L02_D01_L7

#### Target V_U05_L02_i_didn_t_play

I didn't play — Men o'ynamadim

Dialogue reference: {"dialogue_id": "U05_L02_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Daniel. No, I didn't. I didn't work. I visited the museum."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men o'ynamadim?",
  "audio": "",
  "uz_mirror_answer": "[Men o'ynamadim] → I didn't play",
  "hybrid_answer": "**I didn't play**.",
  "en_canonical": "I didn't play.",
  "syntax_scaffold": "[Men o'ynamadim] → I didn't play"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men futbol o'ynamadim.",
      "options": [
        {
          "label": "I didn't play football",
          "value": "1",
          "correct": true
        },
        {
          "label": "I didn't played football",
          "value": "2",
          "correct": false
        },
        {
          "label": "I wasn't play football",
          "value": "3",
          "correct": false
        },
        {
          "label": "I no play football",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I didn't play.",
  "highlight_tokens": [
    "I didn't play"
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
  "grammar_token": "I didn't play",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the L6 tendency to apply the past tense suffix to the main verb after the negative auxiliary.",
  "mini_rule": "I didn't play"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I didn't play.",
      "uz": "Men o'ynamadim",
      "is_anchor": true,
      "source_dialogue": "U05_L02_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men o'ynamadim",
  "model_answer": "I didn't play",
  "accepted_answers": [
    "I didn't play",
    "I didn't play.",
    "i didn't play"
  ],
  "hints": [],
  "trap": {
    "trigger": "I didn't played football",
    "message": "Diqqat! To'g'ri javob: 'I didn't play'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L02_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men o'ynamadim. Inglizcha yozing.",
  "focus_pattern": "I didn't play",
  "accepted_patterns": [
    "I didn't play",
    "i didn't play"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I didn't play' iborasidan foydalaning."
}
```

#### Target V_U05_L02_she_didn_t_visit

She didn't visit — U tashrif buyurmadi

Dialogue reference: {"dialogue_id": "U05_L02_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Daniel. No, I didn't. I didn't work. I visited the museum."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U tashrif buyurmadi?",
  "audio": "",
  "uz_mirror_answer": "[U tashrif buyurmadi] → She didn't visit",
  "hybrid_answer": "**She didn't visit**.",
  "en_canonical": "She didn't visit.",
  "syntax_scaffold": "[U tashrif buyurmadi] → She didn't visit"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U muzeyga tashrif buyurmadi.",
      "options": [
        {
          "label": "She didn't visit the museum",
          "value": "1",
          "correct": true
        },
        {
          "label": "She didn't visited the museum",
          "value": "2",
          "correct": false
        },
        {
          "label": "She doesn't visit the museum",
          "value": "3",
          "correct": false
        },
        {
          "label": "She not visit the museum",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "She didn't visit.",
  "highlight_tokens": [
    "She didn't visit"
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
  "grammar_token": "She didn't visit",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces the mandatory return to the base verb after the negative past auxiliary for 3rd person subjects.",
  "mini_rule": "She didn't visit"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "She didn't visit.",
      "uz": "U tashrif buyurmadi",
      "is_anchor": true,
      "source_dialogue": "U05_L02_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U tashrif buyurmadi",
  "model_answer": "She didn't visit",
  "accepted_answers": [
    "She didn't visit",
    "She didn't visit.",
    "she didn't visit"
  ],
  "hints": [],
  "trap": {
    "trigger": "She didn't visited the museum",
    "message": "Diqqat! To'g'ri javob: 'She didn't visit'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L02_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U tashrif buyurmadi. Inglizcha yozing.",
  "focus_pattern": "She didn't visit",
  "accepted_patterns": [
    "She didn't visit",
    "she didn't visit"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'She didn't visit' iborasidan foydalaning."
}
```

#### Target V_U05_L02_did_you_work

Did you work — Siz ishladingizmi?

Dialogue reference: {"dialogue_id": "U05_L02_D01", "line_index": 0, "speaker": "Daniel", "bubble_text": "Hello, Sara. Did you work at the office yesterday?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Siz ishladingizmi??",
  "audio": "",
  "uz_mirror_answer": "[Siz ishladingizmi?] → Did you work",
  "hybrid_answer": "**Did you work**.",
  "en_canonical": "Did you work.",
  "syntax_scaffold": "[Siz ishladingizmi?] → Did you work"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Siz kecha ishladingizmi?",
      "options": [
        {
          "label": "Did you work yesterday?",
          "value": "1",
          "correct": true
        },
        {
          "label": "You worked yesterday?",
          "value": "2",
          "correct": false
        },
        {
          "label": "Were you work yesterday?",
          "value": "3",
          "correct": false
        },
        {
          "label": "Did you worked yesterday?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Did you work.",
  "highlight_tokens": [
    "Did you work"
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
  "grammar_token": "Did you work",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Core diagnostic check for Pattern L4 (missing auxiliary) in the interrogative form.",
  "mini_rule": "Did you work"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Did you work.",
      "uz": "Siz ishladingizmi?",
      "is_anchor": true,
      "source_dialogue": "U05_L02_D01",
      "source_line": 0,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Siz ishladingizmi?",
  "model_answer": "Did you work",
  "accepted_answers": [
    "Did you work",
    "Did you work.",
    "did you work"
  ],
  "hints": [],
  "trap": {
    "trigger": "You worked yesterday?",
    "message": "Diqqat! To'g'ri javob: 'Did you work'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L02_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Siz ishladingizmi?. Inglizcha yozing.",
  "focus_pattern": "Did you work",
  "accepted_patterns": [
    "Did you work",
    "did you work"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Did you work' iborasidan foydalaning."
}
```

#### Target V_U05_L02_did_they_watch

Did they watch — Ular ko'rdilarmi?

Dialogue reference: {"dialogue_id": "U05_L02_D01", "line_index": 5, "speaker": "Sara", "bubble_text": "Yes, he did. He played with his friends. Did they watch TV in the evening?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ular ko'rdilarmi??",
  "audio": "",
  "uz_mirror_answer": "[Ular ko'rdilarmi?] → Did they watch",
  "hybrid_answer": "**Did they watch**.",
  "en_canonical": "Did they watch.",
  "syntax_scaffold": "[Ular ko'rdilarmi?] → Did they watch"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ular televizor ko'rdilarmi?",
      "options": [
        {
          "label": "Did they watch TV?",
          "value": "1",
          "correct": true
        },
        {
          "label": "They watched TV?",
          "value": "2",
          "correct": false
        },
        {
          "label": "Do they watch TV?",
          "value": "3",
          "correct": false
        },
        {
          "label": "Did they watched TV?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Did they watch.",
  "highlight_tokens": [
    "Did they watch"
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
  "grammar_token": "Did they watch",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Scales the Pattern L4 check to plural subjects to confirm \"did\" is universal across all persons.",
  "mini_rule": "Did they watch"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Did they watch.",
      "uz": "Ular ko'rdilarmi?",
      "is_anchor": true,
      "source_dialogue": "U05_L02_D01",
      "source_line": 5,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Ular ko'rdilarmi?",
  "model_answer": "Did they watch",
  "accepted_answers": [
    "Did they watch",
    "Did they watch.",
    "did they watch"
  ],
  "hints": [],
  "trap": {
    "trigger": "They watched TV?",
    "message": "Diqqat! To'g'ri javob: 'Did they watch'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L02_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Ular ko'rdilarmi?. Inglizcha yozing.",
  "focus_pattern": "Did they watch",
  "accepted_patterns": [
    "Did they watch",
    "did they watch"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Did they watch' iborasidan foydalaning."
}
```

#### Target V_U05_L02_yes_i_did

Yes, I did — Ha, men qildim

Dialogue reference: {"dialogue_id": "U05_L02_D01", "line_index": 5, "speaker": "Sara", "bubble_text": "Yes, he did. He played with his friends. Did they watch TV in the evening?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ha, men qildim?",
  "audio": "",
  "uz_mirror_answer": "Ha, men qildim",
  "hybrid_answer": "**Yes, I did**.",
  "en_canonical": "Yes, I did.",
  "syntax_scaffold": "Ha, men qildim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ha, men qildim.",
      "options": [
        {
          "label": "Yes, I did",
          "value": "1",
          "correct": true
        },
        {
          "label": "Yes, I played",
          "value": "2",
          "correct": false
        },
        {
          "label": "Yes, I was",
          "value": "3",
          "correct": false
        },
        {
          "label": "Yes, I do",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Yes, I did.",
  "highlight_tokens": [
    "Yes, I did"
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
  "grammar_token": "Yes, I did",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Forces the learner to substitute the main verb with the past auxiliary in short affirmative answers.",
  "mini_rule": "Yes, I did"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Yes, I did.",
      "uz": "Ha, men qildim",
      "is_anchor": true,
      "source_dialogue": "U05_L02_D01",
      "source_line": 5,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Ha, men qildim",
  "model_answer": "Yes, I did",
  "accepted_answers": [
    "Yes, I did",
    "Yes, I did.",
    "yes, i did"
  ],
  "hints": [],
  "trap": {
    "trigger": "Yes, I played",
    "message": "Diqqat! To'g'ri javob: 'Yes, I did'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L02_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Ha, men qildim. Inglizcha yozing.",
  "focus_pattern": "Yes, I did",
  "accepted_patterns": [
    "Yes, I did",
    "yes, i did"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Yes, I did' iborasidan foydalaning."
}
```

#### Target V_U05_L02_no_i_didn_t

No, I didn't — Yo'q, men qilmadim

Dialogue reference: {"dialogue_id": "U05_L02_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Daniel. No, I didn't. I didn't work. I visited the museum."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Yo'q, men qilmadim?",
  "audio": "",
  "uz_mirror_answer": "Yo'q, men qilmadim",
  "hybrid_answer": "**No, I didn't**.",
  "en_canonical": "No, I didn't.",
  "syntax_scaffold": "Yo'q, men qilmadim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Yo'q, men qilmadim.",
      "options": [
        {
          "label": "No, I didn't",
          "value": "1",
          "correct": true
        },
        {
          "label": "No, I not",
          "value": "2",
          "correct": false
        },
        {
          "label": "No, I wasn't",
          "value": "3",
          "correct": false
        },
        {
          "label": "No, I don't",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "No, I didn't.",
  "highlight_tokens": [
    "No, I didn't"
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
  "grammar_token": "No, I didn't",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the past negative auxiliary short answer rule.",
  "mini_rule": "No, I didn't"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "No, I didn't.",
      "uz": "Yo'q, men qilmadim",
      "is_anchor": true,
      "source_dialogue": "U05_L02_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Yo'q, men qilmadim",
  "model_answer": "No, I didn't",
  "accepted_answers": [
    "No, I didn't",
    "No, I didn't.",
    "no, i didn't"
  ],
  "hints": [],
  "trap": {
    "trigger": "No, I not",
    "message": "Diqqat! To'g'ri javob: 'No, I didn't'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U05_L02_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Yo'q, men qilmadim. Inglizcha yozing.",
  "focus_pattern": "No, I didn't",
  "accepted_patterns": [
    "No, I didn't",
    "no, i didn't"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'No, I didn't' iborasidan foydalaning."
}
```

## U06 — Irregular Past Forms

Grammar focus: Past Simple — irregular verbs

### U06_L01 — Irregular Past Forms - Affirmative

Grammar target: Irregular Past Forms - Affirmative

#### Dialogue U06_L01_D01

Setting: School classroom.

Context: {"who": "Adam and Mr. Joseph", "situation": "Discussing Adam's absence and weekend trip.", "where": "School classroom.", "when": "Monday morning."}

- **0. Mr. Joseph** — Good morning, Adam. You played football last week, right?
  - UZ: Xayrli tong, Adam. Siz o'tgan hafta futbol o'ynadingiz, to'g'rimi?
  - Mirror: Good morning, Adam. You [o'ynadingiz] football last week, right?
  - Audio ID: U06_L01_D01_L0
- **1. Adam** — Hello, Mr. Joseph. No, I didn't play football. I went to the city with my family.
  - UZ: Salom, Janob Jozef. Yo'q, men futbol o'ynamadim. Men oilam bilan shaharga bordim.
  - Mirror: Hello, Mr. Joseph. No, I [o'ynamadim] football. I [bordim] to the city with my family.
  - Audio ID: U06_L01_D01_L1
- **2. Mr. Joseph** — That is interesting. Did you visit a museum?
  - UZ: Bu qiziqarli. Siz muzeyga tashrif buyurdingizmi?
  - Mirror: That is interesting. [Siz muzeyga tashrif buyurdingizmi?]
  - Audio ID: U06_L01_D01_L2
- **3. Adam** — Yes, we went to the museum, and we saw a beautiful statue.
  - UZ: Ha, biz muzeyga bordik va biz go'zal haykalni ko'rdik.
  - Mirror: Yes, we [bordik] to the museum, and we [ko'rdik] a beautiful statue.
  - Audio ID: U06_L01_D01_L3
- **4. Mr. Joseph** — Did you eat good food?
  - UZ: Siz yaxshi ovqat yedingizmi?
  - Mirror: [Siz yaxshi ovqat yedingizmi?]
  - Audio ID: U06_L01_D01_L4
- **5. Adam** — Yes, I did. I ate pizza. It was very delicious.
  - UZ: Ha, men qildim. Men pitsa yedim. U juda mazali edi.
  - Mirror: [Ha, men qildim]. I [yedim] pizza. It was very delicious.
  - Audio ID: U06_L01_D01_L5
- **6. Mr. Joseph** — Did you buy presents?
  - UZ: Siz sovg'alar sotib oldingizmi?
  - Mirror: [Siz sovg'alar sotib oldingizmi?]
  - Audio ID: U06_L01_D01_L6
- **7. Adam** — Yes, I bought presents because I have many friends!
  - UZ: Ha, men sovg'alar sotib oldim, chunki menda ko'p do'stlar bor!
  - Mirror: Yes, I [sotib oldim] presents because [Menda ko'p do'stlar bor]!
  - Audio ID: U06_L01_D01_L7
- **8. Mr. Joseph** — Excellent. I made a new lesson for you.
  - UZ: Ajoyib. Men siz uchun yangi dars tayyorladim.
  - Mirror: Excellent. I [tayyorladim] a new lesson for you.
  - Audio ID: U06_L01_D01_L8
- **9. Adam** — Thank you! I am ready to study.
  - UZ: Rahmat! Men o'qishga tayyorman.
  - Mirror: Thank you! I am ready to study.
  - Audio ID: U06_L01_D01_L9

#### Target V_U06_L01_i_went

I went — Men bordim

Dialogue reference: {"dialogue_id": "U06_L01_D01", "line_index": 1, "speaker": "Adam", "bubble_text": "Hello, Mr. Joseph. No, I didn't play football. I went to the city with my family."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men bordim?",
  "audio": "",
  "uz_mirror_answer": "Men bordim",
  "hybrid_answer": "**I went**.",
  "en_canonical": "I went.",
  "syntax_scaffold": "Men bordim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men shaharga bordim.",
      "options": [
        {
          "label": "I went to the city",
          "value": "1",
          "correct": true
        },
        {
          "label": "I goed to the city",
          "value": "2",
          "correct": false
        },
        {
          "label": "I go to the city",
          "value": "3",
          "correct": false
        },
        {
          "label": "I was go to the city",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I went.",
  "highlight_tokens": [
    "I went"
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
  "grammar_token": "I went",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Strictly targets the L6 overgeneralization error, forcing the student to memorize the complete morphological change.",
  "mini_rule": "I went"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I went.",
      "uz": "Men bordim",
      "is_anchor": true,
      "source_dialogue": "U06_L01_D01",
      "source_line": 1,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men bordim",
  "model_answer": "I went",
  "accepted_answers": [
    "I went",
    "I went.",
    "i went"
  ],
  "hints": [],
  "trap": {
    "trigger": "I goed to the city",
    "message": "Diqqat! To'g'ri javob: 'I went'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men bordim. Inglizcha yozing.",
  "focus_pattern": "I went",
  "accepted_patterns": [
    "I went",
    "i went"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I went' iborasidan foydalaning."
}
```

#### Target V_U06_L01_i_ate

I ate — Men yedim

Dialogue reference: {"dialogue_id": "U06_L01_D01", "line_index": 5, "speaker": "Adam", "bubble_text": "Yes, I did. I ate pizza. It was very delicious."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men yedim?",
  "audio": "",
  "uz_mirror_answer": "Men yedim",
  "hybrid_answer": "**I ate**.",
  "en_canonical": "I ate.",
  "syntax_scaffold": "Men yedim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men pitsa yedim.",
      "options": [
        {
          "label": "I ate pizza",
          "value": "1",
          "correct": true
        },
        {
          "label": "I eated pizza",
          "value": "2",
          "correct": false
        },
        {
          "label": "I pizza ate",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am eat pizza",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I ate.",
  "highlight_tokens": [
    "I ate"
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
  "grammar_token": "I ate",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the L6 overgeneralization error for the high-frequency irregular verb \"eat → ate.\"",
  "mini_rule": "I ate"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I ate.",
      "uz": "Men yedim",
      "is_anchor": true,
      "source_dialogue": "U06_L01_D01",
      "source_line": 5,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men yedim",
  "model_answer": "I ate",
  "accepted_answers": [
    "I ate",
    "I ate.",
    "i ate"
  ],
  "hints": [],
  "trap": {
    "trigger": "I eated pizza",
    "message": "Diqqat! To'g'ri javob: 'I ate'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L01_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men yedim. Inglizcha yozing.",
  "focus_pattern": "I ate",
  "accepted_patterns": [
    "I ate",
    "i ate"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I ate' iborasidan foydalaning."
}
```

#### Target V_U06_L01_i_saw

I saw — Men ko'rdim

Dialogue reference: {"dialogue_id": "U06_L01_D01", "line_index": 3, "speaker": "Adam", "bubble_text": "Yes, we went to the museum, and we saw a beautiful statue."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men ko'rdim?",
  "audio": "",
  "uz_mirror_answer": "Men ko'rdim",
  "hybrid_answer": "**I saw**.",
  "en_canonical": "I saw.",
  "syntax_scaffold": "Men ko'rdim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men haykalni ko'rdim.",
      "options": [
        {
          "label": "I saw a statue",
          "value": "1",
          "correct": true
        },
        {
          "label": "I seed a statue",
          "value": "2",
          "correct": false
        },
        {
          "label": "I see a statue",
          "value": "3",
          "correct": false
        },
        {
          "label": "I a statue saw",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I saw.",
  "highlight_tokens": [
    "I saw"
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
  "grammar_token": "I saw",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces the irregular morphological shift for \"see → saw.\"",
  "mini_rule": "I saw"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I saw.",
      "uz": "Men ko'rdim",
      "is_anchor": true,
      "source_dialogue": "U06_L01_D01",
      "source_line": 3,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men ko'rdim",
  "model_answer": "I saw",
  "accepted_answers": [
    "I saw",
    "I saw.",
    "i saw"
  ],
  "hints": [],
  "trap": {
    "trigger": "I seed a statue",
    "message": "Diqqat! To'g'ri javob: 'I saw'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L01_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men ko'rdim. Inglizcha yozing.",
  "focus_pattern": "I saw",
  "accepted_patterns": [
    "I saw",
    "i saw"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I saw' iborasidan foydalaning."
}
```

#### Target V_U06_L01_i_bought

I bought — Men sotib oldim

Dialogue reference: {"dialogue_id": "U06_L01_D01", "line_index": 7, "speaker": "Adam", "bubble_text": "Yes, I bought presents because I have many friends!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men sotib oldim?",
  "audio": "",
  "uz_mirror_answer": "Men sotib oldim",
  "hybrid_answer": "**I bought**.",
  "en_canonical": "I bought.",
  "syntax_scaffold": "Men sotib oldim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men sovg'alar sotib oldim.",
      "options": [
        {
          "label": "I bought presents",
          "value": "1",
          "correct": true
        },
        {
          "label": "I buyed presents",
          "value": "2",
          "correct": false
        },
        {
          "label": "I boughts presents",
          "value": "3",
          "correct": false
        },
        {
          "label": "I presents bought",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I bought.",
  "highlight_tokens": [
    "I bought"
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
  "grammar_token": "I bought",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests a highly irregular phonetic change (buy → bought) against the natural urge to just add '-ed'.",
  "mini_rule": "I bought"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I bought.",
      "uz": "Men sotib oldim",
      "is_anchor": true,
      "source_dialogue": "U06_L01_D01",
      "source_line": 7,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men sotib oldim",
  "model_answer": "I bought",
  "accepted_answers": [
    "I bought",
    "I bought.",
    "i bought"
  ],
  "hints": [],
  "trap": {
    "trigger": "I buyed presents",
    "message": "Diqqat! To'g'ri javob: 'I bought'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L01_D01",
    "line_index": 7
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men sotib oldim. Inglizcha yozing.",
  "focus_pattern": "I bought",
  "accepted_patterns": [
    "I bought",
    "i bought"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I bought' iborasidan foydalaning."
}
```

#### Target V_U06_L01_i_made

I made — Men tayyorladim

Dialogue reference: {"dialogue_id": "U06_L01_D01", "line_index": 8, "speaker": "Mr. Joseph", "bubble_text": "Excellent. I made a new lesson for you."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men tayyorladim?",
  "audio": "",
  "uz_mirror_answer": "Men tayyorladim",
  "hybrid_answer": "**I made**.",
  "en_canonical": "I made.",
  "syntax_scaffold": "Men tayyorladim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men dars tayyorladim.",
      "options": [
        {
          "label": "I made a new lesson",
          "value": "1",
          "correct": true
        },
        {
          "label": "I maked a new lesson",
          "value": "2",
          "correct": false
        },
        {
          "label": "I make a new lesson",
          "value": "3",
          "correct": false
        },
        {
          "label": "I was make a new lesson",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I made.",
  "highlight_tokens": [
    "I made"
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
  "grammar_token": "I made",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests another critical irregular form while preventing '-ed' attachment.",
  "mini_rule": "I made"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I made.",
      "uz": "Men tayyorladim",
      "is_anchor": true,
      "source_dialogue": "U06_L01_D01",
      "source_line": 8,
      "speaker": "Mr. Joseph"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men tayyorladim",
  "model_answer": "I made",
  "accepted_answers": [
    "I made",
    "I made.",
    "i made"
  ],
  "hints": [],
  "trap": {
    "trigger": "I maked a new lesson",
    "message": "Diqqat! To'g'ri javob: 'I made'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L01_D01",
    "line_index": 8
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men tayyorladim. Inglizcha yozing.",
  "focus_pattern": "I made",
  "accepted_patterns": [
    "I made",
    "i made"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I made' iborasidan foydalaning."
}
```

#### Target V_U06_L01_because

because — chunki

Dialogue reference: {"dialogue_id": "U06_L01_D01", "line_index": 7, "speaker": "Adam", "bubble_text": "Yes, I bought presents because I have many friends!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: chunki?",
  "audio": "",
  "uz_mirror_answer": "chunki",
  "hybrid_answer": "**because**.",
  "en_canonical": "because.",
  "syntax_scaffold": "chunki"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men xursand edim, chunki menda ko'p do'stlar bor.",
      "options": [
        {
          "label": "I was happy because I have many friends",
          "value": "1",
          "correct": true
        },
        {
          "label": "I was happy because have many friends",
          "value": "2",
          "correct": false
        },
        {
          "label": "Because I was happy I have many friends",
          "value": "3",
          "correct": false
        },
        {
          "label": "I was happy and I have many friends",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "because.",
  "highlight_tokens": [
    "because"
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
  "grammar_token": "because",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Ensures learners provide a full SVO clause (subject + verb) immediately following the \"because\" connector.",
  "mini_rule": "because"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "because.",
      "uz": "chunki",
      "is_anchor": true,
      "source_dialogue": "U06_L01_D01",
      "source_line": 7,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: chunki",
  "model_answer": "because",
  "accepted_answers": [
    "because",
    "because.",
    "because"
  ],
  "hints": [],
  "trap": {
    "trigger": "I was happy because have many friends",
    "message": "Diqqat! To'g'ri javob: 'because'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L01_D01",
    "line_index": 7
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: chunki. Inglizcha yozing.",
  "focus_pattern": "because",
  "accepted_patterns": [
    "because",
    "because"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'because' iborasidan foydalaning."
}
```

### U06_L02 — Irregular Past Negatives & Questions

Grammar target: Irregular Past Negatives & Questions

#### Dialogue U06_L02_D01

Setting: School hallway.

Context: {"who": "Daniel and Sara", "situation": "Discussing their weekend activities and where their friends went.", "where": "School hallway.", "when": "Monday morning."}

- **0. Daniel** — Hello, Sara. Did you go to the city yesterday?
  - UZ: Salom, Sara. Siz kecha shaharga bordingizmi?
  - Mirror: Hello, Sara. [Siz kecha shaharga bordingizmi?]
  - Audio ID: U06_L02_D01_L0
- **1. Sara** — Hi, Daniel. No, I didn't. I didn't go to the city. I was at home.
  - UZ: Salom, Daniel. Yo'q, men qilmadim. Men shaharga bormadim. Men uyda edim.
  - Mirror: Hi, Daniel. [Yo'q, men qilmadim]. I [bormadim] to the city. I was at home.
  - Audio ID: U06_L02_D01_L1
- **2. Daniel** — Did you see the new movie?
  - UZ: Yangi filmni ko'rdingizmi?
  - Mirror: [Yangi filmni ko'rdingizmi?]
  - Audio ID: U06_L02_D01_L2
- **3. Sara** — No, I didn't see the movie. But I made a great pizza. What did you make?
  - UZ: Yo'q, men filmni ko'rmadim. Lekin men ajoyib pitsa tayyorladim. Siz nima tayyorladingiz?
  - Mirror: No, I [ko'rmadim] the movie. But I [tayyorladim] a great pizza. [Siz nima tayyorladingiz?]
  - Audio ID: U06_L02_D01_L3
- **4. Daniel** — I didn't make food. I bought presents for my family.
  - UZ: Men ovqat tayyorlamadim. Men oilam uchun sovg'alar sotib oldim.
  - Mirror: I [tayyorlamadim] food. I [sotib oldim] presents for my family.
  - Audio ID: U06_L02_D01_L4
- **5. Sara** — Oh, did they buy presents too?
  - UZ: Oh, ular ham sovg'alar sotib oldilarmi?
  - Mirror: Oh, [Ular ham sovg'alar sotib oldilarmi?]
  - Audio ID: U06_L02_D01_L5
- **6. Daniel** — No, they didn't. Where did Adam go?
  - UZ: Yo'q, ular qilmadilar. Adam qayerga bordi?
  - Mirror: [Yo'q, ular qilmadilar]. [Adam qayerga bordi?]
  - Audio ID: U06_L02_D01_L6
- **7. Sara** — He went to the park. He didn't eat pizza with me.
  - UZ: U parkka bordi. U men bilan pitsa yemadi.
  - Mirror: He [bordi] to the park. He [yemadi] pizza with me.
  - Audio ID: U06_L02_D01_L7

#### Target V_U06_L02_i_didn_t_go

I didn't go — Men bormadim

Dialogue reference: {"dialogue_id": "U06_L02_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Daniel. No, I didn't. I didn't go to the city. I was at home."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men bormadim?",
  "audio": "",
  "uz_mirror_answer": "Men qilmadim bormoq",
  "hybrid_answer": "**I didn't go**.",
  "en_canonical": "I didn't go.",
  "syntax_scaffold": "Men qilmadim bormoq"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men bormadim.",
      "options": [
        {
          "label": "I didn't go",
          "value": "1",
          "correct": true
        },
        {
          "label": "I didn't went",
          "value": "2",
          "correct": false
        },
        {
          "label": "I no went",
          "value": "3",
          "correct": false
        },
        {
          "label": "I wasn't go",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I didn't go.",
  "highlight_tokens": [
    "I didn't go"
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
  "grammar_token": "I didn't go",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the L6 double-conjugation error and the L4 missing auxiliary error simultaneously.",
  "mini_rule": "I didn't go"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I didn't go.",
      "uz": "Men bormadim",
      "is_anchor": true,
      "source_dialogue": "U06_L02_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men bormadim",
  "model_answer": "I didn't go",
  "accepted_answers": [
    "I didn't go",
    "I didn't go.",
    "i didn't go"
  ],
  "hints": [],
  "trap": {
    "trigger": "I didn't went",
    "message": "Diqqat! To'g'ri javob: 'I didn't go'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L02_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men bormadim. Inglizcha yozing.",
  "focus_pattern": "I didn't go",
  "accepted_patterns": [
    "I didn't go",
    "i didn't go"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I didn't go' iborasidan foydalaning."
}
```

#### Target V_U06_L02_she_didn_t_eat

She didn't eat — U yemadi

Dialogue reference: {"dialogue_id": "U06_L02_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Daniel. No, I didn't. I didn't go to the city. I was at home."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U yemadi?",
  "audio": "",
  "uz_mirror_answer": "U qilmadi yemoq",
  "hybrid_answer": "**She didn't eat**.",
  "en_canonical": "She didn't eat.",
  "syntax_scaffold": "U qilmadi yemoq"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U yemadi.",
      "options": [
        {
          "label": "She didn't eat",
          "value": "1",
          "correct": true
        },
        {
          "label": "She didn't ate",
          "value": "2",
          "correct": false
        },
        {
          "label": "She not eat",
          "value": "3",
          "correct": false
        },
        {
          "label": "She doesn't eat",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "She didn't eat.",
  "highlight_tokens": [
    "She didn't eat"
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
  "grammar_token": "She didn't eat",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces the mandatory return to the base verb after the negative past auxiliary for 3rd person subjects.",
  "mini_rule": "She didn't eat"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "She didn't eat.",
      "uz": "U yemadi",
      "is_anchor": true,
      "source_dialogue": "U06_L02_D01",
      "source_line": 1,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U yemadi",
  "model_answer": "She didn't eat",
  "accepted_answers": [
    "She didn't eat",
    "She didn't eat.",
    "she didn't eat"
  ],
  "hints": [],
  "trap": {
    "trigger": "She didn't ate",
    "message": "Diqqat! To'g'ri javob: 'She didn't eat'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L02_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U yemadi. Inglizcha yozing.",
  "focus_pattern": "She didn't eat",
  "accepted_patterns": [
    "She didn't eat",
    "she didn't eat"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'She didn't eat' iborasidan foydalaning."
}
```

#### Target V_U06_L02_did_you_see

Did you see — Siz ko'rdingizmi?

Dialogue reference: {"dialogue_id": "U06_L02_D01", "line_index": 2, "speaker": "Daniel", "bubble_text": "Did you see the new movie?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Siz ko'rdingizmi??",
  "audio": "",
  "uz_mirror_answer": "Qildingizmi siz ko'rmoq",
  "hybrid_answer": "**Did you see**.",
  "en_canonical": "Did you see.",
  "syntax_scaffold": "Qildingizmi siz ko'rmoq"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Siz ko'rdingizmi?",
      "options": [
        {
          "label": "Did you see?",
          "value": "1",
          "correct": true
        },
        {
          "label": "You saw?",
          "value": "2",
          "correct": false
        },
        {
          "label": "Did you saw?",
          "value": "3",
          "correct": false
        },
        {
          "label": "Were you see?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Did you see.",
  "highlight_tokens": [
    "Did you see"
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
  "grammar_token": "Did you see",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Core diagnostic check for Pattern L4 (missing auxiliary) and double-conjugation in the interrogative form.",
  "mini_rule": "Did you see"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Did you see.",
      "uz": "Siz ko'rdingizmi?",
      "is_anchor": true,
      "source_dialogue": "U06_L02_D01",
      "source_line": 2,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Siz ko'rdingizmi?",
  "model_answer": "Did you see",
  "accepted_answers": [
    "Did you see",
    "Did you see.",
    "did you see"
  ],
  "hints": [],
  "trap": {
    "trigger": "You saw?",
    "message": "Diqqat! To'g'ri javob: 'Did you see'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L02_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Siz ko'rdingizmi?. Inglizcha yozing.",
  "focus_pattern": "Did you see",
  "accepted_patterns": [
    "Did you see",
    "did you see"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Did you see' iborasidan foydalaning."
}
```

#### Target V_U06_L02_did_they_buy

Did they buy — Ular sotib oldilarmi?

Dialogue reference: {"dialogue_id": "U06_L02_D01", "line_index": 5, "speaker": "Sara", "bubble_text": "Oh, did they buy presents too?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Ular sotib oldilarmi??",
  "audio": "",
  "uz_mirror_answer": "Qildilarmi ular sotib olmoq",
  "hybrid_answer": "**Did they buy**.",
  "en_canonical": "Did they buy.",
  "syntax_scaffold": "Qildilarmi ular sotib olmoq"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ular sotib oldilarmi?",
      "options": [
        {
          "label": "Did they buy?",
          "value": "1",
          "correct": true
        },
        {
          "label": "They bought?",
          "value": "2",
          "correct": false
        },
        {
          "label": "Did they bought?",
          "value": "3",
          "correct": false
        },
        {
          "label": "Do they buy?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Did they buy.",
  "highlight_tokens": [
    "Did they buy"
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
  "grammar_token": "Did they buy",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Scales the question rule to plural subjects with a highly irregular verb.",
  "mini_rule": "Did they buy"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Did they buy.",
      "uz": "Ular sotib oldilarmi?",
      "is_anchor": true,
      "source_dialogue": "U06_L02_D01",
      "source_line": 5,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Ular sotib oldilarmi?",
  "model_answer": "Did they buy",
  "accepted_answers": [
    "Did they buy",
    "Did they buy.",
    "did they buy"
  ],
  "hints": [],
  "trap": {
    "trigger": "They bought?",
    "message": "Diqqat! To'g'ri javob: 'Did they buy'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L02_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Ular sotib oldilarmi?. Inglizcha yozing.",
  "focus_pattern": "Did they buy",
  "accepted_patterns": [
    "Did they buy",
    "did they buy"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Did they buy' iborasidan foydalaning."
}
```

#### Target V_U06_L02_what_did_you_make

What did you make — Siz nima tayyorladingiz?

Dialogue reference: {"dialogue_id": "U06_L02_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "No, I didn't see the movie. But I made a great pizza. What did you make?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Siz nima tayyorladingiz??",
  "audio": "",
  "uz_mirror_answer": "Nimani qildingiz siz tayyorlamoq",
  "hybrid_answer": "**What did you make**.",
  "en_canonical": "What did you make.",
  "syntax_scaffold": "Nimani qildingiz siz tayyorlamoq"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Siz nima tayyorladingiz?",
      "options": [
        {
          "label": "What did you make?",
          "value": "1",
          "correct": true
        },
        {
          "label": "What you made?",
          "value": "2",
          "correct": false
        },
        {
          "label": "What did you made?",
          "value": "3",
          "correct": false
        },
        {
          "label": "What do you make?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "What did you make.",
  "highlight_tokens": [
    "What did you make"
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
  "grammar_token": "What did you make",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the full WH + Aux + Subject + Base Verb structure.",
  "mini_rule": "What did you make"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "What did you make.",
      "uz": "Siz nima tayyorladingiz?",
      "is_anchor": true,
      "source_dialogue": "U06_L02_D01",
      "source_line": 3,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Siz nima tayyorladingiz?",
  "model_answer": "What did you make",
  "accepted_answers": [
    "What did you make",
    "What did you make.",
    "what did you make"
  ],
  "hints": [],
  "trap": {
    "trigger": "What you made?",
    "message": "Diqqat! To'g'ri javob: 'What did you make'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L02_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Siz nima tayyorladingiz?. Inglizcha yozing.",
  "focus_pattern": "What did you make",
  "accepted_patterns": [
    "What did you make",
    "what did you make"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'What did you make' iborasidan foydalaning."
}
```

#### Target V_U06_L02_where_did_he_go

Where did he go — U qayerga bordi?

Dialogue reference: {"dialogue_id": "U06_L02_D01", "line_index": 6, "speaker": "Daniel", "bubble_text": "No, they didn't. Where did Adam go?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U qayerga bordi??",
  "audio": "",
  "uz_mirror_answer": "Qayerga qildi u bormoq",
  "hybrid_answer": "**Where did he go**.",
  "en_canonical": "Where did he go.",
  "syntax_scaffold": "Qayerga qildi u bormoq"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U qayerga bordi?",
      "options": [
        {
          "label": "Where did he go?",
          "value": "1",
          "correct": true
        },
        {
          "label": "Where he went?",
          "value": "2",
          "correct": false
        },
        {
          "label": "Where did he went?",
          "value": "3",
          "correct": false
        },
        {
          "label": "Where does he go?",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Where did he go.",
  "highlight_tokens": [
    "Where did he go"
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
  "grammar_token": "Where did he go",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Final diagnostic integrating WH-words, past auxiliary, and irregular base verb return.",
  "mini_rule": "Where did he go"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Where did he go.",
      "uz": "U qayerga bordi?",
      "is_anchor": true,
      "source_dialogue": "U06_L02_D01",
      "source_line": 6,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U qayerga bordi?",
  "model_answer": "Where did he go",
  "accepted_answers": [
    "Where did he go",
    "Where did he go.",
    "where did he go"
  ],
  "hints": [],
  "trap": {
    "trigger": "Where he went?",
    "message": "Diqqat! To'g'ri javob: 'Where did he go'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U06_L02_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U qayerga bordi?. Inglizcha yozing.",
  "focus_pattern": "Where did he go",
  "accepted_patterns": [
    "Where did he go",
    "where did he go"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Where did he go' iborasidan foydalaning."
}
```

## U07 — Complex Past Narratives

Grammar focus: Past Simple — mixed irregular

### U07_L01 — Irregular Past Forms - Common Verbs

Grammar target: Irregular Past Forms - Common Verbs

#### Dialogue U07_L01_D01

Setting: School library.

Context: {"who": "Nora and Adam", "situation": "Talking about their summer vacations.", "where": "School library.", "when": "Monday afternoon."}

- **0. Nora** — Hello, Adam. Where did you go last summer?
  - UZ: Salom, Adam. O'tgan yozda qayerga bordingiz?
  - Mirror: Hello, Adam. [O'tgan yozda qayerga bordingiz?]
  - Audio ID: U07_L01_D01_L0
- **1. Adam** — Hi, Nora. I went to the beach with my family.
  - UZ: Salom, Nora. Men oilam bilan sohilga bordim.
  - Mirror: Hi, Nora. I [bordim] to the beach with my family.
  - Audio ID: U07_L01_D01_L1
- **2. Nora** — That is great\! Did you swim every day?
  - UZ: Bu ajoyib\! Siz har kuni cho'mildingizmi?
  - Mirror: That is great! [Siz har kuni cho'mildingizmi?]
  - Audio ID: U07_L01_D01_L2
- **3. Adam** — Yes, and we did water sports. We stayed at a hotel.
  - UZ: Ha, va biz suv sportini qildik. Biz mehmonxonada qoldik.
  - Mirror: Yes, and we [qildik] water sports. We [qoldik] at a hotel.
  - Audio ID: U07_L01_D01_L3
- **4. Nora** — I didn't go to the beach. I went to London\!
  - UZ: Men sohilga bormadim. Men Londonga bordim\!
  - Mirror: I [bormadim] to the beach. I [bordim] to London!
  - Audio ID: U07_L01_D01_L4
- **5. Adam** — London is beautiful. Did you take photos?
  - UZ: London go'zal. Siz fotosuratlar oldingizmi?
  - Mirror: London is beautiful. [Siz fotosuratlar oldingizmi?]
  - Audio ID: U07_L01_D01_L5
- **6. Nora** — Yes, I took photos, and I bought presents.
  - UZ: Ha, men fotosuratlar oldim, va men sovg'alar sotib oldim.
  - Mirror: Yes, I [oldim] photos, and I [sotib oldim] presents.
  - Audio ID: U07_L01_D01_L6
- **7. Adam** — We rode a bike at the beach. It was a very fun vacation.
  - UZ: Biz sohilda velosiped haydadik. U juda qiziqarli ta'til edi.
  - Mirror: We [haydadik] a bike at the beach. It was a very fun vacation.
  - Audio ID: U07_L01_D01_L7

#### Target V_U07_L01_i_went_to_the_beach

I went to the beach — Men sohilga bordim

Dialogue reference: {"dialogue_id": "U07_L01_D01", "line_index": 1, "speaker": "Adam", "bubble_text": "Hi, Nora. I went to the beach with my family."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men sohilga bordim?",
  "audio": "",
  "uz_mirror_answer": "Men bordim ga sohil",
  "hybrid_answer": "**I went to the beach**.",
  "en_canonical": "I went to the beach.",
  "syntax_scaffold": "Men bordim ga sohil"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men sohilga bordim.",
      "options": [
        {
          "label": "I went to the beach",
          "value": "1",
          "correct": true
        },
        {
          "label": "I goed to the beach",
          "value": "2",
          "correct": false
        },
        {
          "label": "I the beach went",
          "value": "3",
          "correct": false
        },
        {
          "label": "I go to the beach",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I went to the beach.",
  "highlight_tokens": [
    "I went to the beach"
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
  "grammar_token": "I went to the beach",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Strictly targets the L6 overgeneralization error alongside the SOV word order trap.",
  "mini_rule": "I went to the beach"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I went to the beach.",
      "uz": "Men sohilga bordim",
      "is_anchor": true,
      "source_dialogue": "U07_L01_D01",
      "source_line": 1,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men sohilga bordim",
  "model_answer": "I went to the beach",
  "accepted_answers": [
    "I went to the beach",
    "I went to the beach.",
    "i went to the beach"
  ],
  "hints": [],
  "trap": {
    "trigger": "I goed to the beach",
    "message": "Diqqat! To'g'ri javob: 'I went to the beach'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men sohilga bordim. Inglizcha yozing.",
  "focus_pattern": "I went to the beach",
  "accepted_patterns": [
    "I went to the beach",
    "i went to the beach"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I went to the beach' iborasidan foydalaning."
}
```

#### Target V_U07_L01_i_took_photos

I took photos — Men fotosuratlar oldim

Dialogue reference: {"dialogue_id": "U07_L01_D01", "line_index": 6, "speaker": "Nora", "bubble_text": "Yes, I took photos, and I bought presents."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men fotosuratlar oldim?",
  "audio": "",
  "uz_mirror_answer": "Men oldim fotosuratlarni",
  "hybrid_answer": "**I took photos**.",
  "en_canonical": "I took photos.",
  "syntax_scaffold": "Men oldim fotosuratlarni"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men fotosuratlar oldim.",
      "options": [
        {
          "label": "I took photos",
          "value": "1",
          "correct": true
        },
        {
          "label": "I taked photos",
          "value": "2",
          "correct": false
        },
        {
          "label": "I photos took",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am take photos",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I took photos.",
  "highlight_tokens": [
    "I took photos"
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
  "grammar_token": "I took photos",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Dual diagnostic targeting both the irregular verb form and the English SVO word order requirement.",
  "mini_rule": "I took photos"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I took photos.",
      "uz": "Men fotosuratlar oldim",
      "is_anchor": true,
      "source_dialogue": "U07_L01_D01",
      "source_line": 6,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men fotosuratlar oldim",
  "model_answer": "I took photos",
  "accepted_answers": [
    "I took photos",
    "I took photos.",
    "i took photos"
  ],
  "hints": [],
  "trap": {
    "trigger": "I taked photos",
    "message": "Diqqat! To'g'ri javob: 'I took photos'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L01_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men fotosuratlar oldim. Inglizcha yozing.",
  "focus_pattern": "I took photos",
  "accepted_patterns": [
    "I took photos",
    "i took photos"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I took photos' iborasidan foydalaning."
}
```

#### Target V_U07_L01_i_bought_presents

I bought presents — Men sovg'alar sotib oldim

Dialogue reference: {"dialogue_id": "U07_L01_D01", "line_index": 6, "speaker": "Nora", "bubble_text": "Yes, I took photos, and I bought presents."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men sovg'alar sotib oldim?",
  "audio": "",
  "uz_mirror_answer": "Men sotib oldim sovg'alarni",
  "hybrid_answer": "**I bought presents**.",
  "en_canonical": "I bought presents.",
  "syntax_scaffold": "Men sotib oldim sovg'alarni"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men sovg'alar sotib oldim.",
      "options": [
        {
          "label": "I bought presents",
          "value": "1",
          "correct": true
        },
        {
          "label": "I buyed presents",
          "value": "2",
          "correct": false
        },
        {
          "label": "I presents bought",
          "value": "3",
          "correct": false
        },
        {
          "label": "I boughts presents",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I bought presents.",
  "highlight_tokens": [
    "I bought presents"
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
  "grammar_token": "I bought presents",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests a highly irregular phonetic change (buy -\\> bought) against the natural urge to just add '-ed' and place the object first.",
  "mini_rule": "I bought presents"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I bought presents.",
      "uz": "Men sovg'alar sotib oldim",
      "is_anchor": true,
      "source_dialogue": "U07_L01_D01",
      "source_line": 6,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men sovg'alar sotib oldim",
  "model_answer": "I bought presents",
  "accepted_answers": [
    "I bought presents",
    "I bought presents.",
    "i bought presents"
  ],
  "hints": [],
  "trap": {
    "trigger": "I buyed presents",
    "message": "Diqqat! To'g'ri javob: 'I bought presents'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L01_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men sovg'alar sotib oldim. Inglizcha yozing.",
  "focus_pattern": "I bought presents",
  "accepted_patterns": [
    "I bought presents",
    "i bought presents"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I bought presents' iborasidan foydalaning."
}
```

#### Target V_U07_L01_we_did_water_sports

We did water sports — Biz suv sportini qildik

Dialogue reference: {"dialogue_id": "U07_L01_D01", "line_index": 3, "speaker": "Adam", "bubble_text": "Yes, and we did water sports. We stayed at a hotel."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Biz suv sportini qildik?",
  "audio": "",
  "uz_mirror_answer": "Biz qildik suv sportini",
  "hybrid_answer": "**We did water sports**.",
  "en_canonical": "We did water sports.",
  "syntax_scaffold": "Biz qildik suv sportini"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz suv sportini qildik.",
      "options": [
        {
          "label": "We did water sports",
          "value": "1",
          "correct": true
        },
        {
          "label": "We doed water sports",
          "value": "2",
          "correct": false
        },
        {
          "label": "We water sports did",
          "value": "3",
          "correct": false
        },
        {
          "label": "We done water sports",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "We did water sports.",
  "highlight_tokens": [
    "We did water sports"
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
  "grammar_token": "We did water sports",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests the main verb usage of \"did\" as an irregular action verb, contrasting with its auxiliary function.",
  "mini_rule": "We did water sports"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "We did water sports.",
      "uz": "Biz suv sportini qildik",
      "is_anchor": true,
      "source_dialogue": "U07_L01_D01",
      "source_line": 3,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Biz suv sportini qildik",
  "model_answer": "We did water sports",
  "accepted_answers": [
    "We did water sports",
    "We did water sports.",
    "we did water sports"
  ],
  "hints": [],
  "trap": {
    "trigger": "We doed water sports",
    "message": "Diqqat! To'g'ri javob: 'We did water sports'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L01_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Biz suv sportini qildik. Inglizcha yozing.",
  "focus_pattern": "We did water sports",
  "accepted_patterns": [
    "We did water sports",
    "we did water sports"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'We did water sports' iborasidan foydalaning."
}
```

#### Target V_U07_L01_we_rode_a_bike

We rode a bike — Biz velosiped haydadik

Dialogue reference: {"dialogue_id": "U07_L01_D01", "line_index": 7, "speaker": "Adam", "bubble_text": "We rode a bike at the beach. It was a very fun vacation."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Biz velosiped haydadik?",
  "audio": "",
  "uz_mirror_answer": "Biz haydadik velosipedni",
  "hybrid_answer": "**We rode a bike**.",
  "en_canonical": "We rode a bike.",
  "syntax_scaffold": "Biz haydadik velosipedni"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz velosiped haydadik.",
      "options": [
        {
          "label": "We rode a bike",
          "value": "1",
          "correct": true
        },
        {
          "label": "We rided a bike",
          "value": "2",
          "correct": false
        },
        {
          "label": "We a bike rode",
          "value": "3",
          "correct": false
        },
        {
          "label": "We ride a bike",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "We rode a bike.",
  "highlight_tokens": [
    "We rode a bike"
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
  "grammar_token": "We rode a bike",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces SVO structure and irregular vowel shift (ride -\\> rode).",
  "mini_rule": "We rode a bike"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "We rode a bike.",
      "uz": "Biz velosiped haydadik",
      "is_anchor": true,
      "source_dialogue": "U07_L01_D01",
      "source_line": 7,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Biz velosiped haydadik",
  "model_answer": "We rode a bike",
  "accepted_answers": [
    "We rode a bike",
    "We rode a bike.",
    "we rode a bike"
  ],
  "hints": [],
  "trap": {
    "trigger": "We rided a bike",
    "message": "Diqqat! To'g'ri javob: 'We rode a bike'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L01_D01",
    "line_index": 7
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Biz velosiped haydadik. Inglizcha yozing.",
  "focus_pattern": "We rode a bike",
  "accepted_patterns": [
    "We rode a bike",
    "we rode a bike"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'We rode a bike' iborasidan foydalaning."
}
```

#### Target V_U07_L01_we_stayed_at_a_hotel

We stayed at a hotel — Biz mehmonxonada qoldik

Dialogue reference: {"dialogue_id": "U07_L01_D01", "line_index": 3, "speaker": "Adam", "bubble_text": "Yes, and we did water sports. We stayed at a hotel."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Biz mehmonxonada qoldik?",
  "audio": "",
  "uz_mirror_answer": "Biz qoldik da mehmonxona",
  "hybrid_answer": "**We stayed at a hotel**.",
  "en_canonical": "We stayed at a hotel.",
  "syntax_scaffold": "Biz qoldik da mehmonxona"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz mehmonxonada qoldik.",
      "options": [
        {
          "label": "We stayed at a hotel",
          "value": "1",
          "correct": true
        },
        {
          "label": "We at a hotel stayed",
          "value": "2",
          "correct": false
        },
        {
          "label": "We stay at a hotel",
          "value": "3",
          "correct": false
        },
        {
          "label": "We was stay at a hotel",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "We stayed at a hotel.",
  "highlight_tokens": [
    "We stayed at a hotel"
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
  "grammar_token": "We stayed at a hotel",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Re-tests regular past application in the context of travel vocabulary to ensure students discriminate between regular and irregular verbs.",
  "mini_rule": "We stayed at a hotel"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "We stayed at a hotel.",
      "uz": "Biz mehmonxonada qoldik",
      "is_anchor": true,
      "source_dialogue": "U07_L01_D01",
      "source_line": 3,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Biz mehmonxonada qoldik",
  "model_answer": "We stayed at a hotel",
  "accepted_answers": [
    "We stayed at a hotel",
    "We stayed at a hotel.",
    "we stayed at a hotel"
  ],
  "hints": [],
  "trap": {
    "trigger": "We at a hotel stayed",
    "message": "Diqqat! To'g'ri javob: 'We stayed at a hotel'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L01_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Biz mehmonxonada qoldik. Inglizcha yozing.",
  "focus_pattern": "We stayed at a hotel",
  "accepted_patterns": [
    "We stayed at a hotel",
    "we stayed at a hotel"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'We stayed at a hotel' iborasidan foydalaning."
}
```

### U07_L02 — Complex Past Narratives

Grammar target: Complex Past Narratives

#### Dialogue U07_L02_D01

Setting: School hallway.

Context: {"who": "Daniel and Adam", "situation": "Sharing stories about their recent trips and mixing different past actions.", "where": "School hallway.", "when": "Morning."}

- **0. Daniel** — Hello, Adam. Where did you go two days ago?
  - UZ: Salom, Adam. Ikki kun oldin qayerga bordingiz?
  - Mirror: Hello, Adam. [Ikki kun oldin qayerga bordingiz?]
  - Audio ID: U07_L02_D01_L0
- **1. Adam** — Hi, Daniel. I went to the beach. I lay on the beach all day\!
  - UZ: Salom, Daniel. Men sohilga bordim. Men butun kun sohilda yotdim\!
  - Mirror: Hi, Daniel. I [bordim] to the beach. I [yotdim] on the beach all day!
  - Audio ID: U07_L02_D01_L1
- **2. Daniel** — That is great. Did you play volleyball?
  - UZ: Bu ajoyib. Voleybol o'ynadingizmi?
  - Mirror: That is great. [Voleybol o'ynadingizmi?]
  - Audio ID: U07_L02_D01_L2
- **3. Adam** — Yes, we played volleyball, and I ate delicious food.
  - UZ: Ha, biz voleybol o'ynadik va men mazali ovqat yedim.
  - Mirror: Yes, we [o'ynadik] volleyball, and I [yedim] delicious food.
  - Audio ID: U07_L02_D01_L3
- **4. Daniel** — I went to the mountains a week ago. I came home yesterday.
  - UZ: Men bir hafta oldin tog'larga bordim. Men kecha uyga keldim.
  - Mirror: I [bordim] to the mountains [bir hafta oldin]. I [keldim] home yesterday.
  - Audio ID: U07_L02_D01_L4
- **5. Adam** — Did you take photos in the mountains?
  - UZ: Tog'larda fotosuratlar oldingizmi?
  - Mirror: [Tog'larda fotosuratlar oldingizmi?]
  - Audio ID: U07_L02_D01_L5
- **6. Daniel** — Yes, I took photos, and I saw a beautiful river.
  - UZ: Ha, men fotosuratlar oldim, va men go'zal daryoni ko'rdim.
  - Mirror: Yes, I [oldim] photos, and I [ko'rdim] a beautiful river.
  - Audio ID: U07_L02_D01_L6
- **7. Adam** — I love the mountains. I went there last summer\!
  - UZ: Men tog'larni juda yaxshi ko'raman. Men o'tgan yozda u yerga bordim\!
  - Mirror: I love the mountains. I [bordim] there last summer!
  - Audio ID: U07_L02_D01_L7

#### Target V_U07_L02_two_days_ago

two days ago — ikki kun oldin

Dialogue reference: {"dialogue_id": "U07_L02_D01", "line_index": 0, "speaker": "Daniel", "bubble_text": "Hello, Adam. Where did you go two days ago?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ikki kun oldin?",
  "audio": "",
  "uz_mirror_answer": "ikki kun oldin",
  "hybrid_answer": "**two days ago**.",
  "en_canonical": "two days ago.",
  "syntax_scaffold": "ikki kun oldin"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men ikki kun oldin shaharga bordim.",
      "options": [
        {
          "label": "I went to the city two days ago",
          "value": "1",
          "correct": true
        },
        {
          "label": "I went to the city before two days",
          "value": "2",
          "correct": false
        },
        {
          "label": "Two days ago went I to the city",
          "value": "3",
          "correct": false
        },
        {
          "label": "I go to the city two days ago",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "two days ago.",
  "highlight_tokens": [
    "two days ago"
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
  "grammar_token": "two days ago",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests complex past time phrase placement while avoiding SOV verb-final interference.",
  "mini_rule": "two days ago"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "two days ago.",
      "uz": "ikki kun oldin",
      "is_anchor": true,
      "source_dialogue": "U07_L02_D01",
      "source_line": 0,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: ikki kun oldin",
  "model_answer": "two days ago",
  "accepted_answers": [
    "two days ago",
    "two days ago.",
    "two days ago"
  ],
  "hints": [],
  "trap": {
    "trigger": "Two days ago went I to the city",
    "message": "Diqqat! To'g'ri javob: 'two days ago'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L02_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: ikki kun oldin. Inglizcha yozing.",
  "focus_pattern": "two days ago",
  "accepted_patterns": [
    "two days ago",
    "two days ago"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'two days ago' iborasidan foydalaning."
}
```

#### Target V_U07_L02_a_week_ago

a week ago — bir hafta oldin

Dialogue reference: {"dialogue_id": "U07_L02_D01", "line_index": 4, "speaker": "Daniel", "bubble_text": "I went to the mountains a week ago. I came home yesterday."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: bir hafta oldin?",
  "audio": "",
  "uz_mirror_answer": "bir hafta oldin",
  "hybrid_answer": "**a week ago**.",
  "en_canonical": "a week ago.",
  "syntax_scaffold": "bir hafta oldin"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U bir hafta oldin keldi.",
      "options": [
        {
          "label": "He came a week ago",
          "value": "1",
          "correct": true
        },
        {
          "label": "He came before a week",
          "value": "2",
          "correct": false
        },
        {
          "label": "A week ago he come",
          "value": "3",
          "correct": false
        },
        {
          "label": "He a week ago came",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "a week ago.",
  "highlight_tokens": [
    "a week ago"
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
  "grammar_token": "a week ago",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Continues enforcing SVO order with time expressions placed at the end.",
  "mini_rule": "a week ago"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "a week ago.",
      "uz": "bir hafta oldin",
      "is_anchor": true,
      "source_dialogue": "U07_L02_D01",
      "source_line": 4,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: bir hafta oldin",
  "model_answer": "a week ago",
  "accepted_answers": [
    "a week ago",
    "a week ago.",
    "a week ago"
  ],
  "hints": [],
  "trap": {
    "trigger": "He a week ago came",
    "message": "Diqqat! To'g'ri javob: 'a week ago'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L02_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: bir hafta oldin. Inglizcha yozing.",
  "focus_pattern": "a week ago",
  "accepted_patterns": [
    "a week ago",
    "a week ago"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'a week ago' iborasidan foydalaning."
}
```

#### Target V_U07_L02_last_summer

last summer — o'tgan yozda

Dialogue reference: {"dialogue_id": "U07_L02_D01", "line_index": 7, "speaker": "Adam", "bubble_text": "I love the mountains. I went there last summer\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: o'tgan yozda?",
  "audio": "",
  "uz_mirror_answer": "o'tgan yozda",
  "hybrid_answer": "**last summer**.",
  "en_canonical": "last summer.",
  "syntax_scaffold": "o'tgan yozda"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz o'tgan yozda sayohat qildik.",
      "options": [
        {
          "label": "We traveled last summer",
          "value": "1",
          "correct": true
        },
        {
          "label": "We traveled in last summer",
          "value": "2",
          "correct": false
        },
        {
          "label": "We last summer traveled",
          "value": "3",
          "correct": false
        },
        {
          "label": "We travel last summer",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "last summer.",
  "highlight_tokens": [
    "last summer"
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
  "grammar_token": "last summer",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests time marker collocation without the preposition 'in'.",
  "mini_rule": "last summer"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "last summer.",
      "uz": "o'tgan yozda",
      "is_anchor": true,
      "source_dialogue": "U07_L02_D01",
      "source_line": 7,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: o'tgan yozda",
  "model_answer": "last summer",
  "accepted_answers": [
    "last summer",
    "last summer.",
    "last summer"
  ],
  "hints": [],
  "trap": {
    "trigger": "We last summer traveled",
    "message": "Diqqat! To'g'ri javob: 'last summer'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L02_D01",
    "line_index": 7
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: o'tgan yozda. Inglizcha yozing.",
  "focus_pattern": "last summer",
  "accepted_patterns": [
    "last summer",
    "last summer"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'last summer' iborasidan foydalaning."
}
```

#### Target V_U07_L02_i_came

I came — Men keldim

Dialogue reference: {"dialogue_id": "U07_L02_D01", "line_index": 4, "speaker": "Daniel", "bubble_text": "I went to the mountains a week ago. I came home yesterday."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men keldim?",
  "audio": "",
  "uz_mirror_answer": "Men keldim",
  "hybrid_answer": "**I came**.",
  "en_canonical": "I came.",
  "syntax_scaffold": "Men keldim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men uyga keldim.",
      "options": [
        {
          "label": "I came home",
          "value": "1",
          "correct": true
        },
        {
          "label": "I comed home",
          "value": "2",
          "correct": false
        },
        {
          "label": "I home came",
          "value": "3",
          "correct": false
        },
        {
          "label": "I come home",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I came.",
  "highlight_tokens": [
    "I came"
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
  "grammar_token": "I came",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Strictly targets the L6 overgeneralization error.",
  "mini_rule": "I came"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I came.",
      "uz": "Men keldim",
      "is_anchor": true,
      "source_dialogue": "U07_L02_D01",
      "source_line": 4,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men keldim",
  "model_answer": "I came",
  "accepted_answers": [
    "I came",
    "I came.",
    "i came"
  ],
  "hints": [],
  "trap": {
    "trigger": "I comed home",
    "message": "Diqqat! To'g'ri javob: 'I came'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L02_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men keldim. Inglizcha yozing.",
  "focus_pattern": "I came",
  "accepted_patterns": [
    "I came",
    "i came"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I came' iborasidan foydalaning."
}
```

#### Target V_U07_L02_i_lay

I lay — Men yotdim

Dialogue reference: {"dialogue_id": "U07_L02_D01", "line_index": 1, "speaker": "Adam", "bubble_text": "Hi, Daniel. I went to the beach. I lay on the beach all day\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men yotdim?",
  "audio": "",
  "uz_mirror_answer": "Men yotdim",
  "hybrid_answer": "**I lay**.",
  "en_canonical": "I lay.",
  "syntax_scaffold": "Men yotdim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men sohilda yotdim.",
      "options": [
        {
          "label": "I lay on the beach",
          "value": "1",
          "correct": true
        },
        {
          "label": "I lied on the beach",
          "value": "2",
          "correct": false
        },
        {
          "label": "I layed on the beach",
          "value": "3",
          "correct": false
        },
        {
          "label": "I lay in the beach",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I lay.",
  "highlight_tokens": [
    "I lay"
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
  "grammar_token": "I lay",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests a difficult irregular verb against the L6 overgeneralization trap.",
  "mini_rule": "I lay"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I lay.",
      "uz": "Men yotdim",
      "is_anchor": true,
      "source_dialogue": "U07_L02_D01",
      "source_line": 1,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men yotdim",
  "model_answer": "I lay",
  "accepted_answers": [
    "I lay",
    "I lay.",
    "i lay"
  ],
  "hints": [],
  "trap": {
    "trigger": "I lied on the beach",
    "message": "Diqqat! To'g'ri javob: 'I lay'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L02_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men yotdim. Inglizcha yozing.",
  "focus_pattern": "I lay",
  "accepted_patterns": [
    "I lay",
    "i lay"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I lay' iborasidan foydalaning."
}
```

#### Target V_U07_L02_i_saw

I saw — Men ko'rdim

Dialogue reference: {"dialogue_id": "U07_L02_D01", "line_index": 6, "speaker": "Daniel", "bubble_text": "Yes, I took photos, and I saw a beautiful river."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men ko'rdim?",
  "audio": "",
  "uz_mirror_answer": "Men ko'rdim",
  "hybrid_answer": "**I saw**.",
  "en_canonical": "I saw.",
  "syntax_scaffold": "Men ko'rdim"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men go'zal daryoni ko'rdim.",
      "options": [
        {
          "label": "I saw a beautiful river",
          "value": "1",
          "correct": true
        },
        {
          "label": "I seed a beautiful river",
          "value": "2",
          "correct": false
        },
        {
          "label": "I a beautiful river saw",
          "value": "3",
          "correct": false
        },
        {
          "label": "I see a beautiful river",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I saw.",
  "highlight_tokens": [
    "I saw"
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
  "grammar_token": "I saw",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces irregular past forms mixed into complex narratives.",
  "mini_rule": "I saw"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I saw.",
      "uz": "Men ko'rdim",
      "is_anchor": true,
      "source_dialogue": "U07_L02_D01",
      "source_line": 6,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men ko'rdim",
  "model_answer": "I saw",
  "accepted_answers": [
    "I saw",
    "I saw.",
    "i saw"
  ],
  "hints": [],
  "trap": {
    "trigger": "I seed a beautiful river",
    "message": "Diqqat! To'g'ri javob: 'I saw'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U07_L02_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men ko'rdim. Inglizcha yozing.",
  "focus_pattern": "I saw",
  "accepted_patterns": [
    "I saw",
    "i saw"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I saw' iborasidan foydalaning."
}
```

## U08 — Rooms & Locations

Grammar focus: there is / there are

### U08_L01 — Bedroom Furniture & Existence

Grammar target: Bedroom Furniture & Existence

#### Dialogue U08_L01_D01

Setting: School cafeteria.

Context: {"who": "Sara and Nora", "situation": "Sara is showing Nora pictures of her new house and bedroom.", "where": "School cafeteria.", "when": "Afternoon."}

- **0. Sara** — Hello, Nora. Do you like my new house?
  - UZ: Salom, Nora. Mening yangi uyim sizga yoqadimi?
  - Mirror: Hello, Nora. [Mening yangi uyim sizga yoqadimi?]
  - Audio ID: U08_L01_D01_L0
- **1. Nora** — Hi, Sara. Yes, I do. Is this your bedroom?
  - UZ: Salom, Sara. Ha, menga yoqadi. Bu sizning yotoqxonangizmi?
  - Mirror: Hi, Sara. Yes, [menga yoqadi]. [Bu sizning yotoqxonangizmi?]
  - Audio ID: U08_L01_D01_L1
- **2. Sara** — Yes, this is my bedroom. There is a big bed.
  - UZ: Ha, bu mening yotoqxonam. Katta karavot bor.
  - Mirror: Yes, this is my bedroom. [Katta karavot bor].
  - Audio ID: U08_L01_D01_L2
- **3. Nora** — It is beautiful. Is there a wardrobe for your clothes?
  - UZ: U go'zal. Kiyimlaringiz uchun shkaf bormi?
  - Mirror: It is beautiful. [Kiyimlaringiz uchun shkaf bormi?]
  - Audio ID: U08_L01_D01_L3
- **4. Sara** — Yes, there is a wardrobe. And look, there is a mirror.
  - UZ: Ha, shkaf bor. Va qarang, ko'zgu bor.
  - Mirror: Yes, [shkaf bor]. And look, [ko'zgu bor].
  - Audio ID: U08_L01_D01_L4
- **5. Nora** — I like your room. There are chairs near the window.
  - UZ: Mening xonangiz menga yoqadi. Deraza yonida stullar bor.
  - Mirror: I like your room. [Deraza yonida stullar bor].
  - Audio ID: U08_L01_D01_L5
- **6. Sara** — I sit there and read books. There is a desk too.
  - UZ: Men u yerda o'tirib kitob o'qiyman. Yozuv stoli ham bor.
  - Mirror: I sit there and read books. [Yozuv stoli ham bor].
  - Audio ID: U08_L01_D01_L6
- **7. Nora** — I don't have a desk in my bedroom. I study in the living room.
  - UZ: Mening yotoqxonamda yozuv stoli yo'q. Men yashash xonasida dars qilaman.
  - Mirror: [Mening yotoqxonamda yozuv stoli yo'q]. I study in the living room.
  - Audio ID: U08_L01_D01_L7

#### Target V_U08_L01_there_is_a_bed

There is a bed — Karavot bor

Dialogue reference: {"dialogue_id": "U08_L01_D01", "line_index": 2, "speaker": "Sara", "bubble_text": "Yes, this is my bedroom. There is a big bed."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Karavot bor?",
  "audio": "",
  "uz_mirror_answer": "Karavot bor",
  "hybrid_answer": "**There is a bed**.",
  "en_canonical": "There is a bed.",
  "syntax_scaffold": "Karavot bor"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Xonada karavot bor.",
      "options": [
        {
          "label": "There is a bed in the room",
          "value": "1",
          "correct": true
        },
        {
          "label": "Is a bed in the room",
          "value": "2",
          "correct": false
        },
        {
          "label": "It has a bed in the room",
          "value": "3",
          "correct": false
        },
        {
          "label": "There are a bed in the room",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "There is a bed.",
  "highlight_tokens": [
    "There is a bed"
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
  "grammar_token": "There is a bed",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Directly targets the missing 'There' existential subject.",
  "mini_rule": "There is a bed"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "There is a bed.",
      "uz": "Karavot bor",
      "is_anchor": true,
      "source_dialogue": "U08_L01_D01",
      "source_line": 2,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Karavot bor",
  "model_answer": "There is a bed",
  "accepted_answers": [
    "There is a bed",
    "There is a bed.",
    "there is a bed"
  ],
  "hints": [],
  "trap": {
    "trigger": "Is a bed in the room",
    "message": "Diqqat! To'g'ri javob: 'There is a bed'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L01_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Karavot bor. Inglizcha yozing.",
  "focus_pattern": "There is a bed",
  "accepted_patterns": [
    "There is a bed",
    "there is a bed"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'There is a bed' iborasidan foydalaning."
}
```

#### Target V_U08_L01_there_are_chairs

There are chairs — Stullar bor

Dialogue reference: {"dialogue_id": "U08_L01_D01", "line_index": 5, "speaker": "Nora", "bubble_text": "I like your room. There are chairs near the window."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Stullar bor?",
  "audio": "",
  "uz_mirror_answer": "Stullar bor",
  "hybrid_answer": "**There are chairs**.",
  "en_canonical": "There are chairs.",
  "syntax_scaffold": "Stullar bor"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Stullar bor.",
      "options": [
        {
          "label": "There are chairs",
          "value": "1",
          "correct": true
        },
        {
          "label": "There is chairs",
          "value": "2",
          "correct": false
        },
        {
          "label": "Are chairs",
          "value": "3",
          "correct": false
        },
        {
          "label": "They are chairs",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "There are chairs.",
  "highlight_tokens": [
    "There are chairs"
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
  "grammar_token": "There are chairs",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces plural agreement with the existential 'There' structure.",
  "mini_rule": "There are chairs"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "There are chairs.",
      "uz": "Stullar bor",
      "is_anchor": true,
      "source_dialogue": "U08_L01_D01",
      "source_line": 5,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Stullar bor",
  "model_answer": "There are chairs",
  "accepted_answers": [
    "There are chairs",
    "There are chairs.",
    "there are chairs"
  ],
  "hints": [],
  "trap": {
    "trigger": "There is chairs",
    "message": "Diqqat! To'g'ri javob: 'There are chairs'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L01_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Stullar bor. Inglizcha yozing.",
  "focus_pattern": "There are chairs",
  "accepted_patterns": [
    "There are chairs",
    "there are chairs"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'There are chairs' iborasidan foydalaning."
}
```

#### Target V_U08_L01_a_desk

a desk — yozuv stoli

Dialogue reference: {"dialogue_id": "U08_L01_D01", "line_index": 6, "speaker": "Sara", "bubble_text": "I sit there and read books. There is a desk too."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: yozuv stoli?",
  "audio": "",
  "uz_mirror_answer": "yozuv stoli",
  "hybrid_answer": "**a desk**.",
  "en_canonical": "a desk.",
  "syntax_scaffold": "yozuv stoli"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Yozuv stoli.",
      "options": [
        {
          "label": "a desk",
          "value": "1",
          "correct": true
        },
        {
          "label": "the desk",
          "value": "2",
          "correct": false
        },
        {
          "label": "desk",
          "value": "3",
          "correct": false
        },
        {
          "label": "a table",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "a desk.",
  "highlight_tokens": [
    "a desk"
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
  "grammar_token": "a desk",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces mandatory indefinite articles for singular nouns.",
  "mini_rule": "a desk"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "a desk.",
      "uz": "yozuv stoli",
      "is_anchor": true,
      "source_dialogue": "U08_L01_D01",
      "source_line": 6,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: yozuv stoli",
  "model_answer": "a desk",
  "accepted_answers": [
    "a desk",
    "a desk.",
    "a desk"
  ],
  "hints": [],
  "trap": {
    "trigger": "desk",
    "message": "Diqqat! To'g'ri javob: 'a desk'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L01_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: yozuv stoli. Inglizcha yozing.",
  "focus_pattern": "a desk",
  "accepted_patterns": [
    "a desk",
    "a desk"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'a desk' iborasidan foydalaning."
}
```

#### Target V_U08_L01_a_wardrobe

a wardrobe — shkaf

Dialogue reference: {"dialogue_id": "U08_L01_D01", "line_index": 3, "speaker": "Nora", "bubble_text": "It is beautiful. Is there a wardrobe for your clothes?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: shkaf?",
  "audio": "",
  "uz_mirror_answer": "shkaf",
  "hybrid_answer": "**a wardrobe**.",
  "en_canonical": "a wardrobe.",
  "syntax_scaffold": "shkaf"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Shkaf.",
      "options": [
        {
          "label": "a wardrobe",
          "value": "1",
          "correct": true
        },
        {
          "label": "wardrobe",
          "value": "2",
          "correct": false
        },
        {
          "label": "the wardrobe",
          "value": "3",
          "correct": false
        },
        {
          "label": "a cupboard",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "a wardrobe.",
  "highlight_tokens": [
    "a wardrobe"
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
  "grammar_token": "a wardrobe",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces mandatory indefinite articles.",
  "mini_rule": "a wardrobe"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "a wardrobe.",
      "uz": "shkaf",
      "is_anchor": true,
      "source_dialogue": "U08_L01_D01",
      "source_line": 3,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: shkaf",
  "model_answer": "a wardrobe",
  "accepted_answers": [
    "a wardrobe",
    "a wardrobe.",
    "a wardrobe"
  ],
  "hints": [],
  "trap": {
    "trigger": "wardrobe",
    "message": "Diqqat! To'g'ri javob: 'a wardrobe'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L01_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: shkaf. Inglizcha yozing.",
  "focus_pattern": "a wardrobe",
  "accepted_patterns": [
    "a wardrobe",
    "a wardrobe"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'a wardrobe' iborasidan foydalaning."
}
```

#### Target V_U08_L01_a_mirror

a mirror — ko'zgu

Dialogue reference: {"dialogue_id": "U08_L01_D01", "line_index": 4, "speaker": "Sara", "bubble_text": "Yes, there is a wardrobe. And look, there is a mirror."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ko'zgu?",
  "audio": "",
  "uz_mirror_answer": "ko'zgu",
  "hybrid_answer": "**a mirror**.",
  "en_canonical": "a mirror.",
  "syntax_scaffold": "ko'zgu"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ko'zgu.",
      "options": [
        {
          "label": "a mirror",
          "value": "1",
          "correct": true
        },
        {
          "label": "mirror",
          "value": "2",
          "correct": false
        },
        {
          "label": "the mirror",
          "value": "3",
          "correct": false
        },
        {
          "label": "a glass",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "a mirror.",
  "highlight_tokens": [
    "a mirror"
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
  "grammar_token": "a mirror",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces mandatory indefinite articles.",
  "mini_rule": "a mirror"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "a mirror.",
      "uz": "ko'zgu",
      "is_anchor": true,
      "source_dialogue": "U08_L01_D01",
      "source_line": 4,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: ko'zgu",
  "model_answer": "a mirror",
  "accepted_answers": [
    "a mirror",
    "a mirror.",
    "a mirror"
  ],
  "hints": [],
  "trap": {
    "trigger": "mirror",
    "message": "Diqqat! To'g'ri javob: 'a mirror'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L01_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: ko'zgu. Inglizcha yozing.",
  "focus_pattern": "a mirror",
  "accepted_patterns": [
    "a mirror",
    "a mirror"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'a mirror' iborasidan foydalaning."
}
```

#### Target V_U08_L01_my_bedroom

my bedroom — mening yotoqxonam

Dialogue reference: {"dialogue_id": "U08_L01_D01", "line_index": 2, "speaker": "Sara", "bubble_text": "Yes, this is my bedroom. There is a big bed."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: mening yotoqxonam?",
  "audio": "",
  "uz_mirror_answer": "mening yotoqxonam",
  "hybrid_answer": "**my bedroom**.",
  "en_canonical": "my bedroom.",
  "syntax_scaffold": "mening yotoqxonam"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Bu mening yotoqxonam.",
      "options": [
        {
          "label": "This is my bedroom",
          "value": "1",
          "correct": true
        },
        {
          "label": "This my bedroom",
          "value": "2",
          "correct": false
        },
        {
          "label": "This is bedroom my",
          "value": "3",
          "correct": false
        },
        {
          "label": "That is my bedroom",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "my bedroom.",
  "highlight_tokens": [
    "my bedroom"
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
  "grammar_token": "my bedroom",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Combines possessive determiners with the mandatory copula check.",
  "mini_rule": "my bedroom"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "my bedroom.",
      "uz": "mening yotoqxonam",
      "is_anchor": true,
      "source_dialogue": "U08_L01_D01",
      "source_line": 2,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: mening yotoqxonam",
  "model_answer": "my bedroom",
  "accepted_answers": [
    "my bedroom",
    "my bedroom.",
    "my bedroom"
  ],
  "hints": [],
  "trap": {
    "trigger": "This my bedroom",
    "message": "Diqqat! To'g'ri javob: 'my bedroom'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L01_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: mening yotoqxonam. Inglizcha yozing.",
  "focus_pattern": "my bedroom",
  "accepted_patterns": [
    "my bedroom",
    "my bedroom"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'my bedroom' iborasidan foydalaning."
}
```

### U08_L02 — Activities in Rooms

Grammar target: Activities in Rooms

#### Dialogue U08_L02_D01

Setting: Daniel's bedroom.

Context: {"who": "Adam and Daniel", "situation": "Hanging out in Daniel's bedroom, talking about their hobbies.", "where": "Daniel's bedroom.", "when": "Saturday afternoon."}

- **0. Adam** — Hello, Daniel. Your bedroom is very nice. There is a big desk\!
  - UZ: Salom, Daniel. Yotoqxonangiz juda yaxshi. Katta yozuv stoli bor\!
  - Mirror: Hello, Daniel. Your bedroom is very nice. [Katta yozuv stoli bor]!
  - Audio ID: U08_L02_D01_L0
- **1. Daniel** — Hi, Adam. Thank you. I sit at my desk and write a diary every night.
  - UZ: Salom, Adam. Rahmat. Men har kecha yozuv stolimda o'tirib kundalik yozaman.
  - Mirror: Hi, Adam. Thank you. I [o'tirib] at my desk and [yozaman] a diary every night.
  - Audio ID: U08_L02_D01_L1
- **2. Adam** — That is cool. I don't write a diary. I like to draw pictures in my room.
  - UZ: Bu zo'r. Men kundalik yozmayman. Men xonamda rasmlar chizishni yaxshi ko'raman.
  - Mirror: That is cool. I [yozmayman] a diary. I [rasmlar chizishni yaxshi ko'raman] in my room.
  - Audio ID: U08_L02_D01_L2
- **3. Daniel** — I hate drawing. But I like to listen to music.
  - UZ: Men rasm chizishni yomon ko'raman. Lekin men musiqa tinglashni yaxshi ko'raman.
  - Mirror: I [yomon ko'raman] drawing. But I [musiqa tinglashni yaxshi ko'raman].
  - Audio ID: U08_L02_D01_L3
- **4. Adam** — I listen to music too. Does your brother play the guitar?
  - UZ: Men ham musiqa tinglayman. Akangiz gitara chaladimi?
  - Mirror: I listen to music too. [Akangiz gitara chaladimi?]
  - Audio ID: U08_L02_D01_L4
- **5. Daniel** — Yes, he plays the guitar in the living room. I play computer games here.
  - UZ: Ha, u yashash xonasida gitara chaladi. Men bu yerda kompyuter o'yinlarini o'ynayman.
  - Mirror: Yes, he [chaladi] the guitar in the living room. I [o'ynayman] computer games here.
  - Audio ID: U08_L02_D01_L5
- **6. Adam** — We play computer games at my house too. But my sister always reads a blog.
  - UZ: Biz ham uyimda kompyuter o'yinlarini o'ynaymiz. Lekin singlim doim blog o'qiydi.
  - Mirror: We [o'ynaymiz] computer games at my house too. But my sister always [o'qiydi] a blog.
  - Audio ID: U08_L02_D01_L6
- **7. Daniel** — She is smart\! Okay, I am tired. Do you want to play a game now?
  - UZ: U aqlli\! Yaxshi, men charchadim. Hozir o'yin o'ynashni xohlaysizmi?
  - Mirror: She is smart! Okay, I am tired. [Hozir o'yin o'ynashni xohlaysizmi?]
  - Audio ID: U08_L02_D01_L7

#### Target V_U08_L02_like_to_draw_pictures

like to draw pictures — rasmlar chizishni yaxshi ko'raman

Dialogue reference: {"dialogue_id": "U08_L02_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "That is cool. I don't write a diary. I like to draw pictures in my room."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: rasmlar chizishni yaxshi ko'raman?",
  "audio": "",
  "uz_mirror_answer": "rasmlar chizishni yaxshi ko'raman",
  "hybrid_answer": "**like to draw pictures**.",
  "en_canonical": "like to draw pictures.",
  "syntax_scaffold": "rasmlar chizishni yaxshi ko'raman"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men rasmlar chizishni yaxshi ko'raman.",
      "options": [
        {
          "label": "I like to draw pictures",
          "value": "1",
          "correct": true
        },
        {
          "label": "I like draw pictures",
          "value": "2",
          "correct": false
        },
        {
          "label": "I draw pictures like",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am like to draw pictures",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "like to draw pictures.",
  "highlight_tokens": [
    "like to draw pictures"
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
  "grammar_token": "like to draw pictures",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the missing infinitive \"to\", which is the core scalable grammar pattern for this lesson.",
  "mini_rule": "like to draw pictures"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "like to draw pictures.",
      "uz": "rasmlar chizishni yaxshi ko'raman",
      "is_anchor": true,
      "source_dialogue": "U08_L02_D01",
      "source_line": 2,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: rasmlar chizishni yaxshi ko'raman",
  "model_answer": "like to draw pictures",
  "accepted_answers": [
    "like to draw pictures",
    "like to draw pictures.",
    "like to draw pictures"
  ],
  "hints": [],
  "trap": {
    "trigger": "I like draw pictures",
    "message": "Diqqat! To'g'ri javob: 'like to draw pictures'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L02_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: rasmlar chizishni yaxshi ko'raman. Inglizcha yozing.",
  "focus_pattern": "like to draw pictures",
  "accepted_patterns": [
    "like to draw pictures",
    "like to draw pictures"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'like to draw pictures' iborasidan foydalaning."
}
```

#### Target V_U08_L02_listen_to_music

listen to music — musiqa tinglash

Dialogue reference: {"dialogue_id": "U08_L02_D01", "line_index": 3, "speaker": "Daniel", "bubble_text": "I hate drawing. But I like to listen to music."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: musiqa tinglash?",
  "audio": "",
  "uz_mirror_answer": "musiqa tinglash",
  "hybrid_answer": "**listen to music**.",
  "en_canonical": "listen to music.",
  "syntax_scaffold": "musiqa tinglash"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U musiqa tinglaydi.",
      "options": [
        {
          "label": "She listens to music",
          "value": "1",
          "correct": true
        },
        {
          "label": "She listens music",
          "value": "2",
          "correct": false
        },
        {
          "label": "She listen to music",
          "value": "3",
          "correct": false
        },
        {
          "label": "She is listen to music",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "listen to music.",
  "highlight_tokens": [
    "listen to music"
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
  "grammar_token": "listen to music",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the strict verb + preposition collocation \"listen to\".",
  "mini_rule": "listen to music"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "listen to music.",
      "uz": "musiqa tinglash",
      "is_anchor": true,
      "source_dialogue": "U08_L02_D01",
      "source_line": 3,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: musiqa tinglash",
  "model_answer": "listen to music",
  "accepted_answers": [
    "listen to music",
    "listen to music.",
    "listen to music"
  ],
  "hints": [],
  "trap": {
    "trigger": "She listens music",
    "message": "Diqqat! To'g'ri javob: 'listen to music'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L02_D01",
    "line_index": 3
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: musiqa tinglash. Inglizcha yozing.",
  "focus_pattern": "listen to music",
  "accepted_patterns": [
    "listen to music",
    "listen to music"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'listen to music' iborasidan foydalaning."
}
```

#### Target V_U08_L02_play_computer_games

play computer games — kompyuter o'yinlarini o'ynash

Dialogue reference: {"dialogue_id": "U08_L02_D01", "line_index": 5, "speaker": "Daniel", "bubble_text": "Yes, he plays the guitar in the living room. I play computer games here."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: kompyuter o'yinlarini o'ynash?",
  "audio": "",
  "uz_mirror_answer": "kompyuter o'yinlarini o'ynash",
  "hybrid_answer": "**play computer games**.",
  "en_canonical": "play computer games.",
  "syntax_scaffold": "kompyuter o'yinlarini o'ynash"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz kompyuter o'yinlarini o'ynaymiz.",
      "options": [
        {
          "label": "We play computer games",
          "value": "1",
          "correct": true
        },
        {
          "label": "We play in computer games",
          "value": "2",
          "correct": false
        },
        {
          "label": "We computer games play",
          "value": "3",
          "correct": false
        },
        {
          "label": "We plays computer games",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "play computer games.",
  "highlight_tokens": [
    "play computer games"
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
  "grammar_token": "play computer games",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces pure SVO object placement without unnecessary prepositions.",
  "mini_rule": "play computer games"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "play computer games.",
      "uz": "kompyuter o'yinlarini o'ynash",
      "is_anchor": true,
      "source_dialogue": "U08_L02_D01",
      "source_line": 5,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: kompyuter o'yinlarini o'ynash",
  "model_answer": "play computer games",
  "accepted_answers": [
    "play computer games",
    "play computer games.",
    "play computer games"
  ],
  "hints": [],
  "trap": {
    "trigger": "We play in computer games",
    "message": "Diqqat! To'g'ri javob: 'play computer games'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L02_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: kompyuter o'yinlarini o'ynash. Inglizcha yozing.",
  "focus_pattern": "play computer games",
  "accepted_patterns": [
    "play computer games",
    "play computer games"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'play computer games' iborasidan foydalaning."
}
```

#### Target V_U08_L02_play_the_guitar

play the guitar — gitara chalish

Dialogue reference: {"dialogue_id": "U08_L02_D01", "line_index": 4, "speaker": "Adam", "bubble_text": "I listen to music too. Does your brother play the guitar?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: gitara chalish?",
  "audio": "",
  "uz_mirror_answer": "gitara chalish",
  "hybrid_answer": "**play the guitar**.",
  "en_canonical": "play the guitar.",
  "syntax_scaffold": "gitara chalish"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men gitara chalaman.",
      "options": [
        {
          "label": "I play the guitar",
          "value": "1",
          "correct": true
        },
        {
          "label": "I play guitar",
          "value": "2",
          "correct": false
        },
        {
          "label": "I the guitar play",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am play the guitar",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "play the guitar.",
  "highlight_tokens": [
    "play the guitar"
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
  "grammar_token": "play the guitar",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets Pattern L3, explicitly enforcing the English rule for articles with musical instruments.",
  "mini_rule": "play the guitar"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "play the guitar.",
      "uz": "gitara chalish",
      "is_anchor": true,
      "source_dialogue": "U08_L02_D01",
      "source_line": 4,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: gitara chalish",
  "model_answer": "play the guitar",
  "accepted_answers": [
    "play the guitar",
    "play the guitar.",
    "play the guitar"
  ],
  "hints": [],
  "trap": {
    "trigger": "I play guitar",
    "message": "Diqqat! To'g'ri javob: 'play the guitar'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L02_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: gitara chalish. Inglizcha yozing.",
  "focus_pattern": "play the guitar",
  "accepted_patterns": [
    "play the guitar",
    "play the guitar"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'play the guitar' iborasidan foydalaning."
}
```

#### Target V_U08_L02_write_a_diary

write a diary — kundalik yozish

Dialogue reference: {"dialogue_id": "U08_L02_D01", "line_index": 1, "speaker": "Daniel", "bubble_text": "Hi, Adam. Thank you. I sit at my desk and write a diary every night."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: kundalik yozish?",
  "audio": "",
  "uz_mirror_answer": "kundalik yozish",
  "hybrid_answer": "**write a diary**.",
  "en_canonical": "write a diary.",
  "syntax_scaffold": "kundalik yozish"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U kundalik yozadi.",
      "options": [
        {
          "label": "He writes a diary",
          "value": "1",
          "correct": true
        },
        {
          "label": "He writes diary",
          "value": "2",
          "correct": false
        },
        {
          "label": "He write a diary",
          "value": "3",
          "correct": false
        },
        {
          "label": "He writing a diary",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "write a diary.",
  "highlight_tokens": [
    "write a diary"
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
  "grammar_token": "write a diary",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the indefinite article requirement for singular countable nouns.",
  "mini_rule": "write a diary"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "write a diary.",
      "uz": "kundalik yozish",
      "is_anchor": true,
      "source_dialogue": "U08_L02_D01",
      "source_line": 1,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: kundalik yozish",
  "model_answer": "write a diary",
  "accepted_answers": [
    "write a diary",
    "write a diary.",
    "write a diary"
  ],
  "hints": [],
  "trap": {
    "trigger": "He writes diary",
    "message": "Diqqat! To'g'ri javob: 'write a diary'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L02_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: kundalik yozish. Inglizcha yozing.",
  "focus_pattern": "write a diary",
  "accepted_patterns": [
    "write a diary",
    "write a diary"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'write a diary' iborasidan foydalaning."
}
```

#### Target V_U08_L02_read_a_blog

read a blog — blog o'qish

Dialogue reference: {"dialogue_id": "U08_L02_D01", "line_index": 6, "speaker": "Adam", "bubble_text": "We play computer games at my house too. But my sister always reads a blog."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: blog o'qish?",
  "audio": "",
  "uz_mirror_answer": "blog o'qish",
  "hybrid_answer": "**read a blog**.",
  "en_canonical": "read a blog.",
  "syntax_scaffold": "blog o'qish"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men sayohat haqida blog o'qiyman.",
      "options": [
        {
          "label": "I read a blog about travel",
          "value": "1",
          "correct": true
        },
        {
          "label": "I read blog about travel",
          "value": "2",
          "correct": false
        },
        {
          "label": "I a blog read about travel",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am read a blog about travel",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "read a blog.",
  "highlight_tokens": [
    "read a blog"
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
  "grammar_token": "read a blog",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Continuous reinforcement of Pattern L3 (missing articles).",
  "mini_rule": "read a blog"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "read a blog.",
      "uz": "blog o'qish",
      "is_anchor": true,
      "source_dialogue": "U08_L02_D01",
      "source_line": 6,
      "speaker": "Adam"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: blog o'qish",
  "model_answer": "read a blog",
  "accepted_answers": [
    "read a blog",
    "read a blog.",
    "read a blog"
  ],
  "hints": [],
  "trap": {
    "trigger": "I read blog about travel",
    "message": "Diqqat! To'g'ri javob: 'read a blog'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L02_D01",
    "line_index": 6
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: blog o'qish. Inglizcha yozing.",
  "focus_pattern": "read a blog",
  "accepted_patterns": [
    "read a blog",
    "read a blog"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'read a blog' iborasidan foydalaning."
}
```

### U08_L03 — Indefinite Pronouns

Grammar target: Indefinite Pronouns

#### Dialogue U08_L03_D01

Setting: School classroom.

Context: {"who": "Sara and Nora", "situation": "Looking for a missing item in a messy classroom after school.", "where": "School classroom.", "when": "Afternoon."}

- **0. Sara** — Hello, Nora. Is everyone here?
  - UZ: Salom, Nora. Hamma shu yerdami?
  - Mirror: Hello, Nora. [Hamma shu yerdami?]
  - Audio ID: U08_L03_D01_L0
- **1. Nora** — Hi, Sara. No, there isn't anyone here. Adam went home.
  - UZ: Salom, Sara. Yo'q, bu yerda hech kim yo'q. Adam uyga ketdi.
  - Mirror: Hi, Sara. No, [bu yerda hech kim yo'q]. Adam went home.
  - Audio ID: U08_L03_D01_L1
- **2. Sara** — Oh. I don't have my book. Did someone take it?
  - UZ: Oh. Menda kitobim yo'q. Kimdir uni oldimi?
  - Mirror: Oh. [Menda kitobim yo'q]. [Kimdir uni oldimi?]
  - Audio ID: U08_L03_D01_L2
- **3. Nora** — I don't know. I looked on the desk, but there is nothing there.
  - UZ: Men bilmayman. Men yozuv stoli ustiga qaradim, lekin u yerda hech narsa yo'q.
  - Mirror: I don't know. I looked on the desk, but [u yerda hech narsa yo'q].
  - Audio ID: U08_L03_D01_L3
- **4. Sara** — Look under the chairs. I don't have anything in my bag\!
  - UZ: Stullar ostiga qarang. Mening sumkamda hech narsa yo'q\!
  - Mirror: Look under the chairs. [Mening sumkamda hech narsa yo'q]!
  - Audio ID: U08_L03_D01_L4
- **5. Nora** — Wait, someone is at the door. Is it Mr. Joseph?
  - UZ: Shoshmang, eshik oldida kimdir bor. U Janob Jozefmi?
  - Mirror: Wait, [eshik oldida kimdir bor]. [U Janob Jozefmi?]
  - Audio ID: U08_L03_D01_L5
- **6. Sara** — Yes, it is. Hello, Mr. Joseph. We are looking for my book.
  - UZ: Ha, shunday. Salom, Janob Jozef. Biz mening kitobimni qidiryapmiz.
  - Mirror: Yes, it is. Hello, Mr. Joseph. We [qidiryapmiz] my book.
  - Audio ID: U08_L03_D01_L6
- **7. Nora** — He has the book\! Now everything is tidy, and we can go home.
  - UZ: Unda kitob bor\! Hozir hamma narsa joyida va biz uyga ketishimiz mumkin.
  - Mirror: [Unda kitob bor]! Now everything is tidy, and we can go home.
  - Audio ID: U08_L03_D01_L7

#### Target V_U08_L03_everyone_is_here

Everyone is here — Hamma shu yerda

Dialogue reference: {"dialogue_id": "U08_L03_D01", "line_index": 0, "speaker": "Sara", "bubble_text": "Hello, Nora. Is everyone here?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Hamma shu yerda?",
  "audio": "",
  "uz_mirror_answer": "Hamma shu yerda",
  "hybrid_answer": "**Everyone is here**.",
  "en_canonical": "Everyone is here.",
  "syntax_scaffold": "Hamma shu yerda"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Hamma shu yerda.",
      "options": [
        {
          "label": "Everyone is here",
          "value": "1",
          "correct": true
        },
        {
          "label": "Everyone are here",
          "value": "2",
          "correct": false
        },
        {
          "label": "All people is here",
          "value": "3",
          "correct": false
        },
        {
          "label": "Everyone here",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Everyone is here.",
  "highlight_tokens": [
    "Everyone is here"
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
  "grammar_token": "Everyone is here",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the singular verb agreement required for indefinite pronouns in English.",
  "mini_rule": "Everyone is here"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Everyone is here.",
      "uz": "Hamma shu yerda",
      "is_anchor": true,
      "source_dialogue": "U08_L03_D01",
      "source_line": 0,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Hamma shu yerda",
  "model_answer": "Everyone is here",
  "accepted_answers": [
    "Everyone is here",
    "Everyone is here.",
    "everyone is here"
  ],
  "hints": [],
  "trap": {
    "trigger": "Everyone are here",
    "message": "Diqqat! To'g'ri javob: 'Everyone is here'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L03_D01",
    "line_index": 0
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Hamma shu yerda. Inglizcha yozing.",
  "focus_pattern": "Everyone is here",
  "accepted_patterns": [
    "Everyone is here",
    "everyone is here"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Everyone is here' iborasidan foydalaning."
}
```

#### Target V_U08_L03_everything_is_tidy

Everything is tidy — Hamma narsa joyida

Dialogue reference: {"dialogue_id": "U08_L03_D01", "line_index": 7, "speaker": "Nora", "bubble_text": "He has the book\\! Now everything is tidy, and we can go home."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Hamma narsa joyida?",
  "audio": "",
  "uz_mirror_answer": "Hamma narsa joyida",
  "hybrid_answer": "**Everything is tidy**.",
  "en_canonical": "Everything is tidy.",
  "syntax_scaffold": "Hamma narsa joyida"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Hamma narsa toza.",
      "options": [
        {
          "label": "Everything is tidy",
          "value": "1",
          "correct": true
        },
        {
          "label": "Everything are tidy",
          "value": "2",
          "correct": false
        },
        {
          "label": "All things is tidy",
          "value": "3",
          "correct": false
        },
        {
          "label": "Everything tidy",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Everything is tidy.",
  "highlight_tokens": [
    "Everything is tidy"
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
  "grammar_token": "Everything is tidy",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces singular verb agreement with non-human indefinite pronouns.",
  "mini_rule": "Everything is tidy"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Everything is tidy.",
      "uz": "Hamma narsa joyida",
      "is_anchor": true,
      "source_dialogue": "U08_L03_D01",
      "source_line": 7,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Hamma narsa joyida",
  "model_answer": "Everything is tidy",
  "accepted_answers": [
    "Everything is tidy",
    "Everything is tidy.",
    "everything is tidy"
  ],
  "hints": [],
  "trap": {
    "trigger": "Everything are tidy",
    "message": "Diqqat! To'g'ri javob: 'Everything is tidy'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L03_D01",
    "line_index": 7
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Hamma narsa joyida. Inglizcha yozing.",
  "focus_pattern": "Everything is tidy",
  "accepted_patterns": [
    "Everything is tidy",
    "everything is tidy"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Everything is tidy' iborasidan foydalaning."
}
```

#### Target V_U08_L03_someone_is_at_the_door

Someone is at the door — Eshik oldida kimdir bor

Dialogue reference: {"dialogue_id": "U08_L03_D01", "line_index": 5, "speaker": "Nora", "bubble_text": "Wait, someone is at the door. Is it Mr. Joseph?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Eshik oldida kimdir bor?",
  "audio": "",
  "uz_mirror_answer": "Eshik oldida kimdir bor",
  "hybrid_answer": "**Someone is at the door**.",
  "en_canonical": "Someone is at the door.",
  "syntax_scaffold": "Eshik oldida kimdir bor"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Eshik oldida kimdir bor.",
      "options": [
        {
          "label": "Someone is at the door",
          "value": "1",
          "correct": true
        },
        {
          "label": "Anyone is at the door",
          "value": "2",
          "correct": false
        },
        {
          "label": "Is someone at the door",
          "value": "3",
          "correct": false
        },
        {
          "label": "Someone are at the door",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "Someone is at the door.",
  "highlight_tokens": [
    "Someone is at the door"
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
  "grammar_token": "Someone is at the door",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests the correct usage of affirmative \"some-\" prefixes over \"any-\" prefixes.",
  "mini_rule": "Someone is at the door"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "Someone is at the door.",
      "uz": "Eshik oldida kimdir bor",
      "is_anchor": true,
      "source_dialogue": "U08_L03_D01",
      "source_line": 5,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Eshik oldida kimdir bor",
  "model_answer": "Someone is at the door",
  "accepted_answers": [
    "Someone is at the door",
    "Someone is at the door.",
    "someone is at the door"
  ],
  "hints": [],
  "trap": {
    "trigger": "Anyone is at the door",
    "message": "Diqqat! To'g'ri javob: 'Someone is at the door'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L03_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Eshik oldida kimdir bor. Inglizcha yozing.",
  "focus_pattern": "Someone is at the door",
  "accepted_patterns": [
    "Someone is at the door",
    "someone is at the door"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'Someone is at the door' iborasidan foydalaning."
}
```

#### Target V_U08_L03_there_is_nothing_to_do

There is nothing to do — Qiladigan ish yo'q

Dialogue reference: {"dialogue_id": "U08_L03_D01", "line_index": 1, "speaker": "Nora", "bubble_text": "Hi, Sara. No, there isn't anyone here. Adam went home."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Qiladigan ish yo'q?",
  "audio": "",
  "uz_mirror_answer": "Qiladigan ish yo'q",
  "hybrid_answer": "**There is nothing to do**.",
  "en_canonical": "There is nothing to do.",
  "syntax_scaffold": "Qiladigan ish yo'q"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Qiladigan ish yo'q.",
      "options": [
        {
          "label": "There is nothing to do",
          "value": "1",
          "correct": true
        },
        {
          "label": "There isn't nothing to do",
          "value": "2",
          "correct": false
        },
        {
          "label": "There isn't anything to do",
          "value": "3",
          "correct": false
        },
        {
          "label": "There is anything to do",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "There is nothing to do.",
  "highlight_tokens": [
    "There is nothing to do"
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
  "grammar_token": "There is nothing to do",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Core diagnostic check for the L1 Double Negative trap.",
  "mini_rule": "There is nothing to do"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "There is nothing to do.",
      "uz": "Qiladigan ish yo'q",
      "is_anchor": true,
      "source_dialogue": "U08_L03_D01",
      "source_line": 1,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Qiladigan ish yo'q",
  "model_answer": "There is nothing to do",
  "accepted_answers": [
    "There is nothing to do",
    "There is nothing to do.",
    "there is nothing to do"
  ],
  "hints": [],
  "trap": {
    "trigger": "There isn't nothing to do",
    "message": "Diqqat! To'g'ri javob: 'There is nothing to do'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L03_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Qiladigan ish yo'q. Inglizcha yozing.",
  "focus_pattern": "There is nothing to do",
  "accepted_patterns": [
    "There is nothing to do",
    "there is nothing to do"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'There is nothing to do' iborasidan foydalaning."
}
```

#### Target V_U08_L03_there_isn_t_anyone_here

There isn't anyone here — Bu yerda hech kim yo'q

Dialogue reference: {"dialogue_id": "U08_L03_D01", "line_index": 1, "speaker": "Nora", "bubble_text": "Hi, Sara. No, there isn't anyone here. Adam went home."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Bu yerda hech kim yo'q?",
  "audio": "",
  "uz_mirror_answer": "Bu yerda hech kim yo'q",
  "hybrid_answer": "**There isn't anyone here**.",
  "en_canonical": "There isn't anyone here.",
  "syntax_scaffold": "Bu yerda hech kim yo'q"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Bu yerda hech kim yo'q.",
      "options": [
        {
          "label": "There isn't anyone here",
          "value": "1",
          "correct": true
        },
        {
          "label": "There isn't no one here",
          "value": "2",
          "correct": false
        },
        {
          "label": "There is anyone here",
          "value": "3",
          "correct": false
        },
        {
          "label": "Anyone isn't here",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "There isn't anyone here.",
  "highlight_tokens": [
    "There isn't anyone here"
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
  "grammar_token": "There isn't anyone here",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Tests the correct \"negative verb + any\" combination to prevent double negatives.",
  "mini_rule": "There isn't anyone here"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "There isn't anyone here.",
      "uz": "Bu yerda hech kim yo'q",
      "is_anchor": true,
      "source_dialogue": "U08_L03_D01",
      "source_line": 1,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Bu yerda hech kim yo'q",
  "model_answer": "There isn't anyone here",
  "accepted_answers": [
    "There isn't anyone here",
    "There isn't anyone here.",
    "there isn't anyone here"
  ],
  "hints": [],
  "trap": {
    "trigger": "There isn't no one here",
    "message": "Diqqat! To'g'ri javob: 'There isn't anyone here'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L03_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Bu yerda hech kim yo'q. Inglizcha yozing.",
  "focus_pattern": "There isn't anyone here",
  "accepted_patterns": [
    "There isn't anyone here",
    "there isn't anyone here"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'There isn't anyone here' iborasidan foydalaning."
}
```

#### Target V_U08_L03_i_don_t_have_anything

I don't have anything — Menda hech narsa yo'q

Dialogue reference: {"dialogue_id": "U08_L03_D01", "line_index": 4, "speaker": "Sara", "bubble_text": "Look under the chairs. I don't have anything in my bag\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Menda hech narsa yo'q?",
  "audio": "",
  "uz_mirror_answer": "Menda hech narsa yo'q",
  "hybrid_answer": "**I don't have anything**.",
  "en_canonical": "I don't have anything.",
  "syntax_scaffold": "Menda hech narsa yo'q"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Menda hech narsa yo'q.",
      "options": [
        {
          "label": "I don't have anything",
          "value": "1",
          "correct": true
        },
        {
          "label": "I don't have nothing",
          "value": "2",
          "correct": false
        },
        {
          "label": "I have anything",
          "value": "3",
          "correct": false
        },
        {
          "label": "I not have anything",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I don't have anything.",
  "highlight_tokens": [
    "I don't have anything"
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
  "grammar_token": "I don't have anything",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Final double-negative check combined with the foundational \"don't have\" possession structure.",
  "mini_rule": "I don't have anything"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I don't have anything.",
      "uz": "Menda hech narsa yo'q",
      "is_anchor": true,
      "source_dialogue": "U08_L03_D01",
      "source_line": 4,
      "speaker": "Sara"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Menda hech narsa yo'q",
  "model_answer": "I don't have anything",
  "accepted_answers": [
    "I don't have anything",
    "I don't have anything.",
    "i don't have anything"
  ],
  "hints": [],
  "trap": {
    "trigger": "I don't have nothing",
    "message": "Diqqat! To'g'ri javob: 'I don't have anything'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U08_L03_D01",
    "line_index": 4
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Menda hech narsa yo'q. Inglizcha yozing.",
  "focus_pattern": "I don't have anything",
  "accepted_patterns": [
    "I don't have anything",
    "i don't have anything"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I don't have anything' iborasidan foydalaning."
}
```

## U09 — Clothing & Possession

Grammar focus: Possessive determiners & pronouns

### U09_L01 — Basic Clothing & Possessive Determiners

Grammar target: Basic Clothing & Possessive Determiners

#### Dialogue U09_L01_D01

Setting: School locker room/classroom.

Context: {"who": "Adam and Nora", "situation": "Searching for misplaced clothes after a physical education class.", "where": "School locker room/classroom.", "when": "Afternoon."}

- **0. Adam** — Excuse me, Nora. I can't find my shoes\!
  - UZ: Kechirasiz, Nora. Men poyabzallarimni topa olmayapman\!
  - Mirror: Excuse me, Nora. [Poyabzallarimni topa olmayapman]!
  - Audio ID: U09_L01_D01_L0
- **1. Nora** — Look, Adam. Are these your shoes under the chair?
  - UZ: Qarang, Adam. Bular stul tagidagi sizning poyabzallaringizmi?
  - Mirror: Look, Adam. [Bular stul tagidagi sizning poyabzallaringizmi?]
  - Audio ID: U09_L01_D01_L1
- **2. Adam** — No, they are not. These are his shoes. Daniel is looking for them.
  - UZ: Yo'q, unday emas. Bular uning poyabzallari. Daniel ularni qidiryapti.
  - Mirror: No, they are not. [Bular uning poyabzallari]. Daniel is looking for them.
  - Audio ID: U09_L01_D01_L2
- **3. Nora** — Oh, okay. Is this your jacket on the desk?
  - UZ: Oh, tushunarli. Stol ustidagi bu sizning kurtkangizmi?
  - Mirror: Oh, okay. [Stol ustidagi bu sizning kurtkangizmi?]
  - Audio ID: U09_L01_D01_L3
- **4. Adam** — Yes, this is my jacket\! Thank you. I have it now.
  - UZ: Ha, bu mening kurtkam\! Rahmat. Hozir u menda.
  - Mirror: Yes, [bu mening kurtkam]! Thank you. [U menda] now.
  - Audio ID: U09_L01_D01_L4
- **5. Nora** — That is her scarf on the floor. Is it Sara's?
  - UZ: Poldagi anavi uning sharfi. U Saranikimi?
  - Mirror: That is [uning sharfi] on the floor. [U Saranikimi?]
  - Audio ID: U09_L01_D01_L5
- **6. Adam** — Yes, it is. And look, there are our socks in the bag.
  - UZ: Ha, shunday. Va qarang, sumkada bizning paypoqlarimiz bor.
  - Mirror: Yes, it is. And look, [sumkada bizning paypoqlarimiz bor].
  - Audio ID: U09_L01_D01_L6
- **7. Nora** — Excellent. Now we can go home.
  - UZ: Ajoyib. Endi biz uyga ketishimiz mumkin.
  - Mirror: Excellent. Now we can go home.
  - Audio ID: U09_L01_D01_L7
- **8. Adam** — Wait, these are their pants. Daniel and Sara forgot them here.
  - UZ: Kuting, bular ularning shimlari. Daniel va Sara ularni bu yerda unutib ketishdi.
  - Mirror: Wait, these are [ularning shimlari]. Daniel and Sara forgot them here.
  - Audio ID: U09_L01_D01_L8

#### Target V_U09_L01_this_is_my_shirt

This is my shirt — Bu mening ko'ylagim

Dialogue reference: {"dialogue_id": "U09_L01_D01", "line_index": 3, "speaker": "Nora", "bubble_text": "Oh, okay. Is this your jacket on the desk?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Bu mening ko'ylagim?",
  "audio": "",
  "uz_mirror_answer": "Bu mening ko'ylagim",
  "hybrid_answer": "**This is my shirt**.",
  "en_canonical": "This is my shirt.",
  "syntax_scaffold": "Bu mening ko'ylagim"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L01_these_are_his_shoes

These are his shoes — Bular uning poyabzallari

Dialogue reference: {"dialogue_id": "U09_L01_D01", "line_index": 2, "speaker": "Adam", "bubble_text": "No, they are not. These are his shoes. Daniel is looking for them."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Bular uning poyabzallari?",
  "audio": "",
  "uz_mirror_answer": "Bular uning poyabzallari",
  "hybrid_answer": "**These are his shoes**.",
  "en_canonical": "These are his shoes.",
  "syntax_scaffold": "Bular uning poyabzallari"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L01_your_jacket

your jacket — sizning kurtkangiz

Dialogue reference: {"dialogue_id": "U09_L01_D01", "line_index": 3, "speaker": "Nora", "bubble_text": "Oh, okay. Is this your jacket on the desk?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: sizning kurtkangiz?",
  "audio": "",
  "uz_mirror_answer": "sizning kurtka",
  "hybrid_answer": "**your jacket**.",
  "en_canonical": "your jacket.",
  "syntax_scaffold": "sizning kurtka"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L01_her_scarf

her scarf — uning sharfi

Dialogue reference: {"dialogue_id": "U09_L01_D01", "line_index": 5, "speaker": "Nora", "bubble_text": "That is her scarf on the floor. Is it Sara's?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: uning sharfi?",
  "audio": "",
  "uz_mirror_answer": "uning sharf",
  "hybrid_answer": "**her scarf**.",
  "en_canonical": "her scarf.",
  "syntax_scaffold": "uning sharf"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L01_our_socks

our socks — bizning paypoqlarimiz

Dialogue reference: {"dialogue_id": "U09_L01_D01", "line_index": 6, "speaker": "Adam", "bubble_text": "Yes, it is. And look, there are our socks in the bag."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: bizning paypoqlarimiz?",
  "audio": "",
  "uz_mirror_answer": "bizning paypoqlar",
  "hybrid_answer": "**our socks**.",
  "en_canonical": "our socks.",
  "syntax_scaffold": "bizning paypoqlar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L01_their_pants

their pants — ularning shimlari

Dialogue reference: {"dialogue_id": "U09_L01_D01", "line_index": 8, "speaker": "Adam", "bubble_text": "Wait, these are their pants. Daniel and Sara forgot them here."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ularning shimlari?",
  "audio": "",
  "uz_mirror_answer": "ularning shimlar",
  "hybrid_answer": "**their pants**.",
  "en_canonical": "their pants.",
  "syntax_scaffold": "ularning shimlar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U09_L02 — Materials & Possessive Pronouns

Grammar target: Materials & Possessive Pronouns

#### Dialogue U09_L02_D01

Setting: School cafeteria.

Context: {"who": "Daniel and Sara", "situation": "Discussing new clothes and materials after shopping.", "where": "School cafeteria.", "when": "Morning."}

- **0. Daniel** — Hello, Sara. I bought new boots yesterday. Look\!
  - UZ: Salom, Sara. Men kecha yangi etiklar sotib oldim. Qarang\!
  - Mirror: Hello, Sara. I [sotib oldim] new boots yesterday. Look!
  - Audio ID: U09_L02_D01_L0
- **1. Sara** — They are beautiful, Daniel. The boots are leather\!
  - UZ: Ular go'zal, Daniel. Etiklar charmdan\!
  - Mirror: They are beautiful, Daniel. [Etiklar charmdan]!
  - Audio ID: U09_L02_D01_L1
- **2. Daniel** — Yes, they are. They are very comfortable. Is this shirt yours?
  - UZ: Ha, shunday. Ular juda qulay. Bu ko'ylak siznikimi?
  - Mirror: Yes, they are. They are very comfortable. [Bu ko'ylak siznikimi?]
  - Audio ID: U09_L02_D01_L2
- **3. Sara** — No, it is not mine. My shirt is cotton.
  - UZ: Yo'q, u meniki emas. Mening ko'ylagim paxtadan.
  - Mirror: No, it is [meniki emas]. [Mening ko'ylagim paxtadan].
  - Audio ID: U09_L02_D01_L3
- **4. Daniel** — Oh, I see. I have a new jumper too. The jumper is wool.
  - UZ: Oh, tushunaman. Menda ham yangi jemper bor. Jemper jundan.
  - Mirror: Oh, I see. [Menda ham yangi jemper bor]. [Jemper jundan].
  - Audio ID: U09_L02_D01_L4
- **5. Sara** — It looks warm. I love wool in the winter.
  - UZ: U issiq ko'rinadi. Men qishda junni yaxshi ko'raman.
  - Mirror: It looks warm. I [yaxshi ko'raman] wool in the winter.
  - Audio ID: U09_L02_D01_L5
- **6. Daniel** — Wait, whose jacket is this? Is it hers?
  - UZ: Shoshmang, bu kimning kurtkasi? U uniki (ayol)mi?
  - Mirror: Wait, [bu kimning kurtkasi?] [U unikimi?]
  - Audio ID: U09_L02_D01_L6
- **7. Sara** — Yes, it is Nora's jacket. It is hers.
  - UZ: Ha, bu Noraning kurtkasi. U uniki.
  - Mirror: Yes, [bu Noraning kurtkasi]. [U uniki].
  - Audio ID: U09_L02_D01_L7

#### Target V_U09_L02_the_boots_are_leather

The boots are leather — Etiklar charmdan

Dialogue reference: {"dialogue_id": "U09_L02_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "They are beautiful, Daniel. The boots are leather\\!"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Etiklar charmdan?",
  "audio": "",
  "uz_mirror_answer": "Etiklar charmdan",
  "hybrid_answer": "**The boots are leather**.",
  "en_canonical": "The boots are leather.",
  "syntax_scaffold": "Etiklar charmdan"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L02_my_shirt_is_cotton

My shirt is cotton — Mening ko'ylagim paxtadan

Dialogue reference: {"dialogue_id": "U09_L02_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "No, it is not mine. My shirt is cotton."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Mening ko'ylagim paxtadan?",
  "audio": "",
  "uz_mirror_answer": "Mening ko'ylagim paxtadan",
  "hybrid_answer": "**My shirt is cotton**.",
  "en_canonical": "My shirt is cotton.",
  "syntax_scaffold": "Mening ko'ylagim paxtadan"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L02_the_jumper_is_wool

The jumper is wool — Jemper jundan

Dialogue reference: {"dialogue_id": "U09_L02_D01", "line_index": 4, "speaker": "Daniel", "bubble_text": "Oh, I see. I have a new jumper too. The jumper is wool."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Jemper jundan?",
  "audio": "",
  "uz_mirror_answer": "Jemper jundan",
  "hybrid_answer": "**The jumper is wool**.",
  "en_canonical": "The jumper is wool.",
  "syntax_scaffold": "Jemper jundan"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L02_this_is_mine

This is mine — Bu meniki

Dialogue reference: {"dialogue_id": "U09_L02_D01", "line_index": 2, "speaker": "Daniel", "bubble_text": "Yes, they are. They are very comfortable. Is this shirt yours?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Bu meniki?",
  "audio": "",
  "uz_mirror_answer": "Bu meniki",
  "hybrid_answer": "**This is mine**.",
  "en_canonical": "This is mine.",
  "syntax_scaffold": "Bu meniki"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L02_these_are_yours

These are yours — Bular sizniki

Dialogue reference: {"dialogue_id": "U09_L02_D01", "line_index": 2, "speaker": "Daniel", "bubble_text": "Yes, they are. They are very comfortable. Is this shirt yours?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Bular sizniki?",
  "audio": "",
  "uz_mirror_answer": "Bular sizniki",
  "hybrid_answer": "**These are yours**.",
  "en_canonical": "These are yours.",
  "syntax_scaffold": "Bular sizniki"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L02_that_is_hers

That is hers — Anavi uniki

Dialogue reference: {"dialogue_id": "U09_L02_D01", "line_index": 6, "speaker": "Daniel", "bubble_text": "Wait, whose jacket is this? Is it hers?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Anavi uniki?",
  "audio": "",
  "uz_mirror_answer": "Anavi uniki",
  "hybrid_answer": "**That is hers**.",
  "en_canonical": "That is hers.",
  "syntax_scaffold": "Anavi uniki"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U09_L03 — Ownership Questions & Standalone Possession

Grammar target: Ownership Questions & Standalone Possession

#### Dialogue U09_L03_D01

Setting: School cafeteria.

Context: {"who": "Adam, Sara, and Daniel", "situation": "Figuring out whose items are whose in the cafeteria after a trip.", "where": "School cafeteria.", "when": "Afternoon."}

- **0. Adam** — Hello, Sara. Whose scarf is this on the table?
  - UZ: Salom, Sara. Stol ustidagi bu kimning sharfi?
  - Mirror: Hello, Sara. [Stol ustidagi bu kimning sharfi?]
  - Audio ID: U09_L03_D01_L0
- **1. Sara** — Oh, it is mine\! Thank you, Adam.
  - UZ: Oh, u meniki\! Rahmat, Adam.
  - Mirror: Oh, [u meniki]! Thank you, Adam.
  - Audio ID: U09_L03_D01_L1
- **2. Adam** — Is this leather jacket yours too?
  - UZ: Bu charm kurtka ham siznikimi?
  - Mirror: [Bu charm kurtka ham siznikimi?]
  - Audio ID: U09_L03_D01_L2
- **3. Sara** — No, it is not mine. It is hers. Nora left it here.
  - UZ: Yo'q, u meniki emas. U uniki. Nora uni shu yerda qoldirdi.
  - Mirror: No, it is [meniki emas]. [U uniki]. Nora left it here.
  - Audio ID: U09_L03_D01_L3
- **4. Daniel** — Adam, are these sunglasses ours? I have two pairs.
  - UZ: Adam, bu quyosh ko'zoynaklari biznikimi? Menda ikki juft bor.
  - Mirror: Adam, [bu quyosh ko'zoynaklari biznikimi?] [Menda ikki juft bor].
  - Audio ID: U09_L03_D01_L4
- **5. Adam** — Yes, these are ours. But look at those hats.
  - UZ: Ha, bular bizniki. Lekin anavi shlyapalarga qarang.
  - Mirror: Yes, [bular bizniki]. But look at those hats.
  - Audio ID: U09_L03_D01_L5
- **6. Sara** — Are they his? They look like Daniel's hats.
  - UZ: Ular uniki (o'g'il bola)mi? Ular Danielning shlyapalariga o'xshaydi.
  - Mirror: [Ular unikimi?] They look like Daniel's hats.
  - Audio ID: U09_L03_D01_L6
- **7. Daniel** — No, they are not his. Those are theirs. Adam's friends brought them.
  - UZ: Yo'q, ular uniki emas. Anavilar ularniki. Ularni Adamning do'stlari olib kelishdi.
  - Mirror: No, they are [uniki emas]. [Anavilar ularniki]. Adam's friends brought them.
  - Audio ID: U09_L03_D01_L7

#### Target V_U09_L03_whose_scarf_is_this

Whose scarf is this? — Bu kimning sharfi?

Dialogue reference: {"dialogue_id": "U09_L03_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Hello, Sara. Whose scarf is this on the table?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Bu kimning sharfi??",
  "audio": "",
  "uz_mirror_answer": "Bu kimning sharfi?",
  "hybrid_answer": "**Whose scarf is this?**.",
  "en_canonical": "Whose scarf is this?.",
  "syntax_scaffold": "Bu kimning sharfi?"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L03_it_is_mine

It is mine — U meniki

Dialogue reference: {"dialogue_id": "U09_L03_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Oh, it is mine\\! Thank you, Adam."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U meniki?",
  "audio": "",
  "uz_mirror_answer": "U meniki",
  "hybrid_answer": "**It is mine**.",
  "en_canonical": "It is mine.",
  "syntax_scaffold": "U meniki"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L03_is_this_yours

Is this yours? — Bu siznikimi?

Dialogue reference: {"dialogue_id": "U09_L03_D01", "line_index": 0, "speaker": "Adam", "bubble_text": "Hello, Sara. Whose scarf is this on the table?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Bu siznikimi??",
  "audio": "",
  "uz_mirror_answer": "Bu siznikimi?",
  "hybrid_answer": "**Is this yours?**.",
  "en_canonical": "Is this yours?.",
  "syntax_scaffold": "Bu siznikimi?"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L03_it_is_hers

It is hers — U uniki (qiz bola)

Dialogue reference: {"dialogue_id": "U09_L03_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "No, it is not mine. It is hers. Nora left it here."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U uniki (qiz bola)?",
  "audio": "",
  "uz_mirror_answer": "U uniki",
  "hybrid_answer": "**It is hers**.",
  "en_canonical": "It is hers.",
  "syntax_scaffold": "U uniki"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L03_these_are_ours

These are ours — Bular bizniki

Dialogue reference: {"dialogue_id": "U09_L03_D01", "line_index": 5, "speaker": "Adam", "bubble_text": "Yes, these are ours. But look at those hats."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Bular bizniki?",
  "audio": "",
  "uz_mirror_answer": "Bular bizniki",
  "hybrid_answer": "**These are ours**.",
  "en_canonical": "These are ours.",
  "syntax_scaffold": "Bular bizniki"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U09_L03_those_are_theirs

Those are theirs — Anavilar ularniki

Dialogue reference: {"dialogue_id": "U09_L03_D01", "line_index": 7, "speaker": "Daniel", "bubble_text": "No, they are not his. Those are theirs. Adam's friends brought them."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Anavilar ularniki?",
  "audio": "",
  "uz_mirror_answer": "Anavilar ularniki",
  "hybrid_answer": "**Those are theirs**.",
  "en_canonical": "Those are theirs.",
  "syntax_scaffold": "Anavilar ularniki"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

## U10 — Shopping & Quantities

Grammar focus: Past Simple — shopping context

### U10_L01 — Shopping Preferences & Purpose

Grammar target: Shopping Preferences & Purpose

#### Dialogue U10_L01_D01

Setting: School hallway/At a shop.

Context: {"who": "Nora and Sara", "situation": "Discussing a recent shopping trip and items bought for an upcoming event.", "where": "School hallway/At a shop.", "when": "Morning."}

- **0. Nora** — Hello, Sara. I like your new jumper. Did you buy it yesterday?
  - UZ: Salom, Sara. Menga sizning yangi jemperingiz yoqadi. Uni kecha sotib oldingizmi?
  - Mirror: Hello, Sara. I like your new jumper. [Uni kecha sotib oldingizmi?]
  - Audio ID: U10_L01_D01_L0
- **1. Sara** — Hi, Nora. Yes, I bought it because of the sale at the shop.
  - UZ: Salom, Nora. Ha, men uni do'kondagi chegirma tufayli sotib oldim.
  - Mirror: Hi, Nora. Yes, I [sotib oldim] it because of the sale at the shop.
  - Audio ID: U10_L01_D01_L1
- **2. Nora** — It is beautiful. Did you buy anything else for the party?
  - UZ: U go'zal. Bazm uchun yana biror narsa sotib oldingizmi?
  - Mirror: It is beautiful. [Bazm uchun yana biror narsa sotib oldingizmi?]
  - Audio ID: U10_L01_D01_L2
- **3. Sara** — Yes, I bought these earrings for my mother. She needs them to wear at the party.
  - UZ: Ha, onam uchun bu sirg'alarni sotib oldim. Bazmda kiyishi uchun unga ular kerak.
  - Mirror: Yes, I [onam uchun sotib oldim] these earrings. She needs them to wear at the party.
  - Audio ID: U10_L01_D01_L3
- **4. Nora** — They are very nice. I went to the shop to buy some cheese today.
  - UZ: Ular juda yaxshi. Men bugun biroz pishloq sotib olish uchun do'konga bordim.
  - Mirror: They are very nice. I [do'konga bordim] to buy some cheese today.
  - Audio ID: U10_L01_D01_L4
- **5. Sara** — Did you get any food for the party? I love biscuits for breakfast.
  - UZ: Bazm uchun biror ovqat oldingizmi? Men nonushta uchun pechenyelarni yaxshi ko'raman.
  - Mirror: [Bazm uchun biror ovqat oldingizmi?] I love biscuits for breakfast.
  - Audio ID: U10_L01_D01_L5
- **6. Nora** — No, I didn't. But I bought this cake to share with everyone.
  - UZ: Yo'q, olmadim. Lekin hamma bilan bo'lishish uchun bu tortni sotib oldim.
  - Mirror: No, I [olmadim]. But I [sotib oldim] this cake to share with everyone.
  - Audio ID: U10_L01_D01_L6
- **7. Sara** — That is helpful\! I have the receipt in my purse. Let's go\!
  - UZ: Bu foydali\! Chek mening hamyonimda. Qani ketdik\!
  - Mirror: That is helpful! [Mening hamyonimda chek bor]. Let's go!
  - Audio ID: U10_L01_D01_L7

#### Target V_U10_L01_bought_for_the_party

bought for the party — bazm uchun sotib olingan

Dialogue reference: {"dialogue_id": "U10_L01_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Nora. Yes, I bought it because of the sale at the shop."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: bazm uchun sotib olingan?",
  "audio": "",
  "uz_mirror_answer": "bazm uchun sotib olingan",
  "hybrid_answer": "**bought for the party**.",
  "en_canonical": "bought for the party.",
  "syntax_scaffold": "bazm uchun sotib olingan"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L01_biscuits_for_breakfast

biscuits for breakfast — nonushta uchun pechenyelar

Dialogue reference: {"dialogue_id": "U10_L01_D01", "line_index": 5, "speaker": "Sara", "bubble_text": "Did you get any food for the party? I love biscuits for breakfast."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: nonushta uchun pechenyelar?",
  "audio": "",
  "uz_mirror_answer": "nonushta uchun pechenyelar",
  "hybrid_answer": "**biscuits for breakfast**.",
  "en_canonical": "biscuits for breakfast.",
  "syntax_scaffold": "nonushta uchun pechenyelar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L01_earrings_for_my_mother

earrings for my mother — onam uchun sirg'alar

Dialogue reference: {"dialogue_id": "U10_L01_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "Yes, I bought these earrings for my mother. She needs them to wear at the party."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: onam uchun sirg'alar?",
  "audio": "",
  "uz_mirror_answer": "onam uchun sirg'alar",
  "hybrid_answer": "**earrings for my mother**.",
  "en_canonical": "earrings for my mother.",
  "syntax_scaffold": "onam uchun sirg'alar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L01_to_wear_at_the_party

to wear at the party — bazmda kiyish uchun

Dialogue reference: {"dialogue_id": "U10_L01_D01", "line_index": 3, "speaker": "Sara", "bubble_text": "Yes, I bought these earrings for my mother. She needs them to wear at the party."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: bazmda kiyish uchun?",
  "audio": "",
  "uz_mirror_answer": "bazmda kiyish uchun",
  "hybrid_answer": "**to wear at the party**.",
  "en_canonical": "to wear at the party.",
  "syntax_scaffold": "bazmda kiyish uchun"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L01_to_buy_some_cheese

to buy some cheese — biroz pishloq sotib olish uchun

Dialogue reference: {"dialogue_id": "U10_L01_D01", "line_index": 4, "speaker": "Nora", "bubble_text": "They are very nice. I went to the shop to buy some cheese today."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: biroz pishloq sotib olish uchun?",
  "audio": "",
  "uz_mirror_answer": "biroz pishloq sotib olish uchun",
  "hybrid_answer": "**to buy some cheese**.",
  "en_canonical": "to buy some cheese.",
  "syntax_scaffold": "biroz pishloq sotib olish uchun"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L01_because_of_the_sale

because of the sale — chegirma tufayli

Dialogue reference: {"dialogue_id": "U10_L01_D01", "line_index": 1, "speaker": "Sara", "bubble_text": "Hi, Nora. Yes, I bought it because of the sale at the shop."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: chegirma tufayli?",
  "audio": "",
  "uz_mirror_answer": "chegirma tufayli",
  "hybrid_answer": "**because of the sale**.",
  "en_canonical": "because of the sale.",
  "syntax_scaffold": "chegirma tufayli"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U10_L02 — Past Transactions & Quantifiers

Grammar target: Past Transactions & Quantifiers

#### Dialogue U10_L02_D01

Setting: School cafeteria.

Context: {"who": "Sara and Daniel", "situation": "Discussing what they bought at the shop yesterday.", "where": "School cafeteria.", "when": "Morning."}

- **0. Sara** — Hello, Daniel. Did you go to the shop yesterday?
  - UZ: Salom, Daniel. Kecha do'konga bordingizmi?
  - Mirror: Hello, Daniel. [Kecha do'konga bordingizmi?]
  - Audio ID: U10_L02_D01_L0
- **1. Daniel** — Hi, Sara. Yes, I did. I bought a few things for my family.
  - UZ: Salom, Sara. Ha, shunday. Men oilam uchun bir nechta narsalar sotib oldim.
  - Mirror: Hi, Sara. Yes, I did. I [sotib oldim] a few things for my family.
  - Audio ID: U10_L02_D01_L1
- **2. Sara** — Really? What did you buy?
  - UZ: Rostdanmi? Nima sotib oldingiz?
  - Mirror: Really? [Nima sotib oldingiz?]
  - Audio ID: U10_L02_D01_L2
- **3. Daniel** — I bought a few biscuits and a bit of cheese for breakfast.
  - UZ: Men nonushta uchun bir nechta pechenyelar va bir oz pishloq sotib oldim.
  - Mirror: I [sotib oldim] a few biscuits and a bit of cheese for breakfast.
  - Audio ID: U10_L02_D01_L3
- **4. Sara** — Nice\! I bought something too. I have a bit of money in my wallet now.
  - UZ: Yaxshi\! Men ham biror narsa sotib oldim. Hozir hamyonimda bir oz pul bor.
  - Mirror: Nice! I [sotib oldim] something too. I have a bit of money in my wallet now.
  - Audio ID: U10_L02_D01_L4
- **5. Daniel** — Is that all? Did you buy any jewellery?
  - UZ: Hammasi shumi? Biror taqinchoq sotib oldingizmi?
  - Mirror: Is that all? [Biror taqinchoq sotib oldingizmi?]
  - Audio ID: U10_L02_D01_L5
- **6. Sara** — No, I didn't. Jewellery is expensive\! But I bought some make-up.
  - UZ: Yo'q, olmadim. Taqinchoqlar qimmat\! Lekin men bir oz pardoz vositalari sotib oldim.
  - Mirror: No, I didn't. Jewellery is expensive! But I [sotib oldim] some make-up.
  - Audio ID: U10_L02_D01_L6
- **7. Daniel** — I have a few coins in my bag. Let's get coffee.
  - UZ: Mening sumkamda bir nechta tangalar bor. Qani kofe ichamiz.
  - Mirror: I have a few coins in my bag. [Qani kofe ichamiz].
  - Audio ID: U10_L02_D01_L7

#### Target V_U10_L02_a_few_coins

a few coins — bir nechta tangalar

Dialogue reference: {"dialogue_id": "U10_L02_D01", "line_index": 7, "speaker": "Daniel", "bubble_text": "I have a few coins in my bag. Let's get coffee."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: bir nechta tangalar?",
  "audio": "",
  "uz_mirror_answer": "bir nechta tangalar",
  "hybrid_answer": "**a few coins**.",
  "en_canonical": "a few coins.",
  "syntax_scaffold": "bir nechta tangalar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L02_a_few_biscuits

a few biscuits — bir nechta pechenyelar

Dialogue reference: {"dialogue_id": "U10_L02_D01", "line_index": 3, "speaker": "Daniel", "bubble_text": "I bought a few biscuits and a bit of cheese for breakfast."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: bir nechta pechenyelar?",
  "audio": "",
  "uz_mirror_answer": "bir nechta pechenyelar",
  "hybrid_answer": "**a few biscuits**.",
  "en_canonical": "a few biscuits.",
  "syntax_scaffold": "bir nechta pechenyelar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L02_a_bit_of_money

a bit of money — bir oz pul

Dialogue reference: {"dialogue_id": "U10_L02_D01", "line_index": 4, "speaker": "Sara", "bubble_text": "Nice\\! I bought something too. I have a bit of money in my wallet now."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: bir oz pul?",
  "audio": "",
  "uz_mirror_answer": "bir oz pul",
  "hybrid_answer": "**a bit of money**.",
  "en_canonical": "a bit of money.",
  "syntax_scaffold": "bir oz pul"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L02_a_bit_of_cheese

a bit of cheese — bir oz pishloq

Dialogue reference: {"dialogue_id": "U10_L02_D01", "line_index": 3, "speaker": "Daniel", "bubble_text": "I bought a few biscuits and a bit of cheese for breakfast."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: bir oz pishloq?",
  "audio": "",
  "uz_mirror_answer": "bir oz pishloq",
  "hybrid_answer": "**a bit of cheese**.",
  "en_canonical": "a bit of cheese.",
  "syntax_scaffold": "bir oz pishloq"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L02_a_lot_of_jewellery

a lot of jewellery — ko'p taqinchoqlar

Dialogue reference: {"dialogue_id": "U10_L02_D01", "line_index": 5, "speaker": "Daniel", "bubble_text": "Is that all? Did you buy any jewellery?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ko'p taqinchoqlar?",
  "audio": "",
  "uz_mirror_answer": "ko'p taqinchoqlar",
  "hybrid_answer": "**a lot of jewellery**.",
  "en_canonical": "a lot of jewellery.",
  "syntax_scaffold": "ko'p taqinchoqlar"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L02_some_make_up

some make-up — bir oz pardoz vositalari

Dialogue reference: {"dialogue_id": "U10_L02_D01", "line_index": 6, "speaker": "Sara", "bubble_text": "No, I didn't. Jewellery is expensive\\! But I bought some make-up."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: bir oz pardoz vositalari?",
  "audio": "",
  "uz_mirror_answer": "bir oz pardoz vositalari",
  "hybrid_answer": "**some make-up**.",
  "en_canonical": "some make-up.",
  "syntax_scaffold": "bir oz pardoz vositalari"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

### U10_L03 — Prices & FOR Phrases

Grammar target: Prices & FOR Phrases

#### Dialogue U10_L03_D01

Setting: A school classroom (looking at a picture).

Context: {"who": "Adam and Mr. Joseph", "situation": "Adam is asking his teacher about items in a shop and the meaning of words.", "where": "A school classroom (looking at a picture).", "when": "Afternoon."}

- **0. Adam** — Mr. Joseph, look at this old car. It is beautiful\!
  - UZ: Janob Jozef, mana bu eski mashinaga qarang. U go'zal\!
  - Mirror: Mr. Joseph, look at this old car. It is beautiful!
  - Audio ID: U10_L03_D01_L0
- **1. Mr. Joseph** — Yes, it is. Italy is famous for cars like this.
  - UZ: Ha, shunday. Italiya shunday mashinalar bilan mashhur.
  - Mirror: Yes, it is. Italy is [shunday mashinalar bilan mashhur].
  - Audio ID: U10_L03_D01_L1
- **2. Adam** — My father sold his old car yesterday.
  - UZ: Otam kecha o'zining eski mashinasini sotdi.
  - Mirror: My father [sotdi] his old car yesterday.
  - Audio ID: U10_L03_D01_L2
- **3. Mr. Joseph** — Really? Was it expensive? How much was it sold for?
  - UZ: Rostdanmi? U qimmatmidi? U qanchaga sotildi?
  - Mirror: Really? Was it expensive? [U qanchaga sotildi?]
  - Audio ID: U10_L03_D01_L3
- **4. Adam** — It was sold for one thousand dollars.
  - UZ: U bir ming dollarga sotildi.
  - Mirror: [U bir ming dollarga sotildi].
  - Audio ID: U10_L03_D01_L4
- **5. Mr. Joseph** — That is a good price. Is your homework finished for Monday?
  - UZ: Bu yaxshi narx. Uy vazifangiz dushanbaga tayyormi?
  - Mirror: That is a good price. [Uy vazifangiz dushanbaga tayyormi?]
  - Audio ID: U10_L03_D01_L5
- **6. Adam** — Yes, it is\! One more thing—what is the word for 'tizim' in English?
  - UZ: Ha, shunday\! Yana bir narsa — ingliz tilida 'tizim' uchun so'z nima?
  - Mirror: Yes, it is! One more thing — [ingliz tilida 'tizim' uchun so'z nima?]
  - Audio ID: U10_L03_D01_L6
- **7. Mr. Joseph** — 'System' is the word for 'tizim'. Let's check the receipt for your books now.
  - UZ: 'System' — bu 'tizim' uchun so'z. Keling, endi kitoblaringiz chekini tekshiramiz.
  - Mirror: ['System' — 'tizim' uchun so'z]. Let's check the receipt for your books now.
  - Audio ID: U10_L03_D01_L7
- **8. Adam** — Okay! Can I have the bill, please? I have the money ready.
  - UZ: Mayli! Hisobni olsam bo'ladimi? Menda pul tayyor.
  - Mirror: [Hisobni olsam bo'ladimi?] I have the money ready.
  - Audio ID: U10_L03_D01_L8

#### Target V_U10_L03_sold_for

sold for — ...ga sotildi

Dialogue reference: {"dialogue_id": "U10_L03_D01", "line_index": 3, "speaker": "Mr. Joseph", "bubble_text": "Really? Was it expensive? How much was it sold for?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ...ga sotildi?",
  "audio": "",
  "uz_mirror_answer": "...ga sotildi",
  "hybrid_answer": "**sold for**.",
  "en_canonical": "sold for.",
  "syntax_scaffold": "...ga sotildi"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L03_finished_for_monday

finished for Monday — dushanba kuniga yakunlanishi kerak

Dialogue reference: {"dialogue_id": "U10_L03_D01", "line_index": 5, "speaker": "Mr. Joseph", "bubble_text": "That is a good price. Is your homework finished for Monday?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: dushanba kuniga yakunlanishi kerak?",
  "audio": "",
  "uz_mirror_answer": "dushanba kuniga yakunlanishi kerak",
  "hybrid_answer": "**finished for Monday**.",
  "en_canonical": "finished for Monday.",
  "syntax_scaffold": "dushanba kuniga yakunlanishi kerak"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L03_famous_for_food

famous for food — ovqati bilan mashhur

Dialogue reference: {"dialogue_id": "U10_L03_D01", "line_index": 1, "speaker": "Mr. Joseph", "bubble_text": "Yes, it is. Italy is famous for cars like this."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ovqati bilan mashhur?",
  "audio": "",
  "uz_mirror_answer": "ovqati bilan mashhur",
  "hybrid_answer": "**famous for food**.",
  "en_canonical": "famous for food.",
  "syntax_scaffold": "ovqati bilan mashhur"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L03_word_for

word for — ...uchun so'z

Dialogue reference: {"dialogue_id": "U10_L03_D01", "line_index": 6, "speaker": "Adam", "bubble_text": "Yes, it is\\! One more thing—what is the word for 'tizim' in English?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ...uchun so'z?",
  "audio": "",
  "uz_mirror_answer": "...uchun so'z",
  "hybrid_answer": "**word for**.",
  "en_canonical": "word for.",
  "syntax_scaffold": "...uchun so'z"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L03_how_much_is_this

How much is this? — Bu qancha?

Dialogue reference: {"dialogue_id": "U10_L03_D01", "line_index": 3, "speaker": "Mr. Joseph", "bubble_text": "Really? Was it expensive? How much was it sold for?"}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Bu qancha??",
  "audio": "",
  "uz_mirror_answer": "Bu qancha?",
  "hybrid_answer": "**How much is this?**.",
  "en_canonical": "How much is this?.",
  "syntax_scaffold": "Bu qancha?"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U10_L03_can_i_have_the_bill

Can I have the bill? — Hisobni olsam bo'ladimi?

Dialogue reference: {"dialogue_id": "U10_L03_D01", "line_index": 8, "speaker": "Adam", "bubble_text": "Okay! Can I have the bill, please? I have the money ready."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Hisobni olsam bo'ladimi??",
  "audio": "",
  "uz_mirror_answer": "Hisobni olsam bo'ladimi?",
  "hybrid_answer": "**Can I have the bill?**.",
  "en_canonical": "Can I have the bill?.",
  "syntax_scaffold": "Hisobni olsam bo'ladimi?"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

## U11 — Life Experiences

Grammar focus: Present Perfect

### U11_L01 — Life Experiences

Grammar target: Life Experiences

#### Dialogue U11_L01_D01

Setting: School

Context: {"who": "Daniel and Adam", "situation": "Discussing travel", "where": "School", "when": "Afternoon."}

- **0. Daniel** — Hello, Adam. Have you visited London?
  - UZ: Salom, Adam. Siz Londonga tashrif buyurganmisiz?
  - Mirror: Hello, Adam. [Londonga tashrif buyurganmisiz?]
  - Audio ID: U11_L01_D01_L0
- **1. Adam** — Hi, Daniel. No, I haven't. I have never visited London.
  - UZ: Salom, Daniel. Yo'q, bormaganman. Men hech qachon Londonga tashrif buyurmaganman.
  - Mirror: Hi, Daniel. No, I haven't. I [hech qachon Londonga tashrif buyurmaganman].
  - Audio ID: U11_L01_D01_L1
- **2. Daniel** — Really? I have visited London many times. It is beautiful.
  - UZ: Rostdanmi? Men Londonga ko'p marta tashrif buyurganman. U go'zal.
  - Mirror: Really? I [ko'p marta Londonga tashrif buyurganman]. It is beautiful.
  - Audio ID: U11_L01_D01_L2
- **3. Adam** — My sister has visited London before. She liked it.
  - UZ: Mening singlim oldin Londonga tashrif buyurgan. Unga yoqqan.
  - Mirror: My sister [oldin Londonga tashrif buyurgan]. She liked it.
  - Audio ID: U11_L01_D01_L3
- **4. Daniel** — Have you seen the new movie about London?
  - UZ: Siz London haqidagi yangi filmni ko'rganmisiz?
  - Mirror: [London haqidagi yangi filmni ko'rganmisiz?]
  - Audio ID: U11_L01_D01_L4
- **5. Adam** — Yes, I have. We have seen it at school.
  - UZ: Ha, ko'rganman. Biz uni maktabda ko'rganmiz.
  - Mirror: Yes, I have. We [uni maktabda ko'rganmiz].
  - Audio ID: U11_L01_D01_L5
- **6. Daniel** — Is it good? I have never seen it.
  - UZ: U yaxshimi? Men uni hech qachon ko'rmaganman.
  - Mirror: Is it good? I [hech qachon ko'rmaganman] it.
  - Audio ID: U11_L01_D01_L6
- **7. Adam** — Yes, it is very good! You must watch it.
  - UZ: Ha, u juda yaxshi! Siz uni ko'rishingiz kerak.
  - Mirror: Yes, it is very good! You must watch it.
  - Audio ID: U11_L01_D01_L7
- **8. Adam** — Yes! She has eaten at many famous restaurants too. She loves London food.
  - UZ: Ha! U Londonda ko'p mashhur restoranlarda ham ovqat yegan. U ingliz taomlarini yaxshi ko'radi.
  - Mirror: Yes! [U ... ovqat yegan] at many famous restaurants too. She loves London food.
  - Audio ID: U11_L01_D01_L8

#### Target V_U11_L01_i_have_visited

I have visited — Men tashrif buyurganman

Dialogue reference: {"dialogue_id": "U11_L01_D01", "line_index": 2, "speaker": "Daniel", "bubble_text": "Really? I have visited London many times. It is beautiful."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men tashrif buyurganman?",
  "audio": "",
  "uz_mirror_answer": "[Men tashrif buyurganman] → I have visited",
  "hybrid_answer": "**I have visited**.",
  "en_canonical": "I have visited.",
  "syntax_scaffold": "[Men tashrif buyurganman] → I have visited"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U11_L01_she_has_eaten

She has eaten — U yegan (tatib ko'rgan)

Dialogue reference: {"dialogue_id": "U11_L01_D01", "line_index": 8, "speaker": "Adam", "bubble_text": "Yes! She has eaten at many famous restaurants too. She loves London food."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U yegan (tatib ko'rgan)?",
  "audio": "",
  "uz_mirror_answer": "[U yegan] → She has eaten",
  "hybrid_answer": "**She has eaten**.",
  "en_canonical": "She has eaten.",
  "syntax_scaffold": "[U yegan] → She has eaten"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U11_L01_we_have_seen

We have seen — Biz ko'rganmiz

Dialogue reference: {"dialogue_id": "U11_L01_D01", "line_index": 5, "speaker": "Adam", "bubble_text": "Yes, I have. We have seen it at school."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Biz ko'rganmiz?",
  "audio": "",
  "uz_mirror_answer": "[Biz ko'rganmiz] → We have seen",
  "hybrid_answer": "**We have seen**.",
  "en_canonical": "We have seen.",
  "syntax_scaffold": "[Biz ko'rganmiz] → We have seen"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U11_L01_never

never — hech qachon

Dialogue reference: {"dialogue_id": "U11_L01_D01", "line_index": 1, "speaker": "Adam", "bubble_text": "Hi, Daniel. No, I haven't. I have never visited London."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: hech qachon?",
  "audio": "",
  "uz_mirror_answer": "hech qachon",
  "hybrid_answer": "**never**.",
  "en_canonical": "never.",
  "syntax_scaffold": "hech qachon"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U11_L01_before

before — oldin

Dialogue reference: {"dialogue_id": "U11_L01_D01", "line_index": 3, "speaker": "Adam", "bubble_text": "My sister has visited London before. She liked it."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: oldin?",
  "audio": "",
  "uz_mirror_answer": "oldin",
  "hybrid_answer": "**before**.",
  "en_canonical": "before.",
  "syntax_scaffold": "oldin"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

#### Target V_U11_L01_many_times

many times — ko'p marta

Dialogue reference: {"dialogue_id": "U11_L01_D01", "line_index": 2, "speaker": "Daniel", "bubble_text": "Really? I have visited London many times. It is beautiful."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ko'p marta?",
  "audio": "",
  "uz_mirror_answer": "ko'p marta",
  "hybrid_answer": "**many times**.",
  "en_canonical": "many times.",
  "syntax_scaffold": "ko'p marta"
}
```

**concept_check**

```json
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
}
```

**discovery**

```json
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
}
```

**drill**

```json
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
}
```

**production**

```json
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
}
```

**personalization**

```json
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
```

## U12 — Going-to Future

Grammar focus: going to — affirmative, negative, questions

### U12_L01 — Affirmative Plans

Grammar target: Affirmative Plans

#### Dialogue U12_L01_D01

Setting: School library.

Context: {"who": "Daniel and Nora", "situation": "Discussing upcoming plans for the weekend and the following week.", "where": "School library.", "when": "Friday afternoon."}

- **0. Daniel** — Hello Nora. What are you doing right now?
  - UZ: Salom Nora. Ayni damda nima qilyapsiz?
  - Mirror: Hello Nora. [Ayni damda nima qilyapsiz?]
  - Audio ID: U12_L01_D01_L0
- **1. Nora** — I am reading a great book now, but I am going to study tomorrow.
  - UZ: Men hozir ajoyib kitob o'qiyapman, lekin ertaga dars qilmoqchiman.
  - Mirror: I am reading a great book now, but I [ertaga dars qilmoqchiman].
  - Audio ID: U12_L01_D01_L1
- **2. Daniel** — Tomorrow is Saturday. I am going to work next week.
  - UZ: Ertaga shanba. Men keyingi hafta ishlamoqchiman.
  - Mirror: Tomorrow is Saturday. I [keyingi hafta ishlamoqchiman].
  - Audio ID: U12_L01_D01_L2
- **3. Nora** — Really? That is good. My sister is going to travel to London next week.
  - UZ: Rostdanmi? Bu yaxshi. Mening singlim keyingi hafta Londonga sayohat qilmoqchi.
  - Mirror: Really? That is good. My sister [keyingi hafta Londonga sayohat qilmoqchi].
  - Audio ID: U12_L01_D01_L3
- **4. Daniel** — London is beautiful. Is Adam going to study with you tomorrow?
  - UZ: London go'zal. Adam ertaga siz bilan dars qilmoqchimi?
  - Mirror: London is beautiful. [Adam ertaga siz bilan dars qilmoqchimi?]
  - Audio ID: U12_L01_D01_L4
- **5. Nora** — No, he isn't. He is going to work on his car.
  - UZ: Yo'q. U o'z mashinasini tuzatmoqchi (ishlamoqchi).
  - Mirror: No, he isn't. He [o'z mashinasini tuzatmoqchi].
  - Audio ID: U12_L01_D01_L5
- **6. Daniel** — I see. We are going to eat at a restaurant tomorrow evening.
  - UZ: Tushunarli. Biz ertaga kechqurun restoranda ovqatlanmoqchimiz.
  - Mirror: I see. We [ertaga kechqurun restoranda ovqatlanmoqchimiz].
  - Audio ID: U12_L01_D01_L6
- **7. Nora** — That sounds fun\! I have class now. See you tomorrow.
  - UZ: Bu qiziqarli eshitiladi\! Mening hozir darsim bor. Ertagacha xayr.
  - Mirror: That sounds fun! I have class now. See you tomorrow.
  - Audio ID: U12_L01_D01_L7

#### Target V_U12_L01_i_m_going_to_study

I'm going to study — Men dars qilmoqchiman (dars qilaman)

Dialogue reference: {"dialogue_id": "U12_L01_D01", "line_index": 1, "speaker": "Nora", "bubble_text": "I am reading a great book now, but I am going to study tomorrow."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Men dars qilmoqchiman (dars qilaman)?",
  "audio": "",
  "uz_mirror_answer": "[Men dars qilmoqchiman] → I'm going to study",
  "hybrid_answer": "**I'm going to study**.",
  "en_canonical": "I'm going to study.",
  "syntax_scaffold": "[Men dars qilmoqchiman] → I'm going to study"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Men dars qilmoqchiman.",
      "options": [
        {
          "label": "I'm going to study",
          "value": "1",
          "correct": true
        },
        {
          "label": "I going to study",
          "value": "2",
          "correct": false
        },
        {
          "label": "I'm going study",
          "value": "3",
          "correct": false
        },
        {
          "label": "I am go to study",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "I'm going to study.",
  "highlight_tokens": [
    "I'm going to study"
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
  "grammar_token": "I'm going to study",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the missing copula and the requirement of \"to\" before the infinitive in the \"going to\" structure.",
  "mini_rule": "I'm going to study"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "I'm going to study.",
      "uz": "Men dars qilmoqchiman (dars qilaman)",
      "is_anchor": true,
      "source_dialogue": "U12_L01_D01",
      "source_line": 1,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Men dars qilmoqchiman (dars qilaman)",
  "model_answer": "I'm going to study",
  "accepted_answers": [
    "I'm going to study",
    "I'm going to study.",
    "i'm going to study"
  ],
  "hints": [],
  "trap": {
    "trigger": "I going to study",
    "message": "Diqqat! To'g'ri javob: 'I'm going to study'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U12_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Men dars qilmoqchiman (dars qilaman). Inglizcha yozing.",
  "focus_pattern": "I'm going to study",
  "accepted_patterns": [
    "I'm going to study",
    "i'm going to study"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'I'm going to study' iborasidan foydalaning."
}
```

#### Target V_U12_L01_she_s_going_to_travel

She's going to travel — U sayohat qilmoqchi

Dialogue reference: {"dialogue_id": "U12_L01_D01", "line_index": 1, "speaker": "Nora", "bubble_text": "I am reading a great book now, but I am going to study tomorrow."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U sayohat qilmoqchi?",
  "audio": "",
  "uz_mirror_answer": "[U sayohat qilmoqchi] → She's going to travel",
  "hybrid_answer": "**She's going to travel**.",
  "en_canonical": "She's going to travel.",
  "syntax_scaffold": "[U sayohat qilmoqchi] → She's going to travel"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U sayohat qilmoqchi.",
      "options": [
        {
          "label": "She's going to travel",
          "value": "1",
          "correct": true
        },
        {
          "label": "She going to travel",
          "value": "2",
          "correct": false
        },
        {
          "label": "She's go to travel",
          "value": "3",
          "correct": false
        },
        {
          "label": "She travel going",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "She's going to travel.",
  "highlight_tokens": [
    "She's going to travel"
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
  "grammar_token": "She's going to travel",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces the mandatory copula \"is\" and the SVO structure of future plans.",
  "mini_rule": "She's going to travel"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "She's going to travel.",
      "uz": "U sayohat qilmoqchi",
      "is_anchor": true,
      "source_dialogue": "U12_L01_D01",
      "source_line": 1,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U sayohat qilmoqchi",
  "model_answer": "She's going to travel",
  "accepted_answers": [
    "She's going to travel",
    "She's going to travel.",
    "she's going to travel"
  ],
  "hints": [],
  "trap": {
    "trigger": "She going to travel",
    "message": "Diqqat! To'g'ri javob: 'She's going to travel'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U12_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U sayohat qilmoqchi. Inglizcha yozing.",
  "focus_pattern": "She's going to travel",
  "accepted_patterns": [
    "She's going to travel",
    "she's going to travel"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'She's going to travel' iborasidan foydalaning."
}
```

#### Target V_U12_L01_we_re_going_to_eat

We're going to eat — Biz ovqatlanmoqchimiz

Dialogue reference: {"dialogue_id": "U12_L01_D01", "line_index": 1, "speaker": "Nora", "bubble_text": "I am reading a great book now, but I am going to study tomorrow."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: Biz ovqatlanmoqchimiz?",
  "audio": "",
  "uz_mirror_answer": "[Biz ovqatlanmoqchimiz] → We're going to eat",
  "hybrid_answer": "**We're going to eat**.",
  "en_canonical": "We're going to eat.",
  "syntax_scaffold": "[Biz ovqatlanmoqchimiz] → We're going to eat"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Biz ovqatlanmoqchimiz.",
      "options": [
        {
          "label": "We're going to eat",
          "value": "1",
          "correct": true
        },
        {
          "label": "We going to eat",
          "value": "2",
          "correct": false
        },
        {
          "label": "We're going to eating",
          "value": "3",
          "correct": false
        },
        {
          "label": "We are go to eat",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "We're going to eat.",
  "highlight_tokens": [
    "We're going to eat"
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
  "grammar_token": "We're going to eat",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Targets the 1st person plural copula and the \"to + base verb\" requirement.",
  "mini_rule": "We're going to eat"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "We're going to eat.",
      "uz": "Biz ovqatlanmoqchimiz",
      "is_anchor": true,
      "source_dialogue": "U12_L01_D01",
      "source_line": 1,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: Biz ovqatlanmoqchimiz",
  "model_answer": "We're going to eat",
  "accepted_answers": [
    "We're going to eat",
    "We're going to eat.",
    "we're going to eat"
  ],
  "hints": [],
  "trap": {
    "trigger": "We going to eat",
    "message": "Diqqat! To'g'ri javob: 'We're going to eat'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U12_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: Biz ovqatlanmoqchimiz. Inglizcha yozing.",
  "focus_pattern": "We're going to eat",
  "accepted_patterns": [
    "We're going to eat",
    "we're going to eat"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'We're going to eat' iborasidan foydalaning."
}
```

#### Target V_U12_L01_he_is_going_to_work

He is going to work — U ishlamoqchi

Dialogue reference: {"dialogue_id": "U12_L01_D01", "line_index": 5, "speaker": "Nora", "bubble_text": "No, he isn't. He is going to work on his car."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: U ishlamoqchi?",
  "audio": "",
  "uz_mirror_answer": "[U ishlamoqchi] → He is going to work",
  "hybrid_answer": "**He is going to work**.",
  "en_canonical": "He is going to work.",
  "syntax_scaffold": "[U ishlamoqchi] → He is going to work"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "U ishlamoqchi.",
      "options": [
        {
          "label": "He is going to work",
          "value": "1",
          "correct": true
        },
        {
          "label": "He going to work",
          "value": "2",
          "correct": false
        },
        {
          "label": "He is going work",
          "value": "3",
          "correct": false
        },
        {
          "label": "He is go to work",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "He is going to work.",
  "highlight_tokens": [
    "He is going to work"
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
  "grammar_token": "He is going to work",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Enforces the full \"be + going to + base verb\" formula for plans.",
  "mini_rule": "He is going to work"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "He is going to work.",
      "uz": "U ishlamoqchi",
      "is_anchor": true,
      "source_dialogue": "U12_L01_D01",
      "source_line": 5,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: U ishlamoqchi",
  "model_answer": "He is going to work",
  "accepted_answers": [
    "He is going to work",
    "He is going to work.",
    "he is going to work"
  ],
  "hints": [],
  "trap": {
    "trigger": "He going to work",
    "message": "Diqqat! To'g'ri javob: 'He is going to work'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U12_L01_D01",
    "line_index": 5
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: U ishlamoqchi. Inglizcha yozing.",
  "focus_pattern": "He is going to work",
  "accepted_patterns": [
    "He is going to work",
    "he is going to work"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'He is going to work' iborasidan foydalaning."
}
```

#### Target V_U12_L01_tomorrow

tomorrow — ertaga

Dialogue reference: {"dialogue_id": "U12_L01_D01", "line_index": 1, "speaker": "Nora", "bubble_text": "I am reading a great book now, but I am going to study tomorrow."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: ertaga?",
  "audio": "",
  "uz_mirror_answer": "ertaga",
  "hybrid_answer": "**tomorrow**.",
  "en_canonical": "tomorrow.",
  "syntax_scaffold": "ertaga"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Ertaga.",
      "options": [
        {
          "label": "tomorrow",
          "value": "1",
          "correct": true
        },
        {
          "label": "yesterday",
          "value": "2",
          "correct": false
        },
        {
          "label": "every day",
          "value": "3",
          "correct": false
        },
        {
          "label": "next week",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "tomorrow.",
  "highlight_tokens": [
    "tomorrow"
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
  "grammar_token": "tomorrow",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Pure vocabulary recognition to anchor the future tense shift.",
  "mini_rule": "tomorrow"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "tomorrow.",
      "uz": "ertaga",
      "is_anchor": true,
      "source_dialogue": "U12_L01_D01",
      "source_line": 1,
      "speaker": "Nora"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: ertaga",
  "model_answer": "tomorrow",
  "accepted_answers": [
    "tomorrow",
    "tomorrow.",
    "tomorrow"
  ],
  "hints": [],
  "trap": {
    "trigger": "yesterday",
    "message": "Diqqat! To'g'ri javob: 'tomorrow'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U12_L01_D01",
    "line_index": 1
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: ertaga. Inglizcha yozing.",
  "focus_pattern": "tomorrow",
  "accepted_patterns": [
    "tomorrow",
    "tomorrow"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'tomorrow' iborasidan foydalaning."
}
```

#### Target V_U12_L01_next_week

next week — o'tgan hafta

Dialogue reference: {"dialogue_id": "U12_L01_D01", "line_index": 2, "speaker": "Daniel", "bubble_text": "Tomorrow is Saturday. I am going to work next week."}

**presentation**

```json
{
  "phase": "presentation",
  "uz_context": "Ingliz tilida qanday aytamiz: o'tgan hafta?",
  "audio": "",
  "uz_mirror_answer": "keyingi hafta",
  "hybrid_answer": "**next week**.",
  "en_canonical": "next week.",
  "syntax_scaffold": "keyingi hafta"
}
```

**concept_check**

```json
{
  "phase": "practice",
  "type": "concept_check",
  "instruction": "To'g'ri javobni tanlang:",
  "exercise": {
    "type": "mcq",
    "data": {
      "sentence": "Keyingi hafta.",
      "options": [
        {
          "label": "next week",
          "value": "1",
          "correct": true
        },
        {
          "label": "last week",
          "value": "2",
          "correct": false
        },
        {
          "label": "tomorrow",
          "value": "3",
          "correct": false
        },
        {
          "label": "the week next",
          "value": "4",
          "correct": false
        }
      ],
      "success_msg": "To'g'ri!",
      "fail_msg": "Noto'g'ri."
    }
  }
}
```

**discovery**

```json
{
  "phase": "practice",
  "type": "discovery",
  "instruction": "Grammatik qoidaga e'tibor bering:",
  "sentence": "next week.",
  "highlight_tokens": [
    "next week"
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
  "grammar_token": "next week",
  "form_focus": "chunk_pattern",
  "why_prompt": "Bu iborani qachon ishlatamiz?",
  "explanation_uz": "Reinforces the future time marker collocation \"next + time\".",
  "mini_rule": "next week"
}
```

**drill**

```json
{
  "phase": "practice",
  "type": "drill_list",
  "en_examples": [
    {
      "en": "next week.",
      "uz": "o'tgan hafta",
      "is_anchor": true,
      "source_dialogue": "U12_L01_D01",
      "source_line": 2,
      "speaker": "Daniel"
    }
  ]
}
```

**production**

```json
{
  "phase": "production",
  "uz_prompt": "Ingliz tilida ayting: o'tgan hafta",
  "model_answer": "next week",
  "accepted_answers": [
    "next week",
    "next week.",
    "next week"
  ],
  "hints": [],
  "trap": {
    "trigger": "the week next",
    "message": "Diqqat! To'g'ri javob: 'next week'."
  },
  "on_success": {
    "unlock_bubble": true,
    "dialogue_id": "U12_L01_D01",
    "line_index": 2
  }
}
```

**personalization**

```json
{
  "phase": "production",
  "type": "personalization",
  "uz_prompt": "O'zingiz haqingizda gapiring: o'tgan hafta. Inglizcha yozing.",
  "focus_pattern": "next week",
  "accepted_patterns": [
    "next week",
    "next week"
  ],
  "on_success": {
    "unlock_next": true,
    "message": "Ajoyib!"
  },
  "fail_msg": "'next week' iborasidan foydalaning."
}
```

