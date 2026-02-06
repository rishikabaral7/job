import React from "react";
import heropage from "../assets/logo/heropage.png";

const Hero = () => {
  return (
    <div className="bg-[var(--color-hero)] flex flex-col-reverse md:flex-row items-center justify-between px-5 md:px-20">
      <div className="flex-1 text-center md:text-left">
        <h1 className="font-robotoslab text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-extrabold text-[var(--color-accent)] mb-8 leading-16">
          Browse jobs and take the next step in your career
        </h1>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-0">
          <input
            type="text"
            placeholder="Job title or keywords"
            className="w-full sm:flex-1 px-4 py-3 rounded-l-md border border-gray-300 focus:outline-none focus:ring-[var(--color-para)]"
          />
          <button className="w-full sm:w-auto bg-[var(--color-accent)] text-white px-6 py-3 rounded-r-md hover:bg-blue-800 transition">
            Search Job
          </button>
        </div>

        <div className="mt-4 w-full sm:w-auto">
          <select className="w-full sm:w-64 px-4 py-3 rounded-md border border-[var(--color-light)] bg-[var(--color-light)] text-[var(--color-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-light-hover)]">
            <option className="text-[var(--color-para)]">Job Categories</option>
            <option className="text-[var(--color-para)]">IT & Software</option>
            <option className="text-[var(--color-para)]">Design</option>
            <option className="text-[var(--color-para)]">Marketing</option>
            <option className="text-[var(--color-para)]">Finance</option>
          </select>
        </div>
      </div>

      <div className="mb-5 md:mb-0 md:ml-10">
        <img
          src={heropage}
          alt="Hero"
          className="w-[250px] sm:w-[350px] md:w-[450px] lg:w-[600px] xl:w-[600px]"
        />
      </div>
    </div>
  );
};

export default Hero;
