import { Helmet } from 'react-helmet-async';
import { HOTEL_INFO } from '../../utils/constants';

export function PageMeta({ title, description }) {
  const fullTitle = title ? `${title} | ${HOTEL_INFO.fullName}` : `${HOTEL_INFO.fullName} — ${HOTEL_INFO.city}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
    </Helmet>
  );
}
