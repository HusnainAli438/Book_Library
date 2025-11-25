const express = require('express');
const books = require("./booksdb.js");
const isValid = require("./auth_users.js").isValid;
const users = require("./auth_users.js").users;
const public_users = express.Router();

// Register a new user
public_users.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
    }

    if (isValid(username)) {
        users.push({ username, password });
        return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
        return res.status(409).json({ message: "Username already exists" });
    }
});

// Get all books
public_users.get('/', async (req, res) => {
    try {
        return res.status(200).json(books);
    } catch (error) {
        return res.status(500).json({ message: "Error fetching books" });
    }
});

// Get book details by ISBN
public_users.get('/isbn/:isbn', async (req, res) => {
    try {
        const isbn = req.params.isbn;
        const book = books[isbn];
        if (book) {
            return res.status(200).json(book);
        }
        return res.status(404).json({ message: "Book not found" });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching book" });
    }
});

// Get book details by author
public_users.get('/author/:author', async (req, res) => {
    try {
        const authorBooks = Object.values(books).filter(
            book => book.author.toLowerCase() === req.params.author.toLowerCase()
        );
        if (authorBooks.length > 0) {
            return res.status(200).json(authorBooks);
        }
        return res.status(404).json({ message: "No books found for this author" });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching books" });
    }
});

// Get book details by title
public_users.get('/title/:title', async (req, res) => {
    try {
        const titleBooks = Object.values(books).filter(
            book => book.title.toLowerCase().includes(req.params.title.toLowerCase())
        );
        if (titleBooks.length > 0) {
            return res.status(200).json(titleBooks);
        }
        return res.status(404).json({ message: "No books found with this title" });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching books" });
    }
});

// Get book reviews by ISBN
public_users.get('/review/:isbn', async (req, res) => {
    try {
        const isbn = req.params.isbn;
        const book = books[isbn];
        if (book) {
            return res.status(200).json(book.reviews);
        }
        return res.status(404).json({ message: "Book not found" });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching reviews" });
    }
});

// Task 10: Get all books using async callback
public_users.get('/async/books', async (req, res) => {
    try {
        setTimeout(() => {
            return res.status(200).json(books);
        }, 1000);
    } catch (error) {
        return res.status(500).json({ message: "Error fetching books" });
    }
});

// Task 11: Search by ISBN using Promises
public_users.get('/promise/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    new Promise((resolve, reject) => {
        const book = books[isbn];
        if (book) {
            resolve(book);
        } else {
            reject("Book not found");
        }
    })
    .then(book => res.status(200).json(book))
    .catch(error => res.status(404).json({ message: error }));
});

// Task 12: Search by Author using async/await
public_users.get('/async/author/:author', async (req, res) => {
    try {
        const authorBooks = await new Promise((resolve) => {
            const filtered = Object.values(books).filter(
                book => book.author.toLowerCase() === req.params.author.toLowerCase()
            );
            resolve(filtered);
        });
        if (authorBooks.length > 0) {
            return res.status(200).json(authorBooks);
        }
        return res.status(404).json({ message: "No books found for this author" });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching books" });
    }
});

// Task 13: Search by Title using async/await
public_users.get('/async/title/:title', async (req, res) => {
    try {
        const titleBooks = await new Promise((resolve) => {
            const filtered = Object.values(books).filter(
                book => book.title.toLowerCase().includes(req.params.title.toLowerCase())
            );
            resolve(filtered);
        });
        if (titleBooks.length > 0) {
            return res.status(200).json(titleBooks);
        }
        return res.status(404).json({ message: "No books found with this title" });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching books" });
    }
});

module.exports.general = public_users;