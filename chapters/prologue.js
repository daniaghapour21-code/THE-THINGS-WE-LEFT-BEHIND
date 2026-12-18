export default {
  id: "prologue",
  title: "THE ROOM",
  scenes: [
    {
      id: "the-box", title: "THE BOX", eyebrow: "PROLOGUE / SCENE 01",
      theme: "scene-room", ambience: "room",
      lines: [
        "عجیبه، نه؟",
        "اینکه یه روز تمام چیزی که از یک دنیا برات باقی می‌مونه، چندتا عکس و چند صفحه نوشته باشه.",
        "من همیشه فکر می‌کردم بعضی داستان‌ها قرار نیست تموم بشن."
      ],
      interaction: { id: "box-opened", label: "باز کردن جعبه", type: "next" }
    },
    {
      id: "niha-voice", title: "NIHA'S VOICE", eyebrow: "PROLOGUE / SCENE 02",
      theme: "scene-dawn",
      lines: ["منم فکر می‌کردم بعضی چیزها همیشه همین‌طوری باقی می‌مونن.", "SOME MEMORIES NEVER LEARN HOW TO LEAVE."],
      interaction: { label: "ورود به داستان", type: "next" }
    }
  ]
};