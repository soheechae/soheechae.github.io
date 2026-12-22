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

  // 피그마와 같은 2열 3행입니다. 한 칸에 블록을 여러 개 넣으면 아래로 이어집니다.
  about: [
    // 1행
    [
      [
        {
          heading: "Features & Exhibitions",
          items: [
            { title: "Milan Design Week", meta: ["Italy", "2026"] },
            { title: "Creative Boom", meta: ["London", "2026"] },
            { title: "Creative Lives in Progress", meta: ["London", "2026"] },
            { title: "It’s Nice That, Ones to Watch", meta: ["London", "2025"] },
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
    // 2행
    [
      [
        {
          heading: "Experience",
          items: [
            { title: "Project Room", meta: ["2026–Present"] },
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
            "Research",
            "Brand Identity",
            "Graphic Design",
            "Typography",
            "Editorial Design",
            "Packaging",
            "Object Making",
            "Website Design",
            "Social Media Content",
            "Application",
          ],
        },
      ],
    ],
    // 3행
    [
      [
        {
          heading: "Selected Projects",
          items: [
            { title: "Unlimited Edition", meta: ["2026"] },
            { title: "Granola", meta: ["Creative Project", "2026"] },
            { title: "Hanyang University", meta: ["Industry partner, IC-PBL Motion Graphics course", "2026"] },
            { title: "LLLounge Seoul: Human in the Making", meta: ["2026"] },
            { title: "Open Studio / Prototype", meta: ["2026"] },
            { title: "Yejisa", meta: ["Branding", "London", "2026"] },
            { title: "Comun Landscape Architecture Studio", meta: ["Branding", "London", "2026"] },
            { title: "Iyde", meta: ["Branding", "Paris", "2026"] },
          ],
        },
      ],
      [
        { heading: "Fields", list: ["Fashion", "Beauty", "Lifestyle", "Technology", "Exhibition", "Publishing"] },
      ],
    ],
  ],
};
