/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Se sei in difficoltà puoi chiedere aiuto a un Teaching Assistant
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per farlo puoi utilizzare il terminale Bash, quello di VSCode o quello del tuo sistema operativo (se utilizzi macOS o Linux)
*/

// JS Basics

/* ESERCIZIO A
  Crea una variabile chiamata "sum" e assegnaci il risultato della somma tra i valori 10 e 20.
*/

const sum = 10 + 20;
console.log("Risultato della somma tra 10 e 20: " + sum);
console.log("A___________________________________________");

/* ESERCIZIO B
Crea una variabile chiamata "random" e assegnaci un numero casuale tra 0 e 20 (deve essere generato dinamicamente a ogni esecuzione).
*/
const random = Math.floor(Math.random() * 21);
console.log("Numero random tra 0 e 20: ", random);
console.log("B___________________________________________");

/* ESERCIZIO C
Crea una variabile chiamata "me" e assegnaci un oggetto contenente le seguenti proprietà: name = il tuo nome, surname = il tuo cognome, age = la tua età.
*/
const me = {
  name: "Dobri",
  surname: "Dobrev",
  age: 37,
};

console.log("Oggetto con proprieta name, surname, age: ", me);
console.log("C___________________________________________");

/* ESERCIZIO D
  Crea del codice per rimuovere programmaticamente la proprietà "age" dall'oggetto precedentemente creato.
*/
delete me.age;
console.log("Oggetto con proprieta name, surname, age: ", me);
console.log("D___________________________________________");

/* ESERCIZIO E
  Crea del codice per aggiungere programmaticamente all'oggetto precedentemente creato un array chiamato "skills", contenente i linguaggi di programmazione che conosci.
*/
me.skills = ["javascript", "php", "python", "java"];
console.log("Aggiunto un array skills al oggetto :", me);
console.log("E___________________________________________");

/* ESERCIZIO F
Crea un pezzo di codice per aggiungere un nuovo elemento all'array "skills" contenuto nell'oggetto "me".
*/
const newSkill = me.skills;
newSkill.push("C#");
console.log("Aggiunto un nuovo elemento all array skills: ", me);
console.log("F___________________________________________");

/* ESERCIZIO G
  Crea un pezzo di codice per rimuovere programmaticamente l'ultimo elemento dall'array "skills" contenuto nell'oggetto "me".
*/
newSkill.pop();
console.log("Rimosso l'ultimo elemento dall array skills: ", me);
console.log("G___________________________________________");
console.log("***********************FUNZIONI*********************");

// Funzioni

/* ESERCIZIO 1
  Crea una funzione chiamata "dice": deve generare un numero casuale tra 1 e 6.
*/

function dice() {
  const randomNumber = Math.floor(Math.random() * 6 + 1);
  return randomNumber;
}

const randomNumber = dice();
console.log("Numero random tra 1 e 6:", randomNumber);
console.log("Funzioni 1_____________________________________");

/* ESERCIZIO 2
Crea una funzione chiamata "whoIsBigger" che riceve due numeri come parametri e ritorna il maggiore dei due.
*/
function whoIsBigger(a, b) {
  if (a > b) {
    return a;
  } else if (b > a) {
    return b;
  } else {
    return `Numero ${a} e uguale al numero ${b}`;
  }
}

console.log(whoIsBigger(1, 4));
console.log("Funzioni 2_____________________________________");

/* ESERCIZIO 3
  Crea una funzione chiamata "splitMe" che riceve una stringa come parametro e ritorna un'array contenente ogni parola della stringa.

  Es.: splitMe("I love coding") => ritorna ["I", "Love", "Coding"]
*/

// In alternativa anche piu breve come codice e usare split + map + toUpperCase + slice

function splitMe(stringa) {
  const strToArray = stringa.split(" ");

  for (let i = 0; i < strToArray.length; i++) {
    const parola = strToArray[i];
    const primaLettera = parola[0].toUpperCase();
    const restoDellaParola = parola.slice(1);
    strToArray[i] = primaLettera + restoDellaParola;
  }

  return strToArray;
}

console.log(splitMe("i love coding"));
console.log("Funzioni 3_____________________________________");

/* ESERCIZIO 4
  Crea una funzione chiamata "deleteOne" che riceve una stringa e un booleano come parametri.
  Se il valore booleano è true la funzione deve ritornare la stringa senza il primo carattere, altrimenti la deve ritornare senza l'ultimo.
*/

const deleteOne = function (stringa, booleano) {
  if (typeof stringa === "string" && booleano === true && stringa) {
    return stringa.slice(1);
  } else {
    return stringa.slice(0, -1);
  }
};

console.log("True:", deleteOne("epicode", true));
console.log("False:", deleteOne("epicode", false));
console.log("Funzioni 4_____________________________________");

/* ESERCIZIO 5
  Crea una funzione chiamata "onlyLetters" che riceve una stringa come parametro e la ritorna eliminando tutte le cifre numeriche.

  Es.: onlyLetters("I have 4 dogs") => ritorna "I have dogs"
*/
const onlyLetters = function (stringa) {
  if (typeof stringa !== "string") {
    return "non e una stringa valida";
  }

  let risultatoFinale = "";

  for (let i = 0; i < stringa.length; i++) {
    const controlloNumero = stringa[i];

    //usando unicode di javascript
    /* if (controlloNumero < '0' || controlloNumero > '9') {
      risultatoFinale = risultatoFinale + controlloNumero;
    }
  } */

    if (isNaN(parseInt(controlloNumero))) {
      risultatoFinale = risultatoFinale + controlloNumero;
    }
  }
  return risultatoFinale;
};

console.log(onlyLetters("i have 14 dogs"));
console.log("Funzioni 5_____________________________________");

/* ESERCIZIO 6
  Crea una funzione chiamata "isThisAnEmail" che riceve una stringa come parametro e ritorna true se la stringa è un valido indirizzo email.
*/

const isThisAnEmail = function(stringa){

  if(typeof stringa === "string" && stringa.includes(".") && stringa.includes("@") ){
    
    return `La email: ${stringa} e valida`;

  }else{

     return `La email: ${stringa} non e valida`
  }

}

console.log(isThisAnEmail("epicode@yahoo.com"));
console.log(isThisAnEmail("happycodeyahoo.com"));
console.log(isThisAnEmail("hellocode@yahoocom"));

console.log("Funzioni 6_____________________________________");

/* ESERCIZIO 7
  Scrivi una funzione chiamata "whatDayIsIt" che ritorna il giorno della settimana corrente.
*/
const whatDayIsIt = function() {
  const giorni = ["Domenica", "Lunedi", "Martedi", "Mercoledi", "Giovedi", "Venerdi", "Sabato"];
  const oggi = new Date();
  const numeroGiorno = oggi.getDay();
  return giorni[numeroGiorno];
}

console.log("Oggi e:", whatDayIsIt());
console.log("Funzioni 7_____________________________________");

/* ESERCIZIO 8
  Scrivi una funzione chiamata "rollTheDices" che riceve un numero come parametro.
  Deve invocare la precedente funzione dice() il numero di volte specificato nel parametro, e deve tornare un oggetto contenente una proprietà "sum":
  il suo valore deve rappresentare il totale di tutti i valori estratti con le invocazioni di dice().
  L'oggetto ritornato deve anche contenere una proprietà "values", contenente un array con tutti i valori estratti dalle invocazioni di dice().

  Example:
  rollTheDices(3) => ritorna {
      sum: 10
      values: [3, 3, 4]
  }
*/

const rollTheDices = function(n) {
  let sum = 0;
  const values = [];
  
  for (let i = 0; i < n; i++) {
    const lancio = dice();
    values.push(lancio);
    sum += lancio;
  }
  
  return { sum, values };
}

console.log(rollTheDices(3));
console.log("Funzioni 8_____________________________________");

/* ESERCIZIO 9
  Scrivi una funzione chiamata "howManyDays" che riceve una data come parametro e ritorna il numero di giorni trascorsi da tale data.
*/

const howManyDays = function(data) {
  const oggi = new Date();
  return Math.floor((oggi - data) / (1000 * 60 * 60 * 24));
}

const dataPassata = new Date(2024,1,29);
console.log(`Giorni trascorsi: ${howManyDays(dataPassata)}`);

// Aternativa ma con 3 parametri 
/* const howManyDays = function(anno, mese, giorno) {
  const oggi = new Date();
  const data = new Date(anno, mese, giorno);
  return Math.floor((oggi - data) / (1000 * 60 * 60 * 24));
}

console.log(`Giorni trascorsi: ${howManyDays(2022, 1, 31)}`); */

console.log("Funzioni 9_____________________________________");

/* ESERCIZIO 10
  Scrivi una funzione chiamata "isTodayMyBirthday" che deve ritornare true se oggi è il tuo compleanno, falso negli altri casi.
*/

const isTodayMyBirthday = function() {
  const oggi = new Date();
  const giornoOggi = oggi.getDate();
  const meseOggi = oggi.getMonth();
  
  const giornoCompleanno = 29;
  const meseCompleanno = 1; // febbraio
  
  let isCompleanno = false;
  
  if (giornoOggi === giornoCompleanno && meseOggi === meseCompleanno) {
    isCompleanno = true;
  }
  
  return isCompleanno;
}

console.log(`Oggi è il mio compleanno? ${isTodayMyBirthday()}`);
console.log("Funzioni 10_____________________________________");

// Arrays & Oggetti

// NOTA: l'array "movies" usato in alcuni esercizi è definito alla fine di questo file

/* Questo array viene usato per gli esercizi. Non modificarlo. */

const movies = [
  {
    Title: "The Lord of the Rings: The Fellowship of the Ring",
    Year: "2001",
    imdbID: "tt0120737",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg",
  },

  {
    Title: "The Lord of the Rings: The Return of the King",
    Year: "2003",
    imdbID: "tt0167260",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWZlMTY3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  },
  {
    Title: "The Lord of the Rings: The Two Towers",
    Year: "2002",
    imdbID: "tt0167261",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNGE5MzIyNTAtNWFlMC00NDA2LWJiMjItMjc4Yjg1OWM5NzhhXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  },
  {
    Title: "Lord of War",
    Year: "2005",
    imdbID: "tt0399295",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTYzZWE3MDAtZjZkMi00MzhlLTlhZDUtNmI2Zjg3OWVlZWI0XkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
  },
  {
    Title: "Lords of Dogtown",
    Year: "2005",
    imdbID: "tt0355702",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNDBhNGJlOTAtM2ExNi00NmEzLWFmZTQtYTZhYTRlNjJjODhmXkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_SX300.jpg",
  },
  {
    Title: "The Lord of the Rings",
    Year: "1978",
    imdbID: "tt0077869",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BOGMyNWJhZmYtNGQxYi00Y2ZjLWJmNjktNTgzZWJjOTg4YjM3L2ltYWdlXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_SX300.jpg",
  },
  {
    Title: "Lord of the Flies",
    Year: "1990",
    imdbID: "tt0100054",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BOTI2NTQyODk0M15BMl5BanBnXkFtZTcwNTQ3NDk0NA@@._V1_SX300.jpg",
  },
  {
    Title: "The Lords of Salem",
    Year: "2012",
    imdbID: "tt1731697",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjA2NTc5Njc4MV5BMl5BanBnXkFtZTgwNTYzMTcwOQ@@._V1_SX300.jpg",
  },
  {
    Title: "Greystoke: The Legend of Tarzan, Lord of the Apes",
    Year: "1984",
    imdbID: "tt0087365",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTM5MzcwOTg4MF5BMl5BanBnXkFtZTgwOTQwMzQxMDE@._V1_SX300.jpg",
  },
  {
    Title: "Lord of the Flies",
    Year: "1963",
    imdbID: "tt0057261",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BOGEwYTlhMTgtODBlNC00ZjgzLTk1ZmEtNmNkMTEwYTZiM2Y0XkEyXkFqcGdeQXVyMzU4Nzk4MDI@._V1_SX300.jpg",
  },
  {
    Title: "The Avengers",
    Year: "2012",
    imdbID: "tt0848228",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Infinity War",
    Year: "2018",
    imdbID: "tt4154756",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Age of Ultron",
    Year: "2015",
    imdbID: "tt2395427",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTM4OGJmNWMtOTM4Ni00NTE3LTg3MDItZmQxYjc4N2JhNmUxXkEyXkFqcGdeQXVyNTgzMDMzMTg@._V1_SX300.jpg",
  },
  {
    Title: "Avengers: Endgame",
    Year: "2019",
    imdbID: "tt4154796",
    Type: "movie",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg",
  },
];

console.log("*********************Array & Oggetti******************");
/* ESERCIZIO 11
Scrivi una funzione chiamata "deleteProp" che riceve un oggetto e una stringa come parametri; deve ritornare l'oggetto fornito dopo aver eliminato
in esso la proprietà chiamata come la stringa passata come secondo parametro.
*/
const oggettoMe = {name: "Dobri", surname: "Dobrev", age: 37};

const deleteProp = function(oggetto, proprieta) {
  delete oggetto[proprieta];
  return oggetto;
}

console.log("Prima:",oggettoMe);
console.log("Dopo:",deleteProp(oggettoMe, "age"));
console.log("Array & Oggetti 11_____________________________________");

/* ESERCIZIO 12
  Scrivi una funzione chiamata "newestMovie" che trova il film più recente nell'array "movies" fornito.
*/

const newestMovie = function() {
  let filmPiuRecente = movies[0];
  
  for (let i = 1; i < movies.length; i++) {
    /* console.log(`Film: ${movies[i].Title}, Anno: ${movies[i].Year}`); // lista movie */
    if (parseInt(movies[i].Year) > parseInt(filmPiuRecente.Year)) {
      filmPiuRecente = movies[i];
    }
  }
  
  return filmPiuRecente;
}

console.log("Film piu recente:", newestMovie());
console.log("Array & Oggetti 12_____________________________________");


/* ESERCIZIO 13
  Scrivi una funzione chiamata countMovies che ritorna il numero di film contenuti nell'array "movies" fornito.
*/

const countMovies = function() {
  return movies.length;
}

console.log("Numero di film:", countMovies());
console.log("Array & Oggetti 13_____________________________________");


/* ESERCIZIO 14
  Scrivi una funzione chiamata "onlyTheYears" che crea un array con solamente gli anni di uscita dei film contenuti nell'array "movies" fornito.
*/

const onlyTheYears = function() {
  const anni = [];
  
  for (let i = 0; i < movies.length; i++) {
    anni.push(movies[i].Year);
  }
  
  return anni;
}

console.log("Anni dei film:", onlyTheYears());
console.log("Array & Oggetti 14_____________________________________");


/* ESERCIZIO 15
  Scrivi una funzione chiamata "onlyInLastMillennium" che ritorna solamente i film prodotto nel millennio scorso contenuti nell'array "movies" fornito.
*/

const onlyInLastMillennium = function() {
  const filmMillennioScorso = [];
  
  for (let i = 0; i < movies.length; i++) {
    if (parseInt(movies[i].Year) < 2000) {
      filmMillennioScorso.push(movies[i]);
    }
  }
  
  return filmMillennioScorso;
}

console.log("Film del millennio scorso:", onlyInLastMillennium());
console.log("Array & Oggetti 15_____________________________________");


/* ESERCIZIO 16
  Scrivi una funzione chiamata "sumAllTheYears" che ritorna la somma di tutti gli anni in cui sono stati prodotti i film contenuti nell'array "movies" fornito.
*/
const sumAllTheYears = function() {
  let somma = 0;
  
  for (let i = 0; i < movies.length; i++) {
    somma += parseInt(movies[i].Year);
  }
  
  return somma;
}

console.log("Somma di tutti gli anni:", sumAllTheYears());
console.log("Array & Oggetti 16_____________________________________");

/* ESERCIZIO 17
  Scrivi una funzione chiamata "searchByTitle" che riceve una stringa come parametro e ritorna i film nell'array "movies" fornito che la contengono nel titolo.
*/

const searchByTitle = function(parola) {
  const filmTrovati = [];
  
  for (let i = 0; i < movies.length; i++) {
    if (movies[i].Title.includes(parola)) {
      filmTrovati.push(movies[i]);
    }
  }
  
  return filmTrovati;
}

console.log("Film con 'Lord' nel titolo:", searchByTitle("Lord"));
console.log("Array & Oggetti 17_____________________________________");


/* ESERCIZIO 18
  Scrivi una funzione chiamata "searchAndDivide" che riceve una stringa come parametro e ritorna un oggetto contenente due array: "match" e "unmatch".
  "match" deve includere tutti i film dell'array "movies" fornito che contengono la stringa fornita all'interno del proprio titolo, mentre "unmatch" deve includere tutti i rimanenti.
*/
const searchAndDivide = function(parola) {
  const risultato = {
    match: [],
    unmatch: []
  };
  
  for (let i = 0; i < movies.length; i++) {
    if (movies[i].Title.includes(parola)) {
      risultato.match.push(movies[i]);
    } else {
      risultato.unmatch.push(movies[i]);
    }
  }
  
  return risultato;
}

console.log("Divisione film con 'Avengers':", searchAndDivide("Avengers"));
console.log("Array & Oggetti 18_____________________________________");


/* ESERCIZIO 19
  Scrivi una funzione chiamata "removeIndex" che riceve un numero come parametro e ritorna l'array "movies" fornito privo dell'elemento nella posizione ricevuta come parametro.
*/

const removeIndex = function(indice) {
  const nuovoArray = [];
  
  for (let i = 0; i < movies.length; i++) {
    if (i !== indice) {
      nuovoArray.push(movies[i]);
    }
  }
  
  return nuovoArray;
}

console.log("Array senza l'elemento in posizione 0:", removeIndex(0));
console.log("Array & Oggetti 19_____________________________________");

/* ESERCIZIO 20
  Scrivi una funzione per selezionare l'elemento dotato di id "container" all'interno della pagina.
*/
const selectContainer = function() {
  const container = document.getElementById("container");
  return container;
}
console.log("Container selezionato:", selectContainer());
console.log("DOM 20_____________________________________");

/* ESERCIZIO 21
  Scrivi una funzione per selezionare ogni tag <td> all'interno della pagina.
*/
const selectAllTd = function() {
  const tdElements = document.querySelectorAll("td");
  return tdElements;
}

console.log("TD selezionati:", selectAllTd());
console.log("DOM 21_____________________________________");

/* ESERCIZIO 22
  Scrivi una funzione che, tramite un ciclo, stampa in console il testo contenuto in ogni tag <td> all'interno della pagina.
*/
const printTdContent = function() {
  const tdElements = document.querySelectorAll("td");
  
  for (let i = 0; i < tdElements.length; i++) {
    console.log("Contenuto testo contenuto in ogni tag <td>: ",tdElements[i].textContent)  }
}

printTdContent(); // Esegue la funzione per mostrare i risultati
console.log("DOM 22_____________________________________");

/* ESERCIZIO 23
  Scrivi una funzione per aggiungere un background di colore rosso a ogni link all'interno della pagina.
*/
const addRedBackgroundToLinks = function() {
  const links = document.querySelectorAll("a");
  
  for (let i = 0; i < links.length; i++) {
    links[i].style.backgroundColor = "red";
  }
  
  return "Background rosso aggiunto";
}

console.log(addRedBackgroundToLinks());
console.log("DOM 23_____________________________________");

/* ESERCIZIO 24
  Scrivi una funzione per aggiungere un nuovo elemento alla lista non ordinata con id "myList".
*/
const addToMyList = function() {
  const lista = document.getElementById("myList");
  const nuovoElemento = document.createElement("li");
  nuovoElemento.innerHTML = "Nuovo elemento";
  lista.appendChild(nuovoElemento);
  const numeroElementi = lista.querySelectorAll("li").length;
  return `Elemento aggiunto alla lista: ${numeroElementi} elementi`;
}

console.log(addToMyList());
console.log("DOM 24_____________________________________");

/* ESERCIZIO 25
  Scrivi una funzione per svuotare la lista non ordinata con id "myList".
*/
const emptyMyList = function() {
  const lista = document.getElementById("myList");
  const numeroElementiPrima = lista.querySelectorAll("li").length;

  lista.innerHTML = "";
  
  return "Lista svuotata. Rimossi " + numeroElementiPrima + " elementi";
}

console.log(emptyMyList());
console.log("DOM 25_____________________________________");

/* ESERCIZIO 26
  Scrivi una funzione per aggiungere ad ogni tag <tr> la classe CSS "test"
*/
const addTestClassToTr = function() {
  const rige = document.querySelectorAll("tr");
  
  for (let i = 0; i < rige.length; i++) {
    rige[i].classList.add("test");
  }
  
  return "Classe 'test' aggiunta a " + rige.length + " rige della tabella";
}

console.log(addTestClassToTr());
console.log("DOM 26_____________________________________");

// [EXTRA] JS Avanzato

/* ESERCIZIO 27
  Crea una funzione chiamata "halfTree" che riceve un numero come parametro e costruisce un mezzo albero di "*" (asterischi) dell'altezza fornita.

  Esempio:
  halfTree(3)

  *
  **
  ***

*/

/* ESERCIZIO 28
  Crea una funzione chiamata "tree" che riceve un numero come parametro e costruisce un albero di "*" (asterischi) dell'altezza fornita.

  Esempio:
  tree(3)

    *
   ***
  *****

*/

/* ESERCIZIO 29
  Crea una funzione chiamata "isItPrime" che riceve un numero come parametro e ritorna true se il numero fornito è un numero primo.
*/
