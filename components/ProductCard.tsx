import React from "react";

interface ProductProps {
  title: string;
  price: number;
  image: string;
}

export default function ProductCard({ title, price, image }: ProductProps) {
  return (
    <article className="bg-white rounded-xl p-3 shadow-sm">
      <div className="h-36 rounded-lg bg-gray-100 flex items-center justify-center mb-3">
        <img
          src={image}
          alt={title}
          className="h-full object-cover rounded-lg"
        />
      </div>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm opacity-75">قیمت: {price.toLocaleString()} تومان</p>
      <div className="mt-3 flex gap-2">
        <button className="flex-1 py-2 rounded-md border">مشاهده</button>
        <button className="py-2 px-3 rounded-md bg-[var(--primary-600)] text-white">
          افزودن
        </button>
      </div>
    </article>
  );
}
