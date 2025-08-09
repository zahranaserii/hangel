import React from "react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[var(--primary-600)] flex items-center justify-center text-white font-bold">
            HA
          </div>
          <div>
            <h1 className="text-lg font-extrabold">
              هنگل • Hangel Accessories
            </h1>
            <p className="text-xs opacity-70">اکسسوری دخترونه — پاستل صورتی</p>
          </div>
        </div>

        <nav className="flex items-center gap-3">
          <button className="px-3 py-1 rounded-md text-sm">خانه</button>
          <button className="px-3 py-1 rounded-md text-sm">محصولات</button>
          <button className="px-3 py-1 rounded-md text-sm">درباره ما</button>
          <button className="px-4 py-2 rounded-lg bg-[var(--primary-600)] text-white font-medium">
            سبد خرید
          </button>
        </nav>
      </div>
    </header>
  );
}
