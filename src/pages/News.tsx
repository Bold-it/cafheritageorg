import { useState, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";
import PublicLayout from "@/components/PublicLayout";

interface Article {
  id: number;
  title: string;
  published_date: string;
  content: string;
  category: string;
  image_url?: string;
}

const News = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const ref = useScrollReveal();

  useEffect(() => {
    const fetchNews = async () => {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .eq("status", "Published")
        .order("published_date", { ascending: false });

      if (!error && data) {
        setArticles(data);
      }
      setLoading(false);
    };

    fetchNews();
  }, []);

  return (
    <PublicLayout>
      <section className="relative h-[30vh] min-h-[200px] flex items-center justify-center bg-green-dark">
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">News & Updates</h1>
          <p className="mt-3 text-primary-foreground/80 text-lg">Stories of impact from across Ghana</p>
        </div>
      </section>

      <section ref={ref} className="py-24 bg-background">
        <div className="container mx-auto px-6">
          {loading ? (
            <div className="flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-gold" /></div>
          ) : articles.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {articles.map((article) => (
                <article key={article.id} className="bg-card rounded-xl overflow-hidden shadow-sm border border-border/50 hover:shadow-lg transition-shadow">
                  <div className="h-48 relative overflow-hidden bg-muted">
                    {article.image_url ? (
                      <img src={article.image_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-green-pale flex items-center justify-center" />
                    )}
                    <span className="absolute top-4 right-4 text-xs font-semibold text-primary px-3 py-1 rounded-full bg-secondary/90 backdrop-blur-sm">{article.category}</span>
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-muted-foreground mb-2">{new Date(article.published_date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
                    <h3 className="font-display font-semibold text-foreground mb-3 leading-snug line-clamp-2">{article.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-3">{article.content}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">Stay tuned for more updates from Heritage Africa!</p>
          )}
        </div>
      </section>
    </PublicLayout>
  );
};

export default News;
