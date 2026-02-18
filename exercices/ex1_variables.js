function infosEtudiant(nom, note) {
    if (note >= 10) {
        return nom + " : " + note + "/20 → Admis";
    } else {
        return nom + " : " + note + "/20 → Ajourné";
    }
}

// Test
console.log(infosEtudiant("Hiba", 14));