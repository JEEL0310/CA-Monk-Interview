const BlogCardSkeleton = () => {
  return (
    <div className="rounded-lg p-4 bg-card border-l-4 border-l-transparent animate-pulse">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded bg-muted"></div>
          <div className="h-5 w-16 rounded-full bg-muted"></div>
        </div>
        <div className="h-4 w-16 rounded bg-muted"></div>
      </div>

      <div className="h-5 w-3/4 rounded bg-muted mb-2"></div>
      <div className="h-4 w-full rounded bg-muted mb-1"></div>
      <div className="h-4 w-2/3 rounded bg-muted mb-3"></div>

      <div className="flex gap-1.5">
        <div className="h-5 w-14 rounded bg-muted"></div>
        <div className="h-5 w-12 rounded bg-muted"></div>
      </div>
    </div>
  );
};

export default BlogCardSkeleton;