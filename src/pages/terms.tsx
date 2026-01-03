import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Link } from "react-router-dom"

export default function TermsOfService() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Terms of Service</CardTitle>
          <CardDescription>Last Updated: December 27, 2024</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <section>
            <p className="text-gray-600">
              Welcome to CampusConnect. By accessing or using our services, you agree to be bound by these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">1. Account Registration</h2>
            <p className="text-gray-600">
              You must provide accurate and complete information when creating an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">2. Acceptable Use</h2>
            <p className="text-gray-600">
              You agree not to use the service to:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-gray-600">
              <li>Violate any laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Harass, abuse, or harm others</li>
              <li>Upload or transmit viruses or malicious code</li>
              <li>Interfere with the service's operation</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">3. User Content</h2>
            <p className="text-gray-600">
              You retain ownership of any content you post on CampusConnect. By posting content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and display such content.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">4. Termination</h2>
            <p className="text-gray-600">
              We may suspend or terminate your access to the service at any time for any reason, including if you violate these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">5. Disclaimers</h2>
            <p className="text-gray-600">
              The service is provided "as is" without warranties of any kind. We do not guarantee that the service will be uninterrupted or error-free.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">6. Limitation of Liability</h2>
            <p className="text-gray-600">
              CampusConnect shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">7. Changes to Terms</h2>
            <p className="text-gray-600">
              We may update these Terms of Service from time to time. We will notify you of any changes by posting the new Terms of Service on this page.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">8. Contact Us</h2>
            <p className="text-gray-600">
              If you have any questions about these Terms of Service, please contact us at support@campusconnect.edu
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
