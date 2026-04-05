import { HeartIcon, MessageCircleIcon } from "@/components/Icons";
import { postsComunidade } from "@/data/mockData";

export default function ComunidadePage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container-max px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Comunidade</h1>
        <p className="text-lg text-gray-600 mb-12">
          Conecte-se com outros alunos, compartilhe suas vitórias e aprenda com a comunidade
        </p>

        <div className="max-w-2xl mx-auto space-y-6">
          {postsComunidade.map((post) => (
            <div key={post.id} className="card">
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white text-sm font-bold">
                  {post.autorAvatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{post.autorNome}</p>
                  <p className="text-xs text-gray-500">{post.tempo}</p>
                </div>
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-4 leading-relaxed">{post.conteudo}</p>

              {/* Engagement */}
              <div className="flex items-center gap-6 text-sm text-gray-600 border-t border-gray-200 pt-4">
                <button className="flex items-center gap-2 hover:text-primary-600 transition-colors">
                  <HeartIcon size={16} />
                  <span>{post.curtidas}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-primary-600 transition-colors">
                  <MessageCircleIcon size={16} />
                  <span>{post.comentarios}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
