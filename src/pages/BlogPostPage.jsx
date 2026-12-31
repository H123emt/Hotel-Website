import { useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { PageMeta } from '../components/common/PageMeta';
import { blogData } from '../data/blog';
import { formatDisplayDate } from '../utils/formatters';

export function BlogPostPage() {
  const { slug } = useParams();
  const post = blogData.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-charcoal-900">Article Not Found</h1>
        <Button to="/blog" variant="primary" className="mt-6">
          Back to Local Guide
        </Button>
      </div>
    );
  }

  return (
    <>
      <PageMeta title={post.title} description={post.excerpt} />

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Button to="/blog" variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="h-4 w-4" />
          Back to All Articles
        </Button>

        <Badge variant="green">{post.category}</Badge>
        <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-charcoal-900 sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-cream-200 pb-5 text-xs text-charcoal-600">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-forest-700" />
            {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-forest-700" />
            {formatDisplayDate(post.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-forest-700" />
            {post.readTime}
          </span>
        </div>

        <div className="mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-cream-200 bg-cream-100">
          <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal-800">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-cream-200 bg-forest-50 p-6 text-center">
          <h2 className="font-serif text-xl font-bold text-charcoal-900">
            Planning a Trip to Bhubaneswar?
          </h2>
          <p className="mt-1 text-sm text-charcoal-600">
            Book directly with Stay Now for guaranteed clean rooms and complimentary breakfast.
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <Button to="/rooms" variant="primary" size="sm">
              Check Room Availability
            </Button>
            <Button to="/dining" variant="outline" size="sm">
              Explore Kitchen Menu
            </Button>
          </div>
        </div>
      </article>
    </>
  );
}
