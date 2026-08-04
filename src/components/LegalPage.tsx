import React, { useState } from 'react';
import { ShieldCheck, FileText, Lock, Globe } from 'lucide-react';

export const LegalPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'cookies' | 'disclaimer'>('privacy');

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      <section className="bg-[#FAFAFA] border-b border-[#E5E5E5] py-16 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>LEGAL & COMPLIANCE FRAMEWORK</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#111111]">
            Legal Governance & Policies
          </h1>
          <p className="text-xs text-[#777777] font-mono">
            Last Updated: January 1, 2026 • Compliant with SEC, GDPR, CCPA & International Press Laws
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Navigation Tabs */}
          <div className="lg:col-span-3 space-y-2">
            <button
              onClick={() => setActiveTab('privacy')}
              className={`w-full p-4 text-left font-mono text-xs uppercase font-bold border transition-colors cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#FAFAFA] text-[#555555] border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              PRIVACY POLICY
            </button>
            <button
              onClick={() => setActiveTab('terms')}
              className={`w-full p-4 text-left font-mono text-xs uppercase font-bold border transition-colors cursor-pointer ${
                activeTab === 'terms'
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#FAFAFA] text-[#555555] border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              TERMS OF USE
            </button>
            <button
              onClick={() => setActiveTab('cookies')}
              className={`w-full p-4 text-left font-mono text-xs uppercase font-bold border transition-colors cursor-pointer ${
                activeTab === 'cookies'
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#FAFAFA] text-[#555555] border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              COOKIE POLICY
            </button>
            <button
              onClick={() => setActiveTab('disclaimer')}
              className={`w-full p-4 text-left font-mono text-xs uppercase font-bold border transition-colors cursor-pointer ${
                activeTab === 'disclaimer'
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#FAFAFA] text-[#555555] border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              EDITORIAL DISCLAIMER
            </button>
          </div>

          {/* Policy Text Area */}
          <div className="lg:col-span-9 bg-[#FAFAFA] border border-[#E5E5E5] p-8 sm:p-12 space-y-6 text-xs text-[#555555] leading-relaxed font-light">
            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#111111]">Privacy Policy</h2>
                <p>
                  Cornerpoint Media House ("Cornerpoint," "we," "us," or "our") is committed to protecting the personal data of readers, corporate subscribers, interview subjects, event delegates, advertisers, and partners who interact with our digital journalism, multimedia productions, and syndication services.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">1. Scope and Applicability</h3>
                <p>
                  This Privacy Policy applies to information collected through our websites, newsletters, event registrations, partner portals, surveys, and direct communications. It governs how we collect, use, share, secure, and retain data in connection with our editorial, production, and distribution services.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">2. Information We Collect</h3>
                <p>
                  We collect information you provide directly, such as name, business email, corporate phone number, company name, job title, industry sector, geographic region, and service preferences. We may also collect communications records, event attendance details, and interview participation data.
                </p>
                <p>
                  We automatically collect technical data when you use our digital products, including IP addresses, browser type, device identifiers, page views, referral sources, and anonymized engagement metrics for articles, videos, and newsletters.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">3. How We Use Your Information</h3>
                <p>
                  We use data to deliver editorial content, distribute digital magazines, manage event coverage invitations, process media partnership inquiries, and fulfill service requests. We also use information to personalize content, improve user experience, administer subscriptions, and measure service performance.
                </p>
                <p>
                  Information may be used to analyze audience trends, design new editorial products, prevent fraud, comply with legal obligations, and communicate important notices related to our platforms and services.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">4. Data Sharing and Disclosure</h3>
                <p>
                  We do not sell your personal information to data brokers. We may share data with trusted third-party service providers who support our content delivery, analytics, email distribution, hosting, payments, and customer relationship management systems.
                </p>
                <p>
                  We may also disclose information when required by law, to protect our rights, or to respond to legal process, court orders, or government requests.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">5. Cookies and Tracking Technologies</h3>
                <p>
                  We use cookies, local storage, pixel tags, and similar technologies to secure sessions, remember preferences, personalize content, and measure engagement with our editorial and event coverage products. These tools help us optimize performance for returning visitors and improve cross-device experiences.
                </p>
                <p>
                  Our Cookie Policy provides additional details on the types of cookies we use and how you can manage your preferences.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">6. Security and Retention</h3>
                <p>
                  We maintain administrative, technical, and physical safeguards designed to protect personal data against unauthorized access, disclosure, alteration, and destruction. Access to personally identifiable information is limited to authorized personnel with a legitimate business need.
                </p>
                <p>
                  Data is retained only as long as necessary to fulfill the purposes described in this policy, satisfy legal obligations, resolve disputes, enforce agreements, and support internal reporting.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">7. Your Rights</h3>
                <p>
                  Subject to applicable law, you may request access to, correction of, deletion of, or restriction of processing of your personal information. You may also request data portability or object to certain processing activities. To exercise these rights, contact legal@cornerpointmedia.com.
                </p>
                <p>
                  If you are located in the European Union, United Kingdom, California, or other jurisdictions with specific privacy legislation, you may also have the right to lodge a complaint with your local data protection authority.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">8. International Data Transfers</h3>
                <p>
                  Because Cornerpoint operates globally, your personal data may be transferred to and processed in countries outside your jurisdiction. We take steps to ensure that adequate safeguards are in place consistent with applicable data protection laws.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">9. Changes to This Privacy Policy</h3>
                <p>
                  We may update this policy from time to time to reflect changes in our practices or regulatory requirements. We will post the revised policy on our website with an updated effective date and, when appropriate, notify users of significant changes.
                </p>

                <p>
                  <strong>Effective Date:</strong> August 4, 2026.
                </p>
              </div>
            )}

            {activeTab === 'terms' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#111111]">Terms of Use</h2>
                <p>
                  These Terms of Use govern your access to and use of Cornerpoint Media House websites, digital publications, multimedia services, event coverage streams, subscription portals, partner tools, and related communications.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">1. Acceptance of Terms</h3>
                <p>
                  By accessing or using our services, you agree to be bound by these Terms of Use and any additional terms posted on specific service pages. If you do not agree with these terms, please discontinue use immediately.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">2. Eligibility</h3>
                <p>
                  Use of our services is intended for individuals and organizations that can form legally binding contracts. If you are accessing services on behalf of a company, you represent that you have the authority to bind that entity to these terms.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">3. License and Restrictions</h3>
                <p>
                  Cornerpoint grants you a limited, non-exclusive, non-transferable license to access and view content for personal, internal, or professional research purposes only. You may not copy, distribute, modify, reproduce, or create derivative works from our content without our express written permission.
                </p>
                <p>
                  Unauthorized use of our content, systems, or platforms may result in suspension or termination of access and may expose you to civil or criminal liability.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">4. User Accounts</h3>
                <p>
                  When creating an account, you agree to provide accurate information and maintain the confidentiality of your login credentials. You are responsible for all activity that occurs under your account and must notify us immediately if you suspect any unauthorized use.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">5. Payment and Subscriptions</h3>
                <p>
                  For paid services, you agree to pay all applicable fees and taxes. Subscription fees are billed according to the selected plan and renewal schedule. Refund and cancellation policies are provided in the relevant service agreement.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">6. User Content</h3>
                <p>
                  If you submit comments, inquiries, or other content through our platforms, you grant Cornerpoint a worldwide, royalty-free license to use, reproduce, and display that content in connection with our services. You represent that you have the right to submit such content and that it does not infringe the rights of any third party.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">7. Third-Party Content and Links</h3>
                <p>
                  Our services may contain links to third-party websites, platforms, or sponsor content. Those links are provided for convenience only. Cornerpoint is not responsible for the content or practices of third-party sites and does not endorse them unless explicitly stated.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">8. Disclaimer of Warranties</h3>
                <p>
                  Our services are provided "as is" and "as available" without warranties of any kind. Cornerpoint disclaims all express and implied warranties, including merchantability, fitness for a particular purpose, and non-infringement.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">9. Limitation of Liability</h3>
                <p>
                  To the fullest extent permitted by law, Cornerpoint Media House and its affiliates will not be liable for any indirect, incidental, consequential, special, or punitive damages arising from your use of our services.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">10. Changes to These Terms</h3>
                <p>
                  We may modify these Terms of Use at any time by posting updated terms on this page. Continued use of our services following any such changes constitutes your acceptance of the new terms.
                </p>
              </div>
            )}

            {activeTab === 'cookies' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#111111]">Cookie Policy</h2>
                <p>
                  This Cookie Policy explains how Cornerpoint Media House uses cookies and similar technologies to support our editorial platforms, executive content experiences, event coverage products, multimedia distribution, and partnership services.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">1. What Are Cookies?</h3>
                <p>
                  Cookies are small text files placed on your device when you visit a website. They help us recognize returning users, secure user sessions, measure engagement, and deliver a more relevant digital experience.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">2. Types of Cookies We Use</h3>
                <p>
                  We use the following categories of cookies:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Essential Cookies:</strong> Required for secure login, content access, and platform navigation.</li>
                  <li><strong>Performance Cookies:</strong> Help us understand how visitors use our sites and measure page performance.</li>
                  <li><strong>Functional Cookies:</strong> Remember preferences like language, display settings, and newsletter subscriptions.</li>
                  <li><strong>Analytics Cookies:</strong> Collect aggregated usage data to improve editorial offerings and video delivery.</li>
                </ul>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">3. Third-Party Cookies</h3>
                <p>
                  We may allow trusted third-party providers to place cookies for analytics, advertising measurement, and social media features. Those third parties are responsible for their own cookies and privacy practices.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">4. Managing Your Cookie Preferences</h3>
                <p>
                  You can manage cookies through your browser settings or device preferences. Most browsers allow you to block or delete cookies, but disabling certain cookies may affect site functionality and your ability to access gated content.
                </p>
                <p>
                  To opt out of analytics and personalized tracking, please update your browser settings or use available opt-out tools provided by the relevant third-party services.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">5. Policy Updates</h3>
                <p>
                  We may revise this Cookie Policy to reflect changes in technology, regulations, or our business practices. We encourage you to review this page periodically for the latest information.
                </p>

                <p>
                  <strong>Effective Date:</strong> August 4, 2026.
                </p>
              </div>
            )}

            {activeTab === 'disclaimer' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#111111]">Disclaimer</h2>
                <p>
                  The content published by Cornerpoint Media House—including articles, interviews, event coverage, reports, and partner communications—is provided for general informational purposes only and should not be relied upon as professional advice.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">1. No Professional Advice</h3>
                <p>
                  Content on our site does not constitute financial, investment, legal, tax, or business advice. You should consult qualified professionals before making decisions based on any information provided by Cornerpoint.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">2. Editorial Independence and Sponsored Content</h3>
                <p>
                  We maintain strict editorial independence across our journalism, digital magazines, and executive interview series. Sponsored content is clearly identified, and commercial partnerships are separated from independent news coverage.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">3. Accuracy and Completeness</h3>
                <p>
                  While we endeavor to provide accurate and up-to-date information, we do not guarantee the completeness, reliability, or timeliness of any content. Information may change without notice, and readers should verify it independently before acting on it.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">4. External Links and Third-Party Content</h3>
                <p>
                  Our platforms may include links to third-party websites, partner portals, and sponsor pages. Cornerpoint is not responsible for the content, security, or privacy practices of those external sites.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">5. Limitation of Liability</h3>
                <p>
                  To the fullest extent permitted by law, Cornerpoint Media House and its affiliates are not liable for any direct, indirect, incidental, consequential, or punitive damages arising from the use of our content or services.
                </p>

                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">6. No Guarantees</h3>
                <p>
                  We do not guarantee that our services will be uninterrupted, error-free, or free from security breaches. Your use of our platforms is at your own risk.
                </p>

                <p>
                  <strong>Effective Date:</strong> August 4, 2026.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
