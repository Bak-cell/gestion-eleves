
import FormulaireEleve from "../components/FormulaireEleve";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">
        Gestion des Élèves
      </h1>

      <FormulaireEleve />
    </main>
  );
}