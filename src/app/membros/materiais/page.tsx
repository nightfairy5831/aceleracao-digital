import { DownloadIcon } from "@/components/Icons";
import { materiais } from "@/data/mockData";

export default function MateriaisPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container-max px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Materiais para Download</h1>
        <p className="text-lg text-gray-600 mb-12">
          Modelos, templates, checklists e guias prontos para usar
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materiais.map((material) => (
            <div key={material.id} className="card-hover">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <DownloadIcon size={24} className="text-primary-600" />
              </div>

              <h3 className="font-bold text-gray-900 mb-2">{material.titulo}</h3>
              <p className="text-sm text-gray-600 mb-4">{material.descricao}</p>

              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <span className="badge capitalize">{material.tipo}</span>
                <span>{material.tamanho}</span>
              </div>

              <button className="w-full gradient-btn text-sm font-semibold">
                Baixar →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
