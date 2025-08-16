import { ICommunity } from "../types";

// Centraliza os dados simulados para fácil manutenção
export const initialCommunities: ICommunity[] = [
  {
    id: "design",
    name: "c/DesignDeInteracao",
    members: 8200,
    posts: [
      {
        id: "design-1",
        title: "Dúvida sobre Usabilidade e UX",
        content: "Qual a diferença prática entre usabilidade e UX? Sempre me confundo com os dois e gostaria de exemplos práticos para entender melhor a aplicação de cada um no dia a dia de um projeto.",
        author: "@anadev",
        replyCount: 2,
        replies: [
          { author: "@carlosux", content: "De forma simples: Usabilidade é sobre a facilidade de usar uma interface. UX (User Experience) é sobre como o usuário se sente ao interagir com o produto como um todo." },
          { author: "@mariadesigner", content: "Exato! UX inclui usabilidade, mas também a estética, a emoção que o produto transmite, a jornada do usuário, etc." }
        ]
      },
      {
        id: "design-2",
        title: "Ferramentas para prototipação",
        content: "Quais ferramentas vocês mais usam para protótipos de alta fidelidade? Figma, Adobe XD ou Sketch?",
        author: "@jp_designer",
        replyCount: 1,
        replies: [
            { author: "@anadev", content: "Figma domina o mercado hoje em dia pela facilidade de colaboração em tempo real."}
        ]
      }
    ]
  },
  {
    id: "react",
    name: "c/ReactDevs",
    members: 15300,
    posts: [
        {
            id: "react-1",
            title: "Hooks vs. Classes",
            content: "Para novos projetos, ainda existe algum motivo para usar componentes de classe ou os Hooks já cobrem todos os casos de uso?",
            author: "@react_newbie",
            replyCount: 2,
            replies: [
                { author: "@dan_abramov_fan", content: "Hooks são o padrão. Classes são mais para código legado ou casos muito específicos de ciclo de vida que os hooks não cobrem de forma tão direta, mas é raro."},
                { author: "@solid_developer", content: "Para 99% dos casos, os Hooks são mais simples e eficientes."}
            ]
        }
    ]
  }
];
