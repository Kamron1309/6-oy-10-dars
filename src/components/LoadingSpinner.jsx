import React from "react";

const LoadingSpinner = () => {
  return (
    <div className="w-[400px] bg-glass backdrop-blur-md rounded-xl border-2 border-glass shadow-glass p-12 flex flex-col items-center justify-center">
      <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-white text-lg">Loading...</p>
    </div>
  );
};

export default LoadingSpinner;
