import Link from 'next/link';
import SiteLayout from '../components/SiteLayout';
import PageSection from '../components/PageSection';
import { pageMetadata } from '../data/siteContent';
import { contactDetails } from '../shared/content';
import ContactForm from '../components/ContactForm';

export const metadata = pageMetadata.contact;

export default function ContactPage() {
  return (
    <SiteLayout>
      <PageSection
        eyebrow="Contact"
        title="Let’s shape the next phase of your platform"
        intro="Share your challenge and we will propose the right path forward — from strategy to delivery."
      >
        <div className="contact-layout">
          <div className="contact-card">
            <p style={{ marginTop: '1rem' }}>Book a free 30-minute discovery call and we'll prepare a short technical proposal.</p>
            <div className="cta-actions" style={{ justifyContent: 'flex-start', marginTop: '1.5rem' }}>
              <a href="#contact-form" className="btn-primary">{contactDetails.ctaLabel}</a>
              <Link href="/services" className="btn-ghost">View Services</Link>
            </div>
          </div>

          <aside id="contact-form">
            <h3 style={{ marginBottom: '0.75rem' }}>Contact Us</h3>
            <ContactForm />
          </aside>
        </div>
      </PageSection>
    </SiteLayout>
  );
}
