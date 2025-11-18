import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';

const colors = {
    'lucy-dark-bg': '#210940',
    'lucy-card-bg-glass': 'rgba(53, 27, 105, 0.85)',
    'lucy-input-bg': 'rgba(45, 10, 80, 0.4)',
    'lucy-primary-button': '#A0DFFF',
    'lucy-text-light': '#f0f0f0',
};

const SignUpForm = ({ onGoToLogin }) => {
    // State for form inputs and visibility
    const [showPassword, setShowPassword] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [agreeToTerms, setAgreeToTerms] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    // Style for the translucent input background
    const inputStyle = {
        backgroundColor: colors['lucy-input-bg'],
    };

    // Primary button text color (contrast)
    const buttonTextColor = colors['lucy-dark-bg'];


    const handleSubmit = (e) => {
        e.preventDefault();
        // Implement sign-up logic here
        console.log("Signing up with:", { name, email, password, confirmPassword, agreeToTerms });
    };

    return (
        <div className="flex items-center justify-center lg:pl-16 py-12 h-full w-full">
            <div
                className='max-w-md sm:max-w-lg lg:max-w-xl w-full p-6 sm:p-8 md:p-12 **py-8** rounded-3xl shadow-2xl backdrop-blur-xl ring-1 ring-white/20'
                style={{ backgroundColor: colors['lucy-card-bg-glass'] }}
            >

                {/* Form Header */}
                <h1 className="text-3xl sm:text-4xl font-extrabold mb-10 text-white select-none">
                    Create a Lucy<sup className="text-xl font-normal">™</sup>Account
                </h1>

                <form className='space-y-6 md:space-y-8' onSubmit={handleSubmit}>

                    {/* === Full Name Input === */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: colors['lucy-text-light'] }}>
                            Full Name
                        </label>
                        <div className="relative">
                            <input
                                id="name"
                                type="text"
                                className="w-full h-12 p-4 pr-12 text-white placeholder-gray-400 border border-transparent rounded-xl transition duration-150 focus:ring-2 focus:ring-purple-300"
                                style={inputStyle}
                                name='name'
                                placeholder='John Doe'
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-4 text-white pointer-events-none">
                                <User size={20} className="text-gray-400" />
                            </div>
                        </div>
                    </div>
                    
                    {/* === Email Input === */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: colors['lucy-text-light'] }}>
                            Your Email
                        </label>
                        <div className="relative">
                            <input
                                id="email"
                                type="email"
                                className="w-full h-12 p-4 pr-12 text-white placeholder-gray-400 border border-transparent rounded-xl transition duration-150 focus:ring-2 focus:ring-purple-300"
                                style={inputStyle}
                                name='email'
                                placeholder='your@email.com'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-4 text-white pointer-events-none">
                                <Mail size={20} className="text-gray-400" />
                            </div>
                        </div>
                    </div>

                    {/* === Password Input === */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium mb-2" style={{ color: colors['lucy-text-light'] }}>
                            Choose Password
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                className="w-full h-12 p-4 pr-12 text-white placeholder-gray-400 border border-transparent rounded-xl transition duration-150 focus:ring-2 focus:ring-purple-300"
                                style={inputStyle}
                                name="password"
                                placeholder="Min. 8 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="absolute inset-y-0 right-0 flex items-center pr-4 text-white hover:text-purple-300 transition duration-150"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                            </button>
                        </div>
                    </div>
                    
                    {/* === Confirm Password Input === */}
                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2" style={{ color: colors['lucy-text-light'] }}>
                            Confirm Password
                        </label>
                        <div className="relative">
                            <input
                                id="confirmPassword"
                                type={showPassword ? "text" : "password"}
                                className="w-full h-12 p-4 pr-12 text-white placeholder-gray-400 border border-transparent rounded-xl transition duration-150 focus:ring-2 focus:ring-purple-300"
                                style={inputStyle}
                                name="confirmPassword"
                                placeholder="Re-enter password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                            {/* Using a static lock icon for the confirm field */}
                            <div className="absolute inset-y-0 right-0 flex items-center pr-4 text-white pointer-events-none">
                                <Lock size={20} className="text-gray-400" />
                            </div>
                        </div>
                    </div>


                    {/* === Terms and Conditions Checkbox === */}
                    <div className="flex items-start text-sm pt-1">
                        <input
                            id="terms"
                            type="checkbox"
                            checked={agreeToTerms}
                            onChange={(e) => setAgreeToTerms(e.target.checked)}
                            className="mt-1 w-4 h-4 rounded-md transition duration-150 checked:bg-cyan-300 border-none focus:ring-0"
                            required
                        />
                        <label htmlFor="terms" className="ml-2 select-none" style={{ color: colors['lucy-text-light'] }}>
                            I agree to the <a href="#" className="font-medium hover:underline">Terms of Service</a> and <a href="#" className="font-medium hover:underline">Privacy Policy</a>.
                        </label>
                    </div>

                    {/* === Sign Up Button - Primary action === */}
                    <button
                        type="submit"
                        className="w-full h-12 mt-8 font-semibold text-lg rounded-xl shadow-lg transition duration-300 ease-in-out transform hover:scale-[1.01]"
                        style={{ backgroundColor: colors['lucy-primary-button'], color: buttonTextColor }}
                    >
                        Sign Up
                    </button>
                </form>

                {/* === Login Section - Secondary Button === */}
                <div className="text-center mt-12 space-y-4">
                    <p className="text-sm font-medium" style={{ color: colors['lucy-text-light'] }}>
                        Already have an account?
                    </p>
                    <button
                        type="button"
                        onClick={onGoToLogin} // Calls the function to switch back to Login view
                        className="w-full h-12 text-lg font-semibold rounded-xl border-2 transition duration-300 ease-in-out transform hover:scale-[1.01] hover:bg-white/5"
                        style={{ borderColor: colors['lucy-primary-button'], color: colors['lucy-primary-button'] }}
                    >
                        Log In
                    </button>
                </div>

            </div>
        </div>
    );
}

export default SignUpForm;