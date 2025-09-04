import express from "express";
import connectionPool from "../utils/db.mjs";

const router = express.Router();

// ✅ Search questions 
router.get("/search", async (req, res) => {
    const { title, category } = req.query;
    if (!title && !category) {
        return res.status(400).json({ message: "Invalid search parameters." });
    }
    try {
        const result = await connectionPool.query(
            `SELECT * FROM questions WHERE title ILIKE $1 OR category ILIKE $2`,
            [`%${title || ""}%`, `%${category || ""}%`]
        );
        res.status(200).json({ data: result.rows });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Unable to fetch questions." });
    }
});

// ✅ Create Question
router.post("/", async (req, res) => {
    const { title, description, category } = req.body;
    if (!title || !description || !category) {
        return res.status(400).json({ message: "Invalid request data." });
    }
    try {
        await connectionPool.query(
            `INSERT INTO questions (title, description, category) VALUES ($1, $2, $3)`,
            [title, description, category]
        );
        res.status(201).json({ message: "Question created successfully." });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Unable to create question." });
    }
});

// ✅ Get all questions
router.get("/", async (req, res) => {
    try {
        const results = await connectionPool.query(`SELECT * FROM questions`);
        res.status(200).json({ data: results.rows });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Unable to fetch questions." });
    }
});

// ✅ Get question by ID
router.get("/:id", async (req, res) => {
    try {
        const result = await connectionPool.query(
            `SELECT * FROM questions WHERE id = $1`,
            [req.params.id]
        );
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Question not found." });
        }
        res.status(200).json({ data: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Unable to fetch questions." });
    }
});

// ✅ Update question
router.put("/:id", async (req, res) => {
    const { title, description, category } = req.body;
    if (!title || !description || !category) {
        return res.status(400).json({ message: "Invalid request data." });
    }
    try {
        const result = await connectionPool.query(
            `UPDATE questions SET title=$1, description=$2, category=$3 WHERE id=$4`,
            [title, description, category, req.params.id]
        );
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Question not found." });
        }
        res.json({ message: "Question updated successfully." });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Unable to fetch questions." });
    }
});

// ✅ Delete question
router.delete("/:id", async (req, res) => {
    try {
        const result = await connectionPool.query(
            `DELETE FROM questions WHERE id = $1`,
            [req.params.id]
        );
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Question not found." });
        }
        res.json({ message: "Question post has been deleted successfully." });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Unable to delete question." });
    }
});

export default router;
