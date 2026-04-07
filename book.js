const fs = require('fs');

const fileName = 'books.json';

let bookData = [];

console.log("Print Books Array");

function addBook(name, author, price, publisher, year) {

    let book = {
        book_name: name,
        book_author: author,
        book_price: price,
        book_publisher: publisher,
        book_year: year
    };

    bookData.push(book);

    fs.writeFileSync(fileName, JSON.stringify(bookData, null, 2));

    console.log("Book added successfully");
}

addBook("NodeJS Basics", "Ryan Dahl", 500, "Tech Press", 2022);
addBook("JavaScript Guide", "Brendan Eich", 450, "Web Publisher", 2021);
addBook("DBMS Guide", "Harsh Satputa", 560, "data scraping", 2025);

console.log(
    "Print array and check data = " +
    JSON.stringify(bookData, null, 2)
);