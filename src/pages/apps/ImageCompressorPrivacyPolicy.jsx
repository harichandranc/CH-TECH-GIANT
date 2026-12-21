import React from "react";
import { motion } from "framer-motion";

const ImageCompressorPrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[#050b14] text-gray-300 px-4 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-400">Image Compressor</p>
          <p className="text-sm text-gray-500 mt-2">
            Last Updated: December 21, 2026
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="bg-[#0b1422] border border-cyan-500/20 rounded-2xl p-6 md:p-10 shadow-xl"
        >
          <section className="mb-10">
            <h2 className="section-title">1. Introduction</h2>
            <p>
              Image Compressor is an image compression application developed by{" "}
              <strong className="text-white">
                CH TECH GIANT (OPC) PRIVATE LIMITED
              </strong>.
            </p>
            <p className="mt-4">
              This Privacy Policy explains how information is handled when you
              use Image Compressor. The App lets you select an image from your
              gallery or capture one with your camera, upload it to our
              compression server, and receive a compressed result.
            </p>
            <p className="mt-4">
              Image Compressor is designed to be ad-free. This policy describes
              the image processing and technical information relevant to the
              App's current functionality.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">2. Information We Process</h2>
            <h3 className="sub-title">2.1 Images You Select</h3>
            <p>
              When you choose an image from your gallery or take a photo using
              the camera feature, the App accesses the image you selected.
              The App validates the file format and size before allowing it to
              be submitted for compression.
            </p>
            <p className="mt-4">
              Supported extensions configured in the App include JPG, JPEG,
              PNG, WebP, BMP, HEIC, and TIFF. The App's configured maximum
              upload size is 50 MB. Actual format support may also depend on
              the server's processing capabilities.
            </p>

            <h3 className="sub-title">2.2 Information Needed to Process a Request</h3>
            <p>
              When you request compression, the App sends the selected image
              and your chosen target file size to our server. The target size
              is selected from the options provided in the App.
            </p>

            <h3 className="sub-title">2.3 Technical Information</h3>
            <p>
              Our server and hosting infrastructure may process technical
              information required to receive requests, deliver results,
              maintain security, and troubleshoot errors. Depending on server
              configuration, this may include your IP address, request
              timestamps, request details, file metadata, and error logs.
            </p>
            <p className="mt-4">
              The precise information recorded and how long it is retained
              depend on the server, web-server, and hosting-provider
              configuration.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">3. How Image Compression Works</h2>
            <p>
              Image compression uses our online backend server; it is not
              performed exclusively on your device. When you use the compression
              feature:
            </p>
            <ol className="privacy-list list-decimal">
              <li>You select an image from your gallery or capture a photo.</li>
              <li>You choose a target file size from the available options.</li>
              <li>The App uploads the image and target size to our server.</li>
              <li>The server processes the image and prepares the result.</li>
              <li>The compression result is returned to the App.</li>
            </ol>
            <p className="mt-4">
              An internet connection is required for server-based compression.
              Please do not upload images containing sensitive or confidential
              information unless you are comfortable with this processing.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">4. Image Storage and Retention</h2>
            <p>
              Images are transmitted to our server when you request compression.
              The server may create temporary files while processing the
              original image and generating the compressed result.
            </p>
            <p className="mt-4">
              The exact storage duration and deletion time depend on the
              backend's file-handling and cleanup configuration. We do not
              claim that uploaded files are immediately or automatically
              deleted unless the applicable server process performs that
              deletion.
            </p>
            <p className="mt-4">
              Deleting an image from your device does not delete a copy that
              may already have been uploaded to the server. For questions or
              requests concerning server-side information, contact us using
              the details in the Contact Us section.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">5. Advertising</h2>
            <p>
              Image Compressor is an ad-free application and does not display
              advertisements as part of its intended functionality. The App's
              stated functionality does not require advertising identifiers
              or ad-personalization data.
            </p>
            <p className="mt-4">
              If advertising, analytics, or other third-party data-collection
              SDKs are added in a future version, this policy and the App's
              applicable store disclosures should be updated to reflect the
              actual implementation.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">6. App Permissions</h2>
            <p>
              The App may access the following device features when you use
              the corresponding functionality:
            </p>
            <ul className="privacy-list">
              <li>
                <strong className="text-white">Photos and Gallery:</strong>{" "}
                Allows you to select an image for compression.
              </li>
              <li>
                <strong className="text-white">Camera:</strong> Allows you to
                capture a new image when you choose the camera option.
              </li>
              <li>
                <strong className="text-white">Internet:</strong> Allows the
                App to upload the selected image and receive the compressed
                result from our server.
              </li>
              <li>
                <strong className="text-white">Network Connectivity:</strong>{" "}
                May be used to check whether an internet connection is
                available.
              </li>
            </ul>
            <p className="mt-4">
              Permission names and behavior vary by operating system and
              version. You can manage supported permissions through your
              device settings.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">7. Third-Party Services</h2>
            <p>
              The App communicates with our image-processing backend to provide
              compression. Our hosting or infrastructure provider may process
              technical information needed to operate and secure the service.
            </p>
            <p className="mt-4">
              The App's Flutter dependencies provide features such as image
              selection, network requests, file access, and sharing. A package
              being included in the project does not by itself mean that it
              collects or transmits personal information. Any additional
              services actually enabled in the published app should be
              disclosed as applicable.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">8. Data Sharing</h2>
            <p>
              The selected image is sent to our server because server-side
              processing is necessary to provide the compression feature.
              We do not sell uploaded image contents or use them for
              advertising as part of the intended compression service.
            </p>
            <p className="mt-4">
              Information may be processed by hosting or infrastructure
              providers involved in operating the service, or disclosed when
              required by applicable law. We do not claim that no third party
              can ever process technical data associated with hosting or
              network delivery.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">9. Data Security</h2>
            <p>
              We aim to use reasonable technical and organizational measures
              to protect information handled by the App and its backend.
              However, no method of electronic transmission or storage can be
              guaranteed to be completely secure.
            </p>
            <p className="mt-4">
              The security of image transfers depends on the server's network
              configuration. Users should ensure they are using an official,
              up-to-date version of the App.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">10. Children's Privacy</h2>
            <p>
              Image Compressor is a general-purpose utility application. We do
              not knowingly collect personal information from children in
              violation of applicable law. The App's actual target audience
              and distribution settings should be considered when applying
              age-related requirements.
            </p>
            <p className="mt-4">
              If you believe that personal information has been handled
              inappropriately through the App, please contact us so we can
              review the concern.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">11. Your Choices and Privacy Rights</h2>
            <p>
              You choose which images to submit for compression. You can
              decline to use the online compression feature and manage camera
              or photo permissions through your device settings.
            </p>
            <p className="mt-4">
              Depending on applicable law, you may have rights to request
              access to, correction of, or deletion of personal information
              associated with you. Contact us to make a privacy-related
              request. We may ask for information reasonably necessary to
              understand and verify the request.
            </p>
            <p className="mt-4">
              Uninstalling the App or deleting a local file does not
              necessarily remove information already processed by the server
              or retained in technical logs.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">12. International Data Processing</h2>
            <p>
              Our hosting or infrastructure providers may process technical
              information in locations different from your own. Where
              applicable, we will take reasonable steps to meet relevant
              legal requirements for such processing.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="section-title">13. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy if the App's features, server
              processing, service providers, or legal requirements change.
              The latest version will be published on this page with a
              revised Last Updated date.
            </p>
          </section>

          <section>
            <h2 className="section-title">14. Contact Us</h2>
            <p>
              If you have questions, concerns, or requests about this Privacy
              Policy or the handling of information, please contact us:
            </p>
            <div className="mt-5 bg-[#07101c] border border-cyan-500/10 rounded-xl p-5">
              <p className="text-white font-semibold">
                CH TECH GIANT (OPC) PRIVATE LIMITED
              </p>
              <p className="mt-2">Davanagere, Karnataka – 577001, India</p>
              <p className="mt-2">
                Email:{" "}
                <a
                  href="mailto:info@chtechgiant.com"
                  className="text-cyan-400 hover:text-cyan-300 underline"
                >
                  info@chtechgiant.com
                </a>
              </p>
              <p className="mt-2">
                Phone:{" "}
                <a
                  href="tel:+919980785020"
                  className="text-cyan-400 hover:text-cyan-300 underline"
                >
                  +91 9980785020
                </a>
              </p>
            </div>
          </section>
        </motion.div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm mt-8">
          © {new Date().getFullYear()} CH TECH GIANT (OPC) PRIVATE LIMITED.
          All rights reserved.
        </div>
      </div>

      {/* Page Styles */}
      <style>{`
        .section-title {
          color: #22d3ee;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .sub-title {
          color: #e5e7eb;
          font-size: 1.1rem;
          font-weight: 600;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }

        .privacy-list {
          padding-left: 1.5rem;
          margin-top: 1rem;
        }

        .privacy-list li {
          margin-bottom: 0.5rem;
          line-height: 1.8;
        }

        p {
          line-height: 1.8;
        }
      `}</style>
    </div>
  );
};

export default ImageCompressorPrivacyPolicy;
