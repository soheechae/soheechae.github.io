// ─────────────────────────────────────────────
//  내용 수정은 이 파일에서만 하면 됩니다.
// ─────────────────────────────────────────────
window.SITE = {
  // 지금 있는 도시. 이 한 줄만 바꾸면 "Currently in …" 문구와 요일/시간이 함께 바뀝니다.
  // 바로 쓸 수 있는 도시: Seoul, London, Paris, Milan, Berlin, Amsterdam, Copenhagen,
  // Lisbon, New York, Los Angeles, Tokyo, Hong Kong, Singapore, Taipei, Bangkok, Sydney
  currentCity: "Seoul",

  // 위 목록에 없는 도시일 때만 입력하세요. 예: "Europe/Vienna"
  timezone: "",

  // 비워두면("") 표시되지 않습니다.
  availability: "Open to Remote",

  intro: ["Between process and form,", "Sohee Chae makes room for poetic things"],

  statement: ["Visual Designer", "who crafting poetic brand & experimental graphics"],
  based: "Based in Seoul and London",

  contact: {
    email: "chaesh0524@gmail.com",
    linkedin: "https://www.linkedin.com/in/soheechae/",
  },

  // 2열 그리드입니다. 한 줄에 [왼쪽 칸, 오른쪽 칸]이 들어가고, 칸 사이 간격은 모두 같습니다.
  // 한 칸에 블록을 여러 개 넣으면 같은 간격으로 아래로 이어집니다.
  about: [
    [
      [
        {
          heading: "Press & Recognition",
          items: [
            { title: "Creative Boom", meta: ["2026"] },
            { title: "Creative Lives in Progress", meta: ["2026"] },
            { title: "It’s Nice That", meta: ["Ones to Watch, 2025"] },
            { title: "K-Design Award", meta: ["Winner, 2024"] },
          ],
        },
      ],
      [
        {
          heading: "Education",
          items: [
            { title: "Royal College of Art", meta: ["MA Visual Communication"] },
            { title: "Hanyang University", meta: ["BFA Communication Design"] },
            { title: "Goldsmiths, University of London", meta: ["Design Summer School"] },
          ],
        },
      ],
    ],
    [
      [
        {
          heading: "Experience",
          items: [
            { title: "Project Room", meta: ["2026"] },
            { title: "Layer/Ply", meta: ["2025–Present"] },
            { title: "Miridih", meta: ["2024"] },
            { title: "oVice", meta: ["2021–2023"] },
          ],
        },
      ],
      [
        {
          heading: "Services",
          list: [
            "Art Direction",
            "Creative Strategy",
            "Brand Identity",
            "Graphic Design",
            "Typography",
            "Editorial Design",
            "Packaging Design",
            "Motion Graphics",
            "Object Design",
            "Digital Design",
          ],
        },
      ],
    ],
    [
      [
        {
          heading: "Selected Projects",
          items: [
            { title: "Granola", meta: ["Creative Campaign", "UK, 2026"] },
            { title: "Hanyang University", meta: ["Industry Partnership", "South Korea, 2026"] },
            { title: "Yejisa", meta: ["Branding", "UK, 2026"] },
            { title: "Comun", meta: ["Branding", "UK, 2026"] },
            { title: "Iyde", meta: ["Branding", "France, 2026"] },
          ],
        },
      ],
      [
        {
          heading: "Fields",
          list: [
            "Fashion",
            "Beauty",
            "Lifestyle",
            "Hospitality",
            "Technology",
            "Art & Culture",
            "Publishing",
            "Exhibitions & Events",
          ],
        },
      ],
    ],
    [
      [
        {
          heading: "Exhibitions",
          items: [
            { title: "Unlimited Edition 18", meta: ["2026"] },
            { title: "LLLounge Seoul", meta: ["2026"] },
            { title: "Milan Design Week", meta: ["2026"] },
            { title: "Open Studio / Prototype", meta: ["2026"] },
            { title: "RCA Graduate Show", meta: ["2025"] },
          ],
        },
      ],
      [],
    ],
  ],
};
