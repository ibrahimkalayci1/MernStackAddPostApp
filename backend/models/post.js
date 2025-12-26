import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: true,
      trim: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    
    description: {
      type: String,
      required: true,
      trim:true
    },
    date: {
      type: Date,
      default: new Date() 
    },
  },
);

const Post = mongoose.model("Post", postSchema);

export default Post;
