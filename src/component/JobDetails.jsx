import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import jobs from "../data/job";
import {
  MapPinIcon,
  BriefcaseIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  UsersIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/outline";

const JobDetails = () => {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === Number(id));
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({ fullName: "", email: "", phone: "" });

  if (!job) {
    return <div className="text-center py-20">Job not found</div>;
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApply = () => {
    const newErrors = { fullName: "", email: "", phone: "" };
    let isValid = true;

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    }

    setErrors(newErrors);

    if (!isValid) {
      return;
    }

    console.log("Application submitted:", formData);
    setIsSubmitted(true);
  };

  const handleContinue = () => {
    setFormData({ fullName: "", email: "", phone: "" });
    setIsSubmitted(false);
    setShowModal(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div
        className="relative h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${job.jobImage})` }}>
        <Link
          to="/"
          className="absolute top-6 left-6 z-10 flex items-center gap-2 text-white hover:opacity-80">
          <ArrowLeftIcon className="w-6 h-6" />
        </Link>

        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto bg-white -mt-24 rounded-xl shadow p-8 px-20">
        <div className="text-center">
          <img
            src={job.companyLogo}
            alt={job.company}
            className="w-20 h-20 mx-auto rounded-full"
          />
          <h1 className="text-3xl font-bold mt-4">{job.title}</h1>
          <p className="text-gray-600">{job.company}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 text-sm">
          <div className="flex items-center gap-2">
            <UsersIcon className="w-5 h-5 text-gray-500" />
            <span>
              <strong>Openings:</strong> {job.openings}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <MapPinIcon className="w-5 h-5 text-gray-500" />
            <span>
              <strong>Location:</strong> {job.location}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <BriefcaseIcon className="w-5 h-5 text-gray-500" />
            <span>
              <strong>Job Type:</strong> {job.type}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <BriefcaseIcon className="w-5 h-5 text-gray-500" />
            <span>
              <strong>Category:</strong> {job.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-gray-500" />
            <span>
              <strong>Apply Before:</strong> {job.expiryDate}
            </span>
          </div>

          {job.salary && (
            <div className="flex items-center gap-2">
              <CurrencyDollarIcon className="w-5 h-5 text-gray-500" />
              <span>
                <strong>Salary:</strong> {job.salary}
              </span>
            </div>
          )}
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={() => setShowModal(true)}
            className="text-white px-6 py-2 rounded transition-opacity hover:opacity-80"
            style={{ backgroundColor: "var(--color-accent)" }}>
            Apply Now
          </button>
          <button
            className="px-6 py-2 rounded transition-colors hover:bg-opacity-10"
            style={{
              border: "1px solid var(--color-accent)",
              color: "var(--color-accent)",
              backgroundColor: "rgba(0, 41, 107, 0.05)",
            }}
            onMouseEnter={(e) =>
              (e.target.style.backgroundColor = "rgba(0, 41, 107, 0.1)")
            }
            onMouseLeave={(e) =>
              (e.target.style.backgroundColor = "rgba(0, 41, 107, 0.05)")
            }>
            Save Job
          </button>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div
              className="bg-white rounded-lg p-12 w-full max-w-2xl shadow-2xl"
              style={{ backgroundColor: "white" }}>
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="flex justify-center mb-8">
                    <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <h2
                    className="text-3xl font-bold mb-8"
                    style={{ color: "var(--color-primary)" }}>
                    Your Submission has been sent.
                  </h2>
                  <button
                    onClick={handleContinue}
                    className="px-12 py-3 text-white rounded font-semibold transition-opacity hover:opacity-80"
                    style={{ backgroundColor: "var(--color-accent)" }}>
                    Continue
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-bold mb-12">Job Application</h2>

                  <div className="mb-8 grid grid-cols-2 gap-4 items-start">
                    <label className="text-xl font-semibold pt-3">
                      Full Name
                    </label>
                    <div>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded"
                        style={{
                          backgroundColor: "var(--color-bg)",
                          borderBottom: errors.fullName
                            ? "2px solid #ef4444"
                            : "none",
                        }}
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-sm mt-2">
                          {errors.fullName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-8 grid grid-cols-2 gap-4 items-start">
                    <label className="text-xl font-semibold pt-3">Email</label>
                    <div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded"
                        style={{
                          backgroundColor: "var(--color-bg)",
                          borderBottom: errors.email
                            ? "2px solid #ef4444"
                            : "none",
                        }}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-2">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mb-12 grid grid-cols-2 gap-4 items-start">
                    <label className="text-xl font-semibold pt-3">
                      Phone no
                    </label>
                    <div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded"
                        style={{
                          backgroundColor: "var(--color-bg)",
                          borderBottom: errors.phone
                            ? "2px solid #ef4444"
                            : "none",
                        }}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-2">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-center gap-6">
                    <button
                      onClick={handleApply}
                      className="px-12 py-3 text-white rounded font-semibold transition-opacity hover:opacity-80"
                      style={{ backgroundColor: "var(--color-accent)" }}>
                      Apply
                    </button>
                    <button
                      onClick={() => setShowModal(false)}
                      className="px-12 py-3 rounded font-semibold border-2 transition-colors hover:bg-gray-50"
                      style={{
                        borderColor: "var(--color-accent)",
                        color: "var(--color-accent)",
                      }}>
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        <div className="mt-8">
          <h2 className="font-semibold mb-2">Job Description</h2>
          <p className="text-[var(--color-para)]">{job.description}</p>
        </div>

        <div className="mt-8">
          <h2 className="font-semibold mb-2">Responsibilities</h2>
          <ul className="list-disc list-inside text-[var(--color-para)]">
            {job.responsibilities.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <h2 className="font-semibold mb-2">Required Skills</h2>
          <div className="flex flex-wrap gap-2">
            {job.requiredSkills.map((skill, index) => (
              <span
                key={index}
                className="bg-gray-200 px-3 py-1 rounded text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="font-semibold mb-2">What You Will Gain</h2>
          <ul className="list-disc list-inside text-[var(--color-para)]">
            {job.whatYouWillGain.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
