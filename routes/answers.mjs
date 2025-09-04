import express from "express";
import connectionPool from "../utils/db.mjs";

const router = express.Router({ mergeParams: true });

// ✅ Create Answer
router.post("/", async (req, res) => {
    const { content } = req.body;
    const { questionId } = req.params;

    if (!content || content.length > 300) {
        return res.status(400).json({ message: "Invalid request data." });
    }

    try {
        const qCheck = await connectionPool.query(
            `SELECT id FROM questions WHERE id=$1`,
            [questionId]
        );
        if (qCheck.rowCount === 0) {
            return res.status(404).json({ message: "Question not found." });
        }

        await connectionPool.query(
            `INSERT INTO answers (question_id, content) VALUES ($1, $2)`,
            [questionId, content]
        );
        res.status(201).json({ message: "Answer created successfully." });
    } catch (err) {
        res.status(500).json({ message: "Unable to create answers." });
    }
});

// ✅ Get answers for a question
router.get("/", async (req, res) => {
    try {
        const { questionId } = req.params;
        const qCheck = await connectionPool.query(
            `SELECT id FROM questions WHERE id=$1`,
            [questionId]
        );
        if (qCheck.rowCount === 0) {
            return res.status(404).json({ message: "Question not found." });
        }

        const answers = await connectionPool.query(
            `SELECT * FROM answers WHERE question_id=$1`,
            [questionId]
        );
        res.json({ data: answers.rows });
    } catch (err) {
        res.status(500).json({ message: "Unable to fetch answers." });
    }
});

// ✅ Delete answers for a question
router.delete("/", async (req, res) => {
    try {
        const { questionId } = req.params;
        const qCheck = await connectionPool.query(
            `SELECT id FROM questions WHERE id=$1`,
            [questionId]
        );
        if (qCheck.rowCount === 0) {
            return res.status(404).json({ message: "Question not found." });
        }

        await connectionPool.query(`DELETE FROM answers WHERE question_id=$1`, [
            questionId,
        ]);
        res.json({
            message: "All answers for the question have been deleted successfully.",
        });
    } catch (err) {
        res.status(500).json({ message: "Unable to delete answers." });
    }
});

export default router;
