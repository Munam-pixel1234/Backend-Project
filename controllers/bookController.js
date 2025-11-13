import Book from "../models/Book.js";

// GET all books (public)
export const getAllBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

// GET book by ID (public)
export const getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
};

// CREATE new book (protected)
export const createBook = async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json(book);
};

// UPDATE book (protected)
export const updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
};

// DELETE book (protected)
export const deleteBook = async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json({ message: "Book deleted successfully" });
};
