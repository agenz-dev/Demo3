export function Footer() {
  const year = new Date().getFullYear()

  const navLinks = [
    { label: 'Journal',    href: '#journal' },
    { label: 'Map',        href: '#map' },
    { label: 'Subscribe',  href: '#subscribe' },
    { label: 'About',      href: '#' },
    { label: 'Contact',    href: '#' },
  ]

  return (
    <footer
      className="bg-brand-dark"
      style={{
        borderTop: '1px solid rgba(232,223,200,0.07)',
        paddingTop: '4rem',
        paddingBottom: '3rem',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main footer row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-12">
          {/* Logo lockup */}
          <div className="md:col-span-1">
            <h2
              className="font-serif text-brand-text font-light mb-3"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', lineHeight: 1 }}
            >
              Passage
            </h2>
            <p
              className="font-serif italic text-brand-warm opacity-50 text-sm"
              style={{ lineHeight: 1.5 }}
            >
              A journal for slow travelers<br />and thoughtful wanderers.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="font-sans text-brand-rust text-xs tracking-widest uppercase mb-5 opacity-70"
              style={{ letterSpacing: '0.22em' }}
            >
              Navigate
            </p>
            <nav className="flex flex-col gap-3">
              {navLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-brand-warm text-sm opacity-60 hover:opacity-100 hover:text-brand-rust transition-all duration-300 tracking-wide w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Colophon */}
          <div>
            <p
              className="font-sans text-brand-rust text-xs tracking-widest uppercase mb-5 opacity-70"
              style={{ letterSpacing: '0.22em' }}
            >
              Colophon
            </p>
            <p className="font-sans text-brand-warm text-sm opacity-50 leading-relaxed mb-4">
              Set in Cormorant Garamond<br />and DM Sans. Printed on the web.
            </p>
            <p className="font-sans text-brand-warm text-sm opacity-50 leading-relaxed">
              Issues appear without schedule.<br />All essays are original.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full mb-8"
          style={{ height: '1px', background: 'rgba(232,223,200,0.07)' }}
        />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-sans text-brand-warm opacity-25 text-xs tracking-wide">
            © {year} Passage. All rights reserved.
          </p>
          <p
            className="font-serif italic text-brand-warm opacity-35 text-sm"
          >
            Published slowly. Read freely.
          </p>
        </div>
      </div>
    </footer>
  )
}
