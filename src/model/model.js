import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    title: String,
    content: String,
})

const userModel = mongoose.model("User", userSchema);
export default userModel;