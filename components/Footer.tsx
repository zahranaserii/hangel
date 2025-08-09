import React from "react";

export default function Footer() {
  return (
    <footer className="mt-12 border-t py-6">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Hangel Accessories — ساخته شده با ❤️
        </p>
        <div className="text-sm opacity-75">تماس: info@hangel.example</div>
      </div>
    </footer>
  );
}
