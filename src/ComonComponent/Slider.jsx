import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import React from "react";

const Slider = () => {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      spaceBetween={30}
      slidesPerView={1}
      loop={true}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      className="w-full  h-[300px] md:h-[450px] rounded-xl overflow-hidden"
    >
      {/* Slide 1 */}
      <SwiperSlide>
        <div className="relative w-full h-full">
          <img
            src="/Slider1.jpeg"
            alt="slider image"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white px-4">
            <h2 className="text-xl md:text-3xl font-bold mb-3">
              Empowering Communities Through Food Donation
            </h2>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition">
              Donate Now
            </button>
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 2 */}
      <SwiperSlide>
        <div className="relative w-full h-full">
          <img
            src="/Slider2.jpeg"
            alt="slider image"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white px-4">
            <h2 className="text-xl md:text-3xl font-bold mb-3">
              Join Hands to Share Surplus and Fight Hunger
            </h2>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition">
              Donate Today
            </button>
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 3 */}
      <SwiperSlide>
        <div className="relative w-full h-full">
          <img
            src="/Slider3.jpg"
            alt="slider image"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center text-white px-4">
            <h2 className="text-xl md:text-3xl font-bold mb-3">
              Every Extra Meal Can Brighten Someone’s Day
            </h2>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-full transition">
              Start Donating
            </button>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default Slider;
