import { BOOKING_PROVIDER } from './booking';

export default function BookingPage() {
  return <div id="Wrapper"><main id="main" className="booking-page">
    <div className="booking-page-inner">
      <h1 className="screen-reader-text">Book en tid</h1>
      <iframe title="Book en tid hos Vanløse Kropsterapi" src={BOOKING_PROVIDER} className="booking-frame" />
    </div>
  </main></div>;
}
