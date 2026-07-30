"use client";

export default function Footer() {
  return (
    <footer className="py-8 bg-navy-500 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-white/30 text-sm">
          &copy; {new Date().getFullYear()} Aruna Isah. Built for the MarketView
          Growth Lead application.
        </p>
      </div>
    </footer>
  );
}