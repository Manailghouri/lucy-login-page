import React, { useState } from 'react';
import PromoBanner from './components/PromoBanner';
import LoginForm from './components/form'; // Login Form component
import SignUpForm from './components/SignUpForm'; // Sign Up Form component

// Theme colors configuration
const colors = {
  'lucy-dark-bg': '#210940', 
  'lucy-card-bg-glass': 'rgba(53, 27, 105, 0.85)', 
  'lucy-input-bg': 'rgba(45, 10, 80, 0.4)', 
  'lucy-primary-button': '#A0DFFF', 
  'lucy-text-light': '#f0f0f0',
};  

const App = () => {
  // State to toggle between Login (true) and Sign Up (false) views
  const [isLoginView, setIsLoginView] = useState(true);

  // Function to switch the form view
  const toggleView = () => {
    setIsLoginView(prev => !prev);
  };

  return (
    <> 
      {/* Global CSS styles */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
          body { font-family: 'Inter', sans-serif; }
          .form-input-bg { background-color: ${colors['lucy-input-bg']} !important; box-shadow: 0 0 0 2px transparent; }
          .form-input-bg:focus { box-shadow: 0 0 0 2px rgba(168, 225, 255, 0.5); }
          input[type='checkbox'] { background-color: ${colors['lucy-input-bg']} !important; border-color: ${colors['lucy-input-bg']} !important; cursor: pointer; }
          input[type='checkbox']:checked { background-color: ${colors['lucy-primary-button']} !important; border-color: ${colors['lucy-primary-button']} !important; box-shadow: none; }
          input[type='checkbox']:focus { box-shadow: 0 0 0 3px rgba(168, 225, 255, 0.5); }
        `}
      </style>
      
      {/* MAIN CONTAINER */}
      <div 
        className="min-h-screen p-4 md:p-12 lg:grid lg:grid-cols-2 lg:gap-12" 
        style={{ background: `radial-gradient(circle at center, #351b69 0%, ${colors['lucy-dark-bg']} 100%)` }}
      >
      
        <div className="h-full">
            <PromoBanner />
        </div>
        <div className="h-full">
            {isLoginView ? (
                // Renders Login Form, passes toggleView to switch to Sign Up
                <LoginForm onGoToSignup={toggleView} /> 
            ) : (
                // passes toggleView to switch back to Login
                <SignUpForm onGoToLogin={toggleView} />
            )}
        </div>
        
      </div>
    </>
  );
}

export default App;