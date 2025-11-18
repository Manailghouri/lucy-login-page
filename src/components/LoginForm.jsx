import React, { useState } from 'react';
import { Eye, EyeOff, User } from 'lucide-react';

// Color scheme 
const colors = {
    'lucy-dark-bg': '#210940',
    'lucy-card-bg-glass': 'rgba(53, 27, 105, 0.85)',
    'lucy-input-bg': 'rgba(45, 10, 80, 0.4)',
    'lucy-primary-button': '#A0DFFF',
    'lucy-text-light': '#f0f0f0',
};

const LoginForm = ({ onGoToSignup }) => {
   
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('manailghouri@gmail.com');
    const [password, setPassword] = useState('password123');
    const [remember, setRemember] = useState(false);

    // Toggle password visibility between text and password types
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    // Reusable style objects for consistent input styling
    const inputStyle = {
        backgroundColor: colors['lucy-input-bg'],
    };
    const buttonTextColor = colors['lucy-dark-bg'];

    return (
        <div className="flex items-center justify-center lg:pl-16 py-8 sm:py-12 h-full w-full">
            {/*  card container */}
            <div
                className='max-w-md sm:max-w-lg lg:max-w-xl w-full p-6 sm:p-8 md:p-12 py-8 rounded-3xl shadow-2xl backdrop-blur-xl ring-1 ring-white/20'
                style={{ backgroundColor: colors['lucy-card-bg-glass'] }}
            >
                {/* Form header*/}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-6 sm:mb-10 text-white select-none">
                    Log In to Lucy<sup className="text-lg sm:text-xl font-normal">™</sup>
                </h1>

                <form className='space-y-4 sm:space-y-6 md:space-y-8' onSubmit={(e) => e.preventDefault()}>

                    {/* Email input field*/}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: colors['lucy-text-light'] }}>
                            Your Email
                        </label>
                        <div className="relative">
                            <input
                                id="email"
                                type="email"
                                className="w-full h-10 sm:h-12 p-3 sm:p-4 pr-10 sm:pr-12 text-white placeholder-gray-400 border border-transparent rounded-xl transition duration-150 focus:ring-2 focus:ring-purple-300"
                                style={inputStyle}
                                name='email'
                                placeholder='your@email.com'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-4 text-white pointer-events-none">
                                <User size={18} className="text-gray-400" />
                            </div>
                        </div>
                    </div>

                    {/* Password input field */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium mb-2" style={{ color: colors['lucy-text-light'] }}>
                            Your Password
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                className="w-full h-10 sm:h-12 p-3 sm:p-4 pr-10 sm:pr-12 text-white placeholder-gray-400 border border-transparent rounded-xl transition duration-150 focus:ring-2 focus:ring-purple-300"
                                style={inputStyle}
                                name="password"
                                placeholder="**********"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-4 text-white hover:text-purple-300 transition duration-150"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Remember me and password recovery options */}
                    <div className="flex justify-between items-center text-sm pt-1">
                        <div className="flex items-center">
                            <input
                                id="remember"
                                type="checkbox"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                                className="w-4 h-4 rounded-md transition duration-150 checked:bg-cyan-300 border-none focus:ring-0"
                            />
                            <label htmlFor="remember" className="ml-2 select-none" style={{ color: colors['lucy-text-light'] }}>
                                Remember
                            </label>
                        </div>
                        <a 
                            href="#" 
                            className="font-medium hover:text-purple-300 hover:underline transition duration-150" 
                            style={{ color: colors['lucy-text-light'] }}
                        >
                            Forgotten?
                        </a>
                    </div>

                    {/* Primary login action button */}
                    <button
                        type="submit"
                        className="w-full h-10 sm:h-12 mt-6 sm:mt-8 font-semibold text-base sm:text-lg rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-[1.01]"
                        style={{ backgroundColor: colors['lucy-primary-button'], color: buttonTextColor }}
                    >
                        Log In
                    </button>
                </form>

                {/* Sign up section for new users */}
                <div className="text-center mt-8 sm:mt-12 space-y-3 sm:space-y-4">
                    <p className="text-sm font-medium" style={{ color: colors['lucy-text-light'] }}>
                        Don't have an account?
                    </p>
                    <button
                        type="button"
                        onClick={onGoToSignup}
                        className="w-full h-10 sm:h-12 text-base sm:text-lg font-semibold rounded-xl border-2 transition duration-300 ease-in-out transform hover:scale-[1.01] hover:bg-white/5"
                        style={{ borderColor: colors['lucy-primary-button'], color: colors['lucy-primary-button'] }}
                    >
                        Sign Up
                    </button>
                </div>
            </div>
        </div>
    );
}

export default LoginForm;