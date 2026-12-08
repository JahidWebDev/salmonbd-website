

import React, { useState } from "react";
const TopBar = () => {

const [isOpen, setIsOpen] = useState(false);
const [selectedCategory, setSelectedCategory] = useState({
  name: "All",
  count: "",
});

const categories = [
  { name: "All", count: "" },
  { name: "Dairy & Eggs", count: 10 },
  { name: "Fish & Seafood", count: 10 },
  { name: "Fruit", count: 21 },
  { name: "Meat & Poultry", count: 17 },
  { name: "Milk & Drinks", count: 12 },
  { name: "Vegetables", count: 18 },
];

  return (
    <div className="w-full bg-[#00AB55] text-white">

      <div className="max-w-[1170px] mx-auto px-4">

        {/* Top Navigation */}
        <div className="h-[40px] flex items-center justify-between text-sm">

          <p className="font-medium">
            Welcome to GreenMart
          </p>

          <div className="hidden md:flex items-center gap-7 font-medium">
            <a href="/become-a-vendor" className="hover:opacity-80">
              Become A Vendor
            </a>

            <a href="/tracking-order" className="hover:opacity-80">
              Order Tracking
            </a>

            <a href="/help-center" className="hover:opacity-80">
              Help Center
            </a>
          </div>

        </div>

        {/* Main Header */}
        <div className="min-h-[79px] flex items-center justify-between gap-8">

          {/* Logo */}
          <a href="/" className="flex items-center gap-1 shrink-0">

            <svg
              width="34"
              height="34"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="20"
                cy="20"
                r="17"
                stroke="white"
                strokeWidth="5"
              />
              <path
                d="M35 20H20"
                stroke="white"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M11 27L18 20"
                stroke="white"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>

            <span className="text-[29px] font-bold tracking-tight">
              jahidhossen
            </span>

          </a>

          {/* Search Bar */}
          
<div className="flex-1 max-w-[630px] h-[46px] bg-white rounded-md flex items-center relative">

  {/* Category Dropdown */}
  <div className="relative h-full shrink-0">

    <button
      onClick={() => setIsOpen(!isOpen)}
      className="h-full px-4 flex items-center gap-2 text-sm text-gray-800 whitespace-nowrap"
    >
      {selectedCategory.name}
      {selectedCategory.count !== "" &&
        ` (${selectedCategory.count})`}

      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={`transition-transform duration-200 ${
          isOpen ? "rotate-180" : ""
        }`}
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>

    {/* Dropdown Menu */}
    {isOpen && (
      <div className="absolute top-full left-0 mt-0 w-[215px] bg-white border border-gray-200 shadow-lg z-50 max-h-[250px] overflow-y-auto">

        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => {
              setSelectedCategory(category);
              setIsOpen(false);
            }}
            className={`w-full h-[37px] px-4 flex items-center text-left text-sm border-b border-gray-100 transition-colors

              ${
                selectedCategory.name === category.name
                  ? "text-[#00AB55]"
                  : "text-[#263238] hover:text-[#00AB55]"
              }

              hover:bg-gray-50
            `}
          >
            {category.name}
            {category.count !== "" && ` (${category.count})`}
          </button>
        ))}

      </div>
    )}

  </div>

  {/* Search Input */}
  <input
    type="text"
    placeholder="What are you shopping for?"
    className="flex-1 min-w-0 h-full outline-none text-sm text-gray-700 placeholder:text-gray-400"
  />

  {/* Search Icon */}
  <button className="px-4 text-gray-900">
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </svg>
  </button>

</div>


          {/* Header Icons */}
          <div className="flex items-center gap-8 shrink-0">

            {/* User */}
            <a href="/my-account" aria-label="My Account">
              <svg
                width="27"
                height="34"
                viewBox="0 0 24 24"
                fill="white"
              >
                <circle cx="12" cy="7" r="5" />
                <path d="M2 22c0-5.5 4.5-9 10-9s10 3.5 10 9H2Z" />
              </svg>
            </a>

            {/* Wishlist */}
            <a
              href="/wishlist"
              className="relative"
              aria-label="Wishlist"
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="white"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>

              <span className="absolute -top-1 -right-2 w-5 h-5 rounded-full bg-[#ffad24] text-black text-xs font-bold flex items-center justify-center">
                0
              </span>
            </a>

            {/* Cart */}
            <a
              href="/cart"
              className="relative"
              aria-label="Shopping Cart"
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="white"
                stroke="white"
                strokeWidth="1.5"
              >
                <path d="M2 3h2l2.5 12h12l3-9H5" />
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
              </svg>

              <span className="absolute -top-1 -right-2 w-5 h-5 rounded-full bg-[#ffad24] text-black text-xs font-bold flex items-center justify-center">
                0
              </span>
            </a>

          </div>

        </div>
      </div>
    </div>
  );
};

export default TopBar;
