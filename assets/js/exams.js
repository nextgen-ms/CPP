/* Comprehensive exams: built from every lesson's bank + fresh cross-topic questions. */
const Exams = (() => {
  const META = {
    beginner: { name: "الاختبار الأول: مبتدئ", pass: 60, xp: 150, obj: 0, icon: "🥉", desc: "أساسيات كل درس: مفاهيم وتعريفات ومخرجات بسيطة." },
    intermediate: { name: "الاختبار الثاني: متوسط", pass: 70, xp: 250, obj: 3, icon: "🥈", desc: "تتبع الأكواد واكتشاف الأخطاء وإكمال الشيفرات." },
    advanced: { name: "الاختبار الثالث: متقدم", pass: 80, xp: 400, obj: 6, icon: "🥇", desc: "تفكير منطقي وأسئلة تجمع عدة دروس ومسائل برمجية." }
  };
  const WR = { beginner: [[0, 1], [4, 1], [8, 1]], intermediate: [[5, 0], [9, 0], [12, 0], [14, 0], [11, 1]], advanced: [[16, 0], [18, 0], [19, 0], [21, 0], [23, 0], [24, 0], [20, 1], [22, 1]] };
  const F = (type, q, opts, a, why) => ({ type: "شامل: " + type, q, opts, a, why });
  const FRESH = {
    beginner: [
      F("Multiple Choice", "أي نوع مناسب لتخزين عدد الطلاب في فصل؟", ["int", "double", "char", "bool"], 0, "عدد الطلاب عدد صحيح."),
      F("True / False", "كل تعليمة في C++ تنتهي بفاصلة منقوطة ; ما عدا الأقواس وجمل التحكم.", ["صح", "خطأ"], 0, "هذه قاعدة الـ Statements."),
      F("Predict the Output", "cout << 10 / 4;", ["2.5", "2", "3", "4"], 1, "قسمة int على int تحذف الكسر."),
      F("Multiple Choice", "أي رمز يبدأ تعليقًا من سطر واحد؟", ["//", "##", "<!--", "**"], 0, "التعليق الأحادي يبدأ بـ //."),
      F("True / False", "الدالة main هي نقطة بداية أي برنامج C++.", ["صح", "خطأ"], 0, "ينفذ النظام main أولًا."),
      F("Predict the Output", "for(int i=0;i<3;i++) cout<<i;", ["012", "123", "0123", "321"], 0, "من 0 حتى أقل من 3.")
    ],
    intermediate: [
      F("Predict the Output", "int x=5; x+=3; x*=2; cout<<x;", ["13", "16", "11", "10"], 1, "5+3=8 ثم 8×2=16."),
      F("Predict the Output", "int a=7,b=2; cout<<a/b<<\" \"<<a%b;", ["3.5 1", "3 1", "4 1", "3 0"], 1, "القسمة 3 والباقي 1."),
      F("Find the Error", "if (x = 3) cout << \"three\"; ما مشكلة الشرط؟", ["لا مشكلة", "إسناد بدل مقارنة", "ينقصه else", "x خطأ"], 1, "المقصود ==."),
      F("Predict the Output", "int c=0; for(int i=1;i<=2;i++) for(int j=1;j<=3;j++) c++; cout<<c;", ["5", "6", "2", "3"], 1, "2 × 3 = 6."),
      F("Predict the Output", "string s=\"abc\"; s+=\"de\"; cout<<s.length();", ["3", "5", "2", "4"], 1, "الطول 5."),
      F("Logical Thinking", "مصفوفة حجمها 10: ما Index آخر عنصر؟", ["10", "9", "11", "1"], 1, "الفهرسة من 0.")
    ],
    advanced: [
      F("Predict the Output", "int a[5]={1,2,3,4,5}; int s=0; for(int i=0;i<5;i+=2) s+=a[i]; cout<<s;", ["9", "15", "6", "12"], 0, "1+3+5 = 9."),
      F("Predict the Output", "int x=10; int* p=&x; *p+=5; int& r=x; r*=2; cout<<x;", ["15", "30", "20", "25"], 1, "15 ثم 30."),
      F("Predict the Output", "void f(int n){n*=2;} void g(int& n){n*=2;} int a=3,b=3; f(a); g(b); cout<<a<<b;", ["33", "36", "63", "66"], 1, "f لا تغير الأصل و g تغيره."),
      F("Predict the Output", "void c(){static int n=1; n*=2; cout<<n<<\" \";} c();c();c();", ["2 2 2", "2 4 8", "1 2 4", "2 4 6"], 1, "static يحفظ القيمة."),
      F("Predict the Output", "for(int i=1;i<=10;i++){ if(i%2==0) continue; if(i>7) break; cout<<i<<\" \"; }", ["1 3 5 7", "1 3 5 7 9", "2 4 6", "1 3 5"], 0, "تتخطى الزوجي وتتوقف عند 9."),
      F("Logical Thinking", "قيمة التعبير ((5>3)&&(2>4))||!(1>2):", ["true", "false", "1>2", "خطأ"], 0, "false || true = true.")
    ]
  };
  FRESH.beginner.push(
    F("Multiple Choice", "ما العامل المستخدم لإرسال البيانات إلى cout؟", ["<<", ">>", "==", "->"], 0, "عامل الإدراج << يرسل القيم إلى مجرى الإخراج."),
    F("True / False", "C++ لغة حساسة لحالة الأحرف.", ["صح", "خطأ"], 0, "main تختلف عن Main."),
    F("Multiple Choice", "أي نوع يخزن القيمة true أو false؟", ["bool", "int", "char", "string"], 0, "نوع bool منطقي."),
    F("Predict the Output", "cout << 3 + 4 * 2;", ["14", "11", "10", "24"], 1, "الضرب أولًا: 3 + 8 = 11."),
    F("Multiple Choice", "ما وظيفة #include <iostream>؟", ["تضمين مكتبة الإدخال والإخراج", "حذف متغير", "إنهاء البرنامج", "تعريف حلقة"], 0, "تجلب تعريفات cin و cout."),
    F("True / False", "يجب إعلان المتغير قبل استخدامه.", ["صح", "خطأ"], 0, "المترجم يحتاج معرفة نوعه أولًا."),
    F("Predict the Output", "int a = 10; a++; cout << a;", ["10", "11", "9", "12"], 1, "a++ تزيد القيمة بمقدار 1."),
    F("Multiple Choice", "أي حلقة تُنفَّذ مرة واحدة على الأقل؟", ["for", "while", "do-while", "range-for"], 2, "do-while تفحص الشرط بعد التنفيذ."),
    F("Predict the Output", "cout << 10 % 3;", ["3", "1", "0", "3.33"], 1, "باقي قسمة 10 على 3 هو 1."),
    F("Multiple Choice", "ما فهرس أول عنصر في المصفوفة؟", ["0", "1", "-1", "حسب الحجم"], 0, "الترقيم يبدأ من 0."),
    F("True / False", "الأمر break ينهي أقرب حلقة.", ["صح", "خطأ"], 0, "يخرج من الحلقة فورًا."),
    F("Multiple Choice", "أي دالة يبدأ منها تنفيذ البرنامج؟", ["start", "main", "run", "init"], 1, "نقطة البداية هي main."),
    F("Predict the Output", "string s = \"Hi\"; cout << s.length();", ["1", "2", "3", "0"], 1, "النص Hi من حرفين."),
    F("Multiple Choice", "أي رمز يعبّر عن «و» المنطقية؟", ["&&", "||", "!", "=="], 0, "&& تتحقق عندما يكون الطرفان true.")
  );
  FRESH.intermediate.push(
    F("Predict the Output", "int x = 7; cout << (x > 5 && x < 10);", ["0", "1", "7", "خطأ"], 1, "الشرطان صحيحان فتطبع 1."),
    F("Predict the Output", "int s = 0; for (int i = 1; i <= 5; i++) s += i; cout << s;", ["10", "15", "5", "120"], 1, "1+2+3+4+5 = 15."),
    F("Find the Error", "int a[3] = {1,2,3}; cout << a[3];", ["لا خطأ", "خروج عن حدود المصفوفة", "نقص return", "النوع خطأ"], 1, "آخر فهرس صالح هو 2."),
    F("Predict the Output", "char c = 'A'; c += 2; cout << c;", ["A", "C", "67", "B"], 1, "'A' + 2 تعطي 'C'."),
    F("Predict the Output", "int a = 5, b = 2; cout << a / b * b + a % b;", ["5", "6", "4", "2"], 0, "2*2 + 1 = 5."),
    F("Multiple Choice", "ما ناتج static_cast<int>(7.9)؟", ["8", "7", "7.9", "خطأ"], 1, "التحويل يقتطع الجزء العشري."),
    F("Predict the Output", "int x = 2; switch(x){case 1: cout<<'A'; case 2: cout<<'B'; case 3: cout<<'C'; break;}", ["B", "BC", "ABC", "C"], 1, "يبدأ من case 2 ويسقط إلى case 3."),
    F("Find the Error", "void f(int a, int b = 2, int c) {}", ["لا خطأ", "معامل افتراضي يتبعه معامل بلا قيمة افتراضية", "void خطأ", "نقص return"], 1, "القيم الافتراضية تُكتب من اليمين."),
    F("Predict the Output", "int c = 0; for (int i = 0; i < 3; i++) for (int j = 0; j < i; j++) c++; cout << c;", ["3", "6", "2", "9"], 0, "0 + 1 + 2 = 3."),
    F("Predict the Output", "string s = \"abc\"; s[1] = 'X'; cout << s;", ["abc", "aXc", "Xbc", "abX"], 1, "الفهرس 1 هو الحرف الثاني."),
    F("Predict the Output", "int f(int n){ if(n<=1) return 1; return n*f(n-1);} cout << f(4);", ["10", "24", "12", "16"], 1, "4×3×2×1 = 24."),
    F("Multiple Choice", "أي تعبير قيمته true؟", ["!(2 > 3)", "(3 != 3)", "(1 > 2)", "(2 == 3)"], 0, "2 > 3 خاطئ فنفيه صحيح."),
    F("Predict the Output", "int i = 0; while (i < 3) { i++; if (i == 2) continue; cout << i; }", ["13", "123", "12", "3"], 0, "تتخطى طباعة 2."),
    F("Logical Thinking", "كم مرة تُنفَّذ: for (int i = 0; i < 10; i += 3)؟", ["3", "4", "10", "5"], 1, "القيم 0 و 3 و 6 و 9.")
  );
  FRESH.advanced.push(
    F("Predict the Output", "int a[4]={1,2,3,4}; int* p = a + 1; cout << *(p + 2);", ["3", "4", "2", "1"], 1, "p تشير إلى a[1] و p+2 إلى a[3]."),
    F("Predict the Output", "int x = 5; int& r = x; int y = r; r++; cout << x << y;", ["55", "65", "66", "56"], 1, "x أصبحت 6 و y بقيت نسخة 5."),
    F("Predict the Output", "void f(int* p){ *p = *p + 1; } int v = 1; f(&v); f(&v); cout << v;", ["1", "2", "3", "عنوان"], 2, "كل استدعاء يزيد القيمة 1."),
    F("Predict the Output", "int g(){ static int c = 0; return ++c; } cout << g() + g();", ["2", "3", "1", "0"], 1, "القيمتان 1 و 2 فالمجموع 3."),
    F("Predict the Output", "cout << (6 & 3) << (6 | 3) << (6 ^ 3);", ["275", "257", "372", "567"], 0, "2 ثم 7 ثم 5."),
    F("Predict the Output", "int sd(int n){ return n==0 ? 0 : n%10 + sd(n/10); } cout << sd(729);", ["18", "9", "27", "7"], 0, "9 + 2 + 7 = 18."),
    F("Predict the Output", "int a = 10, b = 3; cout << a / b + a % b;", ["4", "3", "13", "6"], 0, "3 + 1 = 4."),
    F("Predict the Output", "int m[2][2]={{1,2},{3,4}}; cout << m[1][0] + m[0][1];", ["5", "4", "6", "3"], 0, "3 + 2 = 5."),
    F("Find the Error", "int* p = new int[5]; delete p;", ["لا خطأ", "يجب استخدام delete[] مع new[]", "لا يجوز new", "ينقص nullptr"], 1, "عدم تطابق new[] مع delete سلوك غير معرّف."),
    F("Multiple Choice", "ما تعقيد حلقتين متداخلتين تدور كل منهما n مرة؟", ["O(n)", "O(n²)", "O(log n)", "O(1)"], 1, "n × n تنفيذ."),
    F("Predict the Output", "for (int i = 1; i <= 4; i++) { if (i == 3) break; cout << i; }", ["12", "123", "124", "1234"], 0, "الحلقة تنتهي عند i = 3."),
    F("Logical Thinking", "متى يصبح المؤشر معلّقًا (Dangling)؟", ["عند تهيئته", "عند تحرير الذاكرة التي يشير إليها دون تصفيره", "عند قراءته", "عند تعريفه const"], 1, "العنوان يبقى لكن الذاكرة لم تعد صالحة."),
    F("Predict the Output", "int x = 0; if (x = 5) cout << \"A\"; else cout << \"B\";", ["A", "B", "AB", "خطأ ترجمة"], 0, "الإسناد يعطي 5 فالشرط صحيح."),
    F("Predict the Output", "int f(int a,int b){return a>b?a:b;} cout << f(3, f(8,5));", ["3", "5", "8", "13"], 2, "f(8,5)=8 ثم f(3,8)=8.")
  );
  const sh = q => { if (q.opts.length < 3) return { ...q }; const ix = q.opts.map((_, i) => i); for (let i = ix.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ix[i], ix[j]] = [ix[j], ix[i]]; } return { ...q, opts: ix.map(i => q.opts[i]), a: ix.indexOf(q.a) }; };
  function build(k) {
    const m = META[k], out = [];
    LESSONS.forEach(l => { const o = l.quiz.filter(q => q.opts), q = o[Math.min(m.obj, o.length - 1)]; out.push(sh({ ...q, type: "Module " + String(l.module).padStart(2, "0") + " · " + q.type }));
      const ex = l.extra && l.extra[{ beginner: 0, intermediate: 1, advanced: 2 }[k]]; if (ex) out.push(sh({ ...ex, type: "Module " + String(l.module).padStart(2, "0") + " · " + ex.type })); });
    FRESH[k].forEach(q => out.push(sh(q)));
    WR[k].forEach(([i, w]) => { const l = LESSONS[i]; if (!l) return; const q = l.quiz.filter(x => !x.opts)[w]; if (q) out.push({ ...q, type: "Module " + String(l.module).padStart(2, "0") + " · " + q.type }); });
    return out;
  }
  return { META, build };
})();
