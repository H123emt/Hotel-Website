import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle2 } from 'lucide-react';
import { resetReservation, submitReservation } from '../../redux/restaurant/restaurantSlice';
import { formatDisplayDate, getDateInputValue } from '../../utils/formatters';
import { validateReservationForm } from '../../utils/validators';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Input } from '../common/Input';

const TIME_SLOTS = [
  '12:30 PM',
  '1:30 PM',
  '2:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
];

export function TableReservationForm() {
  const dispatch = useDispatch();
  const { tableReservation, reservationConfirmed } = useSelector((state) => state.restaurant);

  const [formData, setFormData] = useState(tableReservation);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateReservationForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      dispatch(submitReservation(formData));
    }, 450);
  };

  if (reservationConfirmed) {
    return (
      <Card className="p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-700">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
          Table Reserved at Stay Now Kitchen
        </h3>
        <p className="mt-2 text-sm text-charcoal-600">
          We look forward to hosting <strong>{tableReservation.name}</strong> (Party of{' '}
          {tableReservation.partySize}) on{' '}
          <strong>{formatDisplayDate(tableReservation.date)}</strong> at{' '}
          <strong>{tableReservation.time}</strong>.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-5"
          onClick={() => dispatch(resetReservation())}
        >
          Make Another Reservation
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="font-serif text-xl font-semibold text-charcoal-900">Reserve a Table</h3>
      <p className="mt-1 text-sm text-charcoal-600">
        Open to hotel guests and Bhubaneswar walk-in diners. No advance payment needed.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Your Name"
            required
            placeholder="e.g. Sunita Mohapatra"
            value={formData.name}
            error={errors.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
          />
          <Input
            label="Phone Number"
            type="tel"
            required
            placeholder="1234567890"
            value={formData.phone}
            error={errors.phone}
            onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Input
            label="Date"
            type="date"
            required
            min={getDateInputValue(0)}
            value={formData.date}
            error={errors.date}
            onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
          />
          <Input
            label="Time Slot"
            as="select"
            required
            value={formData.time}
            error={errors.time}
            onChange={(e) => setFormData((prev) => ({ ...prev, time: e.target.value }))}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </Input>
          <Input
            label="Party Size"
            type="number"
            min={1}
            max={20}
            required
            value={formData.partySize}
            error={errors.partySize}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, partySize: Number(e.target.value) }))
            }
          />
        </div>

        <Button
          type="submit"
          variant="secondary"
          size="lg"
          loading={submitting}
          loadingText="Reserving table..."
          className="w-full sm:w-auto"
        >
          Reserve Table
        </Button>
      </form>
    </Card>
  );
}
