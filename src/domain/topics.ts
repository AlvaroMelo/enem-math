export interface Topic {
  id: string;
  name: string;
  parentId?: string;
  weight?: number; // relative ENEM frequency placeholder
}

export const topics: Topic[] = [
  { id: "aritmetica", name: "Aritmética" },
  { id: "algebra", name: "Álgebra" },
  { id: "funcoes", name: "Funções", parentId: "algebra" },
  { id: "geometria-plana", name: "Geometria Plana" },
  { id: "geometria-espacial", name: "Geometria Espacial" },
  { id: "geometria-analitica", name: "Geometria Analítica" },
  { id: "trigonometria", name: "Trigonometria" },
  { id: "prob-estatistica", name: "Probabilidade & Estatística" },
  { id: "combinatoria", name: "Análise Combinatória" },
  { id: "mat-financeira", name: "Matemática Financeira" }
];
