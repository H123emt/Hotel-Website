import { useState } from 'react';
import { CheckCircle2, Tag } from 'lucide-react';
import { useBooking } from '../../hooks/useBooking';
import { formatDisplayDate, formatINR } from '../../utils/formatters';
import { validateBookingForm } from '../../utils/validators';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { HoldToConfirmButton } from '../common/HoldToConfirmButton';
import { Input } from '../common/Input';

export function BookingSummary({ onClose }) {
  const {
    searchParams,
    selectedRoom,
    bookingDraft,
    bookingConfirmed,
    confirmationId,
    activeOffer,
    nights,
    totalAmount,
    confirmBooking,
    clearBooking,
  } = useBooking();

  const [formData, setFormData] = useState({
    guestName: bookingDraft.guestName || '',
    guestEmail: bookingDraft.guestEmail || '',
    guestPhone: bookingDraft.guestPhone || '',
    specialRequests: bookingDraft.specialRequests || '',
  });
  const [errors, setErrors] = useState({});

  if (!selectedRoom) return null;

  const handleConfirmAttempt = () => {
    const validationErrors = validateBookingForm({
      ...formData,
      checkIn: searchParams.checkIn,
      checkOut: searchParams.checkOut,
    });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    confirmBooking(formData);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleConfirmAttempt();
  };

  if (bookingConfirmed) {
    return (
      <div className="space-y-4 py-2 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-50 text-forest-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-charcoal-900">
          Direct Booking Request Confirmed
        </h3>
        <p className="text-sm text-charcoal-600">
          Reference ID: <span className="font-semibold text-forest-800">{confirmationId}</span>
        </p>
        <div className="rounded-xl border border-cream-200 bg-cream-50 p-4 text-left text-sm">
          <p className="font-semibold text-charcoal-900">{selectedRoom.name}</p>
          <p className="mt-1 text-charcoal-700">
            {formatDisplayDate(searchParams.checkIn)} → {formatDisplayDate(searchParams.checkOut)} (
            {nights} {nights === 1 ? 'night' : 'nights'}, {searchParams.guests}{' '}
            {searchParams.guests === 1 ? 'guest' : 'guests'})
          </p>
          <p className="mt-1 text-charcoal-700">
            Guest: {bookingDraft.guestName} ({bookingDraft.guestPhone})
          </p>
          <p className="mt-2 font-bold text-forest-800">
            Final Stay Total: {formatINR(totalAmount)} (Breakfast included)
          </p>
        </div>
        <p className="text-xs text-charcoal-500">
          Pay at the hotel front desk upon check-in. Free cancellation up to 24 hours prior.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Button
            variant="primary"
            onClick={() => {
              clearBooking();
              if (onClose) onClose();
            }}
          >
            Done
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="rounded-xl border border-cream-200 bg-cream-50 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-serif text-lg font-semibold text-charcoal-900">
              {selectedRoom.name}
            </h3>
            <p className="text-xs text-charcoal-600">
              {formatDisplayDate(searchParams.checkIn)} – {formatDisplayDate(searchParams.checkOut)} ·{' '}
              {nights} {nights === 1 ? 'night' : 'nights'} · {searchParams.guests}{' '}
              {searchParams.guests === 1 ? 'guest' : 'guests'}
            </p>
          </div>
          <Badge variant="green">Breakfast Included</Badge>
        </div>

        <div className="mt-3 space-y-1 border-t border-cream-200 pt-3 text-sm">
          <div className="flex justify-between text-charcoal-700">
            <span>
              {formatINR(selectedRoom.price)} × {nights} {nights === 1 ? 'night' : 'nights'}
            </span>
            <span>{formatINR(selectedRoom.price * nights)}</span>
          </div>
          {activeOffer && (
            <div className="flex items-center justify-between text-forest-700">
              <span className="inline-flex items-center gap-1 text-xs font-medium">
                <Tag className="h-3.5 w-3.5" />
                Offer: {activeOffer.title}
              </span>
              <span>−{formatINR(activeOffer.discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-cream-200 pt-2 text-base font-bold text-charcoal-900">
            <span>Final Total</span>
            <span className="text-forest-800">{formatINR(totalAmount)}</span>
          </div>
        </div>
      </div>

      {errors.dates && (
        <p role="alert" className="text-xs font-medium text-terracotta-700">
          {errors.dates}
        </p>
      )}

      <Input
        label="Full Name"
        required
        placeholder="e.g. Rajesh Kumar"
        value={formData.guestName}
        error={errors.guestName}
        onChange={(e) => setFormData((prev) => ({ ...prev, guestName: e.target.value }))}
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="Email Address"
          type="email"
          required
          placeholder="you@example.com"
          value={formData.guestEmail}
          error={errors.guestEmail}
          onChange={(e) => setFormData((prev) => ({ ...prev, guestEmail: e.target.value }))}
        />
        <Input
          label="Mobile Number"
          type="tel"
          required
          placeholder="1234567890"
          value={formData.guestPhone}
          error={errors.guestPhone}
          onChange={(e) => setFormData((prev) => ({ ...prev, guestPhone: e.target.value }))}
        />
      </div>

      <Input
        label="Special Requests (Optional)"
        as="textarea"
        rows={2}
        placeholder="Early check-in, quiet floor, Jain breakfast..."
        value={formData.specialRequests}
        onChange={(e) => setFormData((prev) => ({ ...prev, specialRequests: e.target.value }))}
      />

      <div className="flex items-center justify-end gap-3 pt-2">
        {onClose && (
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        )}
        <HoldToConfirmButton
          onConfirm={handleConfirmAttempt}
          label="Hold to Confirm Booking"
          holdingLabel="Confirming stay..."
        />
      </div>
    </form>
  );
}
