
import { motion } from "framer-motion";

const FileRenamerProPrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[#050816] text-white pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-6">
            Privacy Policy – File Renamer Pro
          </h1>

          <p className="text-gray-400 mb-10">
            Last Updated: December 24, 2026
          </p>

          <div className="space-y-10 text-gray-300 leading-8">
            {/* Introduction */}
            <section>
              <p>
                Welcome to{" "}
                <span className="text-cyan-400 font-semibold">
                  File Renamer Pro
                </span>{" "}
                developed by{" "}
                <span className="text-cyan-400 font-semibold">
                  CH TECH GIANT (OPC) PRIVATE LIMITED
                </span>.
              </p>

              <p className="mt-4">
                Your privacy is important to us. This Privacy Policy explains
                how File Renamer Pro handles information and files when you
                use the app to organize and rename files on your device.
              </p>
            </section>

            {/* Information Collection */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Information Collection
              </h2>

              <p>
                File Renamer Pro does not require account registration or
                login to use its core file-renaming features.
              </p>

              <p className="mt-4">
                The app accesses information about files you select, such as
                filenames and file sizes, to display files and preview
                renaming changes.
              </p>

              <p className="mt-4">
                We do not intentionally collect your personal files through
                our own servers as part of the normal file-renaming process.
              </p>

              <p className="mt-4">
                The app may process technical information if required by
                Android, the device operating system, or any third-party
                service integrated into a particular version of the app.
              </p>
            </section>

            {/* Permissions */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Permissions Used
              </h2>

              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>
                  File selection access to choose files for renaming
                </li>
                <li>
                  Access to filenames and file sizes for previews
                </li>
                <li>
                  File modification access where required to rename selected
                  files
                </li>
                <li>
                  Sharing access when you choose to share the app or its
                  information
                </li>
              </ul>

              <p className="mt-4">
                The app uses the Android file picker to let you select files.
                Access depends on the permissions you grant, your Android
                version, and the location of the selected files.
              </p>
            </section>

            {/* File Handling */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                File Handling and Renaming
              </h2>

              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>
                  Files are selected by you for renaming operations.
                </li>
                <li>
                  The app previews new filenames before you confirm a
                  renaming operation, where supported.
                </li>
                <li>
                  Bulk renaming can apply numbering to filenames.
                </li>
                <li>
                  Filename options may include converting text to lowercase,
                  removing numbers, replacing spaces with hyphens, and
                  removing special characters.
                </li>
                <li>
                  We do not sell your selected files or their contents.
                </li>
              </ul>

              <p className="mt-4">
                File Renamer Pro is designed to perform its core renaming
                operations on your device. We do not upload your selected
                files to our servers as part of the normal local renaming
                process.
              </p>

              <p className="mt-4">
                The app does not need to read the contents of a document,
                image, or other file to provide basic filename-renaming
                functionality.
              </p>
            </section>

            {/* Advertising */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Advertising and Third-Party Services
              </h2>

              <p>
                File Renamer Pro is designed to provide its features without
                advertisements. The app does not intentionally display
                advertisements through an advertising network.
              </p>

              <p className="mt-4">
                The app may open external services, such as the Google Play
                Store, when you choose to share the app or follow an external
                link.
              </p>

              <p className="mt-4">
                Android, Google Play, or other platform services may process
                technical information according to their own policies. If
                third-party analytics, crash-reporting, or other data
                collection services are added to the app, this policy should
                be updated to describe their data practices.
              </p>

              <p className="mt-4">
                For more information about Google's privacy practices, please
                review:
              </p>

              <ul className="list-disc pl-6 mt-4 space-y-3">
                <li>
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 transition duration-300"
                  >
                    Google Privacy Policy
                  </a>
                </li>
              </ul>
            </section>

            {/* Data Sharing */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Data Sharing
              </h2>

              <p>
                We do not sell or rent your personal information or selected
                files.
              </p>

              <p className="mt-4">
                File Renamer Pro does not send your selected files to
                advertising partners as part of its normal file-renaming
                functionality.
              </p>

              <p className="mt-4">
                If you choose to share the app through another application,
                that activity is handled by the sharing application or service
                you select and is subject to its own privacy policy.
              </p>
            </section>

            {/* Data Security */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Data Security
              </h2>

              <p>
                We aim to minimize data collection by performing core
                file-renaming operations locally on your device.
              </p>

              <p className="mt-4">
                We do not maintain copies of your selected files on our
                servers as part of the normal renaming process.
              </p>

              <p className="mt-4">
                You are responsible for reviewing the new filenames before
                confirming a renaming operation and maintaining backups of
                important files when necessary.
              </p>
            </section>

            {/* Data Retention */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Data Retention and Deletion
              </h2>

              <p>
                File Renamer Pro does not require an account, so there is no
                app account to delete.
              </p>

              <p className="mt-4">
                Renamed files remain in the locations where they are stored
                on your device or in the storage location provided by Android.
                You can manage or delete those files using the appropriate
                file-management tools on your device.
              </p>
            </section>

            {/* Children's Privacy */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Children's Privacy
              </h2>

              <p>
                File Renamer Pro is a general-purpose utility app and is not
                specifically designed to collect personal information from
                children.
              </p>

              <p className="mt-4">
                We do not knowingly collect personal information directly
                from children through our own servers. Parents and guardians
                should supervise children's use of devices and apps where
                appropriate.
              </p>
            </section>

            {/* User Choices */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Your Privacy Choices
              </h2>

              <p>
                You control which files you select for renaming. You can
                manage app permissions through your Android device settings.
              </p>

              <p className="mt-4">
                You may also choose whether to use the device's sharing
                features. Revoking file access permissions may limit some
                app functionality.
              </p>
            </section>

            {/* Changes */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Changes to This Privacy Policy
              </h2>

              <p>
                We may update this Privacy Policy from time to time. Any
                changes will be published on this page with a revised update
                date. We encourage you to review this page periodically.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                Contact Us
              </h2>

              <div className="bg-white/5 border border-cyan-500/20 rounded-2xl p-6">
                <div className="space-y-2">
                  <p>CH TECH GIANT (OPC) PRIVATE LIMITED</p>
                  <p>Davangere, Karnataka – 577001, India</p>
                  <p>
                    Email:{" "}
                    <a
                      href="mailto:info@chtechgiant.com"
                      className="text-cyan-400 hover:text-cyan-300"
                    >
                      info@chtechgiant.com
                    </a>
                  </p>
                  <p>
                    Phone:{" "}
                    <a
                      href="tel:+919980785020"
                      className="text-cyan-400 hover:text-cyan-300"
                    >
                      +91 9980785020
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

export default FileRenamerProPrivacyPolicy;
