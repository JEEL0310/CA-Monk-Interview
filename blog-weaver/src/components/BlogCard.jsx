import { formatDistanceToNow } from "date-fns";
import {
  TrendingUp,
  Briefcase,
  Laptop,
  Target,
  ClipboardList,
  Cpu,
  FileText,
} from "lucide-react";
const getCategoryIcon = (category) => {
  const icons = {
    FINANCE: TrendingUp,
    CAREER: Briefcase,
    TECH: Laptop,
    SKILLS: Target,
    REGULATIONS: ClipboardList,
    TECHNOLOGY: Cpu,
    other: FileText,
  };
  return icons[category] || FileText;
};

const getCategoryClass = (category) => {
  const classes = {
    FINANCE: "category-finance",
    CAREER: "category-career",
    TECH: "category-tech",
    SKILLS: "category-skills",
    REGULATIONS: "category-regulations",
    TECHNOLOGY: "category-tech",
  };
  return classes[category] || "category-finance";
};

const BlogCard = ({ blog, isActive, onClick }) => {
  const timeAgo = formatDistanceToNow(new Date(blog.date), { addSuffix: true });
  const primaryCategory = Array.isArray(blog.category)
    ? blog.category[0]
    : blog.category;

  const Icon = getCategoryIcon(primaryCategory);

  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-lg p-4 transition-all duration-200 hover:shadow-md ${
        isActive
          ? "border-l-4 border-l-primary bg-card shadow-sm"
          : "border-l-4 border-l-transparent bg-card/50 hover:bg-card"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-muted-foreground" />
          <span className={`category-badge ${getCategoryClass(primaryCategory)}`}>
            {primaryCategory}
          </span>
        </div>
        <span className="text-xs text-muted-foreground whitespace-nowrap">
          {timeAgo}
        </span>
      </div>

      <h3 className="font-semibold text-foreground mb-1.5 line-clamp-2">
        {blog.title}
      </h3>

      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
        {blog.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {(Array.isArray(blog.category) ? blog.category : [blog.category])
          .slice(0, 2)
          .map((cat, idx) => (
            <span
              key={idx}
              className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border border-border text-muted-foreground"
            >
              {cat.charAt(0) + cat.slice(1).toLowerCase()}
            </span>
          ))}
      </div>
    </div>
  );
};

export default BlogCard;
