export default function Marquee() {
  const items = [
    { icon: "🏛", text: "Panchayat Website" },
    { icon: "📱", text: "Social Media Setup" },
    { icon: "▶", text: "YouTube Channel" },
    { icon: "📢", text: "WhatsApp Broadcast" },
    { icon: "🏡", text: "Village Profile" },
    { icon: "🌾", text: "Scheme Information" },
    { icon: "📋", text: "Grievance Portal" },
    { icon: "📸", text: "Photo & Video Gallery" },
    { icon: "📰", text: "News & Announcements" },
    { icon: "🤝", text: "Community Building" },
  ];

  return (
    <div className="bg-forest py-4 overflow-hidden">
      <div className="flex whitespace-nowrap animate-ticker">
        {items.map((item, idx) => (
          <div key={idx} className="px-9 text-[13px] font-semibold text-white/70 inline-flex items-center gap-2 border-r border-white/15">
            {item.icon} <span className="text-white">{item.text}</span>
          </div>
        ))}
        {/* Duplicate for infinite loop effect */}
        {items.map((item, idx) => (
          <div key={`dup-${idx}`} className="px-9 text-[13px] font-semibold text-white/70 inline-flex items-center gap-2 border-r border-white/15">
            {item.icon} <span className="text-white">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
