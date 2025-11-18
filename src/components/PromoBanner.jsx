import React from 'react';

const colors = {
  'lucy-primary-button': '#A0DFFF', 
  'lucy-text-light': '#f0f0f0',
  'lucy-banner-button-border': '#6C4FA1',
  'lucy-banner-text': '#D0B4FF',
}; 

const PromoBanner = () => {
  return (
    <div className="hidden lg:flex flex-col justify-end p-6 lg:p-8 pt-0 relative overflow-hidden h-full">
        
        {/* 3D Background Shape */}
        <div className="absolute top-[-8rem] lg:top-[-10rem] left-[-5rem] lg:left-[-7rem] w-full h-[500px] lg:h-[600px] transform scale-110 lg:scale-125 opacity-100 pointer-events-none z-10">
            <img 
                src="images/3d-obstacleshape.png" 
                alt="Abstract 3D Swirl" 
                className="w-[550px] h-[550px] lg:w-[650px] lg:h-[650px] object-contain"
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/650x650/351B69/f0f0f0?text=3D+Asset' }}
            />
        </div>
        
        {/* Content Container */}
        <div className="mt-auto relative z-20">
            {/* Logo Section */}
            <div className="mb-6 lg:mb-10 flex items-center space-x-2">
                <span 
                    className="text-3xl lg:text-4xl" 
                    role="img" 
                    aria-label="Lucy Logo"
                    style={{ color: colors['lucy-banner-text'] }}
                >
                    🦄
                </span>
                <div>
                    <h2 className="text-3xl lg:text-4xl font-extrabold" style={{ color: colors['lucy-text-light'] }}>
                        LUCY<sup className="text-lg lg:text-xl font-normal">™</sup>
                    </h2>
                    <p className="text-xs lg:text-sm font-medium" style={{ color: colors['lucy-text-light'] }}>
                        Innovation Starts Here
                    </p>
                </div>
            </div>

            {/* Promotional Text */}
            <p className="text-2xl lg:text-4xl font-bold leading-tight lg:leading-snug max-w-md lg:max-w-lg mb-8 lg:mb-12" style={{ color: colors['lucy-text-light'] }}>
                You will be testing one of Lucy's core applications:<br/>
                <span style={{ color: colors['lucy-primary-button'] }}>LUCYideas™</span>
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <button 
                    type="button" 
                    className="px-5 py-2.5 lg:px-6 lg:py-3 font-semibold text-sm rounded-xl transition duration-300 hover:opacity-80"
                    style={{ 
                        backgroundColor: colors['lucy-banner-button-border'], 
                        color: colors['lucy-text-light'],
                        border: 'none',
                    }}
                >
                    What to Expect?
                </button>
                <button 
                    type="button" 
                    className="px-5 py-2.5 lg:px-6 lg:py-3 font-semibold text-sm rounded-xl transition duration-300"
                    style={{ 
                        color: colors['lucy-text-light'],
                        
                    }}
                >
                    Other Future Applications
                </button>
            </div>
        </div>
    </div>
  );
};

export default PromoBanner;