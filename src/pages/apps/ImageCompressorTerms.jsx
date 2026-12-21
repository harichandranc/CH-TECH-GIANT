import React from "react";
import { motion } from "framer-motion";

const ImageCompressorTermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-[#050b14] text-gray-300 px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-4">
            Terms and Conditions
          </h1>
          <p className="text-gray-400">Image Compressor</p>
          <p className="text-sm text-gray-500 mt-2">
            Last Updated: December 21, 2026
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-[#0b1422] border border-cyan-500/20 rounded-2xl p-6 md:p-10 shadow-xl"
        >
          <section className="mb-10">
            <h2 className="section-title">1. Agreement to These Terms</h2>
            <p>
              These Terms and Conditions ("Terms") govern your use of the Image
              Compressor mobile application (the "App"), provided by <strong className="text-white">CH TECH GIANT (OPC) PRIVATE LIMITED</strong>
              ("we," "us," or "our"). By installing, accessing, or using the
              App, you agree to these Terms. If you do not agree, do not use the
              App.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">2. What the App Does</h2>
            <p>
              Image Compressor allows you to select an image from your device or
              capture an image with your camera, choose a target file size, and
              request a compressed result. The compression feature currently
              uses an online server: the selected image and requested target size
              are sent to the server for processing, and the result is returned
              to the App.
            </p>
            <p className="mt-4">
              An internet connection is required for server-based compression.
              Availability, processing time, output size, image quality, and
              format compatibility may vary depending on the image, network,
              device, and server conditions. A selected target size is a target
              and is not a guarantee that every image can be produced at exactly
              that size while maintaining acceptable quality.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">3. Eligibility and Acceptable Use</h2>
            <p>
              You may use the App only in compliance with applicable laws and
              these Terms. If you are not legally able to agree to these Terms,
              you may use the App only with the involvement and permission of a
              parent or legal guardian, where required by law.
            </p>
            <p className="mt-4">You agree not to:</p>
            <ul className="terms-list">
              <li>Use the App for unlawful, fraudulent, or harmful purposes.</li>
              <li>Upload images that you do not have the right or permission to use or process.</li>
              <li>Use the App to infringe another person's privacy, publicity, intellectual-property, or other legal rights.</li>
              <li>Attempt to disrupt, overload, probe, reverse engineer, or gain unauthorized access to the App, its API, or its servers, except to the extent such restriction is prohibited by applicable law.</li>
              <li>Bypass usage limits or interfere with the service's security or operation.</li>
              <li>Upload malware or content intended to damage systems or interfere with service operation.</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="section-title">4. Your Images and Content</h2>
            <p>
              You retain whatever rights you already hold in the images you
              select. You are responsible for the images you submit and must
              ensure that you have the necessary rights, permissions, and legal
              authority to upload and process them.
            </p>
            <p className="mt-4">
              You grant us and the service infrastructure used by the App the
              limited permission necessary to receive, process, temporarily
              handle, and return the image you submit for the purpose of
              providing the compression feature and maintaining the service.
              This does not transfer ownership of your image to us.
            </p>
            <p className="mt-4">
              Please do not submit images containing confidential, highly
              sensitive, or personal information unless you are comfortable
              sending them to an online processing service. Details about image
              handling and technical information are described in our Privacy
              Policy.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">5. Image Processing, Storage, and Results</h2>
            <p>
              Images are uploaded to our server when you request compression.
              The server may create temporary files while processing your image
              and generating the result. The exact retention and deletion timing
              depends on the backend's file-handling and cleanup configuration;
              we do not promise immediate deletion unless the applicable system
              process provides it.
            </p>
            <p className="mt-4">
              You are responsible for checking the returned file before relying
              on it, keeping your own copy of important original images, and
              ensuring the output is suitable for your intended use. Compression
              may change file size, visual quality, metadata, or other image
              properties. We do not guarantee that all original metadata or
              image characteristics will be preserved.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">6. App Availability and Changes</h2>
            <p>
              We may update, improve, suspend, restrict, or discontinue some or
              all of the App or its server features when reasonably necessary,
              including for maintenance, security, capacity, technical, or legal
              reasons. We do not guarantee uninterrupted availability or that
              every request will complete successfully.
            </p>
            <p className="mt-4">
              Features, supported formats, size options, compatibility, and
              these Terms may change as the App evolves. Where appropriate, we
              will publish an updated version of these Terms on this page.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">7. Costs and Advertising</h2>
            <p>
              The App is intended to be ad-free. If any paid feature, subscription,
              or other charge is introduced, its applicable price and conditions
              will be presented before you are asked to pay. Do not assume that a
              feature is paid or free beyond what is stated in the current App
              and any applicable purchase screen.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">8. Intellectual Property</h2>
            <p>
              The App's software, branding, design, text, and other materials,
              excluding content owned by users or third parties, are owned by
              or licensed to us and are protected by applicable intellectual-
              property laws. These Terms give you a limited, personal,
              non-exclusive, non-transferable, revocable right to use the App
              for its intended purpose. You may not copy, modify, distribute,
              sell, or create derivative works from the App except where allowed
              by law or with our written permission.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">9. Third-Party Services and Platforms</h2>
            <p>
              The App relies on network connectivity and our backend hosting or
              infrastructure to provide server-based compression. Your use of
              third-party platforms, operating-system services, or network
              providers may also be subject to their own terms and policies. We
              are not responsible for services that are outside our reasonable
              control.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">10. Disclaimer of Warranties</h2>
            <p>
              To the maximum extent permitted by applicable law, the App and its
              compression service are provided on an "as is" and "as available"
              basis, without warranties of any kind, whether express, implied,
              or statutory. We do not guarantee that the App will be error-free,
              continuously available, secure in every circumstance, compatible
              with every device or image, or suitable for every particular
              purpose. Nothing in these Terms excludes a warranty or right that
              cannot lawfully be excluded.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">11. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, we will not be
              liable for indirect, incidental, special, consequential, exemplary,
              or punitive losses, or for loss of data, images, profits, business,
              or goodwill arising from or related to your use of, or inability
              to use, the App. To the extent liability cannot be excluded, it
              will be limited to the extent permitted by applicable law. Nothing
              in these Terms limits liability that cannot legally be limited or
              excludes your mandatory consumer rights.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">12. Suspension or Termination</h2>
            <p>
              We may restrict or suspend access to the App or its online service
              if we reasonably believe that use violates these Terms, threatens
              the service or other users, creates a security risk, or requires
              action to comply with law. You may stop using the App at any time.
              Provisions that by their nature should continue after use ends will
              remain applicable.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">13. Privacy</h2>
            <p>
              Your use of the App is also subject to our Privacy Policy, which
              explains how selected images and technical information may be
              handled. Please read it before using online compression. The
              Privacy Policy should be published alongside these Terms and
              updated when the App's actual data practices change.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">14. Governing Law</h2>
            <p>
              These Terms are subject to the laws applicable in India, without
              prejudice to any mandatory consumer-protection rights that apply
              to you. Courts with competent jurisdiction in India may hear
              disputes, subject to applicable law and mandatory jurisdictional
              rules.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">15. Changes to These Terms</h2>
            <p>
              We may revise these Terms to reflect changes to the App, service
              operations, or legal requirements. The updated Terms will be posted
              on this page with a revised Last Updated date. Your continued use
              of the App after an update takes effect indicates acceptance of
              the revised Terms to the extent permitted by applicable law. If you
              do not agree to an update, stop using the App.
            </p>
          </section>

          <section>
            <h2 className="section-title">16. Contact Us</h2>
            <p>
              If you have questions about these Terms, contact the developer:
            </p>
            <div className="mt-5 bg-[#07101c] border border-cyan-500/10 rounded-xl p-5">
              <p className="text-white font-semibold">CH TECH GIANT (OPC) PRIVATE LIMITED</p>
              <p className="mt-2">Davanagere, Karnataka – 577001, India</p>
              <p className="mt-2">
                Email: <a href="mailto:info@chtechgiant.com" className="text-cyan-400 hover:text-cyan-300 underline">info@chtechgiant.com</a>
              </p>
              <p className="mt-2">
                Phone: <a href="tel:+919980785020" className="text-cyan-400 hover:text-cyan-300 underline">+91 9980785020</a>
              </p>
            </div>
          </section>
        </motion.div>

        <div className="text-center text-gray-500 text-sm mt-8">
          © {new Date().getFullYear()} CH TECH GIANT (OPC) PRIVATE LIMITED. All rights reserved.
        </div>
      </div>

      <style>{`
        .section-title {
          color: #22d3ee;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }
        .terms-list {
          padding-left: 1.5rem;
          margin-top: 1rem;
          list-style-type: disc;
        }
        .terms-list li {
          margin-bottom: 0.5rem;
          line-height: 1.8;
        }
        p { line-height: 1.8; }
      `}</style>
    </div>
  );
};

export default ImageCompressorTermsAndConditions;
