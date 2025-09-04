import express from "express";
import questionsRouter from "./routes/questions.mjs";
import answersRouter from "./routes/answers.mjs";
import votesRouter from "./routes/votes.mjs";

const app = express();
const port = 4000;

app.use(express.json());

// ✅ Routes
app.use("/questions", questionsRouter);
app.use("/questions/:questionId/answers", answersRouter);
app.use("/", votesRouter);

// ✅ Test API
app.get("/test", (req, res) => {
  res.json({ message: "Server API is working 🚀" });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
