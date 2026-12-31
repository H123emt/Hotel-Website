import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';
import { PageMeta } from '../components/common/PageMeta';
import { nearbyLandmarks } from '../data/facilities';
import { HOTEL_INFO } from '../utils/constants';
import { validateContactForm } from '../utils/validators';

export function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 450);
  };

  return (
    <>
      <PageMeta
        title="Contact Us & Directions"
        description="Contact Stay Now Hotel & Kitchen in Saheed Nagar, Bhubaneswar. View map, driving directions from BBI Airport & Railway Station, or send us a message."
      />

      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-forest-900 py-16 text-white sm:py-24">
        <img
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1600&q=80"
          alt="Aerial drone view of city roads near Stay Now Hotel Bhubaneswar"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-cream-100">
            Plot 42, Janpath Road, Saheed Nagar, Bhubaneswar — 10 mins from the Railway Station and
            14 mins from Biju Patnaik International Airport.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Map */}
          <div className="overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-soft">
            <iframe
              title="Stay Now Hotel & Kitchen Google Map"
              src="https://www.google.com/maps?q=Saheed+Nagar+Bhubaneswar+Odisha&output=embed"
              className="h-80 w-full border-0 lg:h-full lg:min-h-[380px]"
              loading="lazy"
            />
          </div>

          {/* Directions & Landmarks */}
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="font-serif text-xl font-semibold text-charcoal-900">
                Written Directions
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-charcoal-700">
                <li className="flex items-start gap-2.5">
                  <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <span>
                    <strong>From BBI Airport (5.8 km):</strong> Head north via Airport Road onto
                    Janpath Road toward Vani Vihar Square. Turn right at Saheed Nagar Petrol Pump;
                    Stay Now is 200m ahead on your left.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                  <span>
                    <strong>From Bhubaneswar Railway Station (3.2 km):</strong> Exit from Platform 1
                    onto Master Canteen Square and follow Janpath straight toward Saheed Nagar (10
                    minutes by auto or cab).
                  </span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <h2 className="font-serif text-xl font-semibold text-charcoal-900">
                Nearby Landmarks &amp; Distances
              </h2>
              <ul className="mt-4 divide-y divide-cream-100 text-sm">
                {nearbyLandmarks.map((item) => (
                  <li key={item.name} className="flex items-center justify-between py-2.5">
                    <span className="font-medium text-charcoal-800">{item.name}</span>
                    <span className="text-xs font-semibold text-forest-800">
                      {item.distance} · {item.time}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form & Direct Info */}
      <section className="border-t border-cream-200 bg-cream-100/60 py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="flex flex-col items-center justify-center px-2 py-4 text-center lg:col-span-1">
            <h2 className="font-serif text-2xl font-semibold text-charcoal-900">Reach Front Desk</h2>
            <p className="mt-2 max-w-sm text-sm text-charcoal-600">
              Our reception team is available 24×7 for room inquiries, airport pickups, or table
              requests.
            </p>
            <div className="mt-6 space-y-4 text-sm text-charcoal-800">
              <div className="text-center">
                <MapPin className="mr-1.5 -mt-0.5 inline-block h-4 w-4 shrink-0 text-terracotta-600" />
                <span>{HOTEL_INFO.address}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-terracotta-600" />
                <a href={HOTEL_INFO.phoneHref} className="font-medium hover:underline">
                  {HOTEL_INFO.phone}
                </a>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-terracotta-600" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="font-medium hover:underline">
                  {HOTEL_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <Card className="p-6 lg:col-span-2">
            <h2 className="font-serif text-xl font-semibold text-charcoal-900">Send a Message</h2>
            {sent ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
                  Message Sent
                </h3>
                <p className="mt-1 text-sm text-charcoal-600">
                  Thanks, {formData.name}. Our front desk will reply to {formData.email} shortly.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setSent(false);
                    setFormData({ name: '', email: '', phone: '', message: '' });
                  }}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    error={errors.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  />
                  <Input
                    label="Phone Number"
                    type="tel"
                    required
                    placeholder="1234567890"
                    value={formData.phone}
                    error={errors.phone}
                    onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                  />
                </div>
                <Input
                  label="Email Address"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={formData.email}
                  error={errors.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                />
                <Input
                  label="Your Message"
                  as="textarea"
                  rows={3}
                  required
                  placeholder="Airport pickup request, group stay question, dietary note..."
                  value={formData.message}
                  error={errors.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={submitting}
                  loadingText="Sending message..."
                >
                  Send Message
                </Button>
              </form>
            )}
          </Card>
        </div>
      </section>
    </>
  );
}
