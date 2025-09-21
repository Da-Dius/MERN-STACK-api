const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

//Create
router.post('/', async (req, res) => {
    try {
        const book = new Book(req.body);
        await book.save();
        res.status(201).send(book);
    } catch (error) {
        res.status(400).send(err);
    }
});

// Read all
router.get('/', async (req, res) => {
    try {
        const books = await Book.find();
        res.send(books);
    } catch (error) {
        res.status(400).send(err);
    }
});

// Read one
router.get('/:id', async (req, res) => {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).send({ message: 'Not found' });
    res.send(book);
});

// Update
router.put('/:id', async (req, res) => {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    if (!book) return res.status(404).send({ message: 'Not found' });
    res.send(book);
});

// Delete
router.delete('/:id', async (req, res) => {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).send({ message: 'Not found' });
});


module.exports = router;