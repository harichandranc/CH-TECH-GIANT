
import { motion } from "framer-motion";

const AllDocumentViewerPrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[#050816] text-white pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-6">
            Privacy Policy – All Document Viewer
          </h1>

          <p className="text-gray-400 mb-10">
            Effective Date: December 11, 2026
          </p>

          <div className="space-y-10 text-gray-300 leading-8">
            <section>
              <p>
                All Document Viewer (“the App”) is developed and published by{" "}
                <span className="text-cyan-400 font-semibold">
                  CH TECH GIANT (OPC) PRIVATE LIMITED
                </span>.
              </p>

              <p className="mt-4">
                This Privacy Policy explains how information is handled when
                you use All Document Viewer. The App is designed to help users
                open and view supported documents on their devices.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Information Collection and Use
              </h2>

              <p>
                All Document Viewer is designed primarily for local document
                viewing. Based on its current intended functionality, the App
                does not require users to create an account or provide personal
                information to access its document-viewing features.
              </p>

              <p className="mt-4">
                We do not intentionally collect or transmit personal
                information or document contents to our servers through the
                App's local document-viewing functionality.
              </p>

              <p className="mt-4">
                Information processing may differ if a future version
                introduces additional features or third-party services.
                This policy will be updated if our data practices change.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Documents and Files
              </h2>

              <p>
                The App allows you to select and open supported documents
                stored on your device. Files are accessed to provide the
                functionality you request.
              </p>

              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>
                  Documents are accessed when you select them for viewing.
                </li>
                <li>
                  The App is not designed to upload your documents to our
                  servers.
                </li>
                <li>
                  We do not intentionally collect or store document contents
                  on our servers.
                </li>
                <li>
                  We do not sell or rent your documents or personal
                  information.
                </li>
              </ul>

              <p className="mt-4">
                Your documents remain subject to your device's storage,
                operating system, and the file-access permissions you grant.
                You are responsible for managing your files on your device.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Supported File Formats
              </h2>

              <p>
                Depending on the installed version of the App, supported
                document formats may include:
              </p>

              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>PDF documents</li>
                <li>Microsoft Word documents, including DOC and DOCX</li>
                <li>Microsoft Excel spreadsheets, including XLS and XLSX</li>
                <li>Microsoft PowerPoint presentations, including PPT and PPTX</li>
                <li>Other formats explicitly supported by the App</li>
              </ul>

              <p className="mt-4">
                Availability of a particular format depends on the features
                and document-viewing libraries included in the installed
                version.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Permissions Used
              </h2>

              <p>
                The App may use Android file-selection and file-access
                capabilities to let you choose and view documents.
                Permissions depend on your Android version and the
                implementation of the installed App.
              </p>

              <ul className="list-disc pl-6 mt-4 space-y-3">
                <li>
                  <strong>File Access:</strong> Allows you to select and open
                  documents that you choose to view.
                </li>

                <li>
                  <strong>Storage Access:</strong> May be used where required
                  by the Android version and implemented file-handling
                  functionality.
                </li>

                <li>
                  <strong>Internet Access:</strong> If present in the installed
                  version, its purpose depends on the features and libraries
                  that require it. The App is not intended to upload documents
                  to our servers.
                </li>
              </ul>

              <p className="mt-4">
                The App should request only permissions necessary for its
                implemented features. You can review and manage available
                permissions through your Android device settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Advertisements
              </h2>

              <p>
                All Document Viewer is intended to provide an ad-free
                experience. The App does not intentionally display
                advertisements in its current implementation.
              </p>

              <p className="mt-4">
                We do not intentionally use advertising services to deliver
                advertisements through the App. If this changes in a future
                release, this Privacy Policy will be updated to explain the
                applicable data practices.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Third-Party Services
              </h2>

              <p>
                The App is designed primarily to provide document-viewing
                functionality on your device. We do not intentionally send
                document contents to third-party services through the local
                document-viewing feature.
              </p>

              <p className="mt-4">
                The Android operating system, Google Play, or services
                provided by your device manufacturer may independently
                process technical information under their own policies.
                Any third-party library included in the App may also have
                its own data practices.
              </p>

              <p className="mt-4">
                We recommend reviewing the privacy practices of relevant
                platform providers where applicable.
              </p>

              <div className="space-y-2 mt-4">
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-cyan-400 hover:text-cyan-300 transition duration-300"
                >
                  Google Privacy Policy
                </a>

                <a
                  href="https://www.android.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-cyan-400 hover:text-cyan-300 transition duration-300"
                >
                  Android Official Website
                </a>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Data Sharing and Security
              </h2>

              <p>
                We do not intentionally sell or share personal information
                collected through the App because its intended local
                document-viewing functionality does not require us to collect
                such information.
              </p>

              <p className="mt-4">
                We take reasonable steps to protect information under our
                control. However, no method of electronic storage or
                transmission can be guaranteed to be completely secure.
                Users should keep their devices protected and manage access
                to their documents appropriately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Data Retention and Deletion
              </h2>

              <p>
                The App's intended local document-viewing functionality does
                not require us to maintain a server-side collection of your
                documents.
              </p>

              <p className="mt-4">
                Documents remain subject to your device's storage and file
                management. You can manage or delete your files using the
                appropriate features on your device.
              </p>

              <p className="mt-4">
                Any information processed independently by platform providers
                is subject to their respective retention and deletion
                practices.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Children's Privacy
              </h2>

              <p>
                All Document Viewer is a general-purpose utility for people
                who need to view documents. It is not specifically designed
                to collect personal information from children.
              </p>

              <p className="mt-4">
                We do not intentionally collect personal information from
                users through the App's intended local document-viewing
                functionality. If you believe that personal information has
                been collected through the App, please contact us so that
                we can investigate.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Your Privacy Choices
              </h2>

              <p>
                You can manage the files you choose to open and the permissions
                you grant through your device settings.
              </p>

              <p className="mt-4">
                Depending on your location and applicable law, you may have
                additional rights regarding personal information. For
                privacy-related questions or requests, contact us using the
                information provided below.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Changes to This Privacy Policy
              </h2>

              <p>
                We may update this Privacy Policy to reflect changes to the
                App, its functionality, third-party services, or applicable
                legal requirements.
              </p>

              <p className="mt-4">
                Any updated policy will be published on this page with a
                revised effective date where appropriate. We encourage users
                to review this page periodically.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Contact Us
              </h2>

              <p>
                If you have questions about this Privacy Policy or the privacy
                practices of All Document Viewer, contact us using the details
                below.
              </p>

              <div className="bg-white/5 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-md mt-4">
                <h3 className="text-xl font-semibold text-cyan-400 mb-4">
                  CH TECH GIANT (OPC) PRIVATE LIMITED
                </h3>

                <div className="space-y-2">
                  <p>
                    Email: info@chtechgiant.com
                  </p>

                  <p>
                    Phone: +91 9980785020
                  </p>

                  <p>
                    Location: Davangere, Karnataka – 577001, India
                  </p>

                  <p>
                    Website:{" "}
                    <a
                      href="https://chtechgiant.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300"
                    >
                      https://chtechgiant.com
                    </a>
                  </p>
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AllDocumentViewerPrivacyPolicy;
