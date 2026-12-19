window.SYNDEX_DATA = window.SYNDEX_DATA || {};

window.SYNDEX_DATA.java = [
  {
    id: "java-scanner-println",
    command: "Scanner / System.out.println()",
    category: "ตัวแปรและรับ-แสดงผล",
    goals: ["แสดงผล", "รับค่าจากผู้ใช้", "รับอินพุต", "พิมพ์ออกจอ", "กรอกข้อมูล", "input"],
    summary: "System.out.println() ใช้แสดงผลขึ้นบรรทัดใหม่ ส่วน Scanner ใช้รับข้อมูลที่ผู้ใช้พิมพ์ทางคีย์บอร์ด",
    skeleton: `import java.util.Scanner;

Scanner sc = new Scanner(System.in);

// รับจำนวนเต็ม และข้อความ
int ตัวเลข = sc.nextInt();
String ข้อความ = sc.nextLine();

// แสดงผลออกหน้าจอ
System.out.println("ผลลัพธ์: " + ตัวเลข);`,
    pairings: ["import java.util.Scanner;", "nextInt()", "nextDouble()", "nextLine()"],
    traps: [
      "ลืม import java.util.Scanner; ที่บรรทัดบนสุดของไฟล์",
      "ลืมเครื่องหมาย ; ปิดท้ายคำสั่ง",
      "ใช้ nextInt() ตามด้วย nextLine() แล้วข้ามการรับข้อความ (ต้องเคลียร์ newline ก่อน)"
    ],
    teachingNote: "ชี้ให้เห็นว่า Java ต้องระบุชนิดข้อมูล (int, double, String) และสร้างออบเจกต์ Scanner ชัดเจน ต่างจาก Python/JS ที่ไม่ต้องประกาศชนิดข้อมูลก่อน",
    logicExercise: {
      prompt: "เตรียมตัวรับค่าจากคีย์บอร์ด รับเลข 1 ตัว แล้วพิมพ์ออกหน้าจอ",
      blocks: [
        "แสดงค่าด้วย System.out.println()",
        "สร้างออบเจกต์ Scanner จาก System.in",
        "รับจำนวนเต็มด้วย sc.nextInt() เก็บใส่ตัวแปร int"
      ],
      correctOrder: [
        "สร้างออบเจกต์ Scanner จาก System.in",
        "รับจำนวนเต็มด้วย sc.nextInt() เก็บใส่ตัวแปร int",
        "แสดงค่าด้วย System.out.println()"
      ],
      resultHint: `Scanner sc = new Scanner(System.in);\nint n = sc.nextInt();\nSystem.out.println(n);`
    }
  },
  {
    id: "java-if-else",
    command: "if / else",
    category: "เงื่อนไข",
    goals: ["เช็คเงื่อนไข", "ตัดสินใจ", "ถ้า...ให้ทำ...", "เปรียบเทียบ", "ผ่านไม่ผ่าน", "แยกทาง"],
    summary: "เลือกทำงานตามเงื่อนไขที่เป็นจริงหรือเท็จ โดยเงื่อนไขในวงเล็บต้องได้ผลลัพธ์เป็น boolean เท่านั้น",
    skeleton: `if (/* เงื่อนไข boolean */) {
    // คำสั่งเมื่อเป็นจริง
} else if (/* เงื่อนไขที่ 2 */) {
    // คำสั่งเมื่อเข้ากรณีที่ 2
} else {
    // คำสั่งเมื่อไม่เข้าเงื่อนไขด้านบน
}`,
    pairings: ["==", "!=", ">", "<", ">=", "<=", "&&", "||", ".equals()"],
    traps: [
      "ใช้ == เปรียบเทียบ String แทน .equals() ทำให้เช็คข้อความผิดพลาด",
      "ใส่ ; หลังวงเล็บ if (เงื่อนไข);",
      "ลืมวงเล็บ () ครอบเงื่อนไข (ต่างจาก Python)"
    ],
    teachingNote: "เน้นย้ำจุดสำคัญที่สุดของ Java: ตัวเลขใช้ == ได้ แต่ String ต้องใช้ .equals() เสมอ เช่น name.equals(\"Admin\")",
    logicExercise: {
      prompt: "ตรวจสอบคะแนนว่าผ่านเกณฑ์ (>= 50) หรือไม่",
      blocks: [
        "รองรับกรณีไม่ผ่านด้วย else",
        "กำหนดตัวแปร int score",
        "เช็คเงื่อนไข if (score >= 50) แล้วพิมพ์ว่าผ่าน"
      ],
      correctOrder: [
        "กำหนดตัวแปร int score",
        "เช็คเงื่อนไข if (score >= 50) แล้วพิมพ์ว่าผ่าน",
        "รองรับกรณีไม่ผ่านด้วย else"
      ],
      resultHint: `int score = ค่าคะแนน;\nif (score >= 50) {\n    System.out.println("ผ่าน");\n} else {\n    System.out.println("ไม่ผ่าน");\n}`
    }
  },
  {
    id: "java-for",
    command: "for",
    category: "การทำซ้ำ",
    goals: ["วนซ้ำ", "ทำซ้ำ", "loop", "รู้จำนวนรอบ", "นับเลข", "ไล่ทุกตัวในอาร์เรย์"],
    summary: "วนทำชุดคำสั่งซ้ำตามจำนวนรอบที่กำหนด โดยต้องระบุชนิดข้อมูลให้ตัวนับเช่น int i = 0",
    skeleton: `for (int i = ค่าเริ่มต้น; i < จำนวนรอบ; i++) {
    // คำสั่งที่ทำซ้ำในแต่ละรอบ
}`,
    pairings: ["int", "i++", "array.length", "if / else", "break / continue"],
    traps: [
      "ลืมระบุชนิดข้อมูล int หน้าตัวนับ i",
      "ใช้ <= array.length ทำให้เกิด ArrayIndexOutOfBoundsException",
      "คั่น 3 ส่วนด้วยลูกน้ำ (,) แทนอัฒภาค (;)"
    ],
    teachingNote: "เทียบให้ดูว่าโครงสร้าง for ของ Java กับ JavaScript แทบจะเหมือนกันทุกตัวอักษร ต่างกันแค่ Java ใช้ int i และ JS ใช้ let i",
    logicExercise: {
      prompt: "นับเลขจาก 1 ถึง 5 แล้วพิมพ์ออกทีละบรรทัด",
      blocks: [
        "พิมพ์ค่า i ด้วย System.out.println(i) แล้วเพิ่ม i++",
        "กำหนดค่าเริ่มต้น int i = 1",
        "ตั้งเงื่อนไขทำต่อ i <= 5"
      ],
      correctOrder: [
        "กำหนดค่าเริ่มต้น int i = 1",
        "ตั้งเงื่อนไขทำต่อ i <= 5",
        "พิมพ์ค่า i ด้วย System.out.println(i) แล้วเพิ่ม i++"
      ],
      resultHint: `for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}`
    }
  },
  {
    id: "java-while",
    command: "while",
    category: "การทำซ้ำ",
    goals: ["วนซ้ำ", "ทำซ้ำจนกว่า", "ไม่รู้จำนวนรอบ", "วนไปเรื่อยๆ", "เช็คเงื่อนไขก่อนทำ"],
    summary: "ทำคำสั่งซ้ำตราบใดที่เงื่อนไข boolean ยังเป็น true เหมาะกับงานที่ไม่รู้จำนวนรอบล่วงหน้า",
    skeleton: `while (/* เงื่อนไข boolean */) {
    // คำสั่งที่ทำซ้ำ
    // ต้องอัปเดตตัวแปรเพื่อออกจากลูปได้
}`,
    pairings: ["Scanner", "if / else", ".equals()", "break / continue"],
    traps: [
      "ลืมอัปเดตตัวแปรในเงื่อนไขภายในลูป ทำให้เกิด Infinite Loop",
      "เขียนเงื่อนไขด้วยตัวเลขแทน boolean (Java ไม่อนุญาต while (1))",
      "ใช้ != เปรียบเทียบ String แทน !str.equals(\"...\")"
    ],
    teachingNote: "ชี้ให้เห็นว่า Java เข้มงวดเรื่อง boolean มาก เงื่อนไขใน while ต้องได้ true หรือ false เท่านั้น ใช้ตัวเลขแทนไม่ได้",
    logicExercise: {
      prompt: "นับถอยหลังจาก 3 จนถึง 1 แล้วหยุดทำงาน",
      blocks: [
        "พิมพ์ค่าตัวนับแล้วลดค่าลงทีละ 1",
        "กำหนด int count = 3 ก่อนเข้าลูป",
        "เขียนเงื่อนไข while (count >= 1)"
      ],
      correctOrder: [
        "กำหนด int count = 3 ก่อนเข้าลูป",
        "เขียนเงื่อนไข while (count >= 1)",
        "พิมพ์ค่าตัวนับแล้วลดค่าลงทีละ 1"
      ],
      resultHint: `int count = 3;\nwhile (count >= 1) {\n    System.out.println(count);\n    count--;\n}`
    }
  },
  {
    id: "java-array",
    command: "array",
    category: "โครงสร้างข้อมูล",
    goals: ["เก็บข้อมูลหลายคน", "เก็บหลายค่า", "รายการ", "ลิสต์", "list", "นับจำนวน"],
    summary: "ชุดข้อมูลชนิดเดียวกันขนาดคงที่ เก็บเรียงต่อกันและเข้าถึงแต่ละช่องด้วย index เริ่มที่ 0",
    skeleton: `// ประกาศพร้อมค่าเริ่มต้น
int[] คะแนน = {ค่าที่0, ค่าที่1, ค่าที่2};

// หรือประกาศแบบจองขนาดไว้ก่อน
String[] รายชื่อ = new String[ขนาด];

// ดูจำนวนช่องทั้งหมด
int จำนวน = คะแนน.length;`,
    pairings: ["[]", "new", "for", ".length"],
    traps: [
      "ใส่วงเล็บหลัง .length (array.length() ผิด — String ใช้ .length() ส่วน Array ใช้ .length)",
      "เข้าถึง index เกินขนาด เกิด ArrayIndexOutOfBoundsException",
      "พยายามใส่ข้อมูลต่างชนิดกันลงในอาร์เรย์เดียวกัน"
    ],
    teachingNote: "จุดคลาสสิกที่นักเรียนสับสนใน Java: Array ใช้ .length (ไม่มีวงเล็บ) แต่ String ใช้ .length() (มีวงเล็บ) และ Array ปกติเปลี่ยนขนาดทีหลังไม่ได้",
    logicExercise: {
      prompt: "เก็บคะแนน 3 ค่าในอาร์เรย์ int แล้วดึงค่าช่องแรกกับขนาดอาร์เรย์มาใช้",
      blocks: [
        "อ่านขนาดทั้งหมดด้วยคะแนน.length",
        "สร้าง int[] เก็บค่าทั้ง 3 ตัว",
        "ดึงค่าตัวแรกจากตำแหน่ง [0]"
      ],
      correctOrder: [
        "สร้าง int[] เก็บค่าทั้ง 3 ตัว",
        "ดึงค่าตัวแรกจากตำแหน่ง [0]",
        "อ่านขนาดทั้งหมดด้วยคะแนน.length"
      ],
      resultHint: `int[] scores = {10, 20, 30};\nint first = scores[0];\nint size = scores.length;`
    }
  }
];
