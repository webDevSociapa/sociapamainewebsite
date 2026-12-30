import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  serviceCategories,
  allServicesData,
  getServicesByCategory,
} from '../data/servicesData'
import './NavbarMegaMenu.css'

const navItems = [
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/our-services', hasMegaMenu: true },
  { label: 'Influencer', href: '/influencer-marketing-services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Career', href: '/career' },
  { label: 'Audit', href: '/free-website-audit' },
  { label: 'Stories', href: '/stories' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Contact Us', href: '/contact-us' },
  { label: 'Calendar 2027', href: '/calendar-2026' },
]

function ServiceRouteLink({ to, className, onClick, onMouseEnter, onFocus, children }) {
  const isExternal = typeof to === 'string' && /^https?:\/\//i.test(to)
  if (isExternal) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onFocus={onFocus}
      >
        {children}
      </a>
    )
  }
  return (
    <Link
      to={to}
      className={className}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
    >
      {children}
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [activeCatId, setActiveCatId] = useState(serviceCategories[0].id)
  const [previewService, setPreviewService] = useState(() => getServicesByCategory(serviceCategories[0].id)[0])
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [mobileActiveCat, setMobileActiveCat] = useState(serviceCategories[0].id)

  const closeTimerRef = useRef(null)
  const navAreaRef = useRef(null)
  const { pathname } = useLocation()
  const base = import.meta.env.BASE_URL

  const categoryServices = getServicesByCategory(activeCatId)
  const activeCatObj = serviceCategories.find(c => c.id === activeCatId) || serviceCategories[0]
  const activePreview = previewService && previewService.category === activeCatId
    ? previewService
    : categoryServices[0] || allServicesData[0]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  // Close menus on route change
  useEffect(() => {
    setServicesOpen(false)
    setMenuOpen(false)
    setMobileServicesOpen(false)
  }, [pathname])

  // Close desktop mega-menu on Escape or outside click
  useEffect(() => {
    if (!servicesOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setServicesOpen(false)
    }
    const onClickOutside = (e) => {
      if (navAreaRef.current && !navAreaRef.current.contains(e.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [servicesOpen])

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setServicesOpen(true)
  }

  const scheduleCloseServicesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false)
    }, 140)
  }

  const handleCategoryChange = (catId) => {
    setActiveCatId(catId)
    const first = getServicesByCategory(catId)[0]
    if (first) setPreviewService(first)
  }

  const isExternalPreview = activePreview?.link?.startsWith('http')

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} ref={navAreaRef}>
        <div className="container navbar-inner">
          <Link
            to="/"
            className="navbar-logo-link"
            onClick={() => { window.scrollTo(0, 0); setMenuOpen(false); setServicesOpen(false) }}
          >
            <img
              src={`${base}logo-sociapa-clean-1x.webp?v=65`}
              srcSet={`${base}logo-sociapa-clean-1x.webp?v=65 1x, ${base}logo-sociapa-clean-2x.webp?v=65 2x, ${base}logo-sociapa-clean-3x.webp?v=65 3x`}
              alt="Sociapa — Your Social Buddy"
              className="navbar-logo"
              width="86"
              height="64"
              fetchpriority="high"
              decoding="async"
            />
          </Link>

          {/* Desktop Links */}
          <div className="nav-links">
            {navItems.map(item => (
              item.hasMegaMenu ? (
                <div
                  key={item.href}
                  className="nav-services-wrap"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                >
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      `nav-services-trigger${isActive ? ' active' : ''}${servicesOpen ? ' is-open' : ''}`
                    }
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    onFocus={openServicesMenu}
                    onClick={() => setServicesOpen(false)}
                  >
                    <span>{item.label}</span>
                    <svg
                      className={`nav-services-chevron ${servicesOpen ? 'rotated' : ''}`}
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </NavLink>
                </div>
              ) : (
                <NavLink key={item.href} to={item.href}>{item.label}</NavLink>
              )
            ))}
          </div>

          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Desktop 3-Column Services Mega-Menu */}
        <div
          className={`svc-mega-menu ${servicesOpen ? 'open' : ''}`}
          role="region"
          aria-label="Services Menu"
          onMouseEnter={openServicesMenu}
          onMouseLeave={scheduleCloseServicesMenu}
        >
          <div className="svc-mega-grid">
            {/* Column 1: Category Tabs */}
            <div className="svc-mega-cats">
              <div>
                <span className="svc-mega-kicker">Service Categories</span>
                <div className="svc-mega-cat-list" role="tablist" aria-label="Service Categories">
                  {serviceCategories.map(cat => {
                    const count = getServicesByCategory(cat.id).length
                    const isActive = activeCatId === cat.id
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`svc-mega-cat-btn ${isActive ? 'active' : ''}`}
                        onMouseEnter={() => handleCategoryChange(cat.id)}
                        onClick={() => handleCategoryChange(cat.id)}
                      >
                        <span className="svc-mega-cat-label">{cat.label}</span>
                        <span className="svc-mega-cat-meta">
                          <span className="svc-mega-cat-count">{count}</span>
                          <span className="svc-mega-cat-arrow" aria-hidden="true">→</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <Link
                to="/our-services"
                className="svc-mega-viewall"
                onClick={() => setServicesOpen(false)}
              >
                View All {allServicesData.length} Services <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Column 2: Services in Active Category */}
            <div className="svc-mega-list-col">
              <div className="svc-mega-list-head">
                <span className="svc-mega-list-title">{activeCatObj.label}</span>
                <span className="svc-mega-list-sub">
                  {categoryServices.length} {categoryServices.length === 1 ? 'Service' : 'Services'}
                </span>
              </div>

              <div className="svc-mega-items">
                {categoryServices.map(service => {
                  const isActive = activePreview?.id === service.id
                  return (
                    <ServiceRouteLink
                      key={service.id}
                      to={service.link}
                      className={`svc-mega-item ${isActive ? 'active' : ''}`}
                      onMouseEnter={() => setPreviewService(service)}
                      onFocus={() => setPreviewService(service)}
                      onClick={() => setServicesOpen(false)}
                    >
                      <span className="svc-mega-item-icon" aria-hidden="true">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="12 2 2 7 12 12 22 7 12 2" />
                          <polyline points="2 17 12 22 22 17" />
                          <polyline points="2 12 12 17 22 12" />
                        </svg>
                      </span>
                      <span className="svc-mega-item-text">
                        <span className="svc-mega-item-title">{service.title}</span>
                        <span className="svc-mega-item-tag">{service.tag}</span>
                      </span>
                      <span className="svc-mega-item-arrow" aria-hidden="true">→</span>
                    </ServiceRouteLink>
                  )
                })}
              </div>
            </div>

            {/* Column 3: Live Hover Preview Card */}
            <div className="svc-mega-preview-col">
              {activePreview && (
                <div className="svc-mega-preview-card">
                  <div className="svc-mega-preview-media">
                    <img
                      src={`${base}images/services/${encodeURI(activePreview.img)}`}
                      alt={activePreview.title}
                      width="575"
                      height="480"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.src = `${base}images/banners/services/end_to_end_digital.webp`
                      }}
                    />
                  </div>

                  <div className="svc-mega-preview-body">
                    <div className="svc-mega-preview-meta-row">
                      <span className="svc-mega-preview-tag">{activePreview.tag}</span>
                      <span className="svc-mega-preview-live">
                        <span className="svc-mega-live-dot" aria-hidden="true" />
                        Live Preview
                      </span>
                    </div>
                    <div className="svc-mega-preview-title">{activePreview.title}</div>
                    <p className="svc-mega-preview-desc">{activePreview.desc}</p>
                  </div>

                  <ServiceRouteLink
                    to={activePreview.link}
                    className="svc-mega-preview-cta"
                    onClick={() => setServicesOpen(false)}
                  >
                    Explore {activePreview.title}
                    <span aria-hidden="true">{isExternalPreview ? '↗' : '→'}</span>
                  </ServiceRouteLink>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-header">
          <Link to="/" onClick={() => { window.scrollTo(0, 0); setMenuOpen(false) }}>
            <img
              src={`${base}logo-sociapa-clean-1x.webp?v=65`}
              srcSet={`${base}logo-sociapa-clean-1x.webp?v=65 1x, ${base}logo-sociapa-clean-2x.webp?v=65 2x`}
              alt="Sociapa"
              className="navbar-logo"
              width="87"
              height="65"
              loading="lazy"
            />
          </Link>
          <button className="mobile-nav-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">✕</button>
        </div>
        <div className="mobile-nav-body">
          <div className="mobile-nav-links">
            {navItems.map(item => (
              item.hasMegaMenu ? (
                <div key={item.href} className="mobile-svc-accordion">
                  <button
                    type="button"
                    className="mobile-nav-item mobile-svc-trigger"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen(prev => !prev)}
                  >
                    <span>{item.label}</span>
                    <span className={`mobile-nav-arrow ${mobileServicesOpen ? 'rotated' : ''}`}>›</span>
                  </button>

                  {mobileServicesOpen && (
                    <div className="mobile-svc-panel">
                      <Link
                        to="/our-services"
                        className="mobile-svc-all-link"
                        onClick={() => setMenuOpen(false)}
                      >
                        View All {allServicesData.length} Services →
                      </Link>
                      {serviceCategories.map(cat => {
                        const catItems = getServicesByCategory(cat.id)
                        const isExpanded = mobileActiveCat === cat.id
                        return (
                          <div key={cat.id} className="mobile-svc-cat-group">
                            <button
                              type="button"
                              className={`mobile-svc-cat-btn ${isExpanded ? 'active' : ''}`}
                              onClick={() => setMobileActiveCat(isExpanded ? null : cat.id)}
                            >
                              <span>{cat.label} ({catItems.length})</span>
                              <span>{isExpanded ? '−' : '+'}</span>
                            </button>
                            {isExpanded && (
                              <div className="mobile-svc-cat-items">
                                {catItems.map(svc => {
                                  const isExt = svc.link?.startsWith('http')
                                  return (
                                    <ServiceRouteLink
                                      key={svc.id}
                                      to={svc.link}
                                      className="mobile-svc-card"
                                      onClick={() => setMenuOpen(false)}
                                    >
                                      <span className="mobile-svc-card-thumb">
                                        <img
                                          src={`${base}images/services/${encodeURI(svc.img)}`}
                                          alt={svc.title}
                                          width="68"
                                          height="50"
                                          loading="lazy"
                                          decoding="async"
                                          onError={(e) => {
                                            e.currentTarget.src = `${base}images/banners/services/end_to_end_digital.webp`
                                          }}
                                        />
                                      </span>
                                      <span className="mobile-svc-card-body">
                                        <span className="mobile-svc-card-title">{svc.title}</span>
                                        <span className="mobile-svc-card-tag">{svc.tag}</span>
                                        <span className="mobile-svc-card-desc">{svc.desc}</span>
                                      </span>
                                      <span className="mobile-svc-card-arrow" aria-hidden="true">
                                        {isExt ? '↗' : '→'}
                                      </span>
                                    </ServiceRouteLink>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.href} to={item.href} className="mobile-nav-item" onClick={() => setMenuOpen(false)}>
                  <span>{item.label}</span>
                  <span className="mobile-nav-arrow">›</span>
                </Link>
              )
            ))}
          </div>
          <div className="mobile-nav-footer">
            <Link
              to="/contact-us"
              className="btn btn-primary mobile-nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
