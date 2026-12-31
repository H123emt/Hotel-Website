import { CheckCircle2 } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageMeta } from '../components/common/PageMeta';
import { HOTEL_INFO } from '../utils/constants';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Stay Now"
        description="Learn the story behind Stay Now Hotel & Kitchen in Bhubaneswar and what honest, everyday comfort means to us."
      />

      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-forest-900 py-16 text-white sm:py-24">
        <img
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80"
          alt="Warm hotel hospitality at Stay Now Bhubaneswar"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            About {HOTEL_INFO.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-cream-100">
            {HOTEL_INFO.tagline} — built for travelers who want a clean room, a warm meal, and an
            honest bill.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600">
              Our Story
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-charcoal-900">
              Why We Built a Different Kind of Hotel
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-700">
              Too often, travelers in India have to choose between overpriced 5-star properties or
              unpredictable budget stays. We started Stay Now in Saheed Nagar, Bhubaneswar to bridge
              that gap with dependable, thoughtfully maintained rooms and a kitchen we are genuinely
              proud of.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
              Whether you are visiting for a 2-day client audit, a family temple trip, or an
              overnight transit halt, our team focuses on getting the fundamentals right every
              single day: crisp cotton linens, spotless bathrooms, fast Wi-Fi, and fresh food
              served warm.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-card">
            <img
              src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=1000&q=80"
              alt="Stay Now Hotel hospitality team welcoming guests"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-4 text-xs text-charcoal-600">
              Our front desk, housekeeping, and Stay Now Kitchen team in Bhubaneswar.
            </div>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="font-serif text-2xl font-bold text-charcoal-900">
            What “Everyday Comfort” Means to Us
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Zero Billing Surprises',
                text: 'Every room price you see on our website is the final nightly rate in INR with breakfast included—no hidden service fees.',
              },
              {
                title: 'Food Like Home, Not Banquet Gravy',
                text: 'Our chefs cook in small batches using fresh local produce, offering Jain preparations and mild meals for kids and elders.',
              },
              {
                title: 'Warm, Practical Hospitality',
                text: 'Need an early 6:30 AM breakfast box, a quiet room away from the elevator, or a reliable cab to the airport? Just ask.',
              },
            ].map((pillar) => (
              <Card key={pillar.title} className="p-6">
                <CheckCircle2 className="h-6 w-6 text-forest-700" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">{pillar.text}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button to="/rooms" variant="primary" size="lg">
            Browse Our Rooms
          </Button>
          <Button to="/dining" variant="outline" size="lg">
            Explore Stay Now Kitchen
          </Button>
        </div>
      </section>
    </>
  );
}
