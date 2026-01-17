import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Plus, Menu } from "lucide-react";
import CreateBlogForm from "./CreateBlogForm";

const Header = () => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50  w-full border-b border-border bg-background/65 backdrop-blur supports-[backdrop-filter]:bg-background/30">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo + Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Mobile Sidebar Trigger */}
          <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
            <SheetTrigger asChild>
              <button className="md:hidden flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <span className="text-sm font-bold text-primary-foreground">CA</span>
                </div>
                <span className="text-lg font-semibold text-foreground">CA MONK</span>
              </button>
            </SheetTrigger>

            <SheetContent side="left" className="w-[280px] sm:w-[320px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <span className="text-sm font-bold text-primary-foreground">CA</span>
                  </div>
                  CA MONK
                </SheetTitle>
              </SheetHeader>

              <nav className="mt-6 flex flex-col gap-4">
                {["Tools", "Practice", "Events", "Job Board", "Points"].map((item) => (
                  <a
                    key={item}
                    href="#"
                    onClick={() => setIsSidebarOpen(false)}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-border">
                <Button variant="outline" size="sm" className="w-full">
                  Profile
                </Button>
              </div>
            </SheetContent>
          </Sheet>

          {/* Desktop Logo (no sidebar) */}
          <div className="hidden md:flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">CA</span>
            </div>
            <span className="text-lg font-semibold text-foreground">CA MONK</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {["Tools", "Practice", "Events", "Job Board", "Points"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2">
                <Plus className="h-4 w-4" />
                New Blog
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle className="font-serif text-xl">
                  Create New Blog
                </DialogTitle>
              </DialogHeader>
              <CreateBlogForm onSuccess={() => setIsCreateOpen(false)} />
            </DialogContent>
          </Dialog>

          <Button variant="outline" size="sm" className="hidden sm:inline-flex">
            Profile
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
