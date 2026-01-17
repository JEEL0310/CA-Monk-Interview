import { useQuery } from "@tanstack/react-query";
import BlogCard from "./BlogCard";
import BlogCardSkeleton from "./BlogCardSkeleton";

const fetchBlogs = async () => {
  const response = await fetch("http://localhost:3001/api/blogs");
  if (!response.ok) {
    throw new Error("Failed to fetch blogs");
  }
  return response.json();
};

const BlogList = ({ selectedBlogId, onSelectBlog }) => {
  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <BlogCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-destructive bg-destructive/10 rounded-lg">
        <p className="font-medium mb-1">Failed to load blogs</p>
        <p className="text-sm">{error.message}</p>
        <p className="text-xs mt-2 text-muted-foreground">
          Make sure JSON Server is running on port 3001
        </p>
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        <p className="text-lg mb-2">📝</p>
        <p>No blogs yet. Create your first one!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {blogs.map((blog) => (
        <BlogCard
          key={blog._id}
          blog={blog}
          isActive={blog._id === selectedBlogId}
          onClick={() => onSelectBlog(blog._id)}
        />
      ))}
    </div>
  );
};

export default BlogList;