import DonationForm from "../components/DonationForm";
import { Typography } from "@Coronation-ArchTouch/cor-ui";

const DonationPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom">
        {/* Progress Indicator */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-red-500 text-white flex !items-center !justify-center font-bold">
                1
              </div>
              <Typography variant="p2-medium" className="ml-2 text-gray-900">
                Donation Details
              </Typography>
            </div>
            <div className="w-16 h-1 bg-gray-300" />
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center font-bold">
                2
              </div>
              <Typography variant="p2-medium" className="ml-2 text-gray-500">
                Payment
              </Typography>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto">
          <div className="p-8 bg-white ">
            <div className="text-center mb-8">
              <Typography
                variant="h2-semibold"
                as="h1"
                className="text-3xl md:text-4xl text-gray-900 mb-3"
              >
                Make a <span className="text-gradient">Difference</span> Today
              </Typography>
              <Typography variant="p1-regular" className="text-gray-600">
                Your contribution directly supports our mission to create
                positive change in communities worldwide.
              </Typography>
            </div>

            <DonationForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationPage;
