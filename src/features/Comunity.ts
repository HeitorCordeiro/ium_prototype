// Simulação de dados de comunidades, posts e replies
const communities = [
  {
    name: "c/DesignDeInteracao",
    members: 8200,
    posts: [
      {
        title: "Dúvida sobre Usabilidade e UX",
        content: "Qual a diferença prática entre usabilidade e UX?",
        author: "@anadev",
        replyCount: 2,
        replies: [
          { author: "@carlosux", content: "Usabilidade é facilidade de uso, UX é a experiência total." },
          { author: "@mariadesigner", content: "UX inclui usabilidade, mas também emoção, estética etc." }
        ]
      }
    ]
  },
  // Outras comunidades...
];

export default communities;