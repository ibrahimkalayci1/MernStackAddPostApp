import Post from "../models/post.js";

export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(getPosts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPost = async (req, res) => {
  try {
    const newPost = await Post.create(req.body);

    res.status(201).json(newPost)

    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    
    const update = await Post.findByIdAndUpdate(
      id,
      req.body,{new:true});

    res.status(200).json(update)
  } catch (error) {
    
    res.status(500).json({ message: error.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    await Post.findByIdAndDelete(id);
    res.status(200).json({message: "Silme İşlemi Başarılı"})
  }
  catch (error) {
    res.status(500).json({message:error.message})
  }
};

