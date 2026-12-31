import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { PageMeta } from '../components/common/PageMeta';
import { blogData } from '../data/blog';
import { formatDisplayDate } from '../utils/formatters';

export function BlogPage() {
  return (
    <>
      <PageMeta
        title="Bhubaneswar Local Guide & Journal"
        description="Travel guides, Odia food stories, and business travel tips from the Stay Now Hotel & Kitchen team in Bhubaneswar."
      />

      <section className="bg-forest-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Local Guide &amp; Journal
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-cream-100">
            Practical neighborhood tips, temple itineraries, and stories from Stay Now Kitchen.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {blogData.map((post) => (
            <Card key={post.id} hover className="flex flex-col overflow-hidden">
              <Link to={`/blog/${post.slug}`} className="aspect-[16/9] overflow-hidden bg-cream-100">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-charcoal-500">
                  <Badge variant="green">{post.category}</Badge>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <Link to={`/blog/${post.slug}`} className="mt-3 hover:text-forest-700">
                  <h2 className="font-serif text-xl font-bold text-charcoal-900">{post.title}</h2>
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{post.excerpt}</p>

                <div className="mt-auto flex items-center justify-between pt-5 text-xs text-charcoal-500">
                  <span>{formatDisplayDate(post.date)}</span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-forest-800 hover:underline"
                  >
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
