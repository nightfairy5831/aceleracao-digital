import ModuleCard from "@/components/ModuleCard";
import { modulos } from "@/data/mockData";

export default function ModulosPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container-max px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Todos os Módulos</h1>
          <p className="text-lg text-gray-600">
            Explore todos os {modulos.length} módulos do programa AceleraçãoDigital
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modulos.map((modulo) => (
            <ModuleCard key={modulo.id} modulo={modulo} />
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-12 bg-primary-50 border border-primary-200 rounded-lg p-6 text-center">
          <p className="text-gray-700">
            <strong>Nota:</strong> Os 2 primeiros módulos estão desbloqueados. Complete-os para acessar o restante do programa.
          </p>
        </div>
      </div>
    </div>
  );
}
