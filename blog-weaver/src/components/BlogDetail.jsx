import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Share2, ThumbsUp, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const fetchBlogById = async (id) => {
  const res = await fetch(`http://localhost:3001/api/blogs/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch blog");
  }
  return res.json();
};

const BlogDetailSkeleton = () => (
  <div className="animate-pulse">
    <Skeleton className="w-full h-64 md:h-80 rounded-xl mb-6" />
    <div className="flex items-center gap-3 mb-3">
      <Skeleton className="h-5 w-20" />
      <Skeleton className="h-4 w-24" />
    </div>
    <Skeleton className="h-10 w-3/4 mb-4" />
    <Skeleton className="h-10 w-32 mb-6" />
    <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg mb-6">
      <div className="text-center">
        <Skeleton className="h-4 w-16 mx-auto mb-1" />
        <Skeleton className="h-5 w-20 mx-auto" />
      </div>
      <div className="text-center">
        <Skeleton className="h-4 w-16 mx-auto mb-1" />
        <Skeleton className="h-5 w-12 mx-auto" />
      </div>
      <div className="text-center">
        <Skeleton className="h-4 w-16 mx-auto mb-1" />
        <Skeleton className="h-5 w-24 mx-auto" />
      </div>
    </div>
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-4 w-3/4" />
  </div>
);

const BlogDetail = ({ blogId }) => {
  const { data: blog, isLoading, error } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => fetchBlogById(blogId),
    enabled: !!blogId,
  });

  if (!blogId) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px] text-muted-foreground">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-lg">Select a blog to read</p>
        </div>
      </div>
    );
  }

  if (isLoading) return <BlogDetailSkeleton />;

  if (error) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px] text-destructive">
        <div className="text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <p className="text-lg">Failed to load blog</p>
          <p className="text-sm text-muted-foreground">{error.message}</p>
        </div>
      </div>
    );
  }

  const categories = Array.isArray(blog.category)
    ? blog.category
    : [blog.category];

  const formattedDate = format(new Date(blog.date), "MMM dd, yyyy");

  return (
    <article className="animate-fade-in">
      {blog.coverImage && (
        <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden mb-6">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="flex items-center gap-3 mb-3">
        <span className="text-sm font-medium text-primary uppercase">
          {categories[0]}
        </span>
        <span className="text-sm text-muted-foreground">• 5 min read</span>
      </div>

      <h1 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight">
        {blog.title}
      </h1>

      <Button size="sm" className="gap-2 mb-6">
        <Share2 className="h-4 w-4" />
        Share Article
      </Button>

      <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg mb-6 text-center">
        <div>
          <p className="text-xs text-muted-foreground uppercase mb-1">Category</p>
          <p className="text-sm font-medium text-foreground">
            {categories.join(" & ")}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase mb-1">Read Time</p>
          <p className="text-sm font-medium text-foreground">5 Mins</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase mb-1">Date</p>
          <p className="text-sm font-medium text-foreground">
            {formattedDate}
          </p>
        </div>
      </div>

      <div className="prose prose-slate max-w-none">
        <p className="text-muted-foreground leading-relaxed mb-6">
          {blog.description}
        </p>

        <div className="text-foreground leading-relaxed whitespace-pre-wrap">
          {blog.content}
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
            <span className="text-sm font-medium">AM</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              Written by Author
            </p>
            <p className="text-xs text-muted-foreground">Financial Analyst</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <ThumbsUp className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <MessageSquare className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
};

export default BlogDetail;
