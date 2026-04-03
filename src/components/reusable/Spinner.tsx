import React from 'react';

const Spinner = () => {
  return (
    <div className="flex flex-col items-center gap-2 justify-center">
      <div className="relative flex items-center justify-center h-16 w-16">
        <div className="absolute animate-spin rounded-full h-full w-full border-4 border-transparent border-t-yellow-500 border-b-yellow-500"></div>
        <div className="absolute animate-spin rounded-full h-full w-full border-4 border-transparent border-t-yellow-500 border-b-yellow-500" style={{ animationDirection: 'reverse' }}></div>
      </div>
      <p className='text-white text-sm'>Loading...</p>
    </div>
  );
};

export default Spinner;