const Blog = require("../models/Blog");

// GET /api/blogs
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ date: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blogs" });
  }
};

// GET /api/blogs/:id
// const getBlogById = async (req, res) => {
//   try {
//     const blog = await Blog.findById(req.params.id);
//     if (!blog) {
//       return res.status(404).json({ message: "Blog not found" });
//     }
//     res.json(blog);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch blog" });
//   }
// };

const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findOne({ id: req.params.id });
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blog" });
  }
};


// POST /api/blogs
const createBlog = async (req, res) => {
  try {
    const { title, category, description, coverImage, content } = req.body;

    if (!title || !category || !description || !coverImage || !content) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newBlog = await Blog.create({
      title,
      category,
      description,
      coverImage,
      content,
      date: new Date(),
    });

    res.status(201).json(newBlog);
  } catch (error) {
    res.status(500).json({ message: "Failed to create blog" });
  }
};

module.exports = {
  getAllBlogs,
  getBlogById,
  createBlog,
};
