import { useRef, useCallback, useEffect, useState } from "react";
import axiosInstance from "../axios.js";
import { useNavigate, useParams } from "react-router-dom";

export default function Apartments() {
  const sliderRef = useRef(null);
  const navigate = useNavigate();

  const [showPrevButton, setShowPrevButton] = useState(false);
  const [showNextButton, setShowNextButton] = useState(true);
  const cardWidthRef = useRef(0);
  const [hotels, setHotels] = useState([]);

  const fetchApartments = useCallback(async () => {
    try {
      const { data } = await axiosInstance.get("/apartments/30");

      const mapped = data.map((item) => ({
        image: item.images?.[0]?.url || "",
        title: item.name,
        desc: item.description,
        slug: item.slug,
      }));
      console.log(mapped);
      setHotels(mapped);
    } catch (err) {
      console.error("Failed to fetch hotels", err);
    }
  }, []);

  useEffect(() => {
    fetchApartments();
  }, [fetchApartments]);

  const updateButtons = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const { scrollLeft, scrollWidth, clientWidth } = slider;
    setShowPrevButton(scrollLeft > 0);
    setShowNextButton(scrollLeft < scrollWidth - clientWidth - 1);
  }, []);

  const scroll = useCallback((direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    // Calculate card width on first scroll or use cached value
    if (cardWidthRef.current === 0 && slider.firstChild) {
      const card = slider.firstChild;
      const style = window.getComputedStyle(card);
      const marginRight = parseInt(style.marginRight) || 0;
      cardWidthRef.current = card.offsetWidth + marginRight;
    }

    const cardsToScroll =
      Math.floor(slider.clientWidth / cardWidthRef.current) || 3;
    const scrollAmount = cardWidthRef.current * cardsToScroll;

    slider.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  }, []);

  const handleScroll = useCallback(() => {
    updateButtons();
  }, [updateButtons]);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updateButtons);

    // Initial button state
    updateButtons();

    return () => {
      slider.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateButtons);
    };
  }, [handleScroll, updateButtons]);

  return (
    <section
      className="bg-emerald-50 py-8 px-4 sm:px-8 lg:px-16 relative"
      aria-label="Hotels carousel"
    >
      <header className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-emerald-900 mb-2">
          Featured Apartments
        </h2>
        <p className="text-emerald-700">
          Discover our curated selection of premium accommodations
        </p>
      </header>

      <div className="relative">
        {/* Navigation Buttons - conditionally rendered */}
        {showPrevButton && (
          <button
            onClick={() => scroll("prev")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10
              bg-emerald-900 text-white w-10 h-10 rounded-full shadow-lg
              hover:bg-emerald-800 active:scale-95 transition-all
              focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
              disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous hotels"
          >
            ◀
          </button>
        )}

        {showNextButton && (
          <button
            onClick={() => scroll("next")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10
              bg-emerald-900 text-white w-10 h-10 rounded-full shadow-lg
              hover:bg-emerald-800 active:scale-95 transition-all
              focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
              disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next hotels"
          >
            ▶
          </button>
        )}

        {/* Slider Container */}
        <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory
            scrollbar-hide px-4 py-2"
          role="region"
          aria-label="Hotels list"
          tabIndex="0"
        >
          {hotels.map((card) => (
            <article
              key={card.id}
              className="w-[280px] md:w-[300px] lg:w-[320px] aspect-[3/4] p-6 rounded-xl shadow-lg
    bg-emerald-100 border-2 border-emerald-800 flex-shrink-0
    snap-start hover:shadow-xl transition-shadow duration-300
    flex flex-col"
              aria-label={`Hotel: ${card.title}`}
            >
              {/* Content that scales with card size */}

              <header className="mb-4">
                <h3 className="text-xl font-bold text-emerald-900 mb-2">
                  {card.title}
                </h3>
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-72 object-cover rounded-lg"
                />
              </header>

              <div className="mt-auto pt-4">
                <button
                  className="w-full px-5 py-3 rounded-lg
                    bg-emerald-900 text-emerald-50 font-semibold
                    hover:bg-emerald-800 active:scale-[0.98]
                    transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                  aria-label={`View details for ${card.title}`}
                  onClick={() => navigate(`/appartments/details/${card.slug}`)}
                >
                  View Details
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-6 gap-2">
          <div
            className={`w-2 h-2 rounded-full transition-colors ${
              showPrevButton ? "bg-emerald-500" : "bg-emerald-300"
            }`}
            aria-hidden="true"
          />
          <div
            className={`w-2 h-2 rounded-full transition-colors ${
              showNextButton ? "bg-emerald-500" : "bg-emerald-300"
            }`}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
