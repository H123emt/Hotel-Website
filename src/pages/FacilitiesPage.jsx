import { useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';
import { PageMeta } from '../components/common/PageMeta';
import { facilitiesCategories } from '../data/facilities';
import { validateContactForm } from '../utils/validators';

export function FacilitiesPage() {
  const [inquiry, setInquiry] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Family Dinner / Celebration',
    guestsCount: '30–45 Guests',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(inquiry);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  return (
    <>
      <PageMeta
        title="Facilities & Banquet Hall"
        description="Explore in-room comforts, free covered parking, 100 Mbps Wi-Fi, family touches, and our 60-guest Janpath Banquet Hall at Stay Now Bhubaneswar."
      />

      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-forest-900 py-16 text-white sm:py-24">
        <img
          src="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1600&q=80"
          alt="Banquet and meeting facilities at Stay Now Hotel"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Facilities &amp; Banquets
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-cream-100">
            Every practical amenity you need for a smooth work trip, family holiday, or intimate
            60-guest celebration.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {facilitiesCategories.map((category, index) => (
          <Card key={category.id} className="overflow-hidden">
            <div className="grid items-stretch lg:grid-cols-5">
              <div
                className={`aspect-[16/10] lg:col-span-2 lg:aspect-auto ${
                  index % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-3">
                <h2 className="font-serif text-2xl font-bold text-charcoal-900">
                  {category.title}
                </h2>
                <p className="mt-1 text-sm text-charcoal-600">{category.subtitle}</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {category.items.map((item) => (
                    <div key={item.name} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                      <div>
                        <h3 className="font-sans text-sm font-semibold text-charcoal-900">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-charcoal-600">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </section>

      {/* Banquet & Event Inquiry Form */}
      <section id="banquet-inquiry" className="border-t border-cream-200 bg-cream-100/60 py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-charcoal-900">
              Banquet &amp; Group Event Inquiry
            </h2>
            <p className="mt-2 text-sm text-charcoal-600">
              Planning a family dinner, birthday, or 40-person corporate workshop? Share your
              details and our events coordinator will call you back with a custom menu &amp; quote.
            </p>
          </div>

          <Card className="mt-8 p-6 sm:p-8">
            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
                  Event Inquiry Received
                </h3>
                <p className="mt-2 text-sm text-charcoal-600">
                  Thank you, <strong>{inquiry.name}</strong>. Our banquet desk will contact you on{' '}
                  <strong>{inquiry.phone}</strong> within 4 business hours.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-5"
                  onClick={() => {
                    setSubmitted(false);
                    setInquiry({
                      name: '',
                      email: '',
                      phone: '',
                      eventType: 'Family Dinner / Celebration',
                      guestsCount: '30–45 Guests',
                      message: '',
                    });
                  }}
                >
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Contact Name"
                    required
                    placeholder="e.g. Meenakshi Panda"
                    value={inquiry.name}
                    error={errors.name}
                    onChange={(e) => setInquiry((p) => ({ ...p, name: e.target.value }))}
                  />
                  <Input
                    label="Phone Number"
                    type="tel"
                    required
                    placeholder="1234567890"
                    value={inquiry.phone}
                    error={errors.phone}
                    onChange={(e) => setInquiry((p) => ({ ...p, phone: e.target.value }))}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Input
                    label="Email Address"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={inquiry.email}
                    error={errors.email}
                    onChange={(e) => setInquiry((p) => ({ ...p, email: e.target.value }))}
                  />
                  <Input
                    label="Event Type"
                    as="select"
                    value={inquiry.eventType}
                    onChange={(e) => setInquiry((p) => ({ ...p, eventType: e.target.value }))}
                  >
                    <option>Family Dinner / Celebration</option>
                    <option>Corporate Meeting / Training</option>
                    <option>Engagement / Ring Ceremony</option>
                    <option>Group Room Block</option>
                  </Input>
                  <Input
                    label="Estimated Guests"
                    as="select"
                    value={inquiry.guestsCount}
                    onChange={(e) => setInquiry((p) => ({ ...p, guestsCount: e.target.value }))}
                  >
                    <option>15–30 Guests</option>
                    <option>30–45 Guests</option>
                    <option>45–60 Guests</option>
                  </Input>
                </div>

                <Input
                  label="Event Date & Food Preferences"
                  as="textarea"
                  rows={3}
                  required
                  placeholder="Preferred date, veg/non-veg buffet preference, projector needed..."
                  value={inquiry.message}
                  error={errors.message}
                  onChange={(e) => setInquiry((p) => ({ ...p, message: e.target.value }))}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={submitting}
                  loadingText="Submitting inquiry..."
                >
                  Request Banquet Quote
                </Button>
              </form>
            )}
          </Card>
        </div>
      </section>
    </>
  );
}
