import express from "express";
import connectionPool from "../utils/db.mjs";

const router = express.Router();

// ✅ Vote Question
router.post("/questions/:questionId/vote", async (req, res) => {
    const { vote } = req.body;
    const { questionId } = req.params;

    if (![1, -1].includes(vote)) {
        return res.status(400).json({ message: "Invalid vote value." });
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
            `INSERT INTO question_votes (question_id, vote) VALUES ($1, $2)`,
            [questionId, vote]
        );
        res.json({ message: "Vote on the question has been recorded successfully." });
    } catch (err) {
        res.status(500).json({ message: "Unable to vote question." });
    }
});

// ✅ Vote Answer
router.post("/answers/:answerId/vote", async (req, res) => {
    const { vote } = req.body;
    const { answerId } = req.params;

    if (![1, -1].includes(vote)) {
        return res.status(400).json({ message: "Invalid vote value." });
    }

    try {
        const aCheck = await connectionPool.query(
            `SELECT id FROM answers WHERE id=$1`,
            [answerId]
        );
        if (aCheck.rowCount === 0) {
            return res.status(404).json({ message: "Answer not found." });
        }

        await connectionPool.query(
            `INSERT INTO answer_votes (answer_id, vote) VALUES ($1, $2)`,
            [answerId, vote]
        );
        res.json({ message: "Vote on the answer has been recorded successfully." });
    } catch (err) {
        res.status(500).json({ message: "Unable to vote answer." });
    }
});

export default router;
