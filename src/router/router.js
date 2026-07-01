import { Router } from "express";
import { getAllNotes, createNote, deleteNote, updateNote} from "../controller/controller.js"
const userRouter = Router();

userRouter.get("/greet", (req, res) => {
    console.log("Greetings launched")
    res.send("Greetings!!!!")
})

userRouter.get("/getAllNotes", getAllNotes);
userRouter.post("/createNote", createNote);
userRouter.delete("/:id", deleteNote);
userRouter.patch("/:id", updateNote);

export default userRouter;
