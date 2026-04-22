const { Book } = require('../models')

const index = async (req, res) => {
    const data = await Book.findAll()

    if (data?.length > 0) {
        return res.json({
            message: "Books fetch success!",
            data
        })
    }

    res.status(404).json({
        message: "data not found!",
        error: data
    })
}

const detail = async (req, res) => {
    const id = req?.params?.id
    const data = await Book.findByPk(id)

    if (data) {
        return res.json({
            message: "Book fetch success!",
            data
        })
    }

    res.status(404).json({
        message: "data not found!",
        error: data
    })
}

const store = async (req, res) => {
    try {
        const { book_name, category_name, qty, author, year } = req?.body
        const data = await Book.create({
            book_name,
            category_name,
            qty,
            author,
            year
        })

        return res.json({
            message: "Book store success!",
            data
        })
    } catch (e) {
        res.status(500).json({
            message: "DB ERROR",
            error: e.message || e
        })
    }
}

const update = async (req, res) => {
    try {
        const id = req?.params?.id
        const { book_name, category_name, qty, author, year } = req?.body
        const book = await Book.findByPk(id)

        if (!book) {
            return res.status(404).json({
                message: "Book not found!"
            })
        }

        const updated = await book.update({
            book_name,
            category_name,
            qty,
            author,
            year
        })

        res.json({
            message: "Book update success!",
            data: updated
        })
    } catch (e) {
        res.status(500).json({
            message: "DB ERROR",
            error: e.message || e
        })
    }
}

const destroy = async (req, res) => {
    try {
        const id = req?.params?.id
        const book = await Book.findByPk(id)

        if (!book) {
            return res.status(404).json({
                message: "Book not found!"
            })
        }

        await book.destroy()
        res.json({
            message: "Book delete success!"
        })
    } catch (e) {
        res.status(500).json({
            message: "DB ERROR",
            error: e.message || e
        })
    }
}

module.exports = {
    index,
    detail,
    store,
    update,
    destroy
}
