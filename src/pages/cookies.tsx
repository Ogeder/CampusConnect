import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Link } from "react-router-dom"

export default function CookiesPolicy() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Cookies Policy</CardTitle>
          <CardDescription>Last Updated: December 27, 2024</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <section>
            <p className="text-gray-600">
              This Cookies Policy explains how CampusConnect ("we," "us," or "our") uses cookies and similar tracking technologies when you visit our website or use our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">1. What Are Cookies</h2>
            <p className="text-gray-600">
              Cookies are small text files that are stored on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to the site owners.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">2. How We Use Cookies</h2>
            <p className="text-gray-600">
              We use cookies for the following purposes:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-600">
              <li><strong>Essential Cookies:</strong> Necessary for the website to function properly</li>
              <li><strong>Preference Cookies:</strong> Remember your preferences and settings</li>
              <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
              <li><strong>Security Cookies:</strong> Used for security purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">3. Third-Party Cookies</h2>
            <p className="text-gray-600">
              We may also use various third-party cookies to report usage statistics and deliver content relevant to your interests. These include:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-600">
              <li>Google Analytics for website analytics</li>
              <li>Authentication providers for secure login</li>
              <li>Social media platforms for sharing content</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">4. Your Cookie Choices</h2>
            <p className="text-gray-600">
              You can control and manage cookies in various ways. Please note that removing or blocking cookies may impact your user experience.
            </p>
            <div className="mt-4 space-y-2">
              <p className="font-medium">Browser Controls:</p>
              <p className="text-gray-600 text-sm">Most web browsers allow you to control cookies through their settings preferences. However, if you limit the ability of websites to set cookies, you may worsen your overall user experience.</p>
              
              <p className="font-medium mt-4">Third-Party Tools:</p>
              <p className="text-gray-600 text-sm">Various third parties provide browser plug-ins and apps that can help with managing cookies.</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">5. Changes to This Policy</h2>
            <p className="text-gray-600">
              We may update this Cookies Policy from time to time. We encourage you to review this page periodically for the latest information on our cookie practices.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">6. Contact Us</h2>
            <p className="text-gray-600">
              If you have any questions about our use of cookies, please contact us at privacy@campusconnect.edu
            </p>
          </section>

          <div className="pt-4">
            <Button asChild variant="outline">
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
