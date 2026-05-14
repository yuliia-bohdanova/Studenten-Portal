// Phase 1
let portalName = "Mein Portal"
let maxStudenten = 30
let istOffen = true

console.log("Portal: " + portalName + " | Max: " + maxStudenten + " | Aktiv: " + istOffen)
console.log(typeof(portalName));
console.log(typeof(maxStudenten));
console.log(typeof(istOffen));

// Phase 2
const student1 = {
    name: "Max Mustermann",
    alter: 21,
    fach: "Informatik",
    noten: []
}

console.log(student1.name + "," + student1.alter + " Jahre, " + "studiert " + student1.fach)

student1.noten.push(1, 2, 3);
console.log(student1.noten)

// Phase 3
const studenten = [
    {name: "Lilly Stark", alter: 25, fach: "Biologie", noten: [1,2,3]}, 
    {name: "Sascha Wolk", alter: 28, fach: "Math", noten: [1,2,3]},
    {name: "Mark Billy", alter: 21, fach: "Math", noten: [1,2,3]}
];

console.log(studenten[2])

for(let i = 0; i < studenten.length; i++) {
    console.log(studenten[i].name)
};
// push
studenten.push({name: "Ricky Martiny", alter: 23, fach: "Geschichte", noten: [1, 2, 3]})

console.log(studenten.length)

for(let i = 0; i < studenten.length; i++) {
    console.log(studenten[i].name)
};

// Phase 4
const studentAnzeigen = (student) => {
    console.log("Name: " + student.name + "| Fach: " + student.fach + "| Noten " + student.noten )
}

const durchschnitt = (noten) => {
    // 1. alle Noten addieren mit reduce
    // const sberechn = noten.reduce((summe, aktuelleZahl) => {
    //     return summe + aktuelleZahl;
    // }, 0)
    // 1.1 alle Noten addieren mit Schleife

    let summe = 0;
    for (let i = 0; i < noten.length; i++) {
        summe += noten[i];
    }
    // 2. durch noten.length teilen
    const teilen = summe / noten.length;
    // 3. zurückgeben
    return teilen
}

const besteNote = (noten) => {
    // niedrigste Zahl zurückgeben
    // Tipp: Math.min() + spread operator "..."
    return Math.min(...noten)
}

studentAnzeigen(studenten[0]);
console.log("Durchschnitt " + durchschnitt(studenten[0].noten));
console.log("Beste Note " + besteNote(studenten[0].noten));

// Phase 5 DOM Manipulation

const liste = document.getElementById("studenten-liste")

const listeAnzeigen = () => {
    for( let j = 0; j < studenten.length; j++) {
        // <p> erstellt
        const newParagraph = document.createElement("p");
        // Text node für appendCHild
        const textnode = document.createTextNode(studenten[j].name + " - "+ studenten[j].fach)
        // Student zur <p> hinzufügen
        newParagraph.appendChild(textnode);
        // fügen <p> zur liste hinzu
        liste.appendChild(newParagraph);
    }
}

listeAnzeigen();

// Phase 6 Interaktivität (Events & Input)

const studentHinzufuegen = () => {
    const inputName = document.getElementById("input-name").value;
    const inputFach = document.getElementById("input-fach").value;
    const newObj = {name: inputName, alter: 0, fach: inputFach, noten: []};
    if(inputFach != "" && inputName != "") {
        studenten.push(newObj);
        liste.innerHTML = "";
        listeAnzeigen();
    }else{
        alert("füge alle felder")
    };

}

const buttonAdd = document.getElementById("button-add");
buttonAdd.addEventListener("click", function(){
    studentHinzufuegen();
})