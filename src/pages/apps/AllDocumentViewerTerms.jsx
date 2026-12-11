
import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  ShieldCheck,
  Smartphone,
  Mail,
} from "lucide-react";

const sections = [
  {
    title: "1. About All Document Viewer",
    content: (
      <>
        <p>
          All Document Viewer is a mobile application designed to help users
          access and view supported documents on compatible devices. Features
          may include document browsing, file opening, and other document-related
          tools provided within the app.
        </p>
        <p>
          These Terms of Service govern your use of the application. By
          downloading, opening, or using All Document Viewer, you agree to
          these terms. If you do not agree, please discontinue using the app.
        </p>
      </>
    ),
  },
  {
    title: "2. Eligibility and Responsible Use",
    content: (
      <>
        <p>
          You agree to use the application in accordance with applicable laws
          and these terms. If you are not legally able to agree to these terms,
          you should use the application only with appropriate permission and
          supervision where required by law.
        </p>
        <p>
          You are responsible for how you use the application and for ensuring
          that your use does not violate another person's rights or applicable
          laws.
        </p>
      </>
    ),
  },
  {
    title: "3. App Features and Supported Documents",
    content: (
      <>
        <p>
          All Document Viewer may support document formats such as PDF,
          DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT, and other formats listed in
          the app. Actual support depends on the installed version, device,
          and available viewing components.
        </p>
        <p>
          We may add, modify, limit, or remove features and supported formats
          as the application evolves. We do not guarantee that every file will
          open correctly or that every document format will be supported on
          every device.
        </p>
        <p>
          The application is intended for viewing supported files. Do not
          assume that opening a document means its content has been edited,
          converted, backed up, or securely stored.
        </p>
      </>
    ),
  },
  {
    title: "4. Your Documents and Files",
    content: (
      <>
        <p>
          You retain your rights to documents and files that you own. All
          Document Viewer does not claim ownership of your personal documents
          merely because you open them using the application.
        </p>
        <p>
          You are responsible for the files you access and for ensuring that
          you have the right to view or use them. You should maintain your own
          backups of important documents.
        </p>
        <p>
          Do not use the application to access, distribute, or misuse files
          unlawfully or to infringe the rights of others.
        </p>
      </>
    ),
  },
  {
    title: "5. Storage and Permissions",
    content: (
      <>
        <p>
          The application may request access to files or media on your device
          when needed to provide document-viewing features. The permissions
          requested depend on the features available in your installed version.
        </p>
        <p>
          You can manage app permissions through your device settings.
          Restricting a required permission may prevent the related feature
          from working properly.
        </p>
        <p>
          Where documents are processed locally on your device, their handling
          is subject to your device's operating system and your own file
          management choices. Please review our Privacy Policy for information
          about personal information and data handling.
        </p>
      </>
    ),
  },
  {
    title: "6. Acceptable Use",
    content: (
      <>
        <p>You agree not to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Use the application for unlawful or fraudulent activities.</li>
          <li>
            Attempt to disrupt, damage, reverse engineer, or interfere with
            the app except where applicable law permits such activity.
          </li>
          <li>
            Use the application to infringe copyrights or other intellectual
            property rights.
          </li>
          <li>
            Attempt to bypass security controls or exploit vulnerabilities.
          </li>
          <li>
            Use the app in a way that violates applicable laws or the rights
            and safety of others.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Intellectual Property",
    content: (
      <>
        <p>
          The application, its branding, interface, original text, graphics,
          and other materials are owned by or licensed to CH TECH GIANT
          (OPC) PRIVATE LIMITED, unless otherwise stated.
        </p>
        <p>
          These terms do not transfer ownership of the application or its
          intellectual property to you. You may use the app for its intended
          purpose, subject to these terms and any applicable third-party
          licence conditions.
        </p>
        <p>
          Trademarks, names, and content belonging to third parties remain
          the property of their respective owners.
        </p>
      </>
    ),
  },
  {
    title: "8. Third-Party Services",
    content: (
      <>
        <p>
          The application may rely on third-party software, libraries,
          operating-system services, or other providers to deliver certain
          features. Those providers may be subject to separate terms and
          privacy policies.
        </p>
        <p>
          We are not responsible for independent third-party services beyond
          the responsibilities imposed on us by applicable law. The availability
          of a third-party component may affect some app features.
        </p>
      </>
    ),
  },
  {
    title: "9. Privacy",
    content: (
      <>
        <p>
          Your use of All Document Viewer is also subject to our Privacy
          Policy, which explains how information may be collected, used,
          stored, and protected.
        </p>
        <p>
          Read our{" "}
          <a
            href="/all-document-viewer-privacy-policy"
            className="text-cyan-400 underline underline-offset-4"
          >
            All Document Viewer Privacy Policy
          </a>.
        </p>
      </>
    ),
  },
  {
    title: "10. Disclaimer",
    content: (
      <>
        <p>
          The application is provided on an "as available" basis to the extent
          permitted by law. We do not guarantee that the app will always be
          available, error-free, compatible with every device, or able to open
          every file.
        </p>
        <p>
          Document display may vary depending on file structure, fonts,
          formatting, file integrity, device capabilities, and other factors.
          You are responsible for verifying important information in your
          documents.
        </p>
        <p>
          You should exercise caution when opening files from unknown sources.
          We do not guarantee that third-party documents are safe, accurate,
          or free from malicious content.
        </p>
      </>
    ),
  },
  {
    title: "11. Limitation of Liability",
    content: (
      <>
        <p>
          To the extent permitted by applicable law, CH TECH GIANT
          (OPC) PRIVATE LIMITED will not be liable for indirect or consequential
          loss arising from the use of, or inability to use, the application.
        </p>
        <p>
          We are not responsible for document loss caused by device failure,
          operating-system issues, file corruption, or actions outside our
          reasonable control, except where liability cannot lawfully be
          excluded or limited.
        </p>
        <p>
          Nothing in these terms excludes or limits consumer rights or
          liability that cannot be excluded or limited under applicable law.
        </p>
      </>
    ),
  },
  {
    title: "12. Updates and Availability",
    content: (
      <>
        <p>
          We may release updates, bug fixes, security improvements, and feature
          changes. Some features may require a newer app version or compatible
          device software.
        </p>
        <p>
          We may suspend, modify, or discontinue parts of the application when
          reasonably necessary, subject to applicable law. We do not guarantee
          that every feature will remain available indefinitely.
        </p>
      </>
    ),
  },
  {
    title: "13. Termination",
    content: (
      <p>
        You may stop using the application and uninstall it at any time.
        Where reasonably necessary, we may restrict access to features or take
        action against misuse, security threats, or unlawful activity, subject
        to applicable law.
      </p>
    ),
  },
  {
    title: "14. Changes to These Terms",
    content: (
      <p>
        We may revise these Terms of Service from time to time. Updated terms
        will be published on this page with a revised effective date. Your
        continued use of the application after changes take effect constitutes
        acceptance of the updated terms to the extent permitted by law.
      </p>
    ),
  },
  {
    title: "15. Governing Law",
    content: (
      <p>
        These terms are governed by the laws of India. Disputes will be handled
        by the competent courts or dispute-resolution mechanisms applicable
        under Indian law, subject to mandatory consumer-protection rights and
        applicable jurisdictional requirements.
      </p>
    ),
  },
  {
    title: "16. Contact Us",
    content: (
      <>
        <p>
          If you have questions about these Terms of Service, please contact us:
        </p>
        <p>
          <strong>CH TECH GIANT (OPC) PRIVATE LIMITED</strong>
        </p>
        <p>
          Email:{" "}
          <a
            href="mailto:info@chtechgiant.com"
            className="text-cyan-400 underline underline-offset-4"
          >
            info@chtechgiant.com
          </a>
        </p>
        <p>Phone: +91 9980785020</p>
        <p>Location: Davangere, Karnataka 577001, India</p>
        <p>
          Website:{" "}
          <a
            href="https://chtechgiant.com"
            className="text-cyan-400 underline underline-offset-4"
          >
            chtechgiant.com
          </a>
        </p>
      </>
    ),
  },
];

export default function AllDocumentViewerTerms() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-slate-200 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
            <FileText className="h-8 w-8 text-cyan-400" />
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            All Document Viewer
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Terms of Service
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Please read these terms before using All Document Viewer.
          </p>

          <p className="mt-4 text-sm text-slate-500">
            Effective date: 11 December 2026
          </p>
        </motion.header>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <ShieldCheck className="mb-3 h-6 w-6 text-cyan-400" />
            <h2 className="font-semibold text-white">Responsible Use</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Use the application lawfully and responsibly.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <Smartphone className="mb-3 h-6 w-6 text-cyan-400" />
            <h2 className="font-semibold text-white">Document Viewing</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Support depends on the file format and device.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <Mail className="mb-3 h-6 w-6 text-cyan-400" />
            <h2 className="font-semibold text-white">Contact Support</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Contact us if you have questions about these terms.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {sections.map((section, index) => (
            <motion.section
              key={section.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.3,
                delay: Math.min(index * 0.02, 0.2),
              }}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8"
            >
              <h2 className="mb-4 text-xl font-semibold text-cyan-400">
                {section.title}
              </h2>

              <div className="space-y-4 text-sm leading-7 text-slate-300 sm:text-base">
                {section.content}
              </div>
            </motion.section>
          ))}
        </div>

        <footer className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} CH TECH GIANT (OPC) PRIVATE LIMITED.
          All rights reserved.
        </footer>
      </div>
    </main>
  );
}
