import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from '../components/common/Card';
import { PageMeta } from '../components/common/PageMeta';
import { HOTEL_INFO } from '../utils/constants';

const POLICY_SECTIONS = [
  {
    id: 'cancellation',
    title: 'Cancellation & Check-In / Check-Out Policy',
    points: [
      `Standard Check-In: ${HOTEL_INFO.checkInTime} | Standard Check-Out: ${HOTEL_INFO.checkOutTime}.`,
      'Free cancellation up to 24 hours before your scheduled check-in time.',
      'Cancellations made within 24 hours of check-in or no-shows incur a 1-night room charge.',
      'Early check-in (from 8:00 AM) and late check-out (up to 2:00 PM) are offered subject to room availability.',
      'Valid government-issued photo ID (Aadhaar, Passport, Driving Licence, or Voter ID) is required for all adult guests at check-in.',
    ],
  },
  {
    id: 'pricing',
    title: 'Transparent Pricing & Payment Terms',
    points: [
      'All room rates displayed on our website are final nightly prices in Indian Rupees (₹) with breakfast included.',
      'No hidden service charges or surprise resort fees.',
      'Pay directly at the hotel front desk via UPI, Credit/Debit Card, or Cash upon check-in.',
      'Children under 6 years stay free using existing room bedding.',
    ],
  },
  {
    id: 'privacy',
    title: 'Guest Privacy Policy',
    points: [
      'Guest contact details (name, phone, email) shared during booking or table reservation are used solely to confirm your stay or dining request.',
      'We never sell, rent, or share guest contact information with third-party marketers.',
      'CCTV cameras operate strictly in public corridors, lobby, parking, and exterior entrances for guest safety.',
    ],
  },
  {
    id: 'house-rules',
    title: 'House Rules & Dining Etiquette',
    points: [
      'All guest rooms and indoor dining areas are 100% smoke-free.',
      'Quiet hours are observed from 10:30 PM to 6:30 AM so all guests can rest comfortably.',
      'Visitors are welcome in the lobby and Stay Now Kitchen dining room until 10:00 PM.',
      'Outside food delivery is permitted, though our kitchen is open from 7:00 AM to 11:00 PM for fresh room service.',
    ],
  },
];

export function PoliciesPage() {
  const [openId, setOpenId] = useState('cancellation');

  const toggleSection = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <PageMeta
        title="Hotel Policies & Terms"
        description="Read Stay Now Hotel & Kitchen cancellation policy, check-in/out timings, transparent INR pricing terms, and guest privacy policy."
      />

      <section className="bg-forest-900 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Hotel Policies &amp; Terms
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-cream-100">
            Clear, guest-friendly policies written in plain language—no fine-print traps.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {POLICY_SECTIONS.map((section) => {
            const isOpen = openId === section.id;
            return (
              <Card key={section.id} className="overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`policy-${section.id}`}
                  onClick={() => toggleSection(section.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream-50"
                >
                  <h2 className="font-serif text-lg font-semibold text-charcoal-900">
                    {section.title}
                  </h2>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-forest-700 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`policy-${section.id}`}
                    className="border-t border-cream-200 bg-cream-50/40 px-6 py-5"
                  >
                    <ul className="space-y-2.5 text-sm leading-relaxed text-charcoal-700">
                      {section.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-700" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}
