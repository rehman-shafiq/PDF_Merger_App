

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

function LandingPage() {
  return (
    <div className="bg-white">
      <Navbar />

      {/* Hero */}
      <motion.header
        id="home"
        className="text-white text-center d-flex align-items-center position-relative overflow-hidden"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="container position-relative z-index-1">
          <motion.h1
            className="display-3 fw-bold mb-4"
            {...fadeInUp}
          >
            Merge PDFs Like a <span className="text-warning">Pro</span>
          </motion.h1>
          <motion.p
            className="lead mt-3 mb-4"
            {...fadeInUp}
            transition={{ delay: 0.2 }}
          >
            Fast, secure and reliable PDF merging tool for students, professionals and businesses.
          </motion.p>
          <motion.div
            className="mt-4"
            {...fadeInUp}
            transition={{ delay: 0.4 }}
          >
            <Link className="btn btn-light btn-lg me-3 shadow-lg hover-lift" to="/merge">Start Free</Link>
            <button className="btn btn-outline-light btn-lg shadow-lg hover-lift">Learn More</button>
          </motion.div>
        </div>
        <div className="position-absolute top-0 end-0 w-100 h-100" style={{ background: 'linear-gradient(135deg, transparent 0%, rgba(0,0,0,0.2) 100%)' }}></div>
      </motion.header>

      {/* Features */}
      <motion.section
        id="features"
        className="py-5"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={stagger}
      >
        <div className="container">
          <motion.h2
            className="text-center fw-bold mb-5"
            variants={fadeInUp}
          >
            Why PDF Merger?
          </motion.h2>
          <motion.div
            className="row g-4 text-center"
            variants={stagger}
          >
            <motion.div
              className="col-md-4"
              variants={fadeInUp}
            >
              <div className="p-4 shadow-sm rounded h-100 bg-light hover-shadow">
                <i className="fas fa-bolt fa-3x text-primary mb-3"></i>
                <h5>Lightning Fast</h5>
                <p>Merge large PDF files in seconds with optimized processing.</p>
              </div>
            </motion.div>
            <motion.div
              className="col-md-4"
              variants={fadeInUp}
            >
              <div className="p-4 shadow-sm rounded h-100 bg-light hover-shadow">
                <i className="fas fa-shield-alt fa-3x text-success mb-3"></i>
                <h5>100% Secure</h5>
                <p>Files are encrypted and automatically deleted after processing.</p>
              </div>
            </motion.div>
            <motion.div
              className="col-md-4"
              variants={fadeInUp}
            >
              <div className="p-4 shadow-sm rounded h-100 bg-light hover-shadow">
                <i className="fas fa-mobile-alt fa-3x text-info mb-3"></i>
                <h5>Fully Responsive</h5>
                <p>Works perfectly on mobile, tablet, and desktop devices.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* How it works */}
      <motion.section
        id="how"
        className="py-5 bg-light"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={stagger}
      >
        <div className="container">
          <motion.h2
            className="text-center fw-bold mb-5"
            variants={fadeInUp}
          >
            How It Works
          </motion.h2>
          <motion.div
            className="row text-center g-4"
            variants={stagger}
          >
            <motion.div
              className="col-md-4"
              variants={fadeInUp}
            >
              <div className="p-4 bg-white shadow-sm rounded-circle mx-auto mb-3" style={{ width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="h1 text-primary fw-bold">1</span>
              </div>
              <h5>Upload Files</h5>
              <p>Select and upload your PDF files easily.</p>
            </motion.div>
            <motion.div
              className="col-md-4"
              variants={fadeInUp}
            >
              <div className="p-4 bg-white shadow-sm rounded-circle mx-auto mb-3" style={{ width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="h1 text-primary fw-bold">2</span>
              </div>
              <h5>Arrange Order</h5>
              <p>Drag and drop to arrange pages in desired order.</p>
            </motion.div>
            <motion.div
              className="col-md-4"
              variants={fadeInUp}
            >
              <div className="p-4 bg-white shadow-sm rounded-circle mx-auto mb-3" style={{ width: '100px', height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="h1 text-primary fw-bold">3</span>
              </div>
              <h5>Download</h5>
              <p>Get your merged PDF instantly.</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Pricing */}
      <motion.section
        id="pricing"
        className="py-5"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={stagger}
      >
        <div className="container">
          <motion.h2
            className="text-center fw-bold mb-5"
            variants={fadeInUp}
          >
            Pricing
          </motion.h2>
          <motion.div
            className="row g-4 text-center"
            variants={stagger}
          >
            <motion.div
              className="col-md-4"
              variants={fadeInUp}
            >
              <div className="border rounded p-4 h-100 bg-light hover-shadow">
                <h5>Free</h5>
                <h2 className="text-primary">$0</h2>
                <p>Basic PDF merging</p>
                <button className="btn btn-outline-primary mt-3">Start Free</button>
              </div>
            </motion.div>
            <motion.div
              className="col-md-4"
              variants={fadeInUp}
            >
              <div className="border border-primary rounded p-4 h-100 shadow bg-primary text-white hover-shadow">
                <h5>Pro</h5>
                <h2 className="text-white">$9</h2>
                <p>Faster processing + priority support</p>
                <button className="btn btn-light mt-3">Get Pro</button>
              </div>
            </motion.div>
            <motion.div
              className="col-md-4"
              variants={fadeInUp}
            >
              <div className="border rounded p-4 h-100 bg-light hover-shadow">
                <h5>Business</h5>
                <h2 className="text-primary">$29</h2>
                <p>API access + bulk processing</p>
                <button className="btn btn-dark mt-3">Contact Sales</button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* FAQ */}
      <motion.section
        id="faq"
        className="py-5 bg-light"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={stagger}
      >
        <div className="container">
          <motion.h2
            className="text-center fw-bold mb-5"
            variants={fadeInUp}
          >
            FAQs
          </motion.h2>
          <motion.div
            variants={fadeInUp}
          >
            <div className="accordion" id="faqAccordion">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button className="accordion-button font-weight-bold" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
                    Is PDF Merger free?
                  </button>
                </h2>
                <div id="q1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">Yes, basic features are completely free.</div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
                    Are my files safe?
                  </button>
                </h2>
                <div id="q2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div className="accordion-body">Yes, files are encrypted and automatically deleted after processing.</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="text-white text-center py-5"
        style={{ background: "linear-gradient(135deg, #2c3e50, #34495e)" }}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="container">
          <h2 className="fw-bold">Start Merging PDFs Today</h2>
          <p>Join thousands of users already using PDF Merger.</p>
          <Link to="/merge" className="btn btn-primary btn-lg shadow-lg hover-lift">
            Get Started
          </Link>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="text-center py-3 bg-dark text-white">
        <div className="container">
          <p className="mb-0">© 2026 PDF Merger. Built with React + Bootstrap.</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;