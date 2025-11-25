let books = [

    { title: "Władca Pierścieni", author: "J.R.R. Tolkien", year: 1954, available: true, rating: 5 },

    { title: "1984", author: "George Orwell", year: 1949, available: false, rating: 4 },

    { title: "Hobbit", author: "J.R.R. Tolkien", year: 1937, available: true, rating: 5 },

    { title: "Folwark zwierzęcy", author: "George Orwell", year: 1945, available: true, rating: 4 },

    { title: "Duma i uprzedzenie", author: "Jane Austen", year: 1813, available: false, rating: 4 },

    { title: "Harry Potter", author: "J.K. Rowling", year: 1997, available: true, rating: 5 },

    { title: "Miasteczko Twin Peaks", author: "Mark Frost", year: 1990, available: true, rating: 3 }

];

for(let i = 0; i < books.length; i++) {
    if(books[i].available) {
        console.log("Tytul: " + books[i].title + ", Autor: " + books[i].author + ", Rok: " + books[i].year + ", Dostepnosc: " + books[i].available + ", Ocena: " + books[i].rating);
    }
}
console.log( );
let dostepne = 0;
let niedostepne = 0;
for(let j = 0; j < books.length; j++) {

    if(books[j].available === true) {
        dostepne++;
    } else{
        niedostepne++;
    }
}

console.log("Dostepne ksiazki: " + dostepne);
console.log("Niedostepne ksiazki: " + niedostepne);

console.log( );
let searchAuthor =  "George Orwell";
let k = 0;
while(k < books.length){
    if(books[k].author === searchAuthor){
        console.log("Ksiazka " + books[k].title + " ma tego autora, zostala wydana w roku " + books[k].year);
    }
k++;
}

console.log( );

for(let x = 0; x < books.length; x++){
    if(books[x].year < 1950 ) {
        console.log(books[x].title + " klasyka");
    } else if(books[x].year >= 1950 && books[x].year < 1990 ) {
        console.log(books[x].title + " stare wydanie");
    } else if(books[x].year >= 1990 ) {
        console.log(books[x].title + " nowosc");
    }
}
