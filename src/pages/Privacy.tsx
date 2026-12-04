import Layout from "@/components/layout/Layout";
import SEOHead, { breadcrumbSchema } from "@/components/seo/SEOHead";

export default function Privacy() {
  return (
    <Layout>
      <SEOHead
        title="Privacy Policy | Digital Penta"
        description="How Digital Penta collects, uses, stores and protects your personal data — cookies, marketing consent, and your GDPR & India DPDP Act rights explained."
        canonical="https://digitalpenta.app/privacy"
        schemas={[
          breadcrumbSchema([
            { name: "Home", url: "https://digitalpenta.app/" },
            { name: "Privacy Policy", url: "https://digitalpenta.app/privacy" },
          ]),
        ]}
      />
      <section className="pt-32 pb-20">

        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-display font-extrabold text-4xl md:text-5xl text-foreground mb-8">
              Privacy <span className="text-gradient">Policy</span>
            </h1>
            <p className="text-xs font-mono text-muted-foreground mb-10">Last updated: December 4, 2026</p>

            <div className="space-y-8 text-muted-foreground text-[15px] leading-relaxed">
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-3">1. Information We Collect</h2>
                <p>We collect information you provide directly to us, including name, email address, phone number, company name, and project details when you fill out forms, request proposals, or contact us. With analytics permission, our first-party audience records include a pseudonymous visitor reference, device category, browser and screen information, approximate location, pages, campaign source and engagement. Security services also process connection information to protect forms and accounts. A device category or approximate location does not identify a person or establish their precise address.</p>
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-3">2. How We Use Your Information</h2>
                <p>We use the information we collect to provide and improve our services, respond to inquiries and proposals, send marketing communications (with your consent), analyze website usage and performance, and comply with legal obligations.</p>
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-3">3. Information Sharing</h2>
                <p>We do not sell your personal information to third parties. We may share information with trusted service providers who assist in our operations, when required by law, or with your explicit consent.</p>
                <p className="mt-3">When enabled, Google Tag Manager distributes tags to Google Analytics 4 for analytics and to Meta Pixel for advertising measurement and remarketing. Analytics acceptance and advertising acceptance are separate. Advertising tags may share visited public pages, campaign identifiers and confirmed enquiry events with Google or Meta for measurement and ad optimization. We do not place enquiry names, emails, phone numbers or message text in ordinary analytics events. Enhanced customer matching and server-side Meta conversions are not enabled by this browser setup.</p>
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-3">4. Data Security</h2>
                <p>We implement industry-standard security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.</p>
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-3">5. Cookies</h2>
                <p>Necessary hosting and account cookies support the website. Optional analytics and advertising tags wait for their respective choices on this site. Cookie settings in the footer lets you accept or withdraw each purpose; Global Privacy Control keeps optional tracking off even after a saved acceptance. Withdrawal applies to new events and other open tabs, and does not undo an enquiry you already sent or delete previously received provider data. You can contact us to request review or deletion of your CRM information, including advertising permissions associated with an enquiry. We retain timestamped choices and a notice-version reference; legacy choices are migrated separately from newly recorded choices.</p>
                <p className="mt-3">First-party campaign attribution expires after 90 days. Detailed visitor interactions follow a 180-day retention schedule and analytics events a 365-day schedule. Enquiry and client records serve a separate operational purpose and are not automatically erased by rejecting optional cookies. Google and Meta retention settings are managed in their respective accounts.</p>
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-3">6. Your Rights</h2>
                <p>Depending on your location, you may have the right to access, correct, delete, or port your personal data. You may also opt out of marketing communications at any time. We comply with GDPR, DPDP Act (India), and regional MENA data protection regulations.</p>
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-3">7. Contact Us</h2>
                <p>For privacy-related inquiries, please contact us at privacy@digitalpenta.com or write to our registered office in New Delhi, India.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
