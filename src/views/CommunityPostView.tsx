"use client";
import { useState } from "react";

interface Reply {
  id: number;
  author: string;
  content: string;
  isBest?: boolean;
  likes?: number;
}

export default function CommunityPostView() {
  const [replies, setReplies] = useState<Reply[]>([
    {
      id: 1,
      author: "@carlosux",
      content:
        "Ótima pergunta! Pense assim: usabilidade é sobre a facilidade de usar um produto. UX é sobre como você se sente ao usar o produto como um todo.",
      isBest: true,
      likes: 18,
    },
    {
      id: 2,
      author: "@mariadesigner",
      content:
        "Exato! UX inclui usabilidade, mas também estética, emoção e a jornada do usuário.",
      likes: 7,
    },
  ]);

  const [newReply, setNewReply] = useState("");

  const handleReply = () => {
    if (!newReply.trim()) return;
    const reply: Reply = {
      id: replies.length + 1,
      author: "@meuusuario",
      content: newReply,
      likes: 0,
    };
    setReplies([reply, ...replies]);
    setNewReply("");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Cabeçalho do post */}
      <div className="bg-card text-card-foreground p-6 rounded-2xl shadow-lg border border-border">
        <h1 className="text-xl font-bold mb-2">
          Dúvida sobre a diferença entre Usabilidade e UX
        </h1>
        <p className="text-sm text-muted-foreground mb-4">por @anadev</p>
        <p>
          Qual a diferença prática entre usabilidade e UX? Sempre me confundo
          com os dois e gostaria de exemplos práticos para entender melhor.
        </p>
      </div>

      {/* Caixa de resposta */}
      <div className="bg-card p-4 rounded-2xl shadow-md border border-border space-y-3">
        <textarea
          value={newReply}
          onChange={(e) => setNewReply(e.target.value)}
          placeholder="Escreva sua resposta..."
          className="w-full p-3 rounded-xl bg-background text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          rows={3}
        />
        <button
          onClick={handleReply}
          className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
        >
          Responder
        </button>
      </div>

      {/* Lista de respostas */}
      <div className="space-y-4">
        {replies.map((reply) => (
          <div
            key={reply.id}
            className={`p-4 rounded-xl shadow border ${
              reply.isBest
                ? "bg-green-900/40 border-green-600"
                : "bg-card border-border"
            }`}
          >
            <p className="font-semibold">{reply.author}</p>
            <p className="mt-1">{reply.content}</p>
            <div className="flex justify-between items-center mt-2 text-sm text-muted-foreground">
              <span>{reply.likes} 👍</span>
              {reply.isBest && (
                <span className="text-green-400 font-bold">
                  Melhor resposta
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
