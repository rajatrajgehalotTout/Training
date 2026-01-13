import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log("Subscribed:", email);
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    "Book Now": ["Hotels", "Resorts", "Vacation Homes", "Last Minute Deals"],
    Support: [
      "Help Center",
      "Contact Us",
      "Cancellation Options",
      "Safety Information",
    ],
    Company: ["About Us", "Careers", "Press", "Blog"],
    Policies: [
      "Privacy Policy",
      "Terms of Service",
      "Cookie Policy",
      "Accessibility",
    ],
  };

  const socialLinks = [
    { name: "Facebook", symbol: "f" },
    { name: "Twitter", symbol: "𝕏" },
    { name: "Instagram", symbol: "📷" },
    { name: "LinkedIn", symbol: "in" },
  ];

  const paymentMethods = ["💳", "💰", "🏦", "🔐", "💎"];

  return (
    <footer className="bg-[rgb(46,79,33)] text-[rgb(210,248,220)]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[rgb(160,241,189)] flex items-center justify-center">
                <span className="text-[rgb(46,79,33)] font-bold text-xl">
                  H
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[rgb(210,248,220)]">
                HotelBook
              </h2>
            </div>
            <p className="text-[rgb(160,241,189)] mb-6 max-w-md">
              Discover the perfect stay with our curated selection of luxury
              hotels, cozy resorts, and authentic vacation experiences
              worldwide.
            </p>

            {/* Newsletter Subscription */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-3 text-[rgb(210,248,220)]">
                Stay Updated
              </h3>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 px-4 py-3 rounded-lg bg-[rgb(210,248,220)] text-[rgb(46,79,33)] placeholder-[rgb(46,79,33)]/60 focus:outline-none focus:ring-2 focus:ring-[rgb(160,241,189)]"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[rgb(160,241,189)] text-[rgb(46,79,33)] font-semibold rounded-lg hover:bg-[rgb(210,248,220)] transition-colors duration-200"
                >
                  Subscribe
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 text-[rgb(160,241,189)] text-sm">
                  ✓ Thank you for subscribing!
                </p>
              )}
            </div>
          </div>

          {/* Quick Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-semibold mb-4 text-[rgb(210,248,220)] border-b border-[rgb(160,241,189)] pb-2">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[rgb(160,241,189)] hover:text-[rgb(210,248,220)] hover:underline transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-[rgb(160,241,189)]/30 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <span className="text-[rgb(210,248,220)]">Follow us:</span>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-10 h-10 rounded-full bg-[rgb(160,241,189)]/20 flex items-center justify-center text-[rgb(160,241,189)] hover:bg-[rgb(160,241,189)] hover:text-[rgb(46,79,33)] transition-all duration-200"
                  aria-label={social.name}
                >
                  <span className="font-bold">{social.symbol}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <div className="flex items-center space-x-4">
            <span className="text-[rgb(210,248,220)]">Secure payments:</span>
            <div className="flex space-x-2">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="w-8 h-8 bg-[rgb(160,241,189)]/20 rounded flex items-center justify-center text-lg"
                >
                  {method}
                </div>
              ))}
            </div>
          </div>

          {/* App Store Links */}
          <div className="flex space-x-4">
            <button className="px-4 py-2 bg-[rgb(160,241,189)]/10 hover:bg-[rgb(160,241,189)]/20 text-[rgb(210,248,220)] rounded-lg flex items-center space-x-2 transition-colors duration-200">
              <span className="text-2xl">📱</span>
              <div className="text-left">
                <div className="text-xs">Download on the</div>
                <div className="font-semibold">App Store</div>
              </div>
            </button>
            <button className="px-4 py-2 bg-[rgb(160,241,189)]/10 hover:bg-[rgb(160,241,189)]/20 text-[rgb(210,248,220)] rounded-lg flex items-center space-x-2 transition-colors duration-200">
              <span className="text-2xl">▶️</span>
              <div className="text-left">
                <div className="text-xs">GET IT ON</div>
                <div className="font-semibold">Google Play</div>
              </div>
            </button>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 pt-8 border-t border-[rgb(160,241,189)]/20">
          <div className="flex flex-wrap justify-center items-center gap-6">
            {["🏅", "⭐", "🛡️", "✅"].map((badge, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-full bg-[rgb(160,241,189)]/20 flex items-center justify-center text-2xl mb-2">
                  {badge}
                </div>
                <span className="text-sm text-[rgb(210,248,220)]/80">
                  {
                    [
                      "Award Winning",
                      "5-Star Service",
                      "Secure Booking",
                      "24/7 Support",
                    ][index]
                  }
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[rgb(33,57,24)] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-[rgb(160,241,189)] text-sm">
            <div className="mb-2 md:mb-0">
              © {new Date().getFullYear()} HotelBook. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <a
                href="#"
                className="hover:text-[rgb(210,248,220)] hover:underline"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-[rgb(210,248,220)] hover:underline"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="hover:text-[rgb(210,248,220)] hover:underline"
              >
                Cookie Settings
              </a>
            </div>
            <div className="mt-2 md:mt-0 flex items-center space-x-2">
              <span className="text-lg">🌍</span>
              <select className="bg-transparent text-[rgb(160,241,189)] focus:outline-none">
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
