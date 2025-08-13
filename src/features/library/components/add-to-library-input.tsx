import { AlertTriangle, Check, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { getVideoMetadata } from "../services/youtube.service";
import { useVideoLibrary } from "../store/video-library-store";
import { extractVideoId } from "../utils/extractVideoId";

export default function AddToLibraryInput() {
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const addVideo = useVideoLibrary((state) => state.addVideo);

  const toastSuccess = () => {
    toast("Vídeo adicionado à biblioteca com sucesso!", {
      duration: 3000,
      position: "top-center",
      style: {
        backgroundColor: "#2a2c33",
        border: "#33353a",
        color: "#f0f0f0",
        fontSize: "1rem",
      },
      icon: <Check className="size-4" />,
    });
  };

  const toastError = (title: string) => {
    toast(title, {
      description: "Por favor, verifique o link do YouTube.",
      duration: 3000,
      position: "top-center",
      style: {
        backgroundColor: "#f8d7da",
        color: "#721c24",
      },
      icon: <AlertTriangle className="size-4" />,
    });
  };

  async function handleAddVideo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    try {
      const videoId = extractVideoId(inputValue);

      if (!videoId) {
        toastError("ID de vídeo inválido ou não encontrado");
        return;
      }

      const videoMetadata = await getVideoMetadata(videoId);

      if (!videoMetadata) {
        toastError("Vídeo não encontrado ou inválido");
        return;
      }

      addVideo(videoMetadata);
      setInputValue("");

      toastSuccess();
    } catch (error) {
      console.error("Erro ao adicionar o vídeo: " + error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full flex flex-col gap-2 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold">Adicionar Vídeo à Biblioteca</h2>
      <p className="text-gray-400">
        Cole o link do vídeo do YouTube abaixo para adicioná-lo à sua
        biblioteca.
      </p>
      <form onSubmit={handleAddVideo} className="w-full mt-4 flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=AbCF24"
          className="flex-1 px-6 py-4 text-lg bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="aspect-square flex items-center justify-center bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800/50 p-2 rounded-sm text-white transition-all duration-300 hover:scale-105 disabled:hover:scale-100"
        >
          <Plus className="size-6" />
        </button>
      </form>
    </div>
  );
}
