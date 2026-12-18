export default {
  id: "chapter-ii",
  title: "OUR LITTLE UNIVERSE",
  scenes: [
    {
      id: "ordinary-days", title: "ORDINARY DAYS", eyebrow: "CHAPTER II / SCENE 05",
      theme: "scene-memory",
      lines: [
        "ما از چیزهای بزرگی شروع نکردیم.",
        "بیشترشون چیزهای کوچیکی بودن که شاید هیچ‌کس دیگه‌ای اهمیتشون رو نمی‌فهمید."
      ],
      interaction: { label: "رفتن به آرشیو خاطرات", type: "next" }
    },
    {
      id: "niha-archive", title: "NIHA'S ARCHIVE", eyebrow: "CHAPTER II / SCENE 06",
      theme: "scene-memory",
      lines: [
        "بعضی وقت‌ها فکر می‌کنم آدم‌ها متوجه نمی‌شن چقدر از خودشون رو توی خاطراتشون جا می‌ذارن.",
        "یه آهنگ. یه جمله. یه عکس که شاید حتی دلیل گرفتنش رو فراموش کرده باشن."
      ],
      interaction: {
        id: "memory-archive-opened", label: "باز کردن سه یادگاری", type: "archive",
        items: [
          { id: "photograph", name: "The Photograph", hint: "یک تصویر قدیمی", text: "گاهی یک عکس، بیشتر از چیزی که در قابش دیده می‌شود در خود نگه می‌دارد." },
          { id: "message", name: "The Message", hint: "یک گفت‌وگوی قدیمی", text: "فکر می‌کنی یه روز همه اینا رو فراموش کنیم؟ شاید فقط شکلشون عوض بشه." },
          { id: "song", name: "The Song", hint: "یک موسیقی ذخیره‌شده", text: "یک آهنگ می‌تواند دری باشد به روزی که فکر می‌کردی معمولی است." }
        ]
      }
    },
    {
      id: "conversation", title: "THE CONVERSATION", eyebrow: "CHAPTER II / SCENE 07",
      theme: "scene-memory",
      lines: [
        "دنی: فکر می‌کنی یه روز همه اینا رو فراموش کنیم؟",
        "نیها: شاید بعضی جزئیات رو.",
        "دنی: و بقیه‌شون؟",
        "نیها: نمی‌دونم. شاید فقط شکلشون عوض بشه.",
        "اون موقع جوابش رو نفهمیدم."
      ],
      interaction: { label: "ادامه", type: "next" }
    }
  ]
};