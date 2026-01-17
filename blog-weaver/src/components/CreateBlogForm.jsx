import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const categories = [
  { value: "FINANCE", label: "Finance" },
  { value: "CAREER", label: "Career" },
  { value: "TECH", label: "Technology" },
  { value: "SKILLS", label: "Skills" },
  { value: "REGULATIONS", label: "Regulations" },
];

const createBlog = async (blogData) => {
  const response = await fetch("http://localhost:3001/api/blogs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...blogData,
      date: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to create blog");
  }

  return response.json();
};

const CreateBlogForm = ({ onSuccess }) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    category: [],
    coverImage: "",
  });

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      toast({
        title: "Blog created!",
        description: "Your blog post has been published successfully.",
      });
      onSuccess?.();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create blog",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.content || formData.category.length === 0) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    mutation.mutate(formData);
  };

  const handleCategoryChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      category: prev.category.includes(value)
        ? prev.category.filter((c) => c !== value)
        : [...prev.category, value],
    }));
  };

  return (

    <form
  onSubmit={handleSubmit}
  className="flex flex-col h-full space-y-4 max-h-[80vh] overflow-y-auto px-1 sm:px-2 md:px-0"
>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
    {/* Title */}
    <div className="space-y-2 md:col-span-2">
      <Label htmlFor="title">Title *</Label>
      <Input
        id="title"
        placeholder="Enter blog title..."
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
      />
    </div>

    {/* Category */}
    <div className="space-y-2">
      <Label htmlFor="category">Category *</Label>
      <Select onValueChange={handleCategoryChange}>
        <SelectTrigger>
          <SelectValue placeholder="Select categories">
            {formData.category.length > 0
              ? formData.category.join(", ")
              : "Select categories"}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {categories.map((cat) => (
            <SelectItem key={cat.value} value={cat.value}>
              <span
                className={
                  formData.category.includes(cat.value)
                    ? "font-semibold text-primary"
                    : ""
                }
              >
                {cat.label} {formData.category.includes(cat.value) && "✓"}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>

    {/* Cover Image */}
    <div className="space-y-2">
      <Label htmlFor="coverImage">Cover Image URL</Label>
      <Input
        id="coverImage"
        placeholder="https://example.com/image.jpg"
        value={formData.coverImage}
        onChange={(e) =>
          setFormData({ ...formData, coverImage: e.target.value })
        }
      />
    </div>

    {/* Description */}
    <div className="space-y-2 md:col-span-2">
      <Label htmlFor="description">Description *</Label>
      <Textarea
        id="description"
        placeholder="A short summary of your blog..."
        rows={3}
        className="resize-none"
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
      />
    </div>

    {/* Content */}
    <div className="space-y-2 md:col-span-2">
      <Label htmlFor="content">Content *</Label>
      <Textarea
        id="content"
        placeholder="Write your blog content here..."
        rows={4}
        className="resize-none"
        value={formData.content}
        onChange={(e) =>
          setFormData({ ...formData, content: e.target.value })
        }
      />
    </div>
  </div>

  {/* Actions */}
  <div className="sticky bottom-0 bg-background/95 backdrop-blur border-t border-border mt-4 pt-3 pb-2 flex flex-col sm:flex-row justify-end gap-3">
    <Button
      type="button"
      variant="outline"
      onClick={() => onSuccess?.()}
      className="w-full sm:w-auto"
    >
      Cancel
    </Button>
    <Button
      type="submit"
      disabled={mutation.isPending}
      className="w-full sm:w-auto"
    >
      {mutation.isPending ? "Publishing..." : "Publish Blog"}
    </Button>
  </div>
</form>

  );
};

export default CreateBlogForm;