
import { motion } from "framer-motion";

const FileRenamerTerms = () => {
  return (
    <div className="min-h-screen bg-[#050816] text-white pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-6">
            Terms and Conditions – File Renamer Pro
          </h1>

          <p className="text-gray-400 mb-10">
            Last Updated: December 24, 2026
          </p>

          <div className="space-y-10 text-gray-300 leading-8">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                1. Introduction
              </h2>

              <p>
                Welcome to{" "}
                <span className="text-cyan-400 font-semibold">
                  File Renamer Pro
                </span>
                , an Android application developed by{" "}
                <span className="text-cyan-400 font-semibold">
                  CH TECH GIANT (OPC) PRIVATE LIMITED
                </span>
                , located in Davangere, Karnataka, India.
              </p>

              <p className="mt-4">
                These Terms and Conditions govern your use of File Renamer
                Pro and its features. By downloading, installing, or using
                the app, you agree to these terms. If you do not agree,
                please discontinue using the app.
              </p>
            </section>

            {/* Eligibility */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                2. Eligibility
              </h2>

              <p>
                You may use File Renamer Pro only in accordance with
                applicable laws and these Terms and Conditions. If you are
                under the age at which you can legally accept these terms
                in your jurisdiction, you should use the app with the
                involvement of a parent or legal guardian where required.
              </p>
            </section>

            {/* App Features */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                3. App Features
              </h2>

              <p>
                File Renamer Pro provides tools to help you rename and
                organize files on your Android device. Features may include:
              </p>

              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Selecting multiple files for renaming</li>
                <li>Bulk renaming files with automatic numbering</li>
                <li>Changing filenames to lowercase</li>
                <li>Removing numbers from filenames</li>
                <li>Replacing spaces with hyphens</li>
                <li>Removing supported special characters</li>
                <li>Previewing proposed filenames before renaming</li>
                <li>Viewing selected filenames and file sizes</li>
              </ul>

              <p className="mt-4">
                Features may vary depending on the app version, Android
                version, device restrictions, and file storage permissions.
                We may update, improve, modify, or discontinue features
                where reasonably necessary.
              </p>
            </section>

            {/* User Responsibilities */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                4. User Responsibilities
              </h2>

              <p>
                You are responsible for how you use the app and which files
                you select. By using File Renamer Pro, you agree to:
              </p>

              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>
                  Rename only files you own or are authorized to modify.
                </li>
                <li>
                  Use the app for lawful purposes.
                </li>
                <li>
                  Review proposed filenames before confirming changes.
                </li>
                <li>
                  Avoid renaming files in ways that interfere with
                  applications, system functions, or other users' access.
                </li>
                <li>
                  Maintain backups of important files before performing
                  bulk renaming operations.
                </li>
                <li>
                  Ensure that your use of the app does not violate another
                  person's rights or applicable laws.
                </li>
              </ul>
            </section>

            {/* File Operations */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                5. File Renaming and Data Loss
              </h2>

              <p>
                Renaming a file may affect how you or other applications
                locate or recognize it. Bulk operations may change the
                filenames of multiple selected files.
              </p>

              <p className="mt-4">
                You should review the preview and confirm the intended
                changes before proceeding. We recommend keeping backups
                of important files.
              </p>

              <p className="mt-4">
                To the extent permitted by applicable law, CH TECH GIANT
                (OPC) PRIVATE LIMITED is not responsible for file
                accessibility problems, workflow interruptions, or data
                loss arising from user-selected renaming operations,
                unsupported storage locations, device restrictions, or
                circumstances beyond our reasonable control.
              </p>

              <p className="mt-4">
                Nothing in these terms excludes any consumer rights or
                remedies that cannot lawfully be excluded.
              </p>
            </section>

            {/* Permissions */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                6. Permissions and Device Compatibility
              </h2>

              <p>
                The app may use Android's file picker and operating system
                features to access files you select. You are responsible
                for granting the necessary permissions.
              </p>

              <p className="mt-4">
                Certain files, folders, cloud locations, removable storage,
                or protected system directories may not be accessible due
                to Android restrictions or limitations imposed by other
                applications.
              </p>

              <p className="mt-4">
                We do not guarantee that every file type, device, or
                storage location will support every operation.
              </p>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                7. Intellectual Property
              </h2>

              <p>
                The app's name, branding, design, software, and original
                content are owned by or licensed to CH TECH GIANT (OPC)
                PRIVATE LIMITED, except for third-party materials and
                components governed by their own licenses.
              </p>

              <p className="mt-4">
                You may use the app for its intended purpose. You may not
                copy, modify, redistribute, sell, reverse engineer, or
                exploit the app except where such activity is permitted by
                applicable law or by the relevant license.
              </p>

              <p className="mt-4">
                You retain your rights to the files and content you select.
                Using File Renamer Pro does not transfer ownership of your
                files to us.
              </p>
            </section>

            {/* Prohibited Use */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                8. Prohibited Use
              </h2>

              <p>You agree not to use the app to:</p>

              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Engage in unlawful activities.</li>
                <li>Modify files without appropriate authorization.</li>
                <li>Interfere with the security or operation of devices.</li>
                <li>
                  Attempt to distribute malware or conceal harmful files
                  through misleading filenames.
                </li>
                <li>
                  Circumvent technical restrictions or misuse the app in a
                  way that violates applicable law.
                </li>
              </ul>
            </section>

            {/* Advertising and Cost */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                9. Availability and Charges
              </h2>

              <p>
                File Renamer Pro is intended to provide its file-renaming
                features without advertisements. Any pricing, paid features,
                or changes to the app's availability will be communicated
                through the relevant distribution channel where applicable.
              </p>

              <p className="mt-4">
                We aim to keep the app available and functional, but we
                cannot guarantee uninterrupted availability or compatibility
                with every device and future operating system version.
              </p>
            </section>

            {/* Third Party Services */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                10. Third-Party Services
              </h2>

              <p>
                The app may depend on Android, Google Play, or other
                third-party services for installation, updates, file access,
                or sharing features.
              </p>

              <p className="mt-4">
                Those services are subject to their own terms and policies.
                We are not responsible for third-party services that we do
                not own or control.
              </p>
            </section>

            {/* Disclaimer */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                11. Disclaimer of Warranties
              </h2>

              <p>
                To the extent permitted by applicable law, the app is
                provided on an "as available" basis. We do not guarantee
                that the app will always be error-free, uninterrupted,
                compatible with every device, or suitable for every
                individual use case.
              </p>

              <p className="mt-4">
                We make no warranty that every renaming operation will
                succeed, particularly where access is restricted by Android,
                storage permissions, or third-party applications.
              </p>

              <p className="mt-4">
                Any warranties or rights that cannot lawfully be excluded
                remain unaffected.
              </p>
            </section>

            {/* Limitation */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                12. Limitation of Liability
              </h2>

              <p>
                To the extent permitted by applicable law, CH TECH GIANT
                (OPC) PRIVATE LIMITED will not be liable for indirect,
                incidental, special, or consequential losses arising from
                the use of, or inability to use, the app.
              </p>

              <p className="mt-4">
                This includes losses resulting from incorrect filename
                changes, interruptions, or incompatibility, except where
                liability cannot legally be excluded or limited.
              </p>
            </section>

            {/* Termination */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                13. Termination
              </h2>

              <p>
                You may stop using File Renamer Pro at any time by
                uninstalling it from your device.
              </p>

              <p className="mt-4">
                We may restrict or discontinue distribution or access to
                the app where reasonably necessary, including for security,
                legal, or operational reasons.
              </p>
            </section>

            {/* Privacy Policy */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                14. Privacy
              </h2>

              <p>
                Your use of File Renamer Pro is also subject to our Privacy
                Policy, which explains how the app handles information and
                files.
              </p>

              <p className="mt-4">
                Please review the Privacy Policy published on our official
                website for details about data handling and your privacy
                choices.
              </p>
            </section>

            {/* Governing Law */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                15. Governing Law
              </h2>

              <p>
                These Terms and Conditions are subject to the laws of India,
                subject to applicable mandatory consumer protection laws and
                the jurisdiction of competent courts.
              </p>
            </section>

            {/* Changes */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                16. Changes to These Terms
              </h2>

              <p>
                We may revise these Terms and Conditions from time to time.
                Updated terms will be published on this page with a revised
                update date.
              </p>

              <p className="mt-4">
                Your continued use of the app after updated terms are
                published constitutes acceptance where legally recognized.
                If you do not agree with the updated terms, you should stop
                using the app.
              </p>
            </section>

            {/* Contact */}
            <section>
              <h2 className="text-2xl font-semibold text-white mb-4">
                17. Contact Us
              </h2>

              <p>
                If you have questions about these Terms and Conditions,
                contact us using the details below.
              </p>

              <div className="bg-white/5 border border-cyan-500/20 rounded-2xl p-6 mt-4">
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

export default FileRenamerTerms;
