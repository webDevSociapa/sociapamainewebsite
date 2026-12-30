import { Helmet } from 'react-helmet-async'
import './EcommerceProfile.css'

export default function EcommerceProfile() {
  const base = import.meta.env.BASE_URL || '/';
  const profileUrl = `${base}ecommerce-profile-embed/index.html`;

  return (
    <>
      <Helmet>
        <title>Sociapa – E-commerce &amp; Quick Commerce Portfolio 2026 | Quick Commerce Listing</title>
        <meta
          name="description"
          content="Sociapa's e-commerce and quick commerce creative portfolio: listing images, A+ and B+ content, PDP banners and performance ads for Blinkit, Zepto, Swiggy Instamart, Amazon, Flipkart, BigBasket and Tata 1mg."
        />
        <link rel="canonical" href="https://sociapa.com/ecommerce-profile" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Sociapa – E-commerce &amp; Quick Commerce Portfolio 2026" />
        <meta
          property="og:description"
          content="Listing images, A+ content, banners and QComm ads for 100+ brands across Blinkit, Zepto, Instamart, Amazon and more."
        />
        <meta property="og:url" content="https://sociapa.com/ecommerce-profile" />
        <meta property="og:site_name" content="SOCIAPA" />
        <meta property="og:image" content="https://sociapa.com/images/sociapa-og-preview.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@sociapa" />
        <meta name="twitter:title" content="Sociapa – E-commerce &amp; Quick Commerce Portfolio 2026" />
        <meta
          name="twitter:description"
          content="Listing images, A+ content, banners and QComm ads for 100+ brands across Blinkit, Zepto, Instamart, Amazon and more."
        />
        <meta name="twitter:image" content="https://sociapa.com/images/sociapa-og-preview.png" />
      </Helmet>

      <div className="ecommerce-profile-wrapper">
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
          Sociapa E-commerce &amp; Quick Commerce Portfolio 2026 – Quick Commerce Listing
        </h1>
        <iframe
          src={profileUrl}
          className="ecommerce-profile-iframe"
          title="Sociapa Quick Commerce Listing &amp; E-commerce Portfolio"
          allow="fullscreen"
          allowFullScreen
        />
      </div>
    </>
  )
}
