import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqData = [
  {
    question: "How do I submit a complaint?",
    answer:
      "Register or log in to your account, go to the Submit Complaint page, upload an image, provide a description, and submit.",
  },
  {
    question: "Can I upload images with my complaint?",
    answer:
      "Yes. You can upload images to help officials understand the issue more accurately.",
  },
  {
    question: "How does AI help in this system?",
    answer:
      "AI automatically categorizes complaints, predicts priority, and helps route them to the correct department.",
  },
  {
    question: "How can I track my complaint?",
    answer:
      "You can track the status of your complaint from your dashboard using the complaint ID.",
  },
  {
    question: "Is my personal information secure?",
    answer:
      "Yes. User information is protected using secure authentication and encrypted communication.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Find answers to common questions about the platform.
        </p>

        <div className="mt-12">

          {faqData.map((faq, index) => (
            <div
              key={index}
              className="border rounded-lg mb-4 shadow-sm"
            >

              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left font-semibold"
              >
                {faq.question}

                {openIndex === index ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </button>

              {openIndex === index && (
                <div className="px-5 pb-5 text-gray-600">
                  {faq.answer}
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FAQ;