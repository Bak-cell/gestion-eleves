"use client";

import { useState } from "react";

export default function FormulaireEleve() {
  const [nom, setNom] = useState("");

  const ajouterEleve = () => {
    alert(`Élève ajouté : ${nom}`);
    setNom("");
  };

  return (
    <div className="mt-5">
      <input
        className="border p-2"
        placeholder="Nom de l'élève"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

      <button
        onClick={ajouterEleve}
        className="bg-blue-500 text-white p-2 ml-2"
      >
        Ajouter
      </button>
    </div>
  );
}