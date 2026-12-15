import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CookieSettingsButton } from "@/components/consent"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NexSports collects, uses and protects your data, which cookies we use, and how to change your consent.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return (
    <>
      <Navigation />
      <main id="main" className="min-h-screen bg-background pt-16">
      <div className="mx-auto max-w-3xl px-5 py-16">
        <div className="mb-12">
          <h1 className="font-display text-5xl md:text-6xl mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: December 16, 2026</p>
        </div>

        {/* Content */}
        <div className="space-y-8 rounded-xl border border-border bg-card p-6 md:p-12">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introduction</h2>
            <p className="text-muted-foreground leading-relaxed">
              <strong>NexPictora</strong> ("Company", "We", "Us", or "Our") operates the <strong>NexSports</strong> platform. We are committed to protecting Your personal information and Your right to privacy. This Privacy Policy applies to all information collected through Our Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Information We Collect</h2>
            <div className="text-muted-foreground leading-relaxed space-y-2">
              <p>
                We collect personal information that You voluntarily provide to Us when you register on the Service, express an interest in obtaining information about Us or Our products, or otherwise contact Us.
              </p>
              <p>
                <strong>Personal Data:</strong> This may include Your name, email address, phone number, and payment information necessary to process bookings.
              </p>
              <p>
                <strong>Usage Data:</strong> We may automatically collect certain information when You visit, use, or navigate the Service. This information does not reveal Your specific identity (like your name or contact information) but may include device and usage information, such as your IP address, browser and device characteristics, operating system, language preferences, referring URLs, device name, country, location, and other technical information.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. How We Use Your Information</h2>
            <p className="text-muted-foreground leading-relaxed mb-2">
              We use personal information collected via our Service for a variety of business purposes described below:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2">
              <li>To facilitate account creation and logon process.</li>
              <li>To fulfill and manage Your bookings and payments.</li>
              <li>To send administrative information to You, such as product, service, and new feature information.</li>
              <li>To protect Our Services and for legal compliance.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Sharing Your Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may process or share Your data that We hold based on the following legal basis:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-2 mt-2">
              <li><strong>Consent:</strong> We may process Your data if You have given Us specific consent to use Your personal information for a specific purpose.</li>
              <li><strong>Performance of a Contract:</strong> Where We have entered into a contract with You, We may process Your personal information to fulfill the terms of Our contract.</li>
              <li><strong>Venue Providers:</strong> We share necessary booking details with venue owners to facilitate Your reservation.</li>
            </ul>
            <p className="text-muted-foreground mt-4">We do <strong>not</strong> sell Your personal information to third parties.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Data Security</h2>
            <p className="text-muted-foreground leading-relaxed">
              We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information We process. However, please also remember that We cannot guarantee that the internet itself is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Your Privacy Rights</h2>
            <p className="text-muted-foreground leading-relaxed">
              Depending on Your region, You may have certain rights regarding Your personal information, such as the right to access, correct, or delete the data We hold about You. To exercise these rights, please contact Us.
            </p>
          </section>

          <section id="cookies" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Cookies and Similar Technologies</h2>
            <div className="text-muted-foreground leading-relaxed space-y-3">
              <p>
                When You first visit nexsports.in We ask which categories You allow. Nothing beyond the necessary
                category runs until You choose. You can change or withdraw Your choice at any time using the{" "}
                <strong>Cookie settings</strong> link in the footer of every page.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-foreground">Necessary (always on):</strong> Your browser&apos;s local storage
                  keeps Your cookie choice (<code>nexsports-consent</code>) and Your light or dark theme preference
                  (<code>theme</code>). These never leave Your device and are not used for tracking.
                </li>
                <li>
                  <strong className="text-foreground">Analytics (only with consent):</strong> We use Vercel Web
                  Analytics to count page views and see which pages are useful. It does not use cookies or build a
                  profile of You across sites. It records the page visited, referring site, and approximate country,
                  browser, operating system and device type, in aggregate.
                </li>
              </ul>
              <p>
                We do not use advertising or cross-site tracking cookies. The booking app at app.nexsports.in may use
                its own necessary cookies to keep You signed in.
              </p>
              <p>
                <CookieSettingsButton className="link-underline font-semibold" />
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Contact Form Submissions</h2>
            <p className="text-muted-foreground leading-relaxed">
              When You send the free-trial or contact form, the name, email address, phone number and message You
              enter are sent to Our server so We can reply. We use them only to respond to Your enquiry and set up
              Your venue, and do not use them for unrelated marketing without Your consent.
            </p>
          </section>

          <div className="border-t border-border/50 pt-8 mt-12">
            <h2 className="text-xl font-semibold text-foreground mb-4">Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If You have questions or comments about this policy, You may contact Us at:
            </p>
            <ul className="text-muted-foreground space-y-1">
              <li>
                <strong className="text-foreground">Email:</strong>{" "}
                <a href="mailto:support@nexpictora.com" className="link-underline">
                  support@nexpictora.com
                </a>
              </li>
              <li>
                <strong className="text-foreground">Phone:</strong> +91 75229 92713
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
      <Footer />
    </>
  )
}
