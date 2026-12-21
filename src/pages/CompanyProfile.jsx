import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { postApi } from '../config/api'
import './CompanyProfile.css'

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

export default function CompanyProfile() {
  const base = import.meta.env.BASE_URL || '/';
  const profileUrl = `${base}profile-embed/index.html`;
  const pdfUrl = `${base}profile/Sociapa-Profile-2026.pdf`;
  const location = useLocation();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const openDownloadModal = () => {
    setErrorMsg('');
    setSubmitted(false);
    setIsModalOpen(true);
  };

  const closeDownloadModal = () => {
    if (isSubmitting) return;
    setIsModalOpen(false);
    setErrorMsg('');
    if (location.search.includes('download=1')) {
      navigate('/sociapa-profile', { replace: true });
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('download') === '1' || location.state?.autoDownload) {
      openDownloadModal();
    }
  }, [location.search, location.state]);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.origin && event.origin !== window.location.origin) return;
      if (event.data && event.data.type === 'SOCIAPA_OPEN_PROFILE_DOWNLOAD') {
        openDownloadModal();
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    if (!isModalOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeDownloadModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, isSubmitting, location.search]);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const triggerPdfDownload = () => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.setAttribute('download', 'Sociapa-Profile-2026.pdf');
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    if (!cleanName) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[+\d][\d\s\-()]{6,19}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await postApi('/profile-download', {
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        message: cleanMessage,
      });

      const data = await response.json().catch(() => ({ success: false }));
      if (!response.ok || !data.success) {
        setErrorMsg(data.message || 'Unable to process your request right now. Please try again.');
        return;
      }

      if (window.gtag_report_conversion) {
        window.gtag_report_conversion();
      }
      if (window.fbq) {
        window.fbq('track', 'Lead');
      }

      setSubmitted(true);
      setFormData(INITIAL_FORM);
      triggerPdfDownload();
    } catch (err) {
      setErrorMsg('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Sociapa – Brand &amp; Creative Portfolio 2026 | Digital Marketing Agency India</title>
        <meta name="description" content="Full-service brand &amp; creative agency – digital marketing, social media, packaging, photography, SEO/AEO/GEO and PR. 100+ brands. 7+ years." />
        <link rel="canonical" href="https://sociapa.com/sociapa-profile" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Sociapa Brand & Creative Portfolio 2026 | Digital Marketing Agency India" />
        <meta property="og:description" content="Full-service brand & creative agency – digital marketing, social media, packaging, photography, SEO/AEO/GEO and PR. 100+ brands. 7+ years." />
        <meta property="og:url" content="https://sociapa.com/sociapa-profile" />
        <meta property="og:site_name" content="SOCIAPA" />
        <meta property="og:image" content="https://sociapa.com/images/sociapa-og-preview.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@sociapa" />
        <meta name="twitter:title" content="Sociapa Brand & Creative Portfolio 2026 | Digital Marketing Agency India" />
        <meta name="twitter:description" content="Full-service brand & creative agency – digital marketing, social media, packaging, photography, SEO/AEO/GEO and PR. 100+ brands. 7+ years." />
        <meta name="twitter:image" content="https://sociapa.com/images/sociapa-og-preview.png" />
        {/* High-priority preload for Slide 1 (<0.5s instant paint) & predictive prefetch */}
        <link rel="preload" as="image" href={`${base}sociapa-profile-assets/slides/001.webp`} fetchpriority="high" />
        <link rel="prefetch" href={`${base}sociapa-profile-assets/slides/002.webp`} />
        <link rel="prefetch" href={`${base}sociapa-profile-assets/slides/003.webp`} />
        {/* ProfilePage Schema - Required by SOCIAPA (1).docx */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "dateCreated": "2017-01-01T00:00:00+05:30",
          "dateModified": "2026-01-01T00:00:00+05:30",
          "mainEntity": {
            "@type": "Organization",
            "@id": "https://sociapa.com/#organization",
            "name": "Sociapa",
            "alternateName": "SOCIAPA",
            "description": "Sociapa is India's award-winning one-stop brand & creative agency specializing in digital marketing, social media, brand strategy, packaging design, photography, videography, SEO/AEO/GEO, and PR services.",
            "foundingDate": "2017",
            "url": "https://sociapa.com/",
            "logo": "https://sociapa.com/logoSociapa.png",
            "image": "https://sociapa.com/logoSociapa.png",
            "knowsAbout": [
              "Digital Marketing",
              "Brand Strategy",
              "Social Media Marketing",
              "SEO AEO GEO",
              "Video Production",
              "Packaging Design",
              "Influencer Marketing",
              "Public Relations"
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "BL-02, Sector 116",
              "addressLocality": "Noida",
              "addressRegion": "Uttar Pradesh",
              "postalCode": "201306",
              "addressCountry": "IN"
            },
            "sameAs": [
              "https://www.facebook.com/sociapaa/",
              "https://www.instagram.com/sociapa/",
              "https://www.linkedin.com/company/sociapa/"
            ]
          }
        })}</script>
        {/* BreadcrumbList Schema - Required by SOCIAPA (1).docx */}
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://sociapa.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Sociapa Company Profile",
              "item": "https://sociapa.com/sociapa-profile"
            }
          ]
        })}</script>
      </Helmet>

      <div className="company-profile-wrapper">
        <h1
          className="visually-hidden"
          style={{
            position: 'absolute',
            width: '1px',
            height: '1px',
            padding: 0,
            margin: '-1px',
            overflow: 'hidden',
            clip: 'rect(0, 0, 0, 0)',
            whiteSpace: 'nowrap',
            border: 0,
          }}
        >
          Sociapa Brand &amp; Creative Portfolio 2026 | Digital Marketing Agency India
        </h1>
        <Link to="/" className="company-profile-back-btn" title="Back to Website">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Back to Website</span>
        </Link>
        <iframe
          src={profileUrl}
          className="company-profile-iframe"
          title="Sociapa Company Profile"
          allow="fullscreen"
          allowFullScreen
        />

        {isModalOpen && (
          <div
            className="cp-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cpModalTitle"
            onClick={closeDownloadModal}
          >
            <div className="cp-modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="cp-modal-close"
                onClick={closeDownloadModal}
                aria-label="Close download form"
                disabled={isSubmitting}
              >
                &times;
              </button>

              <div className="cp-modal-header">
                <span className="cp-modal-eyebrow">Sociapa 2026 Company Profile</span>
                <h2 id="cpModalTitle" className="cp-modal-title">Download Company Profile</h2>
                <p className="cp-modal-subtitle">
                  Share your basic details below and your PDF download will start automatically.
                </p>
              </div>

              {submitted ? (
                <div className="cp-modal-success">
                  <div className="cp-success-icon" aria-hidden="true">&#10003;</div>
                  <h3>Thank You! Download Started</h3>
                  <p>
                    Sociapa&apos;s 2026 Company Profile PDF is downloading now. If it doesn&apos;t start automatically, click the button below.
                  </p>
                  <div className="cp-success-actions">
                    <a
                      href={pdfUrl}
                      download="Sociapa-Profile-2026.pdf"
                      className="cp-submit-btn"
                    >
                      Download PDF Again
                    </a>
                    <button
                      type="button"
                      className="cp-secondary-btn"
                      onClick={closeDownloadModal}
                    >
                      Back to Portfolio
                    </button>
                  </div>
                </div>
              ) : (
                <form className="cp-modal-form" onSubmit={handleSubmit} noValidate>
                  {errorMsg && <div className="cp-modal-error" role="alert">{errorMsg}</div>}

                  <div className="cp-form-group">
                    <label htmlFor="cpName">Name <span aria-hidden="true">*</span></label>
                    <input
                      id="cpName"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleFieldChange}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="cp-form-row">
                    <div className="cp-form-group">
                      <label htmlFor="cpPhone">Mobile Number <span aria-hidden="true">*</span></label>
                      <input
                        id="cpPhone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleFieldChange}
                        placeholder="+91 98XXX XXXXX"
                        autoComplete="tel"
                        required
                      />
                    </div>

                    <div className="cp-form-group">
                      <label htmlFor="cpEmail">Email Address <span aria-hidden="true">*</span></label>
                      <input
                        id="cpEmail"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleFieldChange}
                        placeholder="you@company.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>

                  <div className="cp-form-group">
                    <label htmlFor="cpMessage">
                      Message <span className="cp-optional-tag">(Optional)</span>
                    </label>
                    <textarea
                      id="cpMessage"
                      name="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleFieldChange}
                      placeholder="Tell us briefly about your brand or requirement..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="cp-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit & Download PDF'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
