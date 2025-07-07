import React from "react";

const LoadingSpiner = () => {
  return (
    <div class="flex justify-center items-center min-h-screen">
      <div class="relative w-26 h-26 border-4 border-t-4 border-blue-500 rounded-full animate-spin">
        <div class="absolute inset-0 flex justify-center items-center text-primary">
          <div class="w-4 h-4 border-4 border-t-4 border-pink-500 rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpiner;
