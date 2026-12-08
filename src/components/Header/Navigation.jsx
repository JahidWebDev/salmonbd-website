
import React, { useState } from "react";

const Navigation = () => {
 const [categoryOpen, setCategoryOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState(null);

  const categories = [
    { name: "Fruit", icon: "🍎" },
    { name: "Vegetables", icon: "🥦", arrow: true },
    { name: "Meat & Poultry", icon: "🍖" },
    { name: "Fish & Seafood", icon: "🐟", arrow: true },
    { name: "Dairy & Eggs", icon: "🥚" },
    { name: "Milk & Drinks", icon: "🥛" },
    { name: "Frozen Foods", icon: "❄️" },
  ];

  const homeLinks = [
    "Home 1",
    "Home 2",
    "Home 3",
    "Home 4",
    "Home 5",
    "Home RTL",
    "Catalog Mode",
    "Home Dokan",
    "Home WCMP",
    "Home WCFM",
    "Home WCVendors",
  ];

  const shopLinks = [
    {
      title: "Shop Page",
      links: [
        "Shop Default Grid",
        "Shop Default Listing",
        "Shop Left Sidebar",
        "Shop Right Sidebar",
        "Shop Category",
        "Shop Flash Sales",
        "Add to Cart + Popup",
        "Add to Cart + None Popup",
        "Add to Cart + Quantity Mode",
      ],
    },
    {
      title: "Product Types",
      links: [
        "Simple Product",
        "Variable Product",
        "External/Affiliate Product",
        "Product Count Down",
        "Product Out Of Stock",
        "Product Video",
        "Product Variable Color",
        "Product Image Swatches",
        "Product Image Review Thumbnail",
      ],
    },
    {
      title: "Product Layouts",
      links: [
        "Product Image Vertical",
        "Product Image Horizontal",
        "Product Left – Main Sidebar",
        "Product Right – Main Sidebar",
        "Tab Default",
        "Tab Horizontal",
        "Tab Vertical",
        "Tab Accordion",
      ],
    },
    {
      title: "WooCommerce",
      links: [
        "My Wishlist",
        "Shopping Cart",
        "Checkout",
        "Track My Order",
        "My Account",
        "About Us",
        "Contact Us",
        "FAQ",
        "Term Of Use",
      ],
    },
  ];

  const pagesLinks = [
    {
      title: "Top Categories",
      links: [
        "Asparagus",
        "Beans & Peas",
        "Beetroot & Radish",
        "Broccoli & Cauliflower",
        "Cabbage & Spinach",
        "Celery & Fennel",
        "Carrots & Root",
      ],
    },
    {
      title: "Information",
      links: [
        "About Us",
        "Contact Us",
        "FAQ",
        "Term Of Use",
        "Privacy Policy",
      ],
    },
  ];

  const blogLinks = [
    "Blog Grid",
    "Blog List",
    "Single Post",
  ];

  const navItems = [
    { name: "Home", dropdown: "home" },
    { name: "Shop", dropdown: "shop" },
    { name: "Pages", dropdown: "pages" },
    { name: "Vegetables", dropdown: "vegetables" },
    { name: "Blog", dropdown: "blog" },
    { name: "Flash Sales", link: "/flash-sales" },
  ];

  const getSlug = (text) =>
    "/" +
    text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[+–]/g, "");

  const renderColumns = (columns) => (
    <div className="grid grid-cols-4 gap-8">
      {columns.map((column, index) => (
        <div key={index}>
          <h3 className="font-semibold text-sm text-gray-900 mb-4 uppercase">
            {column.title}
          </h3>

          <div className="flex flex-col gap-3">
            {column.links.map((link, i) => (
              <a
                key={i}
                href={getSlug(link)}
                className="text-sm text-gray-600 hover:text-[#00AB55] transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <nav className="w-full bg-white border-b border-gray-200 relative z-40">

      <div className="max-w-[1170px] mx-auto px-4">

        <div className="h-[54px] flex items-center justify-between">

          {/* Left Navigation */}
          <div className="flex items-center gap-10">

            {/* Hamburger */}
            <div className="relative h-[54px] flex items-center">

              <button
  onClick={() => {
    setCategoryOpen((prev) => !prev);
    setActiveMenu(null);
  }}
  aria-label="Toggle categories"
>
  <svg
    width="25"
    height="25"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
</button>

              {/* All Categories Sidebar */}
              {categoryOpen && (
                <div className="absolute top-full left-[-15px] w-[270px] bg-white border border-gray-200 shadow-sm z-50 px-6 py-6">

                  <h3 className="text-sm font-bold text-gray-900 tracking-wide pb-6 border-b border-gray-200">
                    ALL CATEGORIES
                  </h3>

                  <div>
                    {categories.map((category, index) => (
                      <a
                        href={getSlug(category.name)}
                        key={index}
                        className="h-[50px] flex items-center justify-between border-b border-gray-200 text-sm text-gray-700 hover:text-[#00AB55] transition-colors group"
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-xl w-[19px]">
                            {category.icon}
                          </span>

                          <span>{category.name}</span>
                        </div>

                        {category.arrow && (
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        )}
                      </a>
                    ))}
                  </div>

                </div>
              )}

            </div>

            {/* Main Navigation */}
            <div className="hidden md:flex items-center gap-10 h-[54px]">

              {navItems.map((item, index) => (
                <div
                  key={index}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => {
                    setActiveMenu(item.dropdown || null);
                    setCategoryOpen(false);
                  }}
                  onMouseLeave={() => setActiveMenu(null)}
                >

                  <a
                    href={item.link || "#"}
                    className={`flex items-center gap-2 text-[15px] font-medium whitespace-nowrap transition-colors ${
                      activeMenu === item.dropdown
                        ? "text-[#00AB55]"
                        : "text-gray-900 hover:text-[#00AB55]"
                    }`}
                  >
                    {item.name}

                    {item.dropdown && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    )}
                  </a>

                  {/* Home Dropdown */}
                  {activeMenu === "home" && (
                    <div className="absolute top-full left-0 w-[220px] bg-white border border-gray-200 shadow-lg py-3 z-50">
                      {homeLinks.map((link, i) => (
                        <a
                          key={i}
                          href={getSlug(link)}
                          className="block px-5 py-2.5 text-sm text-gray-600 hover:text-[#00AB55] hover:bg-gray-50"
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Shop Mega Menu */}
                  {activeMenu === "shop" && (
                    <div className="absolute top-full left-[-180px] w-[850px] bg-white border border-gray-200 shadow-lg p-7 z-50">
                      {renderColumns(shopLinks)}
                    </div>
                  )}

                  {/* Pages Mega Menu */}
                  {activeMenu === "pages" && (
                    <div className="absolute top-full left-[-250px] w-[550px] bg-white border border-gray-200 shadow-lg p-7 z-50">
                      <div className="grid grid-cols-2 gap-8">
                        {pagesLinks.map((column, i) => (
                          <div key={i}>
                            <h3 className="font-semibold text-sm text-gray-900 mb-4 uppercase">
                              {column.title}
                            </h3>

                            {column.links.map((link, j) => (
                              <a
                                key={j}
                                href={getSlug(link)}
                                className="block text-sm text-gray-600 hover:text-[#00AB55] mb-3"
                              >
                                {link}
                              </a>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Vegetables Mega Menu */}
                  {activeMenu === "vegetables" && (
                    <div className="absolute top-full left-[-350px] w-[650px] bg-white border border-gray-200 shadow-lg p-7 z-50">
                      {renderColumns([
                        {
                          title: "Top Categories",
                          links: [
                            "Asparagus",
                            "Beans & Peas",
                            "Beetroot & Radish",
                            "Broccoli & Cauliflower",
                          ],
                        },
                        {
                          title: "More Categories",
                          links: [
                            "Cabbage & Spinach",
                            "Celery & Fennel",
                            "Carrots & Root",
                          ],
                        },
                        {
                          title: "Featured",
                          links: [
                            "Fresh Vegetables",
                            "Organic Products",
                          ],
                        },
                        {
                          title: "Explore",
                          links: [
                            "Shop Vegetables",
                            "Best Sellers",
                          ],
                        },
                      ])}
                    </div>
                  )}

                  {/* Blog Dropdown */}
                  {activeMenu === "blog" && (
                    <div className="absolute top-full left-0 w-[190px] bg-white border border-gray-200 shadow-lg py-3 z-50">
                      {blogLinks.map((link, i) => (
                        <a
                          key={i}
                          href={getSlug(link)}
                          className="block px-5 py-2.5 text-sm text-gray-600 hover:text-[#00AB55] hover:bg-gray-50"
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  )}

                </div>
              ))}

            </div>

          </div>

          {/* Right Navigation */}
          <div
            className="hidden lg:flex items-center gap-2 text-sm text-gray-700 cursor-pointer hover:text-[#00AB55] relative"
            onMouseEnter={() => {
              setActiveMenu("recent");
              setCategoryOpen(false);
            }}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <span>Recent Viewed Products</span>

            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>

            {activeMenu === "recent" && (
              <div className="absolute top-full right-0 w-[240px] bg-white border border-gray-200 shadow-lg p-5 z-50 text-gray-600">
                <p className="text-sm">
                  No recently viewed products.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navigation;
