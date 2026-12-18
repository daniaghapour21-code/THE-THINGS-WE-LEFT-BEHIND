export default {
  id: "chapter-iii-iv",
  title: "BETWEEN THE WORDS / THE DISTANCE",
  scenes: [
    {
      id: "first-silence", title: "THE FIRST SILENCE", eyebrow: "CHAPTER III / SCENE 08",
      theme: "scene-rain",
      lines: [
        "هیچ‌چیز یک‌دفعه تغییر نکرد. حداقل من این‌طوری به خاطر نمیارم.",
        "فقط یه روز دیدم بعضی مکالمه‌ها کوتاه‌تر شدن.",
        "بعضی حرف‌ها دیگه گفته نمی‌شدن، و بعضی چیزهایی که قبلاً ساده بودن، حالا سخت به نظر می‌رسیدن."
      ],
      interaction: { label: "دیدن سمت دیگر ماجرا", type: "next" }
    },
    {
      id: "other-side", title: "THE OTHER SIDE", eyebrow: "CHAPTER III / SCENE 09",
      theme: "scene-rain",
      lines: [
        "منم تغییر رو احساس می‌کردم.",
        "ولی همیشه نمی‌دونستم چطور باید درباره‌ش حرف بزنم.",
        "گاهی آدم حتی وقتی حرف‌های زیادی برای گفتن داره، نمی‌تونه جمله مناسبی پیدا کنه."
      ],
      interaction: { label: "باز کردن نامه ناتمام", type: "next" }
    },
    {
      id: "unsent", title: "UNSENT", eyebrow: "CHAPTER III / SCENE 10",
      theme: "scene-rain",
      lines: ["I wish I knew how to explain everything.", "شاید اگه اون روز حرف می‌زدم...", "شاید اگه من هم می‌گفتم..."],
      interaction: { label: "دیدن دو سمت نامه", type: "next" }
    },
    {
      id: "two-rooms", title: "TWO ROOMS", eyebrow: "CHAPTER IV / SCENE 11",
      theme: "scene-night",
      lines: [
        "عجیب بود.",
        "دو نفر می‌تونستن این‌قدر از خاطرات مشترک داشته باشن، اما دیگه مثل قبل همدیگه رو درک نکنن.",
        "شاید ما همون آدم‌های قبلی نبودیم. شاید زندگی چیزهای تازه‌ای بهمون یاد داده بود."
      ],
      interaction: { label: "رفتن به آخرین گفت‌وگو", type: "next" }
    },
    {
      id: "last-conversation", title: "THE LAST CONVERSATION", eyebrow: "CHAPTER IV / SCENE 12",
      theme: "scene-night",
      lines: [
        "دنی: فکر می‌کنی هنوز می‌تونیم مثل قبل باشیم؟",
        "نیها: نمی‌دونم دنی.",
        "دنی: منم نمی‌دونم.",
        "نیها: فقط نمی‌خوام تمام چیزهای خوبی که داشتیم، به خاطر آخرشون بی‌ارزش بشن.",
        "دنی: منم همین‌طور.",
        "Not everything beautiful is meant to stay the same."
      ],
      interaction: { label: "باز کردن آخرین قاب", type: "next" }
    }
  ]
};