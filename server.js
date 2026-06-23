const express=require("express");
const fs=require("fs");
const path=require("path");

const app=express();
app.use(express.urlencoded({extended: true}));

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

const filePath = path.join(__dirname, "books.json");

app.get("/", (req, res)=>{
    fs.readFile(filePath, "utf-8", (err, data)=>{
        if (err) {
        return res.send("Error reading file");
        }
        const books=JSON.parse(data);
        res.render("home",{books});
    });
    
});

app.get("/books/new", (req, res)=>{
    res.render("addBook");
});

app.post("/books", (req, res)=>{
    const { title, author, category, imageUrl, description } = req.body;
    fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
        return res.send("Error reading file");
    }
    const books = JSON.parse(data);
    const newId = books.length > 0 ? books[books.length - 1].id + 1 : 1;
    const newBook = {
        id: newId,
        title,
        author,
        category,
        imageUrl,
        description
        };
    books.push(newBook);
    const updatedBooks = JSON.stringify(books, null, 2);
    fs.writeFile(filePath, updatedBooks, (err) => {
    if (err) {
        return res.send("Error writing file");
    }
    res.redirect(`/books/${newId}`);
        });
    });
});

app.get("/books/:id", (req, res)=>{
    const id = Number(req.params.id);
    fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
        return res.send("Error reading file");
    }
    const books = JSON.parse(data);
    const book = books.find(book => book.id === id);
    if (!book) {
            return res.send("Book not found");
        }
    res.render("viewBook", { book });
    });
});

app.get("/books/:id/edit", (req, res)=>{
    const id = Number(req.params.id);
    fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
        return res.send("Error reading file");
    }
    const books = JSON.parse(data);
    const book = books.find(book => book.id === id);
    if (!book) {
            return res.send("Book not found");
        }
    res.render("editBook", { book });
    });
});

app.post("/books/:id/update", (req, res)=>{
    const { title, author, category, imageUrl, description } = req.body;
    const id = Number(req.params.id);
    fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
        return res.send("Error reading file");
    }
    const books = JSON.parse(data);
    const book = books.find(book => book.id === id);
    if (!book) {
            return res.send("Book not found");
        }
    book.title = title;
    book.author = author;
    book.category = category;
    book.imageUrl = imageUrl;
    book.description = description;
    const updatedBooks = JSON.stringify(books, null, 2);
    fs.writeFile(filePath, updatedBooks, (err) => {
    if (err) {
        return res.send("Error writing file");
    }
    res.redirect(`/books/${id}`);
        });
    });
});

app.post("/books/:id/delete", (req, res)=>{
    const id = Number(req.params.id);
    fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
        return res.send("Error reading file");
    }
    const books = JSON.parse(data);
    const book = books.find(book => book.id === id);
    if (!book) {
            return res.send("Book not found");
        }
    const updatedBooks = books.filter(book => book.id !== id);
    const dataToWrite = JSON.stringify(updatedBooks, null, 2);
    fs.writeFile(filePath, dataToWrite, (err) => {
    if (err) {
        return res.send("Error writing file");
    }
    res.redirect("/");
        });
    });
});

const PORT=process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log(`Server is listening on port ${PORT}`);
});

