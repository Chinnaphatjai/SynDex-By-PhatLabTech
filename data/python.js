window.SYNDEX_DATA = window.SYNDEX_DATA || {};

window.SYNDEX_DATA.python = [
  // ===== ระดับเต็ม (1-33) =====
  {
    id: "syntax-indentation",
    command: "Syntax & Indentation",
    category: "พื้นฐานและการแสดงผล",
    goals: ["ย่อหน้า", "ขอบเขตโค้ด", "ไวยากรณ์", "indentation", "ขึ้นบรรทัดใหม่"],
    summary: "Python ใช้เครื่องหมาย : และระยะย่อหน้า (4 ช่องว่าง) เพื่อกำหนดขอบเขตของบล็อกคำสั่งแทนปีกกา",
    skeleton: `if เงื่อนไข:
    # คำสั่งภายในบล็อกต้องย่อหน้าเท่ากัน
    คำสั่งที่1
    คำสั่งที่2
# คำสั่งที่กลับมาชิดซ้ายอยู่นอกบล็อก`,
    pairings: [":", "if / elif / else", "for", "while", "def", "class"],
    traps: [
      "ผสมการใช้ Tab กับ Space ในบล็อกเดียวกันทำให้เกิด TabError",
      "ย่อหน้าไม่เท่ากันในบล็อกเดียวกันทำให้เกิด IndentationError",
      "ลืมเครื่องหมาย : ท้ายบรรทัดหัวบล็อก"
    ],
    teachingNote: "เน้นให้เห็นตั้งแต่คาบแรกว่าใน Python ช่องว่างด้านหน้ามีความหมายทางไวยากรณ์จริง ไม่ใช่แค่จัดความสวยงาม",
    logicExercise: {
      prompt: "จัดวางโครงสร้างบล็อก if ที่มีคำสั่งทำงาน 2 บรรทัดแล้วตามด้วยคำสั่งนอกบล็อก",
      blocks: [
        "วางคำสั่งนอกบล็อกให้กลับมาชิดซ้ายเท่ากับบรรทัด if",
        "เขียนหัวบล็อก if เงื่อนไข: โดยลงท้ายด้วยทวิภาค",
        "ย่อหน้า 4 ช่องว่างให้คำสั่งทั้ง 2 บรรทัดอยู่ในบล็อกเดียวกัน"
      ],
      correctOrder: [
        "เขียนหัวบล็อก if เงื่อนไข: โดยลงท้ายด้วยทวิภาค",
        "ย่อหน้า 4 ช่องว่างให้คำสั่งทั้ง 2 บรรทัดอยู่ในบล็อกเดียวกัน",
        "วางคำสั่งนอกบล็อกให้กลับมาชิดซ้ายเท่ากับบรรทัด if"
      ],
      resultHint: `if condition:\n    step_one()\n    step_two()\nafter_block()`
    }
  },
  {
    id: "print-output",
    command: "print()",
    category: "พื้นฐานและการแสดงผล",
    goals: ["แสดงผล", "พิมพ์ออกจอ", "คั่นข้อความ", "ไม่ขึ้นบรรทัดใหม่", "f-string", "ดูค่าตัวแปร"],
    summary: "แสดงข้อความหรือค่าตัวแปรออกหน้าจอ พร้อมปรับตัวคั่น (sep), ตัวจบ (end) และแทรกค่าด้วย f-string",
    skeleton: `print(ค่าที่1, ค่าที่2, sep="ตัวคั่น", end="\\n")
print(f"ป้ายกำกับ: {ชื่อตัวแปร}")`,
    pairings: ["sep=", "end=", "f\"{}\"", "\\n"],
    traps: [
      "ลืมใส่ตัว f หน้าเครื่องหมายคำพูด ทำให้พิมพ์ {ตัวแปร} ออกมาตรงๆ",
      "ใส่เครื่องหมายคำพูดครอบชื่อตัวแปรโดยไม่ได้ตั้งใจ",
      "เขียน Print() ตัวใหญ่แทน print()"
    ],
    teachingNote: "เปรียบเทียบการแสดงหลายค่าด้วยลูกน้ำ (เว้นวรรคอัตโนมัติ) กับการใช้ sep และ f-string เพื่อคุมรูปแบบผลลัพธ์",
    logicExercise: {
      prompt: "แสดงวัน เดือน ปี คั่นด้วยเครื่องหมาย / โดยไม่ตัดขึ้นบรรทัดใหม่",
      blocks: [
        "กำหนด end=\"\" เพื่อคงเคอร์เซอร์ไว้บรรทัดเดิม",
        "ส่งค่า day, month, year เข้า print()",
        "กำหนด sep=\"/\" เพื่อใช้เครื่องหมายทับคั่น"
      ],
      correctOrder: [
        "ส่งค่า day, month, year เข้า print()",
        "กำหนด sep=\"/\" เพื่อใช้เครื่องหมายทับคั่น",
        "กำหนด end=\"\" เพื่อคงเคอร์เซอร์ไว้บรรทัดเดิม"
      ],
      resultHint: `print(day, month, year, sep="/", end="")`
    }
  },
  {
    id: "user-input",
    command: "input()",
    category: "พื้นฐานและการแสดงผล",
    goals: ["รับค่าจากผู้ใช้", "รับอินพุต", "กรอกข้อมูล", "ถามผู้ใช้", "พิมพ์เข้ามา"],
    summary: "หยุดรอรับข้อมูลจากคีย์บอร์ดและคืนค่ากลับมาเป็นข้อความ (str) เสมอ",
    skeleton: `ข้อความ = input("คำถามที่ต้องการแสดง: ")
ตัวเลข = int(input("กรอกจำนวนเต็ม: "))`,
    pairings: ["int()", "float()", ".strip()", ".split()"],
    traps: [
      "ลืมแปลงค่าจาก str เป็น int() หรือ float() ก่อนนำไปคำนวณ",
      "ลืมกำหนดตัวแปรรับค่าที่ return จาก input()",
      "ตั้งชื่อตัวแปรว่า input ทับฟังก์ชันเดิม"
    ],
    teachingNote: "ย้ำให้ผู้เรียนจำว่า input() ส่ง str กลับมาเสมอ ไม่ว่าผู้ใช้จะพิมพ์ตัวเลขอะไรก็ตาม",
    logicExercise: {
      prompt: "รับชื่อจากผู้ใช้ ตัดช่องว่างส่วนเกิน แล้วแสดงคำทักทาย",
      blocks: [
        "แสดงคำทักทายด้วย print(f\"...\")",
        "รับข้อความด้วย input() เก็บลงตัวแปร",
        "เรียก .strip() เพื่อตัดช่องว่างหัว-ท้าย"
      ],
      correctOrder: [
        "รับข้อความด้วย input() เก็บลงตัวแปร",
        "เรียก .strip() เพื่อตัดช่องว่างหัว-ท้าย",
        "แสดงคำทักทายด้วย print(f\"...\")"
      ],
      resultHint: `name = input("ชื่อ: ").strip()\nprint(f"สวัสดี {name}")`
    }
  },
  {
    id: "variables",
    command: "Variables",
    category: "พื้นฐานและการแสดงผล",
    goals: ["สร้างตัวแปร", "เก็บค่า", "ตั้งชื่อตัวแปร", "กำหนดค่า", "เปลี่ยนค่า"],
    summary: "ตั้งชื่ออ้างอิงเพื่อเก็บข้อมูลไว้ใช้งานและเปลี่ยนแปลงค่าได้ภายหลังโดยไม่ต้องระบุ type",
    skeleton: `ชื่อตัวแปร = ค่าเริ่มต้น
# กำหนดหลายตัวพร้อมกัน
a, b = ค่า1, ค่า2`,
    pairings: ["=", "+=", "type()", "print()"],
    traps: [
      "ตั้งชื่อตัวแปรขึ้นต้นด้วยตัวเลขหรือมีช่องว่าง",
      "ใช้คำสงวนเช่น class, def, for, if เป็นชื่อตัวแปร",
      "สับสนตัวพิมพ์เล็ก-ใหญ่ (score กับ Score เป็นคนละตัวแปร)"
    ],
    teachingNote: "แนะนำแนวทางตั้งชื่อแบบ snake_case และสื่อความหมายแทนชื่อสั้นๆ อย่าง x, y เมื่อเขียนโปรแกรมจริง",
    logicExercise: {
      prompt: "ประกาศตัวแปรเก็บคะแนนเริ่มต้น 0 แล้วบวกเพิ่มภายหลัง",
      blocks: [
        "อัปเดตค่าด้วยการบวกเพิ่มลงในตัวแปรเดิม",
        "ประกาศตัวแปร score = 0",
        "แสดงผลค่าล่าสุดเพื่อตรวจสอบ"
      ],
      correctOrder: [
        "ประกาศตัวแปร score = 0",
        "อัปเดตค่าด้วยการบวกเพิ่มลงในตัวแปรเดิม",
        "แสดงผลค่าล่าสุดเพื่อตรวจสอบ"
      ],
      resultHint: `score = 0\nscore += 10\nprint(score)`
    }
  },
  {
    id: "data-types",
    command: "Data Types (int / float / str / bool / None)",
    category: "พื้นฐานและการแสดงผล",
    goals: ["ชนิดข้อมูล", "จำนวนเต็ม", "ทศนิยม", "ข้อความ", "จริงเท็จ", "ค่าว่าง"],
    summary: "แบ่งประเภทของข้อมูลพื้นฐานเพื่อให้ Python รู้ว่าสามารถนำค่านั้นไปคำนวณหรือทำงานแบบใดได้",
    skeleton: `จำนวนเต็ม = 0         # int
ทศนิยม = 0.0         # float
ข้อความ = "text"      # str
สถานะ = True         # bool
ไม่มีค่า = None       # NoneType`,
    pairings: ["type()", "isinstance()", "is None"],
    traps: [
      "เขียน true/false ตัวเล็กแทน True/False",
      "เขียน \"123\" โดยคิดว่าเป็นตัวเลข (จริงแล้วเป็น str)",
      "สับสนระหว่าง None (ไม่มีค่า) กับ 0 หรือ \"\" (มีค่าแต่เป็นศูนย์/ว่าง)"
    ],
    teachingNote: "ให้ทดลองใช้ type() กับข้อมูลทั้ง 5 ชนิดในคอนโซลเพื่อเห็นชื่อคลาสที่ Python ส่งกลับจริง",
    logicExercise: {
      prompt: "จำลองข้อมูลสินค้า 1 ชิ้นที่มีชื่อ (str), ราคา (float), พร้อมขาย (bool) และส่วนลดที่ยังไม่กำหนด (None)",
      blocks: [
        "กำหนด discount = None",
        "กำหนด name = \"...\" และ price = 0.0",
        "กำหนด available = True"
      ],
      correctOrder: [
        "กำหนด name = \"...\" และ price = 0.0",
        "กำหนด available = True",
        "กำหนด discount = None"
      ],
      resultHint: `name = "สมุด"\nprice = 25.5\navailable = True\ndiscount = None`
    }
  },
  {
    id: "type-casting",
    command: "int() / float() / str()",
    category: "พื้นฐานและการแสดงผล",
    goals: ["แปลงชนิดข้อมูล", "แปลงข้อความเป็นเลข", "แปลงเลขเป็นข้อความ", "แก้ TypeError"],
    summary: "แปลงค่าระหว่างจำนวนเต็ม ทศนิยม และข้อความให้เหมาะกับการคำนวณหรือการแสดงผล",
    skeleton: `n = int(ข้อความจำนวนเต็ม)
x = float(ข้อความทศนิยม)
s = str(ค่าตัวเลข)`,
    pairings: ["input()", "bool()", "type()", "try / except"],
    traps: [
      "แปลง int(\"3.14\") โดยตรงจะเกิด ValueError (ต้องผ่าน float() ก่อน)",
      "แปลงข้อความที่มีอักษรปนเช่น int(\"10a\") จะเกิด ValueError",
      "นำ str ไปบวกกับ int ตรงๆ โดยไม่แปลงชนิดให้ตรงกัน"
    ],
    teachingNote: "ชี้ให้เห็นว่า int(3.9) จะตัดเศษทิ้งเป็น 3 ไม่ใช่การปัดเศษเป็น 4",
    logicExercise: {
      prompt: "รับราคามีทศนิยมเป็นข้อความ แปลงเป็น float แล้วคำนวณยอดคูณจำนวน",
      blocks: [
        "นำราคาที่แปลงแล้วไปคูณจำนวนชิ้น",
        "รับค่าราคาเป็นข้อความด้วย input()",
        "แปลงข้อความราคาด้วย float()"
      ],
      correctOrder: [
        "รับค่าราคาเป็นข้อความด้วย input()",
        "แปลงข้อความราคาด้วย float()",
        "นำราคาที่แปลงแล้วไปคูณจำนวนชิ้น"
      ],
      resultHint: `raw = input("ราคา: ")\nprice = float(raw)\ntotal = price * qty`
    }
  },
  {
    id: "string-basics",
    command: "Strings & Slicing",
    category: "ข้อความและสตริง",
    goals: ["ข้อความ", "ดึงตัวอักษร", "ตัดคำตามตำแหน่ง", "กลับด้านข้อความ", "slicing"],
    summary: "เข้าถึงตัวอักษรรายตำแหน่งหรือตัดช่วงข้อความด้วยรูปแบบ [start:stop:step]",
    skeleton: `first = text[0]
last = text[-1]
part = text[เริ่ม:หยุดไม่รวมตัวนี้]
rev = text[::-1]`,
    pairings: ["len()", "in", "+ (concat)", "for"],
    traps: [
      "พยายามแก้ตัวอักษรตรงๆ เช่น text[0] = \"A\" (str แก้ไขในที่ไม่ได้)",
      "ลืมว่า index หยุดใน slicing ไม่รวมตัวสุดท้าย",
      "อ้าง index เกินความยาวข้อความจะเกิด IndexError"
    ],
    teachingNote: "วาดเลข index ทั้งบวก (0, 1, 2...) และลบ (-1, -2...) บนกระดานคู่กันเพื่อให้ง่ายต่อการเข้าใจ slicing",
    logicExercise: {
      prompt: "ตัดเอาเฉพาะ 3 ตัวอักษรแรกและตัวอักษรสุดท้ายจากรหัสสินค้า",
      blocks: [
        "ดึงตัวอักษรสุดท้ายด้วย code[-1]",
        "กำหนดตัวแปรข้อความ code",
        "ตัด 3 ตัวแรกด้วย code[:3]"
      ],
      correctOrder: [
        "กำหนดตัวแปรข้อความ code",
        "ตัด 3 ตัวแรกด้วย code[:3]",
        "ดึงตัวอักษรสุดท้ายด้วย code[-1]"
      ],
      resultHint: `prefix = code[:3]\nlast_char = code[-1]`
    }
  },
  {
    id: "string-methods",
    command: "String Methods (strip / lower / upper / replace / split / join / find)",
    category: "ข้อความและสตริง",
    goals: ["ตัดช่องว่าง", "ตัวพิมพ์เล็กใหญ่", "แทนที่คำ", "แยกคำ", "รวมข้อความ", "ค้นหาคำในข้อความ"],
    summary: "ชุดเมธอดสำหรับทำความสะอาด แปลง แยก รวม และค้นหาคำย่อยภายในข้อความ",
    skeleton: `s = text.strip().lower()
s = s.replace("เดิม", "ใหม่")
parts = s.split(",")
merged = " - ".join(parts)
pos = s.find("คำที่หา")  # ไม่พบคืน -1`,
    pairings: ["input()", "if / elif / else", "list"],
    traps: [
      "เรียก text.strip() เฉยๆ โดยไม่เก็บค่ากลับ (str เป็น immutable)",
      "เขียน parts.join(\",\") แทน \",\".join(parts)",
      "ใช้ if text.find(x): โดยไม่เช็ค != -1 (ตำแหน่ง 0 จะกลายเป็นเท็จ และ -1 กลายเป็นจริง)"
    ],
    teachingNote: "ย้ำความต่างระหว่าง split() (เรียกจากข้อความที่ถูกตัด) กับ join() (เรียกจากตัวคั่น)",
    logicExercise: {
      prompt: "รับรายการแท็กคั่นด้วยลูกน้ำ ล้างช่องว่าง แปลงเป็นตัวพิมพ์เล็ก แล้วรวมกลับด้วย \" | \"",
      blocks: [
        "รวมกลับด้วย \" | \".join(tags)",
        "ล้างช่องว่างและแปลงตัวเล็กด้วย .strip().lower()",
        "แยกคำด้วย .split(\",\")"
      ],
      correctOrder: [
        "ล้างช่องว่างและแปลงตัวเล็กด้วย .strip().lower()",
        "แยกคำด้วย .split(\",\")",
        "รวมกลับด้วย \" | \".join(tags)"
      ],
      resultHint: `cleaned = raw.strip().lower()\ntags = [t.strip() for t in cleaned.split(",")]\nout = " | ".join(tags)`
    }
  },
  {
    id: "operators",
    command: "Operators (+ - * / // % ** == != > < >= <= and or not in is)",
    category: "ตัวดำเนินการ",
    goals: ["บวกลบคูณหาร", "หารเอาเศษ", "ยกกำลัง", "เปรียบเทียบ", "เชื่อมเงื่อนไข", "เช็คสมาชิก", "เช็ค None"],
    summary: "ตัวดำเนินการทางคณิตศาสตร์ การเปรียบเทียบ ตรรกศาสตร์ และการตรวจสอบสมาชิก/ตัวตน",
    skeleton: `q, r = a // b, a % b
pw = a ** b
ok = (a >= 0) and (b != 0) and (not flag)
found = item in items
empty = val is None`,
    pairings: ["if / elif / else", "while", "list", "str"],
    traps: [
      "ใช้ ^ ยกกำลังแทน **",
      "ใช้ &&, ||, ! แทน and, or, not",
      "ใช้ = กำหนดค่าแทน == เปรียบเทียบในเงื่อนไข"
    ],
    teachingNote: "สาธิตลำดับความสำคัญคร่าวๆ: วงเล็บ -> ** -> * / // % -> + - -> เปรียบเทียบ -> not -> and -> or",
    logicExercise: {
      prompt: "เช็คว่าตัวเลขเป็นเลขคู่และอยู่ในช่วง 10 ถึง 100",
      blocks: [
        "เชื่อมเงื่อนไขทั้งสองด้วย and",
        "เช็คเลขคู่ด้วย n % 2 == 0",
        "เช็คช่วงด้วย 10 <= n <= 100"
      ],
      correctOrder: [
        "เช็คเลขคู่ด้วย n % 2 == 0",
        "เช็คช่วงด้วย 10 <= n <= 100",
        "เชื่อมเงื่อนไขทั้งสองด้วย and"
      ],
      resultHint: `valid = (n % 2 == 0) and (10 <= n <= 100)`
    }
  },
  {
    id: "if-elif-else",
    command: "if / elif / else",
    category: "เงื่อนไข",
    goals: ["เช็คเงื่อนไข", "ตัดสินใจ", "ถ้า...ให้ทำ...", "หลายเงื่อนไข", "ตัดเกรด", "แยกทาง"],
    summary: "เลือกทำงานตามเงื่อนไขที่ไล่เช็คจากบนลงล่างจนเจอข้อแรกที่เป็น True",
    skeleton: `if เงื่อนไขที่1:
    # กรณีที่ 1
elif เงื่อนไขที่2:
    # กรณีที่ 2
else:
    # กรณีที่เหลือทั้งหมด`,
    pairings: ["==", "!=", ">=", "<=", "and", "or", "in"],
    traps: [
      "ลืมใส่ : ท้ายบรรทัด if / elif / else",
      "เขียน else if แทน elif",
      "เรียงช่วงตัวเลขผิดลำดับทำให้เข้าเงื่อนไขกว้างก่อนเสมอ"
    ],
    teachingNote: "ให้ทดลองสลับลำดับ elif score >= 50 ก่อน >= 80 เพื่อให้นักเรียนเห็นบั๊กจริงจากกรณีคะแนน 90",
    logicExercise: {
      prompt: "ตัดระดับคะแนนเป็น ดีมาก (>=80), ผ่าน (>=50), ต้องปรับปรุง (<50)",
      blocks: [
        "ปิดท้ายด้วย else: สำหรับต้องปรับปรุง",
        "เช็คช่วงสูงสุดก่อนด้วย if score >= 80:",
        "เช็คช่วงกลางด้วย elif score >= 50:"
      ],
      correctOrder: [
        "เช็คช่วงสูงสุดก่อนด้วย if score >= 80:",
        "เช็คช่วงกลางด้วย elif score >= 50:",
        "ปิดท้ายด้วย else: สำหรับต้องปรับปรุง"
      ],
      resultHint: `if score >= 80:\n    grade = "ดีมาก"\nelif score >= 50:\n    grade = "ผ่าน"\nelse:\n    grade = "ต้องปรับปรุง"`
    }
  },
  {
    id: "ternary-operator",
    command: "Ternary if-else",
    category: "เงื่อนไข",
    goals: ["if บรรทัดเดียว", "เลือกค่าแบบย่อ", "เงื่อนไขสั้น", "ternary"],
    summary: "เลือกค่าระหว่าง 2 ทางเลือกให้จบได้ในบรรทัดเดียวด้วยรูปแบบ ค่าจริง if เงื่อนไข else ค่าเท็จ",
    skeleton: `ผลลัพธ์ = ค่าเมื่อจริง if เงื่อนไข else ค่าเมื่อเท็จ`,
    pairings: ["=", "return", "print()", "list comprehension"],
    traps: [
      "ลืมใส่ else ทำให้เกิด SyntaxError",
      "ใช้เครื่องหมาย ? : แบบภาษาอื่น",
      "ซ้อนหลายชั้นจนอ่านยากกว่า if/else ปกติ"
    ],
    teachingNote: "ใช้เฉพาะการเลือกค่าระหว่าง 2 อย่างที่สั้นและชัด ถ้ามีหลายคำสั่งให้ใช้ if/else ปกติ",
    logicExercise: {
      prompt: "กำหนดป้าย \"ผ่าน\" เมื่อ score >= 50 มิฉะนั้นเป็น \"ไม่ผ่าน\" ในบรรทัดเดียว",
      blocks: [
        "ต่อท้ายด้วย else \"ไม่ผ่าน\"",
        "วางค่าเมื่อจริง \"ผ่าน\" ไว้หน้าสุด",
        "แทรก if score >= 50 ตรงกลาง"
      ],
      correctOrder: [
        "วางค่าเมื่อจริง \"ผ่าน\" ไว้หน้าสุด",
        "แทรก if score >= 50 ตรงกลาง",
        "ต่อท้ายด้วย else \"ไม่ผ่าน\""
      ],
      resultHint: `status = "ผ่าน" if score >= 50 else "ไม่ผ่าน"`
    }
  },
  {
    id: "match-case",
    command: "match / case",
    category: "เงื่อนไข",
    goals: ["เลือกเมนู", "เทียบค่าตรงๆ", "switch", "หลายตัวเลือก", "จับคู่รูปแบบ"],
    summary: "เปรียบเทียบค่าตัวแปรกับหลายกรณีคล้าย switch (รองรับ Python 3.10 ขึ้นไป) พร้อม case _ สำหรับกรณีอื่น",
    skeleton: `match ตัวแปร:
    case ค่าที่1:
        # กรณีที่ 1
    case ค่าที่2 | ค่าที่3:
        # กรณีที่ 2 หรือ 3
    case _:
        # กรณีไม่ตรงเลย`,
    pairings: ["|", "case _:", "if (guard)"],
    traps: [
      "รันบน Python รุ่นเก่ากว่า 3.10 จะเกิด SyntaxError",
      "ใส่ break ท้าย case โดยไม่จำเป็น",
      "ลืม case _: สำหรับรองรับอินพุตนอกเหนือรายการ"
    ],
    teachingNote: "อธิบายข้อดีเทียบกับ elif ยาวๆ เมื่อทุกกรณีเทียบค่าตัวแปรตัวเดียวกันและรองรับการรวมเคสด้วย |",
    logicExercise: {
      prompt: "เลือกการทำงานจากรหัสเมนู \"1\", \"2\" และรองรับกรณีเลือกผิด",
      blocks: [
        "ปิดท้ายด้วย case _: สำหรับไม่พบเมนู",
        "เขียน match choice:",
        "กำหนด case \"1\": และ case \"2\":"
      ],
      correctOrder: [
        "เขียน match choice:",
        "กำหนด case \"1\": และ case \"2\":",
        "ปิดท้ายด้วย case _: สำหรับไม่พบเมนู"
      ],
      resultHint: `match choice:\n    case "1":\n        action_one()\n    case "2":\n        action_two()\n    case _:\n        invalid()`
    }
  },
  {
    id: "while-loop",
    command: "while",
    category: "การทำซ้ำ",
    goals: ["วนซ้ำ", "ทำซ้ำจนกว่า", "ไม่รู้จำนวนรอบ", "วนไปเรื่อยๆ", "เช็คเงื่อนไขก่อนทำ"],
    summary: "ทำคำสั่งซ้ำตราบใดที่เงื่อนไขยังเป็น True เหมาะกับงานที่ไม่รู้จำนวนรอบล่วงหน้า",
    skeleton: `while เงื่อนไข:
    # คำสั่งที่ทำซ้ำ
    # ต้องอัปเดตตัวแปรในเงื่อนไขเพื่อให้หยุดได้`,
    pairings: ["input()", "if / elif / else", "break", "continue"],
    traps: [
      "ลืมอัปเดตค่าตัวแปรในเงื่อนไขทำให้เกิด Infinite Loop",
      "ไม่กำหนดค่าเริ่มต้นก่อนเข้าลูป while",
      "ลืม : ท้ายบรรทัด while"
    ],
    teachingNote: "ให้ผู้เรียนระบุเงื่อนไขหยุดของลูปก่อนลงมือเขียนบรรทัดโค้ดทุกครั้ง",
    logicExercise: {
      prompt: "ถามคำสั่งจากผู้ใช้ซ้ำจนกว่าจะพิมพ์คำว่า \"exit\"",
      blocks: [
        "รับคำสั่งใหม่ด้วย input() ในลูป",
        "ตั้งค่าเริ่มต้น cmd = \"\"",
        "เขียน while cmd != \"exit\":"
      ],
      correctOrder: [
        "ตั้งค่าเริ่มต้น cmd = \"\"",
        "เขียน while cmd != \"exit\":",
        "รับคำสั่งใหม่ด้วย input() ในลูป"
      ],
      resultHint: `cmd = ""\nwhile cmd != "exit":\n    cmd = input("> ")`
    }
  },
  {
    id: "for-loop",
    command: "for",
    category: "การทำซ้ำ",
    goals: ["วนซ้ำ", "ไล่ทุกตัว", "loop", "ทำซ้ำตามรายการ", "วนลิสต์"],
    summary: "วนไล่ทีละสมาชิกในข้อมูลที่วนซ้ำได้ เช่น list, str, tuple, dict หรือ range()",
    skeleton: `for ชื่อตัวแปร in ข้อมูลที่วนซ้ำได้:
    # ใช้งาน ชื่อตัวแปร`,
    pairings: ["range()", "enumerate()", "zip()", "break / continue"],
    traps: [
      "แก้ไขขนาด list เดียวกันระหว่างที่กำลังวนลูปอยู่",
      "ลืมใส่ : ท้ายบรรทัด for หรือไม่ย่อหน้าโค้ดด้านใน",
      "ใช้ for วนบนตัวเลขตรงๆ โดยไม่ครอบด้วย range()"
    ],
    teachingNote: "เปรียบเทียบการวนสมาชิกโดยตรง (for x in items) กับการวนด้วย index เพื่อให้เลือกใช้ได้ถูกสถานการณ์",
    logicExercise: {
      prompt: "วนรวมผลคะแนนทั้งหมดใน list scores โดยไม่ใช้ sum()",
      blocks: [
        "บวก score เข้ากับ total ทุกรอบ",
        "ตั้งค่าเริ่มต้น total = 0",
        "เขียนลูป for score in scores:"
      ],
      correctOrder: [
        "ตั้งค่าเริ่มต้น total = 0",
        "เขียนลูป for score in scores:",
        "บวก score เข้ากับ total ทุกรอบ"
      ],
      resultHint: `total = 0\nfor score in scores:\n    total += score`
    }
  },
  {
    id: "range-func",
    command: "range()",
    category: "การทำซ้ำ",
    goals: ["นับเลข", "สร้างช่วงตัวเลข", "วนกี่รอบ", "เพิ่มทีละสอง", "นับถอยหลัง"],
    summary: "สร้างลำดับตัวเลขสำหรับใช้กับ for โดยกำหนด start, stop (ไม่รวมตัวท้าย) และ step ได้",
    skeleton: `range(จำนวนรอบ)                 # 0 .. n-1
range(เริ่ม, หยุดไม่รวมตัวนี้)
range(เริ่ม, หยุดไม่รวมตัวนี้, ก้าว)`,
    pairings: ["for", "list()", "len()"],
    traps: [
      "เข้าใจผิดว่า range(1, 5) ได้ถึงเลข 5 (หยุดที่ 4)",
      "กำหนด step เป็น 0 จะเกิด ValueError",
      "นับถอยหลังแต่ลืมใส่ step เป็นค่าติดลบ เช่น range(5, 0, -1)"
    ],
    teachingNote: "ย้ำสูตรจำง่าย: ค่า stop เป็นจุดหยุดก่อนถึงตัวนั้นเสมอ และนับถอยหลังต้องใช้ step ลบ",
    logicExercise: {
      prompt: "วนพิมพ์เลขคู่ตั้งแต่ 2 ถึง 10 ด้วย range()",
      blocks: [
        "สั่ง print(i) ในลูป",
        "ตั้งค่า range(2, 11, 2)",
        "ผูกกับลูป for i in ..."
      ],
      correctOrder: [
        "ตั้งค่า range(2, 11, 2)",
        "ผูกกับลูป for i in ...",
        "สั่ง print(i) ในลูป"
      ],
      resultHint: `for i in range(2, 11, 2):\n    print(i)`
    }
  },
  {
    id: "loop-control",
    command: "break / continue / pass",
    category: "การทำซ้ำ",
    goals: ["หยุดลูป", "ข้ามรอบ", "ออกจากลูป", "เว้นว่างโค้ด", "ควบคุมลูป"],
    summary: "break ออกจากลูปทันที, continue ข้ามไปรอบถัดไป และ pass ใช้เว้นโครงสร้างว่างไว้ก่อน",
    skeleton: `for x in items:
    if เงื่อนไขข้าม:
        continue
    if เงื่อนไขหยุด:
        break
    if ยังไม่ใส่คำสั่ง:
        pass`,
    pairings: ["for", "while", "if / elif / else"],
    traps: [
      "ใช้ continue ก่อนบรรทัดเพิ่มตัวนับใน while ทำให้ลูปค้าง",
      "สับสนระหว่าง break (หยุดทั้งหมด) กับ continue (ข้ามรอบนี้)",
      "คิดว่า pass ข้ามรอบลูป (จริงแล้ว pass ไม่ทำอะไรเลย)"
    ],
    teachingNote: "เปรียบเทียบด้วยสถานการณ์เดินตรวจเช็ค: continue คือข้ามคนนี้, break คือหยุดตรวจทั้งแถว",
    logicExercise: {
      prompt: "วนตรวจตัวเลขโดยข้ามค่าติดลบ และหยุดทันทีเมื่อเจอค่า 0",
      blocks: [
        "ถ้า x == 0 ให้ break",
        "เริ่มลูป for x in nums:",
        "ถ้า x < 0 ให้ continue"
      ],
      correctOrder: [
        "เริ่มลูป for x in nums:",
        "ถ้า x < 0 ให้ continue",
        "ถ้า x == 0 ให้ break"
      ],
      resultHint: `for x in nums:\n    if x < 0:\n        continue\n    if x == 0:\n        break`
    }
  },
  {
    id: "list-ds",
    command: "List [] (append / insert / remove / pop / sort / slicing)",
    category: "โครงสร้างข้อมูล",
    goals: ["เก็บข้อมูลหลายคน", "เก็บหลายค่า", "รายการ", "เพิ่มข้อมูล", "ลบข้อมูล", "เรียงลำดับ", "ตัดช่วง"],
    summary: "โครงสร้างข้อมูลมีลำดับที่แก้ไขได้ ใช้เก็บหลายค่ารวมกันและอ้างอิงด้วย index เริ่มที่ 0",
    skeleton: `items = [ค่า0, ค่า1, ค่า2]
items.append(ค่าใหม่)
items.insert(ตำแหน่ง, ค่า)
items.remove(ค่าที่ต้องการ)
last = items.pop()
items.sort()
part = items[เริ่ม:หยุด]`,
    pairings: ["len()", "for", "in", "enumerate()"],
    traps: [
      "เขียน items = items.sort() ทำให้ items กลายเป็น None",
      "เข้าถึง index เกินขนาด list เกิด IndexError",
      "remove() ค่าที่ไม่มีใน list จะเกิด ValueError"
    ],
    teachingNote: "เน้นความต่างระหว่าง sort() (แก้ตัวเดิมคืน None) กับ sorted() (คืน list ใหม่)",
    logicExercise: {
      prompt: "เพิ่มค่าใหม่ต่อท้ายรายการ เรียงลำดับ แล้วตัดเอา 3 ค่าแรก",
      blocks: [
        "ตัดเอา 3 ค่าแรกด้วย slicing [:3]",
        "เพิ่มค่าด้วย .append()",
        "เรียงลำดับด้วย .sort()"
      ],
      correctOrder: [
        "เพิ่มค่าด้วย .append()",
        "เรียงลำดับด้วย .sort()",
        "ตัดเอา 3 ค่าแรกด้วย slicing [:3]"
      ],
      resultHint: `items.append(val)\nitems.sort()\ntop3 = items[:3]`
    }
  },
  {
    id: "list-comprehension",
    command: "List Comprehension",
    category: "โครงสร้างข้อมูล",
    goals: ["สร้างลิสต์แบบย่อ", "กรองลิสต์", "แปลงทุกค่าในลิสต์", "for บรรทัดเดียว"],
    summary: "สร้าง list ใหม่จากการวนลูปและกรองเงื่อนไขให้สั้นกระชับจบในบรรทัดเดียว",
    skeleton: `new_list = [นิพจน์(x) for x in รายการ]
filtered = [นิพจน์(x) for x in รายการ if เงื่อนไข(x)]`,
    pairings: ["for", "if", "range()", "in"],
    traps: [
      "วาง if กรองไว้หน้า for (if กรองต้องอยู่หลัง for)",
      "ลืมวงเล็บ [] ครอบรอบนิพจน์",
      "เขียนซ้อนหลายชั้นจนอ่านเข้าใจยากกว่าลูปปกติ"
    ],
    teachingNote: "เขียนลูป for แบบปกติเทียบข้างกันเสมอ แล้วค่อยแปลงเข้ามาเป็น list comprehension",
    logicExercise: {
      prompt: "เลือกเฉพาะเลขบวกจาก nums แล้วนำมายกกำลังสอง",
      blocks: [
        "ต่อท้ายเงื่อนไข if x > 0",
        "วางนิพจน์ x ** 2 ด้านหน้า",
        "วางลูป for x in nums ตรงกลาง"
      ],
      correctOrder: [
        "วางนิพจน์ x ** 2 ด้านหน้า",
        "วางลูป for x in nums ตรงกลาง",
        "ต่อท้ายเงื่อนไข if x > 0"
      ],
      resultHint: `result = [x ** 2 for x in nums if x > 0]`
    }
  },
  {
    id: "tuple-ds",
    command: "Tuple () (unpacking)",
    category: "โครงสร้างข้อมูล",
    goals: ["ข้อมูลห้ามแก้", "คู่ค่า", "พิกัด", "แยกค่าหลายตัวแปร", "unpacking"],
    summary: "ชุดข้อมูลมีลำดับที่แก้ไขค่าไม่ได้ (immutable) เหมาะกับค่าคงที่และแกะค่าพร้อมกันหลายคน",
    skeleton: `point = (x_val, y_val)
x, y = point   # unpacking`,
    pairings: ["return", "zip()", "enumerate()"],
    traps: [
      "สร้าง tuple 1 ค่าโดยลืมลูกน้ำ เช่น (5) จะได้ int ต้องใช้ (5,)",
      "พยายามแก้ไขค่าใน tuple จะเกิด TypeError",
      "จำนวนตัวแปรฝั่งซ้ายไม่ตรงกับจำนวนสมาชิกตอน unpacking"
    ],
    teachingNote: "เชื่อมโยงว่า unpacking เป็นหลักการเดียวกับการคืนหลายค่าจากฟังก์ชันใน Python",
    logicExercise: {
      prompt: "เก็บคู่พิกัด (x, y) ใน tuple แล้วแกะออกมาเป็นตัวแปรแยกกัน",
      blocks: [
        "แกะค่าด้วย x, y = pos",
        "นำตัวแปร x และ y ไปใช้งาน",
        "สร้าง tuple pos = (x_val, y_val)"
      ],
      correctOrder: [
        "สร้าง tuple pos = (x_val, y_val)",
        "แกะค่าด้วย x, y = pos",
        "นำตัวแปร x และ y ไปใช้งาน"
      ],
      resultHint: `pos = (10, 20)\nx, y = pos`
    }
  },
  {
    id: "set-ds",
    command: "Set {} (add / remove / union / intersection / difference)",
    category: "โครงสร้างข้อมูล",
    goals: ["ตัดข้อมูลซ้ำ", "หาตัวซ้ำ", "รวมกลุ่ม", "หาค่าต่าง", "unique"],
    summary: "ชุดข้อมูลไม่เรียงลำดับและไม่เก็บค่าซ้ำ รองรับการรวม ตัด และหาส่วนต่างของเซต",
    skeleton: `s = {1, 2, 3}
s.add(4)
s.remove(2)
u = a | b   # union
i = a & b   # intersection
d = a - b   # difference`,
    pairings: ["set()", "in", "| & -", ".discard()"],
    traps: [
      "สร้าง set ว่างด้วย {} (จะได้ dict ว่าง ต้องใช้ set())",
      "อ้างตำแหน่งด้วย index เช่น s[0] จะเกิด TypeError",
      "remove() ค่าที่ไม่มีจะเกิด KeyError (ใช้ discard() ถ้าไม่ต้องการให้พัง)"
    ],
    teachingNote: "ใช้โจทย์เปรียบเทียบสมาชิก 2 กลุ่มเพื่อให้นักเรียนเห็นภาพแผนภาพเวนน์ผ่าน |, & และ -",
    logicExercise: {
      prompt: "หาสมาชิกที่ซ้ำกันอยู่ในทั้งกลุ่ม A และกลุ่ม B",
      blocks: [
        "ใช้ตัวดำเนินการ & เพื่อหา intersection",
        "แปลงข้อมูลทั้งสองกลุ่มเป็น set",
        "นำผลลัพธ์ไปใช้งานต่อ"
      ],
      correctOrder: [
        "แปลงข้อมูลทั้งสองกลุ่มเป็น set",
        "ใช้ตัวดำเนินการ & เพื่อหา intersection",
        "นำผลลัพธ์ไปใช้งานต่อ"
      ],
      resultHint: `common = set(group_a) & set(group_b)`
    }
  },
  {
    id: "dict-ds",
    command: "Dictionary {k: v} (get / keys / values / items / del)",
    category: "โครงสร้างข้อมูล",
    goals: ["เก็บข้อมูลแบบ key-value", "พจนานุกรม", "จับคู่ชื่อกับค่า", "ค้นหาจากชื่อ", "นับความถี่"],
    summary: "เก็บข้อมูลเป็นคู่ key: value เพื่อค้นหา แก้ไข หรือลบค่าได้รวดเร็วจากชื่อ key",
    skeleton: `data = {"key": value}
v = data.get("key", ค่าเริ่มต้น)
keys = data.keys()
vals = data.values()
for k, v in data.items():
    pass
del data["key"]`,
    pairings: [".get()", ".items()", "in", "del"],
    traps: [
      "เข้าถึง data[\"ไม่มี\"] เกิด KeyError (ใช้ .get() เมื่อไม่แน่ใจว่ามี key)",
      "ลืม .items() ตอนวนลูปแล้วต้องการทั้ง key และ value",
      "ใช้ list เป็น key (ต้องใช้ชนิด immutable เช่น str/int/tuple)"
    ],
    teachingNote: "เน้นการใช้ counts[k] = counts.get(k, 0) + 1 เป็นแพตเทิร์นนับความถี่ที่เจอบ่อยมาก",
    logicExercise: {
      prompt: "อ่านค่าจาก dict อย่างปลอดภัยแล้ววนแสดงคู่ key กับ value",
      blocks: [
        "วน for k, v in data.items():",
        "สร้าง dict ตั้งต้นด้วย {}",
        "อ่านค่าด้วย data.get(key, default)"
      ],
      correctOrder: [
        "สร้าง dict ตั้งต้นด้วย {}",
        "อ่านค่าด้วย data.get(key, default)",
        "วน for k, v in data.items():"
      ],
      resultHint: `val = data.get("k", 0)\nfor k, v in data.items():\n    print(k, v)`
    }
  },
  {
    id: "def-function",
    command: "def & return (default parameter / *args / **kwargs)",
    category: "ฟังก์ชัน",
    goals: ["สร้างฟังก์ชัน", "แบ่งโค้ด", "ใช้ซ้ำ", "ส่งค่ากลับ", "รับพารามิเตอร์ไม่จำกัด"],
    summary: "ห่อชุดคำสั่งไว้เรียกซ้ำ พร้อมค่าเริ่มต้นพารามิเตอร์, *args (tuple), **kwargs (dict) และ return",
    skeleton: `def ชื่อฟังก์ชัน(พารามิเตอร์, opt=ค่าเริ่มต้น, *args, **kwargs):
    # คำสั่งภายในฟังก์ชัน
    return ผลลัพธ์`,
    pairings: ["return", "tuple", "dict", "type hint"],
    traps: [
      "ใช้ print() แทน return ทำให้จุดเรียกได้ค่า None",
      "วางพารามิเตอร์มีค่าเริ่มต้นไว้หน้าพารามิเตอร์บังคับ",
      "วาง **kwargs ไว้หน้า *args"
    ],
    teachingNote: "แยกให้ชัดว่า *args รวบค่าตามตำแหน่งเป็น tuple ส่วน **kwargs รวบค่าตามชื่อเป็น dict",
    logicExercise: {
      prompt: "สร้างฟังก์ชันคำนวณราคารวมภาษีที่มีอัตราภาษีเริ่มต้น 7% และคืนค่าสุทธิ",
      blocks: [
        "ส่งค่ากลับด้วย return",
        "ประกาศ def calc(price, rate=0.07):",
        "คำนวณ price * (1 + rate)"
      ],
      correctOrder: [
        "ประกาศ def calc(price, rate=0.07):",
        "คำนวณ price * (1 + rate)",
        "ส่งค่ากลับด้วย return"
      ],
      resultHint: `def calc(price, rate=0.07):\n    return price * (1 + rate)`
    }
  },
  {
    id: "lambda-func",
    command: "lambda",
    category: "ฟังก์ชัน",
    goals: ["ฟังก์ชันสั้น", "ฟังก์ชันไม่มีชื่อ", "เรียงตามเงื่อนไข", "key ของ sorted"],
    summary: "สร้างฟังก์ชันบรรทัดเดียวแบบไม่มีชื่อ นิยมส่งเป็นเงื่อนไข key ให้ sorted(), min() หรือ max()",
    skeleton: `fn = lambda x: นิพจน์ที่คืนค่า
sorted(รายการ, key=lambda x: เงื่อนไข)`,
    pairings: ["sorted()", "min()", "max()", "map()", "filter()"],
    traps: [
      "พยายามใส่ return หรือหลายบรรทัดลงใน lambda",
      "ลืมเครื่องหมาย : คั่นพารามิเตอร์กับนิพจน์",
      "ใช้ lambda กับ logic ที่ซับซ้อนเกินไป (ควรใช้ def)"
    ],
    teachingNote: "อธิบายว่า lambda เหมาะกับฟังก์ชันสั้นๆ ที่ใช้ครั้งเดียวตรงจุดเรียก ไม่ได้เร็วกว่า def",
    logicExercise: {
      prompt: "เรียงรายการ tuple (ชื่อ, คะแนน) ตามคะแนนจากน้อยไปมาก",
      blocks: [
        "ระบุ key=lambda item: item[1]",
        "เรียก sorted()",
        "ส่งรายการข้อมูลเข้าไป"
      ],
      correctOrder: [
        "เรียก sorted()",
        "ส่งรายการข้อมูลเข้าไป",
        "ระบุ key=lambda item: item[1]"
      ],
      resultHint: `ranked = sorted(items, key=lambda item: item[1])`
    }
  },
  {
    id: "try-except",
    command: "try / except / finally",
    category: "จัดการข้อผิดพลาด",
    goals: ["กันโปรแกรมพัง", "ดัก error", "จัดการข้อผิดพลาด", "ผู้ใช้กรอกผิด", "หารด้วยศูนย์"],
    summary: "ดักจับข้อผิดพลาดขณะรันโค้ดเพื่อรับมืออย่างปลอดภัยและทำงานเก็บกวาดใน finally เสมอ",
    skeleton: `try:
    # โค้ดที่อาจเกิดข้อผิดพลาด
except ValueError:
    # รับมือกรณีแปลงค่าผิด
except ZeroDivisionError:
    # รับมือกรณีหารด้วย 0
finally:
    # ทำงานเสมอ`,
    pairings: ["int()", "input()", "open()", "raise"],
    traps: [
      "ใช้ except: เปล่าๆ โดยไม่ระบุชนิด error ทำให้ซ่อนบั๊กสำคัญ",
      "ครอบ try ไว้ใหญ่เกินไปจนหาจุดผิดพลาดยาก",
      "ลืม : ท้ายบรรทัด try / except / finally"
    ],
    teachingNote: "แนะนำให้ดักเฉพาะ Exception ที่คาดได้จริง เช่น ValueError หรือ ZeroDivisionError",
    logicExercise: {
      prompt: "รับตัวเลขมาเป็นตัวหารพร้อมป้องกันทั้งการกรอกผิดชนิดและการหารด้วยศูนย์",
      blocks: [
        "เพิ่ม except ValueError: และ except ZeroDivisionError:",
        "ใส่โค้ดรับค่าและหารในบล็อก try:",
        "ใส่ขั้นตอนปิดท้ายใน finally: หากจำเป็น"
      ],
      correctOrder: [
        "ใส่โค้ดรับค่าและหารในบล็อก try:",
        "เพิ่ม except ValueError: และ except ZeroDivisionError:",
        "ใส่ขั้นตอนปิดท้ายใน finally: หากจำเป็น"
      ],
      resultHint: `try:\n    n = int(input("n: "))\n    res = 100 / n\nexcept ValueError:\n    pass\nexcept ZeroDivisionError:\n    pass`
    }
  },
  {
    id: "file-handling",
    command: "with open() (r / w / a, encoding=\"utf-8\")",
    category: "จัดการไฟล์",
    goals: ["อ่านไฟล์", "เขียนไฟล์", "บันทึกไฟล์", "ต่อท้ายไฟล์", "ภาษาไทยเพี้ยน"],
    summary: "เปิดไฟล์เพื่ออ่าน เขียนทับ หรือต่อท้าย โดยปิดไฟล์ให้อัตโนมัติเมื่อออกจากบล็อก with",
    skeleton: `with open("ชื่อไฟล์.txt", "r", encoding="utf-8") as f:
    text = f.read()

# "w" เขียนทับ, "a" ต่อท้าย
with open("ชื่อไฟล์.txt", "a", encoding="utf-8") as f:
    f.write("บรรทัดใหม่\\n")`,
    pairings: ["encoding=\"utf-8\"", ".read()", ".readlines()", ".write()"],
    traps: [
      "ลืม encoding=\"utf-8\" ทำให้ภาษาไทยเพี้ยนบนบางระบบปฏิบัติการ",
      "ใช้โหมด \"w\" โดยไม่ตั้งใจจนข้อมูลเก่าถูกลบทับหมด",
      "ไม่ดัก FileNotFoundError เมื่อเปิดไฟล์โหมด \"r\""
    ],
    teachingNote: "อธิบายว่า with open() ช่วยคืนทรัพยากรและปิดไฟล์ให้แม้เกิด error กลางบล็อก",
    logicExercise: {
      prompt: "เปิดไฟล์ข้อความภาษาไทยแบบอ่านอย่างปลอดภัยด้วย with open()",
      blocks: [
        "เรียก f.read() ภายใต้บล็อกย่อหน้า",
        "กำหนดโหมด \"r\" และ encoding=\"utf-8\"",
        "เปิดไฟล์ด้วย with open(..., ...) as f:"
      ],
      correctOrder: [
        "กำหนดโหมด \"r\" และ encoding=\"utf-8\"",
        "เปิดไฟล์ด้วย with open(..., ...) as f:",
        "เรียก f.read() ภายใต้บล็อกย่อหน้า"
      ],
      resultHint: `with open("note.txt", "r", encoding="utf-8") as f:\n    data = f.read()`
    }
  },
  {
    id: "class-oop",
    command: "class / __init__ / self",
    category: "OOP เบื้องต้น",
    goals: ["สร้างคลาส", "เขียน OOP", "พิมพ์เขียววัตถุ", "เก็บข้อมูลคู่ฟังก์ชัน", "method"],
    summary: "สร้างคลาสเพื่อรวมข้อมูล (attribute) และความสามารถ (method) ไว้ในออบเจกต์เดียวกัน",
    skeleton: `class ชื่อคลาส:
    def __init__(self, ค่า1):
        self.ค่า1 = ค่า1

    def ชื่อเมธอด(self):
        return self.ค่า1`,
    pairings: ["self", "__init__", "__str__", "."],
    traps: [
      "ลืมใส่ self เป็นพารามิเตอร์ตัวแรกของ method และ __init__",
      "พิมพ์ _init_ ขีดเดียวแทน __init__ สองขีด",
      "ลืมใช้ self. นำหน้าเมื่ออ่านหรือแก้ attribute ของออบเจกต์"
    ],
    teachingNote: "เปรียบเทียบ class เป็นพิมพ์ขนม และ object เป็นขนมที่สร้างจากพิมพ์นั้น โดย self หมายถึงชิ้นปัจจุบัน",
    logicExercise: {
      prompt: "สร้างคลาส Student ที่รับชื่อตอนสร้างและมีเมธอดทักทาย",
      blocks: [
        "สร้าง method greet(self) ที่ใช้ self.name",
        "ประกาศ class Student:",
        "เขียน def __init__(self, name): เพื่อเก็บ self.name"
      ],
      correctOrder: [
        "ประกาศ class Student:",
        "เขียน def __init__(self, name): เพื่อเก็บ self.name",
        "สร้าง method greet(self) ที่ใช้ self.name"
      ],
      resultHint: `class Student:\n    def __init__(self, name):\n        self.name = name\n    def greet(self):\n        return f"สวัสดี {self.name}"`
    }
  },
  {
    id: "pd-read",
    command: "pd.read_csv() / read_excel()",
    category: "Pandas จัดการตารางข้อมูล",
    goals: ["อ่านไฟล์ csv", "อ่านไฟล์ excel", "โหลดตาราง", "นำเข้าข้อมูล"],
    summary: "โหลดไฟล์ตาราง CSV หรือ Excel เข้ามาเป็น DataFrame ของ Pandas เพื่อจัดการและวิเคราะห์",
    skeleton: `import pandas as pd

df = pd.read_csv("ไฟล์.csv", encoding="utf-8")
df_x = pd.read_excel("ไฟล์.xlsx", sheet_name="Sheet1")`,
    pairings: ["import pandas as pd", "encoding=", "sheet_name=", "head()"],
    traps: [
      "ลืม import pandas as pd",
      "ระบุ path ไฟล์ไม่ถูกต้องเกิด FileNotFoundError",
      "ไฟล์ CSV ภาษาไทยอ่านเพี้ยน (ลอง utf-8-sig หรือ cp874)"
    ],
    teachingNote: "เทียบ DataFrame กับตาราง Excel ที่มีชื่อคอลัมน์และเลขแถว (index) เพื่อความคุ้นเคย",
    logicExercise: {
      prompt: "โหลดไฟล์ students.csv แล้วแสดง 5 แถวแรกเพื่อตรวจสอบ",
      blocks: [
        "เรียก df.head() เพื่อตรวจข้อมูล",
        "import pandas as pd",
        "อ่านไฟล์ด้วย pd.read_csv() เก็บใส่ df"
      ],
      correctOrder: [
        "import pandas as pd",
        "อ่านไฟล์ด้วย pd.read_csv() เก็บใส่ df",
        "เรียก df.head() เพื่อตรวจข้อมูล"
      ],
      resultHint: `import pandas as pd\ndf = pd.read_csv("students.csv", encoding="utf-8")\nprint(df.head())`
    }
  },
  {
    id: "pd-inspect",
    command: "head() / info() / shape",
    category: "Pandas จัดการตารางข้อมูล",
    goals: ["สำรวจข้อมูล", "ดูตัวอย่างตาราง", "ดูจำนวนแถวคอลัมน์", "เช็คชนิดข้อมูลคอลัมน์"],
    summary: "ตรวจหน้าตาข้อมูลตัวอย่าง ชนิดข้อมูล ค่าไม่ว่าง และขนาด (แถว, คอลัมน์) ของ DataFrame",
    skeleton: `df.head(5)
df.info()
rows, cols = df.shape`,
    pairings: ["df.tail()", "df.columns", "df.dtypes", "df.describe()"],
    traps: [
      "ใส่วงเล็บหลัง df.shape (shape เป็น attribute ไม่ใช่ method)",
      "เขียน print(df.info()) ทำให้มีบรรทัด None เกินท้ายผลลัพธ์",
      "ข้ามการสำรวจข้อมูลก่อนเริ่มคำนวณ"
    ],
    teachingNote: "ฝึกให้นักเรียนตรวจ shape, head() และ info() เป็นขั้นตอนแรกหลังโหลดข้อมูลเสมอ",
    logicExercise: {
      prompt: "ตรวจสอบขนาด ตัวอย่างแถวแรก และโครงสร้างชนิดข้อมูลของ DataFrame",
      blocks: [
        "เรียก df.info() ตรวจชนิดข้อมูลและค่าว่าง",
        "ดู df.shape เพื่อรู้จำนวนแถวและคอลัมน์",
        "เรียก df.head() ดูแถวตัวอย่าง"
      ],
      correctOrder: [
        "ดู df.shape เพื่อรู้จำนวนแถวและคอลัมน์",
        "เรียก df.head() ดูแถวตัวอย่าง",
        "เรียก df.info() ตรวจชนิดข้อมูลและค่าว่าง"
      ],
      resultHint: `print(df.shape)\nprint(df.head())\ndf.info()`
    }
  },
  {
    id: "pd-select-filter",
    command: "loc[] / iloc[] / Filtering",
    category: "Pandas จัดการตารางข้อมูล",
    goals: ["เลือกแถว", "เลือกคอลัมน์", "กรองข้อมูล", "ค้นหาในตาราง", "loc iloc"],
    summary: "เลือกข้อมูลตามชื่อ label (loc), ตามเลขตำแหน่ง (iloc) และกรองแถวด้วยเงื่อนไขบูลีน",
    skeleton: `s1 = df.loc[label_แถว, "คอลัมน์"]
s2 = df.iloc[0:5, 0:2]
sub = df[(df["score"] >= 50) & (df["room"] == "A")]`,
    pairings: ["&", "|", "~", ".isin()"],
    traps: [
      "สับสน loc (รวมตัวท้าย/อ้างชื่อ) กับ iloc (ไม่รวมตัวท้าย/อ้างเลขตำแหน่ง)",
      "ใช้ and/or แทน &/| ในการกรอง Pandas",
      "ลืมวงเล็บ () ครอบแต่ละเงื่อนไขเมื่อเชื่อมด้วย & หรือ |"
    ],
    teachingNote: "ทริคจำสั้น: loc = label, iloc = integer position",
    logicExercise: {
      prompt: "กรองแถวที่ score >= 80 และ room == \"A\"",
      blocks: [
        "เชื่อมด้วย &",
        "ครอบวงเล็บ (df[\"score\"] >= 80) และ (df[\"room\"] == \"A\")",
        "นำนิพจน์ใส่ใน df[...]"
      ],
      correctOrder: [
        "ครอบวงเล็บ (df[\"score\"] >= 80) และ (df[\"room\"] == \"A\")",
        "เชื่อมด้วย &",
        "นำนิพจน์ใส่ใน df[...]"
      ],
      resultHint: `top = df[(df["score"] >= 80) & (df["room"] == "A")]`
    }
  },
  {
    id: "pd-clean",
    command: "isnull() / dropna() / fillna()",
    category: "Pandas จัดการตารางข้อมูล",
    goals: ["จัดการค่าว่าง", "ลบค่าว่าง", "เติมค่าว่าง", "เช็ค NaN", "ทำความสะอาดข้อมูล"],
    summary: "ตรวจนับค่าว่างในแต่ละคอลัมน์ และจัดการด้วยการลบทิ้งหรือเติมค่าทดแทน",
    skeleton: `missing = df.isnull().sum()
df_drop = df.dropna(subset=["คอลัมน์"])
df["col"] = df["col"].fillna(ค่าทดแทน)`,
    pairings: ["mean()", "median()", "subset=", "inplace=True"],
    traps: [
      "เรียก dropna() หรือ fillna() โดยไม่เก็บค่ากลับและไม่ใส่ inplace=True",
      "ลบแถวทั้งหมดทิ้งโดยไม่ตรวจสัดส่วนข้อมูลที่หายไปก่อน",
      "เติมค่า 0 โดยไม่พิจารณาความหมายของข้อมูล"
    ],
    teachingNote: "แนะนำให้กำหนดลงตัวแปรใหม่แทนการใช้ inplace=True เพื่อเก็บข้อมูลต้นฉบับไว้ตรวจสอบ",
    logicExercise: {
      prompt: "ตรวจนับค่าว่างแล้วเติมค่าเฉลี่ยลงในคอลัมน์ score ที่ว่างอยู่",
      blocks: [
        "เก็บผลลัพธ์กลับเข้าคอลัมน์ df[\"score\"]",
        "ตรวจจำนวนค่าว่างด้วย df.isnull().sum()",
        "เติมค่าว่างด้วย .fillna(df[\"score\"].mean())"
      ],
      correctOrder: [
        "ตรวจจำนวนค่าว่างด้วย df.isnull().sum()",
        "เติมค่าว่างด้วย .fillna(df[\"score\"].mean())",
        "เก็บผลลัพธ์กลับเข้าคอลัมน์ df[\"score\"]"
      ],
      resultHint: `print(df.isnull().sum())\ndf["score"] = df["score"].fillna(df["score"].mean())`
    }
  },
  {
    id: "pd-group-sort",
    command: "groupby() / sort_values() / value_counts()",
    category: "Pandas จัดการตารางข้อมูล",
    goals: ["จัดกลุ่มข้อมูล", "สรุปตามหมวด", "เรียงลำดับตาราง", "นับความถี่"],
    summary: "จัดกลุ่มคำนวณค่าสรุป, เรียงแถวตามคอลัมน์ที่เลือก และนับความถี่ของค่าแต่ละหมวด",
    skeleton: `grp = df.groupby("กลุ่ม")["ค่า"].agg(["count", "mean"])
srt = df.sort_values(by="คอลัมน์", ascending=False)
freq = df["หมวด"].value_counts()`,
    pairings: [".agg()", "ascending=False", "reset_index()"],
    traps: [
      "ลืม ascending=False เมื่อต้องการเรียงจากมากไปน้อย",
      "เรียก sort_values() แล้วไม่เก็บผลลัพธ์กลับ",
      "ลืม reset_index() เมื่อต้องการแปลงผล groupby กลับเป็นตารางแบน"
    ],
    teachingNote: "value_counts() เหมาะที่สุดกับการดูภาพรวมคอลัมน์หมวดหมู่ ส่วน groupby() ใช้สรุปข้ามคอลัมน์",
    logicExercise: {
      prompt: "จัดกลุ่มตามห้องแล้วหาจำนวนคนและคะแนนเฉลี่ยของแต่ละห้อง",
      blocks: [
        "เรียก .agg([\"count\", \"mean\"])",
        "เลือกคอลัมน์ [\"score\"]",
        "จัดกลุ่มด้วย df.groupby(\"room\")"
      ],
      correctOrder: [
        "จัดกลุ่มด้วย df.groupby(\"room\")",
        "เลือกคอลัมน์ [\"score\"]",
        "เรียก .agg([\"count\", \"mean\"])"
      ],
      resultHint: `summary = df.groupby("room")["score"].agg(["count", "mean"])`
    }
  },
  {
    id: "stats-basic",
    command: "mean / median / mode / stdev (statistics module)",
    category: "สถิติและการวิเคราะห์ข้อมูล",
    goals: ["หาค่าเฉลี่ย", "มัธยฐาน", "ฐานนิยม", "ส่วนเบี่ยงเบนมาตรฐาน", "สถิติพื้นฐาน"],
    summary: "ใช้โมดูล statistics ที่ติดมากับ Python คำนวณค่ากลางและการกระจายของชุดตัวเลข",
    skeleton: `import statistics as stats

avg = stats.mean(data)
med = stats.median(data)
mod = stats.mode(data)
sd = stats.stdev(data)   # sample (n-1)`,
    pairings: ["pstdev()", "variance()", "pvariance()", "list"],
    traps: [
      "เรียก stdev() กับข้อมูลที่มีแค่ 1 ค่า จะเกิด StatisticsError",
      "สับสน stdev() (กลุ่มตัวอย่าง n-1) กับ pstdev() (ประชากร n)",
      "ส่ง list ว่างให้ mean() หรือ median()"
    ],
    teachingNote: "เปรียบเทียบความหมายของ sample SD กับ population SD ให้ตรงกับสูตรที่เรียนในห้อง",
    logicExercise: {
      prompt: "หาค่าเฉลี่ยและส่วนเบี่ยงเบนมาตรฐานของกลุ่มตัวอย่างคะแนน",
      blocks: [
        "เรียก stats.stdev(scores)",
        "import statistics as stats",
        "เรียก stats.mean(scores)"
      ],
      correctOrder: [
        "import statistics as stats",
        "เรียก stats.mean(scores)",
        "เรียก stats.stdev(scores)"
      ],
      resultHint: `import statistics as stats\navg = stats.mean(scores)\nsd = stats.stdev(scores)`
    }
  },
  {
    id: "stats-pandas",
    command: "df.describe() / corr() / quantile()",
    category: "สถิติและการวิเคราะห์ข้อมูล",
    goals: ["สรุปค่าสถิติ", "หาความสัมพันธ์", "correlation", "ควอไทล์", "percentile"],
    summary: "สรุปค่าสถิติทั้งตารางด้วย describe(), วัดสหสัมพันธ์ด้วย corr() และหาตำแหน่งควอไทล์ด้วย quantile()",
    skeleton: `df.describe()
corr_mat = df.corr(numeric_only=True)
q3 = df["score"].quantile(0.75)`,
    pairings: ["numeric_only=True", "df.mean()", "df.std()", "df.cov()"],
    traps: [
      "ใส่ค่า quantile เป็น 75 แทน 0.75 (ต้องอยู่ระหว่าง 0 ถึง 1)",
      "ลืม numeric_only=True ใน corr() เมื่อมีคอลัมน์ข้อความปน",
      "ตีความค่า correlation สูงว่าเป็นความสัมพันธ์เชิงสาเหตุ"
    ],
    teachingNote: "describe() คืนค่าหลัก 8 ตัวรวมถึง Q1 (25%), Median (50%) และ Q3 (75%) ในคำสั่งเดียว",
    logicExercise: {
      prompt: "สรุปภาพรวมสถิติ ตรวจความสัมพันธ์ระหว่างคอลัมน์ และหา Q3 ของ score",
      blocks: [
        "หาค่าควอไทล์ที่ 3 ด้วย df[\"score\"].quantile(0.75)",
        "เรียก df.describe() เพื่อดูภาพรวม",
        "คำนวณเมทริกซ์ด้วย df.corr(numeric_only=True)"
      ],
      correctOrder: [
        "เรียก df.describe() เพื่อดูภาพรวม",
        "คำนวณเมทริกซ์ด้วย df.corr(numeric_only=True)",
        "หาค่าควอไทล์ที่ 3 ด้วย df[\"score\"].quantile(0.75)"
      ],
      resultHint: `print(df.describe())\nprint(df.corr(numeric_only=True))\nq3 = df["score"].quantile(0.75)`
    }
  },

  // ===== ระดับสรุป (34-58, logicExercise: null) =====
  {
    id: "comments",
    command: "# Comments",
    category: "พื้นฐานและการแสดงผล",
    goals: ["คอมเมนต์", "หมายเหตุ", "ปิดโค้ดชั่วคราว", "อธิบายโค้ด"],
    summary: "ข้อความอธิบายที่ตัวแปลภาษาข้ามไปไม่รัน ใช้บอกเหตุผลของโค้ดหรือปิดบรรทัดชั่วคราว",
    skeleton: `# คอมเมนต์หนึ่งบรรทัด
"""ข้อความหลายบรรทัดหรือ docstring"""`,
    pairings: ["def", "class"],
    traps: [
      "เขียนอธิบายว่าโค้ดทำอะไรซ้ำๆ แทนที่จะอธิบายว่าทำไมต้องทำแบบนั้น",
      "ลืมลบคอมเมนต์เก่าที่ไม่ตรงกับโค้ดที่แก้แล้ว"
    ],
    teachingNote: "ฝึกให้นักเรียนเขียนคอมเมนต์สั้นๆ เฉพาะจุดที่ซับซ้อนหรือเป็นเงื่อนไขธุรกิจ",
    logicExercise: null
  },
  {
    id: "string-formatting",
    command: "f-string / .format()",
    category: "ข้อความและสตริง",
    goals: ["จัดรูปแบบข้อความ", "ทศนิยม 2 ตำแหน่ง", "แทรกตัวแปร", "format"],
    summary: "แทรกค่าตัวแปรและจัดรูปแบบตัวเลข เช่น ทศนิยม 2 ตำแหน่งหรือคั่นหลักพันลงในข้อความ",
    skeleton: `msg1 = f"ยอดรวม: {amount:,.2f} บาท"
msg2 = "ชื่อ: {}".format(name)`,
    pairings: ["print()", ":.2f", ":,"],
    traps: [
      "ลืมตัว f นำหน้าสตริง",
      "จำนวน {} ไม่ตรงกับจำนวนค่าที่ส่งเข้า .format()"
    ],
    teachingNote: "แนะนำ f-string เป็นรูปแบบหลักสำหรับ Python 3 สมัยใหม่เพราะอ่านง่ายที่สุด",
    logicExercise: null
  },
  {
    id: "none-type",
    command: "None",
    category: "พื้นฐานและการแสดงผล",
    goals: ["ค่าว่าง", "ไม่มีข้อมูล", "null", "ยังไม่ได้กำหนดค่า"],
    summary: "ค่าพิเศษที่แทนการไม่มีค่าอยู่จริง ใช้ตั้งต้นตัวแปรหรือเป็นค่าคืนเริ่มต้นของฟังก์ชัน",
    skeleton: `result = None
if result is None:
    pass`,
    pairings: ["is None", "is not None", "return"],
    traps: [
      "ใช้ == None แทน is None",
      "เขียน null หรือ nil แทน None"
    ],
    teachingNote: "เน้นว่าฟังก์ชันที่ไม่มีคำสั่ง return จะคืน None กลับมาโดยอัตโนมัติ",
    logicExercise: null
  },
  {
    id: "iterators",
    command: "iter() / next()",
    category: "การทำซ้ำ",
    goals: ["ดึงค่าทีละตัว", "iterator", "ถัดไป", "StopIteration"],
    summary: "สร้างตัววนจากข้อมูลที่วนซ้ำได้และดึงค่าออกมาทีละหนึ่งรายการด้วย next()",
    skeleton: `it = iter(items)
val = next(it, None)`,
    pairings: ["for", "StopIteration", "generator"],
    traps: [
      "เรียก next(it) เกินจำนวนข้อมูลโดยไม่ใส่ค่า default จะเกิด StopIteration",
      "พยายามวนซ้ำบน iterator เดิมรอบที่สองหลังจากดึงจนหมดแล้ว"
    ],
    teachingNote: "อธิบายสั้นๆ ว่าลูป for ทำงานอยู่เบื้องหลังด้วย iter() และ next() นั่นเอง",
    logicExercise: null
  },
  {
    id: "modules-import",
    command: "import / from ... import",
    category: "โมดูลและไลบรารี",
    goals: ["นำเข้าโมดูล", "แยกไฟล์โค้ด", "ใช้ไลบรารี", "alias"],
    summary: "ดึงฟังก์ชัน คลาส หรือค่าคงที่จากไฟล์อื่นหรือไลบรารีมาตรฐานเข้ามาใช้งาน",
    skeleton: `import ชื่อโมดูล as ชื่อย่อ
from ชื่อโมดูล import ชื่อฟังก์ชัน`,
    pairings: ["as", "if __name__ == \"__main__\":"],
    traps: [
      "ตั้งชื่อไฟล์งานตัวเองซ้ำกับชื่อโมดูลมาตรฐาน เช่น random.py",
      "ใช้ from module import * จนชื่อตัวแปรชนกัน"
    ],
    teachingNote: "ชี้ข้อดีของการระบุชื่อที่นำเข้าชัดเจนเพื่อป้องกันชื่อซ้ำและอ่านที่มาได้ง่าย",
    logicExercise: null
  },
  {
    id: "datetime-mod",
    command: "datetime",
    category: "โมดูลและไลบรารี",
    goals: ["วันที่เวลา", "เวลาปัจจุบัน", "คำนวณวัน", "แปลงวันที่"],
    summary: "จัดการวันที่ เวลา การจัดรูปแบบ และคำนวณระยะเวลาระหว่างวันด้วย timedelta",
    skeleton: `from datetime import datetime, timedelta

now = datetime.now()
fmt = now.strftime("%Y-%m-%d %H:%M")
next_week = now + timedelta(days=7)`,
    pairings: ["strftime()", "strptime()", "timedelta"],
    traps: [
      "สลับตัวพิมพ์เล็ก-ใหญ่ใน format code เช่น %m (เดือน) กับ %M (นาที)",
      "ลืม import จากโมดูล datetime ซ้อนชั้น (from datetime import datetime)"
    ],
    teachingNote: "ให้สังเกตตัวพิมพ์ %Y-%m-%d และ %H:%M:%S ที่ใช้บ่อยที่สุดในการบันทึก log",
    logicExercise: null
  },
  {
    id: "math-mod",
    command: "math (sqrt / ceil / floor / pi)",
    category: "โมดูลและไลบรารี",
    goals: ["คณิตศาสตร์", "รากที่สอง", "ปัดขึ้น", "ปัดลง", "ค่าพาย"],
    summary: "ฟังก์ชันคณิตศาสตร์มาตรฐาน เช่น รากที่สอง ปัดขึ้น ปัดลง ตรีโกณมิติ และค่าคงที่ pi",
    skeleton: `import math

r = math.sqrt(x)
up = math.ceil(x)
down = math.floor(x)
p = math.pi`,
    pairings: ["import math", "round()", "abs()"],
    traps: [
      "เรียก math.sqrt() กับเลขติดลบจะเกิด ValueError",
      "สับสน ceil/floor กับ round"
    ],
    teachingNote: "เปรียบเทียบ round(2.2)=2, ceil(2.2)=3 และ floor(2.9)=2",
    logicExercise: null
  },
  {
    id: "random-mod",
    command: "random (randint / choice / shuffle)",
    category: "โมดูลและไลบรารี",
    goals: ["สุ่มเลข", "สุ่มเลือก", "สลับลำดับ", "ทอยเต๋า"],
    summary: "สุ่มตัวเลขจำนวนเต็ม สุ่มหยิบสมาชิกจากรายการ หรือสลับลำดับข้อมูลใน list",
    skeleton: `import random

n = random.randint(ต่ำสุด, สูงสุด)
item = random.choice(items)
random.shuffle(items)`,
    pairings: ["import random", "list", "seed()"],
    traps: [
      "เขียน items = random.shuffle(items) ทำให้ items กลายเป็น None",
      "ลืมว่า randint(1, 6) รวมทั้ง 1 และ 6 ต่างจาก range()"
    ],
    teachingNote: "เน้นข้อต่างของ randint (รวมปลาย) กับ range (ไม่รวมปลาย)",
    logicExercise: null
  },
  {
    id: "json-mod",
    command: "json (loads / dumps)",
    category: "โมดูลและไลบรารี",
    goals: ["อ่าน json", "แปลงเป็น json", "แลกเปลี่ยนข้อมูล", "api"],
    summary: "แปลงข้อความ JSON เป็น dict/list ของ Python (loads) และแปลงกลับเป็นข้อความ JSON (dumps)",
    skeleton: `import json

data = json.loads(json_str)
text = json.dumps(data, ensure_ascii=False, indent=2)`,
    pairings: ["with open()", "dict", "list"],
    traps: [
      "ลืม ensure_ascii=False ทำให้ภาษาไทยถูกแปลงเป็นรหัส \\u0e...",
      "สับสน loads/dumps (ทำงานกับ str) กับ load/dump (ทำงานกับ file object)"
    ],
    teachingNote: "จำง่าย: ลงท้ายด้วย s = string",
    logicExercise: null
  },
  {
    id: "regex-mod",
    command: "re (RegEx: search / findall / sub)",
    category: "โมดูลและไลบรารี",
    goals: ["ค้นหารูปแบบข้อความ", "ตรวจอีเมล", "ดึงตัวเลขจากข้อความ", "regex"],
    summary: "จับคู่ ค้นหา และแทนที่ข้อความตามรูปแบบแพตเทิร์น (Regular Expression)",
    skeleton: `import re

m = re.search(r"pattern", text)
all_hits = re.findall(r"pattern", text)
cleaned = re.sub(r"pattern", "แทนที่", text)`,
    pairings: ["r\"...\" (raw string)", "if m:"],
    traps: [
      "ลืมใส่ r หน้าแพตเทิร์นทำให้ backslash ถูกตีความผิด",
      "เรียก m.group() โดยไม่เช็คว่า m is not None"
    ],
    teachingNote: "แนะนำให้ลองใช้แพตเทิร์นง่ายๆ เช่น \\d+ ดึงตัวเลขก่อนขยับไปรูปแบบซับซ้อน",
    logicExercise: null
  },
  {
    id: "requests-mod",
    command: "requests (get / post / .json())",
    category: "โมดูลและไลบรารี",
    goals: ["เรียก api", "ดึงข้อมูลเว็บ", "ส่งข้อมูล http", "get post"],
    summary: "ส่งคำขอ HTTP แบบ GET หรือ POST ไปยังเซิร์ฟเวอร์และอ่านคำตอบ JSON (ต้องติดตั้งเพิ่ม)",
    skeleton: `import requests

res = requests.get("URL", timeout=10)
res.raise_for_status()
data = res.json()`,
    pairings: ["timeout=", "res.status_code", "try / except"],
    traps: [
      "ไม่กำหนด timeout= ทำให้โปรแกรมค้างรอได้ไม่จำกัด",
      "ไม่ตรวจ status_code ก่อนเรียก .json()"
    ],
    teachingNote: "ย้ำให้ครอบ try/except และกำหนด timeout ทุกครั้งที่ติดต่อเครือข่าย",
    logicExercise: null
  },
  {
    id: "pip-venv",
    command: "pip / venv",
    category: "เครื่องมือพัฒนา",
    goals: ["ติดตั้งแพ็กเกจ", "แยกสภาพแวดล้อม", "จำลองโปรเจกต์", "requirements"],
    summary: "venv แยกชุดไลบรารีของแต่ละโปรเจกต์ออกจากกัน และ pip ใช้ติดตั้งหรือบันทึกแพ็กเกจ",
    skeleton: `python -m venv .venv
pip install ชื่อแพ็กเกจ
pip freeze > requirements.txt`,
    pairings: ["requirements.txt", "pip install -r"],
    traps: [
      "ติดตั้งแพ็กเกจลง Python หลักของเครื่องโดยลืมเปิดใช้งาน venv",
      "นำโฟลเดอร์ .venv เข้าสู่ระบบควบคุมเวอร์ชัน"
    ],
    teachingNote: "แนะนำสร้าง venv แยกทุกโปรเจกต์เพื่อป้องกันเวอร์ชันไลบรารีชนกัน",
    logicExercise: null
  },
  {
    id: "oop-advanced",
    command: "Inheritance / Polymorphism / Encapsulation",
    category: "OOP ขั้นสูง",
    goals: ["สืบทอดคลาส", "OOP ขั้นสูง", "super", "ซ่อนข้อมูล", "override"],
    summary: "หลักการออกแบบคลาส: สืบทอด (Inheritance), ปรับพฤติกรรมชื่อเดียวกัน (Polymorphism) และห่อหุ้มข้อมูล (Encapsulation)",
    skeleton: `class Child(Parent):
    def __init__(self, x, y):
        super().__init__(x)
        self._y = y`,
    pairings: ["super()", "class", "@property"],
    traps: [
      "ลืมเรียก super().__init__() ในคลาสลูกทำให้ attribute ของคลาสแม่ไม่ถูกสร้าง",
      "สืบทอดหลายชั้นเกินความจำเป็นทั้งที่การประกอบออบเจกต์ (composition) อ่านง่ายกว่า"
    ],
    teachingNote: "เชื่อมโยงว่าขีดล่างเดียว _attr เป็นข้อตกลงบอกว่าไม่ควรเข้าถึงจากภายนอกโดยตรง",
    logicExercise: null
  },
  {
    id: "file-delete",
    command: "os.remove()",
    category: "จัดการไฟล์",
    goals: ["ลบไฟล์", "เช็คไฟล์มีอยู่ไหม", "จัดการโฟลเดอร์"],
    summary: "ลบไฟล์ที่ระบุออกจากระบบไฟล์ ควรตรวจสอบการมีอยู่ก่อนด้วย os.path.exists()",
    skeleton: `import os

if os.path.exists("ไฟล์.txt"):
    os.remove("ไฟล์.txt")`,
    pairings: ["os.path.exists()", "os.rmdir()"],
    traps: [
      "ลบไฟล์ที่ไม่มีอยู่จะเกิด FileNotFoundError",
      "ไฟล์ที่ลบด้วย os.remove() จะไม่ไปอยู่ในถังขยะ"
    ],
    teachingNote: "ย้ำให้ตรวจสอบ path ให้รอบคอบทุกครั้งก่อนรันคำสั่งลบไฟล์",
    logicExercise: null
  },
  {
    id: "pd-combine-save",
    command: "pd.merge() / concat() / to_csv()",
    category: "Pandas จัดการตารางข้อมูล",
    goals: ["รวมตาราง", "ต่อแถว", "บันทึกไฟล์ csv", "export ตาราง"],
    summary: "merge() เชื่อมตารางตามคีย์, concat() ต่อแถว/คอลัมน์ และ to_csv() บันทึกเป็นไฟล์ CSV",
    skeleton: `m = pd.merge(df1, df2, on="id", how="inner")
c = pd.concat([df1, df2], ignore_index=True)
m.to_csv("out.csv", index=False, encoding="utf-8-sig")`,
    pairings: ["on=", "how=", "index=False"],
    traps: [
      "ลืม index=False ใน to_csv() ทำให้ติดคอลัมน์ Unnamed: 0",
      "ชนิดข้อมูลของคีย์ที่ merge ไม่ตรงกัน"
    ],
    teachingNote: "แยกภาพ concat = นำตารางมาต่อ, merge = จับคู่แถวตามคีย์",
    logicExercise: null
  },
  {
    id: "numpy-basic",
    command: "NumPy (array / mean / std / sum / percentile / linspace)",
    category: "โมดูลและไลบรารี",
    goals: ["คำนวณอาเรย์", "เวกเตอร์", "เปอร์เซ็นไทล์", "ช่วงตัวเลขเท่ากัน"],
    summary: "อาเรย์ตัวเลขสำหรับคำนวณทั้งชุดอย่างรวดเร็ว (vectorized) และสร้างช่วงเลขที่แบ่งเท่ากัน",
    skeleton: `import numpy as np

a = np.array([1, 2, 3])
m, s, t = np.mean(a), np.std(a, ddof=1), np.sum(a)
p90 = np.percentile(a, 90)
g = np.linspace(0, 1, 5)`,
    pairings: ["ddof=1", "shape", "dtype"],
    traps: [
      "ลืมว่า np.std() ค่าเริ่มต้นเป็น ddof=0 (population) ต่างจาก Pandas",
      "สับสน np.linspace(จำนวนจุด) กับ np.arange(ระยะก้าว)"
    ],
    teachingNote: "ชี้ความต่างของสเกล np.percentile (0-100) กับ Pandas quantile (0-1)",
    logicExercise: null
  },
  {
    id: "scipy-stats",
    command: "SciPy Stats (ttest_ind / pearsonr / p-value)",
    category: "สถิติและการวิเคราะห์ข้อมูล",
    goals: ["ทดสอบสมมติฐาน", "t-test", "p-value", "เปรียบเทียบสองกลุ่ม"],
    summary: "ทดสอบความต่างค่าเฉลี่ย 2 กลุ่มและสหสัมพันธ์ พร้อมคืนค่า p-value (มักใช้เกณฑ์ p < 0.05)",
    skeleton: `from scipy import stats

t_stat, p_val = stats.ttest_ind(group_a, group_b)
r_stat, p_corr = stats.pearsonr(x, y)`,
    pairings: ["p_val < 0.05", "dropna()"],
    traps: [
      "มีค่า NaN ปนอยู่ในชุดข้อมูลทำให้ผลลัพธ์กลายเป็น nan",
      "ตีความ p-value เป็นขนาดความแตกต่างระหว่างกลุ่ม"
    ],
    teachingNote: "สรุป p-value สั้นๆ ว่าบอกความน่าจะบังเอิญภายใต้สมมติฐานหลัก (H0)",
    logicExercise: null
  },
  {
    id: "matplotlib-basic",
    command: "Matplotlib (plot / scatter / bar / hist / pie / show)",
    category: "วาดกราฟ",
    goals: ["วาดกราฟ", "กราฟเส้น", "กราฟแท่ง", "ฮิสโตแกรม", "แสดงภาพข้อมูล"],
    summary: "สร้างกราฟพื้นฐานหลายรูปแบบและแสดงผลออกหน้าจอหรือบันทึกรูปด้วย Matplotlib",
    skeleton: `import matplotlib.pyplot as plt

plt.plot(x, y)       # หรือ scatter / bar / hist / pie
plt.title("ชื่อกราฟ")
plt.xlabel("แกน X")
plt.ylabel("แกน Y")
plt.show()`,
    pairings: ["plt.legend()", "plt.savefig()", "plt.figure()"],
    traps: [
      "ลืมเรียก plt.show() ในสคริปต์ทำให้ไม่แสดงหน้าต่างกราฟ",
      "เรียก plt.savefig() หลัง plt.show() ทำให้ได้ภาพว่าง"
    ],
    teachingNote: "แนะนำให้ใส่ title และชื่อแกนทุกครั้งเพื่อสื่อความหมายกราฟได้ครบถ้วน",
    logicExercise: null
  },
  {
    id: "turtle-basic",
    command: "Turtle (forward / right / penup / color / done)",
    category: "วาดรูปและกราฟิก",
    goals: ["วาดรูป", "กราฟิกเต่า", "เคลื่อนที่วาดเส้น", "พื้นฐานลูปกับภาพ"],
    summary: "วาดรูปทรงเรขาคณิตบนหน้าต่างด้วยการสั่งเต่าเดินหน้า เลี้ยว ยกปากกา และเปลี่ยนสี",
    skeleton: `import turtle

t = turtle.Turtle()
t.color("blue")
t.forward(100)
t.right(90)
t.penup()
turtle.done()`,
    pairings: ["for", "pendown()", "goto()", "begin_fill()"],
    traps: [
      "ลืม turtle.done() ทำให้หน้าต่างปิดทันทีเมื่อรันจบ",
      "ตั้งชื่อไฟล์งานว่า turtle.py ทำให้ import ผิดไฟล์"
    ],
    teachingNote: "เหมาะมากสำหรับฝึกมองภาพการวนลูป for และมุมเรขาคณิต (360 / จำนวนด้าน)",
    logicExercise: null
  },
  {
    id: "tkinter-basic",
    command: "Tkinter (Tk / Label / Button / Entry / pack / mainloop)",
    category: "สร้างหน้าต่าง GUI",
    goals: ["สร้างหน้าต่าง", "GUI", "ปุ่มกด", "ช่องกรอกข้อความ", "โปรแกรมเดสก์ท็อป"],
    summary: "สร้างโปรแกรมหน้าต่างกราฟิกด้วยไลบรารีมาตรฐานที่มีมาพร้อมกับ Python",
    skeleton: `import tkinter as tk

root = tk.Tk()
tk.Label(root, text="ข้อความ").pack()
entry = tk.Entry(root)
entry.pack()
tk.Button(root, text="กด", command=ฟังก์ชัน).pack()
root.mainloop()`,
    pairings: ["grid()", "pack()", "command="],
    traps: [
      "เขียน command=fn() (ใส่วงเล็บทำให้ฟังก์ชันรันทันทีตั้งแต่เปิดหน้าต่าง)",
      "ลืมเรียก root.mainloop() ทำให้หน้าต่างไม่แสดงค้างไว้"
    ],
    teachingNote: "เปรียบเทียบการวางเลย์เอาต์ด้วย pack() และ grid() โดยไม่ควรใช้ปนกันใน container เดียว",
    logicExercise: null
  },
  {
    id: "builtin-funcs",
    command: "Built-in Functions (len / sum / min / max / abs / round / sorted / enumerate / zip / all / any)",
    category: "อ้างอิงรวม",
    goals: ["ฟังก์ชันสำเร็จรูป", "นับจำนวน", "หาผลรวม", "ต่ำสุดสูงสุด", "ปัดเศษ", "เรียงลำดับ", "จับคู่ลิสต์"],
    summary: "รวมฟังก์ชันพื้นฐานที่เรียกใช้ได้ทันทีโดยไม่ต้อง import เพื่อจัดการและสรุปข้อมูล",
    skeleton: `len(x); sum(nums); min(nums); max(nums)
abs(n); round(n, 2); sorted(x, reverse=True)
enumerate(x, start=1); zip(a, b)
all(conds); any(conds)`,
    pairings: ["list", "for", "key=lambda"],
    traps: [
      "min()/max() บนข้อมูลว่างเกิด ValueError",
      "zip() หยุดตามรายการที่สั้นที่สุด"
    ],
    teachingNote: "ใช้เป็นการ์ดทบทวนเร็วว่าโจทย์พื้นฐานเหล่านี้ไม่จำเป็นต้องเขียนลูปเองทั้งหมด",
    logicExercise: null
  },
  {
    id: "exceptions-ref",
    command: "Exceptions ที่พบบ่อย",
    category: "อ้างอิงรวม",
    goals: ["ความหมาย error", "แก้บั๊ก", "ValueError", "TypeError", "IndexError", "KeyError"],
    summary: "ตารางอ้างอิงสาเหตุหลักของข้อผิดพลาดยอดฮิต: ValueError, TypeError, IndexError, KeyError, ZeroDivisionError, FileNotFoundError",
    skeleton: `# ValueError: ค่าไม่เหมาะ เช่น int("abc")
# TypeError: ชนิดข้อมูลไม่รองรับ เช่น "a" + 1
# IndexError: ตำแหน่งเกินขนาด list/str
# KeyError: ไม่มี key นี้ใน dict
# ZeroDivisionError: หารด้วย 0
# FileNotFoundError: ไม่พบไฟล์ที่ระบุ`,
    pairings: ["try / except", "type()", "len()", ".get()"],
    traps: [
      "ไม่อ่านบรรทัดสุดท้ายของ traceback ซึ่งระบุชื่อ error และสาเหตุจริง",
      "แก้ปัญหาด้วยการครอบ except เปล่าๆ แทนแก้ต้นเหตุ"
    ],
    teachingNote: "ฝึกให้นักเรียนอ่าน traceback จากล่างขึ้นบนเสมอ: ดูชื่อ error -> ดูบรรทัด -> ดูค่าตัวแปร",
    logicExercise: null
  },
  {
    id: "dsa-structures",
    command: "Stack / Queue / Linked List / Tree / Graph",
    category: "โครงสร้างข้อมูลและอัลกอริทึม",
    goals: ["โครงสร้างข้อมูล", "stack", "queue", "linked list", "tree", "graph", "LIFO FIFO"],
    summary: "ภาพรวมโครงสร้างข้อมูลหลักสำหรับแก้โจทย์เชิงอัลกอริทึมและการจัดเก็บความสัมพันธ์ของข้อมูล",
    skeleton: `# Stack (LIFO): list.append() / pop()
# Queue (FIFO): collections.deque.append() / popleft()
# Linked List: Node(val, next)
# Tree: Node(val, left, right)
# Graph: adjacency list dict[node] = [neighbors]`,
    pairings: ["collections.deque", "class", "dict", "recursion"],
    traps: [
      "ใช้ list.pop(0) ทำ Queue กับข้อมูลขนาดใหญ่ (ช้า O(n) ควรใช้ deque.popleft())",
      "ลืมติดตาม visited set ตอนไล่ Graph ทำให้วนซ้ำไม่รู้จบ"
    ],
    teachingNote: "เชื่อมโยงโครงสร้างแต่ละตัวกับตัวอย่างจริง เช่น Stack = Undo, Queue = คิวงาน, Graph = แผนที่",
    logicExercise: null
  },
  {
    id: "dsa-algorithms",
    command: "Linear & Binary Search / Sort (Bubble, Selection, Insertion, Quick, Merge)",
    category: "โครงสร้างข้อมูลและอัลกอริทึม",
    goals: ["ค้นหาข้อมูล", "เรียงลำดับ", "binary search", "bubble sort", "merge sort", "quick sort", "big o"],
    summary: "สรุปแนวคิดการค้นหาแบบไล่ทีละตัว/แบ่งครึ่ง และอัลกอริทึมเรียงลำดับหลักพร้อมความซับซ้อน",
    skeleton: `# Linear Search: O(n) ใช้ได้แม้ไม่เรียง
# Binary Search: O(log n) ต้องเรียงข้อมูลก่อน
# Bubble / Selection / Insertion Sort: O(n^2)
# Merge / Quick Sort: O(n log n) เฉลี่ย (Divide & Conquer)`,
    pairings: ["while", "for", "recursion", "bisect"],
    traps: [
      "ใช้ Binary Search กับข้อมูลที่ยังไม่ได้เรียงลำดับ",
      "พลาดเงื่อนไขหยุดหรือขอบซ้าย-ขวา (low <= high)"
    ],
    teachingNote: "เน้นการเลือกใช้ตามขนาดข้อมูลและข้อดี-ข้อเสียด้านเวลา (Time) กับหน่วยความจำ (Space)",
    logicExercise: null
  },
  {
    id: "ml-overview",
    command: "Machine Learning เบื้องต้น",
    category: "สถิติและการวิเคราะห์ข้อมูล",
    goals: ["machine learning", "regression", "classification", "clustering", "train test", "confusion matrix"],
    summary: "ภาพรวมขั้นตอน ML พื้นฐาน: แบ่งข้อมูล Train/Test, เรียนรู้รูปแบบ (Regression/Classification/Clustering) และประเมินผล",
    skeleton: `# 1. เตรียม X (features), y (target)
# 2. แบ่ง train / test split
# 3. model.fit(X_train, y_train)
# 4. pred = model.predict(X_test)
# 5. ประเมินด้วย metric หรือ Confusion Matrix`,
    pairings: ["fit()", "predict()", "train_test_split", "confusion_matrix"],
    traps: [
      "วัดผลบนชุดข้อมูล Train เดียวกับที่สอน (Data Leakage / Overfitting)",
      "ไม่จัดการค่าว่างหรือสเกลข้อมูลก่อนป้อนให้โมเดลบางชนิด"
    ],
    teachingNote: "แยกประเภทงานให้ชัด: Regression ทำนายตัวเลข, Classification ทำนายหมวด, Clustering จัดกลุ่มไม่มีเฉลย",
    logicExercise: null
  }
];
