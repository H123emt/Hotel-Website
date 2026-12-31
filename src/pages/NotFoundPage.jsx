import { BedDouble, Home, KeyRound, MapPin, Phone, Utensils } from 'lucide-react';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageMeta } from '../components/common/PageMeta';
import { HOTEL_INFO } from '../utils/constants';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found (404)"
        description="The page you are looking for could not be found at Stay Now Hotel & Kitchen, Bhubaneswar."
      />

      <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <Card className="w-full p-8 text-center sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
            <KeyRound className="h-8 w-8" />
          </div>

          <div className="mt-5 flex justify-center">
            <Badge variant="terracotta">404 · Page Not Found</Badge>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold text-charcoal-900 sm:text-4xl">
            Looks like this page doesn’t exist
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-charcoal-600 sm:text-base">
            The page you’re looking for may have moved or the link might be mistyped. Let’s get
            you back to a comfortable place.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/" variant="primary" size="lg" magnetic>
              <Home className="h-4 w-4" />
              Back to Home
            </Button>
            <Button to="/rooms" variant="outline" size="lg">
              <BedDouble className="h-4 w-4" />
              Explore Rooms
            </Button>
            <Button to="/dining" variant="outline" size="lg">
              <Utensils className="h-4 w-4" />
              Dining Menu
            </Button>
            <Button to="/contactus" variant="ghost" size="lg">
              <MapPin className="h-4 w-4" />
              Contact Us
            </Button>
          </div>

          <div className="mt-8 border-t border-cream-200 pt-6 text-xs text-charcoal-600">
            Need help right away? Call our 24×7 front desk at{' '}
            <a
              href={HOTEL_INFO.phoneHref}
              className="inline-flex items-center gap-1 font-semibold text-forest-800 hover:underline"
            >
              <Phone className="h-3.5 w-3.5" />
              {HOTEL_INFO.phone}
            </a>
          </div>
        </Card>
      </section>
    </>
  );
}
