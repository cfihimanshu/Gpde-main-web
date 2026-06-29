export default function Topbar() {
  return (
    <div className="bg-ink px-6 py-2.5 flex items-center justify-between text-xs text-white/60">
      <span>
        🌾 &nbsp; Digital Presence for Every Gram Panchayat in Rajasthan &nbsp;|&nbsp; <strong className="text-saffron"></strong> Panchayats. We're connecting every one.
      </span>
      <div>
        <a href="#lead-form" className="text-white/70 hover:text-white ml-5 no-underline transition-colors">Get a Demo</a>
        <a href="tel:+919829000000" className="text-white/70 hover:text-white ml-5 no-underline transition-colors">📞 +91 98290 XXXXX</a>
      </div>
    </div>
  );
}
