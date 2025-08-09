import React from "react";

export default function Hero() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8">
      <div className="space-y-4">
        <h2 className="text-4xl font-extrabold">خوش آمدی به هنگل</h2>
        <p className="text-lg opacity-80">
          فروشگاه اکسسوری‌های دخترانه با حال و هوای پاستل — انتخاب‌های دستی،
          هدیه‌های خاص.
        </p>
        <div className="flex gap-3">
          <button className="px-5 py-3 rounded-md bg-[var(--primary-600)] text-white font-semibold">
            خرید کن
          </button>
          <button className="px-5 py-3 rounded-md border">
            درباره محصولات
          </button>
        </div>
      </div>
      <div className="bg-[var(--card)] rounded-2xl p-6 shadow-md">
        <div className="h-64 rounded-xl bg-gradient-to-br from-[var(--primary)] to-white flex items-center justify-center">
          <p className="text-xl opacity-60">تصویر شات محصول (جاگیر)</p>
        </div>
      </div>
    </section>
  );
}
