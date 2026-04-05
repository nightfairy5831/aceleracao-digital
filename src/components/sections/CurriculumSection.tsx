"use client";

import { useState } from "react";
import { ChevronDownIcon, PlayIcon } from "@/components/Icons";
import { modulos } from "@/data/mockData";

export default function CurriculumSection() {
  const [expandedModule, setExpandedModule] = useState<number | null>(0);

  // Show first 3 modules as preview
  const previewModules = modulos.slice(0, 3);

  return (
    <section className="section-padding bg-white" id="curriculo">
      <div className="container-max px-4">
        <div className="text-center mb-16">
          <span className="badge">📚 Currículo</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">
            Estrutura do Programa
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            8 módulos completos, do fundamento até escala. Você aprende na prática aplicável em 24h.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {previewModules.map((modulo, index) => (
            <div
              key={modulo.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-primary-300 transition-colors"
            >
              <button
                onClick={() =>
                  setExpandedModule(expandedModule === index ? null : index)
                }
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1 text-left">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center font-bold text-primary-600 flex-shrink-0">
                    {modulo.id}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {modulo.titulo}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {modulo.totalAulas} aulas • {modulo.duracao}
                    </p>
                  </div>
                </div>
                <ChevronDownIcon
                  size={20}
                  className={`text-primary-600 flex-shrink-0 transition-transform duration-300 ${
                    expandedModule === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedModule === index && (
                <div className="bg-gray-50 border-t border-gray-200 px-6 py-4">
                  <ul className="space-y-3">
                    {modulo.aulas.slice(0, 3).map((aula) => (
                      <li key={aula.id} className="flex items-center gap-3">
                        <PlayIcon
                          size={16}
                          className="text-primary-600 flex-shrink-0"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            {aula.titulo}
                          </p>
                          <p className="text-xs text-gray-500">{aula.duracao}</p>
                        </div>
                      </li>
                    ))}
                    {modulo.aulas.length > 3 && (
                      <li className="text-sm text-primary-600 font-semibold">
                        + {modulo.aulas.length - 3} aulas
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          ))}

          {/* Preview Notice */}
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-6 text-center">
            <p className="text-gray-700 mb-4">
              Estes são apenas os 3 primeiros módulos de 8 no total
            </p>
            <p className="text-sm text-gray-600">
              Acesso a todos os módulos + 5 bônus ao se inscrever
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
