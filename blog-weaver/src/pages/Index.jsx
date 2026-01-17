import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogList from "@/components/BlogList";
import BlogDetail from "@/components/BlogDetail";

const Index = () => {
  const [selectedBlogId, setSelectedBlogId] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-10">
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
              CA Monk Blog
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Stay updated with the latest trends in finance, accounting, and career growth
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="sticky top-24">
                <h2 className="font-semibold text-foreground mb-4">Latest Articles</h2>
                <div className="max-h-[calc(100vh-200px)] overflow-y-auto pr-2 space-y-3">
                  <BlogList
                    selectedBlogId={selectedBlogId}
                    onSelectBlog={setSelectedBlogId}
                  />
                </div>
              </div>
            </aside>

            <section className="lg:col-span-8 xl:col-span-9">
              <div className="bg-card rounded-xl p-6 md:p-8 min-h-[500px] shadow-sm">
                <BlogDetail blogId={selectedBlogId} />
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;