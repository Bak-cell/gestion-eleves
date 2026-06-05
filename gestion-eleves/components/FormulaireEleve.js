"use client";

import { useState } from "react";

export default function FormulaireEleve() {

  const [nom, setNom] = useState("");

  function ajouterEleve() {
    alert("Élève ajouté : " + nom);
  }

  return (
    <div>

      <input
        type="text"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Nom de l'élève"
      />

      <button onClick={ajouterEleve}>
        Ajouter
      </button>

    </div>
  );
}