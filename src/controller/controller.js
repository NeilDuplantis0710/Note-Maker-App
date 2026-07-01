import userModel from "../model/model.js";

async function getAllNotes(req, res) {
    try {
        const notes = await userModel.find();
        res.json({
            success: true,
            message: "All notes fetched successfully",
            data: notes
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

async function createNote(req, res) {
    const body = req.body;
    const notes = await userModel.create(body);
    try {
        res.json({
            success: true,
            message: "Note created successfully",
            data: notes
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

async function deleteNote(req, res) {
    const body = req.params.id;
    const notes = await userModel.findByIdAndDelete(body);
    try{
        res.json({
            success: true,
            message: "Note deleted successfully",
            data: notes
        })
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
}

async function updateNote(req, res) {
    const body = req.params.id;
    const notes = await userModel.findByIdAndUpdate(req.params.id, req.body)
    const updatedNotes = await userModel.findById(body);
    try{
        res.json({
            success: true,
            message: "Note updated successfully",
            data: updatedNotes
        })
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
}

export { getAllNotes, createNote, deleteNote, updateNote };
