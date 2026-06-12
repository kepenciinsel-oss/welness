export default function Footer() {
  return (
    <footer className="bg-espresso text-white">
      <div className="max-w-content mx-auto px-6 md:px-[60px] pt-[120px] pb-[60px] md:pt-[120px] md:pb-[60px]">
        {/* Brand Wordmark */}
        <div className="text-center mb-16">
          <span className="font-display text-[56px] md:text-[80px] font-light tracking-[12px] text-white">
            AURA
          </span>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Visit Us */}
          <div>
            <h4 className="font-body text-xs font-medium uppercase tracking-[2px] text-white mb-6">
              Visit Us
            </h4>
            <div className="space-y-3 font-body text-sm text-white/60">
              <p>42 Serenity Lane, Beverly Hills, CA 90210</p>
              <p>Mon–Sat: 9am–8pm | Sun: 10am–6pm</p>
              <p>hello@aurawellness.com</p>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-body text-xs font-medium uppercase tracking-[2px] text-white mb-6">
              Explore
            </h4>
            <div className="space-y-3">
              {['About', 'Treatments', 'Pricing', 'Results', 'Gift Cards'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block font-body text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-body text-xs font-medium uppercase tracking-[2px] text-white mb-6">
              Connect
            </h4>
            <div className="space-y-3">
              {['Instagram', 'Pinterest', 'Facebook'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="block font-body text-sm text-white/60 hover:text-white transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/10 my-[60px]" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-white/40">
            &copy; 2024 AURA Beauty &amp; Wellness. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="font-body text-xs text-white/40 hover:text-white/60 transition-colors">
              Privacy Policy
            </a>
            <span className="text-white/20">|</span>
            <a href="#" className="font-body text-xs text-white/40 hover:text-white/60 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
