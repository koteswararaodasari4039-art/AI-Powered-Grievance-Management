const steps = [
  {
    id: 1,
    title: "Complaint",
    subtitle: "Basic Details",
  },
  {
    id: 2,
    title: "Evidence",
    subtitle: "Photos & Video",
  },
  {
    id: 3,
    title: "Location",
    subtitle: "Issue Address",
  },
  {
    id: 4,
    title: "AI Review",
    subtitle: "Smart Analysis",
  },
  {
    id: 5,
    title: "Submit",
    subtitle: "Review & Send",
  },
];

const StepIndicator = ({ currentStep }) => {
  return (
    <div className="mb-10">

      <div className="flex items-center justify-between">

        {steps.map((step, index) => (

          <div
            key={step.id}
            className="flex items-center flex-1"
          >

            {/* Circle */}

            <div className="flex flex-col items-center">

              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300
                  ${
                    currentStep >= step.id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
              >
                {step.id}
              </div>

              <p className="mt-3 text-sm font-semibold text-center">
                {step.title}
              </p>

              <p className="text-xs text-gray-500">
                {step.subtitle}
              </p>

            </div>

            {/* Line */}

            {index !== steps.length - 1 && (

              <div
                className={`flex-1 h-1 mx-3 rounded
                  ${
                    currentStep > step.id
                      ? "bg-blue-600"
                      : "bg-gray-300"
                  }`}
              />

            )}

          </div>

        ))}

      </div>

    </div>
  );
};

export default StepIndicator;