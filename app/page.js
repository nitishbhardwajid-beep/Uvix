export const metadata = {
  title: 'Temporarily Unavailable',
  description: 'This website is temporarily unavailable while maintenance is underway.',
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <main className="maintenance-page">
      <div className="maintenance-mark" aria-hidden="true">U</div>
      <p className="maintenance-label">Scheduled maintenance</p>
      <h1>We’ll be back soon.</h1>
      <p className="maintenance-copy">
        Our website is temporarily unavailable while we make some updates.
        Please check back soon.
      </p>
    </main>
  );
}