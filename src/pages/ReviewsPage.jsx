import { useDispatch, useSelector } from 'react-redux';
import { ExternalLink, Star } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageMeta } from '../components/common/PageMeta';
import { ReviewCard } from '../components/reviews/ReviewCard';
import { ReviewScoreBar } from '../components/reviews/ReviewScoreBar';
import { selectSortedReviews, setSortOrder } from '../redux/reviews/reviewsSlice';
import { HOTEL_INFO } from '../utils/constants';

export function ReviewsPage() {
  const dispatch = useDispatch();
  const reviews = useSelector(selectSortedReviews);
  const { categoryScores, sortOrder } = useSelector((state) => state.reviews);

  return (
    <>
      <PageMeta
        title="Guest Reviews & Ratings"
        description="Read verified guest reviews of Stay Now Hotel & Kitchen in Bhubaneswar across Cleanliness, Food, Staff Warmth, and Value."
      />

      <section className="bg-forest-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">Guest Reviews</h1>
          <p className="mt-2 max-w-2xl text-sm text-cream-100">
            Honest feedback from business travelers, families, and transit guests who stayed and
            dined with us.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Card className="grid gap-8 p-6 sm:p-8 lg:grid-cols-3">
          <div className="flex flex-col justify-between border-b border-cream-200 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                Overall Guest Rating
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-serif text-5xl font-bold text-forest-800">4.8</span>
                <span className="text-sm text-charcoal-600">out of 5</span>
              </div>
              <div className="mt-2 flex items-center gap-1 text-terracotta-600">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-xs text-charcoal-600">
                Based on {reviews.length} featured stays &amp; 1,200+ historical guest ratings
              </p>
            </div>

            <div className="mt-6">
              <Button
                href={HOTEL_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
              >
                Write a Review on Google <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            {categoryScores.map((item) => (
              <ReviewScoreBar
                key={item.label}
                label={item.label}
                score={item.score}
                outOf={item.outOf}
              />
            ))}
          </div>
        </Card>

        {/* Sort & Reviews Grid */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-bold text-charcoal-900">
            Recent Guest Stories ({reviews.length})
          </h2>
          <div className="flex items-center gap-2">
            <label htmlFor="reviews-sort" className="text-sm font-medium text-charcoal-700">
              Sort by:
            </label>
            <select
              id="reviews-sort"
              value={sortOrder}
              onChange={(e) => dispatch(setSortOrder(e.target.value))}
              className="rounded-lg border border-cream-300 bg-white px-3 py-2 text-sm text-charcoal-900"
            >
              <option value="newest">Newest First</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
            </select>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>
    </>
  );
}
