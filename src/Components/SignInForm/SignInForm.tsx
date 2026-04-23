import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEye, FaEyeSlash, FaUser, FaLock, FaEnvelope, FaGoogle, FaGithub } from 'react-icons/fa';

interface SignInFormProps {
    onSignIn?: (email: string, password: string) => void | Promise<void>;
    onSignUp?: (first_name: string, last_name: string, email: string, password: string, confirmPassword: string) => void | Promise<void>;
    onForgotPassword?: (email: string) => void | Promise<void>;
}

const SignInForm: React.FC<SignInFormProps> = ({
    onSignIn,
    onSignUp,
    onForgotPassword
}) => {
    const [isSignIn, setIsSignIn] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password: string) => {
        return password.length >= 8;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear errors on input change
        if (errors[name as keyof typeof errors]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const newErrors = {
            first_name: '',
            last_name: '',
            email: '',
            password: '',
            confirmPassword: ''
        };

        // Validation
        if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!validatePassword(formData.password)) {
            newErrors.password = 'Password must be at least 8 characters long';
        }

        if (!isSignIn) {
            if (!formData.first_name.trim()) {
                newErrors.first_name = 'First name is required';
            }
            if (!formData.last_name.trim()) {
                newErrors.last_name = 'Last name is required';
            }
            if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = 'Passwords do not match';
            }
        }

        setErrors(newErrors);

        // If no errors, proceed
        if (
            !newErrors.first_name &&
            !newErrors.last_name &&
            !newErrors.email &&
            !newErrors.password &&
            (!newErrors.confirmPassword || isSignIn)
        ) {
            try {
                if (isSignIn) {
                    await onSignIn?.(formData.email, formData.password);
                } else {
                    await onSignUp?.(
                        formData.first_name,
                        formData.last_name,
                        formData.email,
                        formData.password,
                        formData.confirmPassword
                    );
                }
            } catch (error) {
                console.error('Authentication error:', error);
            }
        }

        setIsLoading(false);
    };

    const handleSocialLogin = (provider: string) => {
        console.log(`Login with ${provider}`);
        // Implement social login logic here
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4 }
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-gradient-primary">
            <motion.div
                className="container"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <div className="row justify-content-center">
                    <div className="col-lg-6 col-md-8 col-sm-10">
                        <motion.div
                            className="card shadow-lg border-0 rounded-4 overflow-hidden"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            {/* Header */}
                            <motion.div
                                className="card-header bg-white border-0 py-4"
                                variants={itemVariants}
                            >
                                <div className="text-center">
                                    <motion.div
                                        className="mb-3"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <div className="bg-primary bg-gradient rounded-circle d-inline-flex align-items-center justify-content-center"
                                             style={{ width: '80px', height: '80px' }}>
                                            <FaUser className="text-white" size={32} />
                                        </div>
                                    </motion.div>
                                    <h2 className="h4 mb-2 fw-bold text-dark">
                                        {isSignIn ? 'Welcome Back' : 'Create Account'}
                                    </h2>
                                    <p className="text-muted mb-0">
                                        {isSignIn
                                            ? 'Sign in to your account to continue'
                                            : 'Join us today and get started'
                                        }
                                    </p>
                                </div>
                            </motion.div>

                            {/* Form */}
                            <div className="card-body p-4">
                                <form onSubmit={handleSubmit}>
                                    {!isSignIn && (
                                        <div className="row g-2 mb-3">
                                            <div className="col">
                                                <label htmlFor="first_name" className="form-label fw-semibold">
                                                    First Name
                                                </label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light border-end-0">
                                                        <FaUser className="text-muted" />
                                                    </span>
                                                    <input
                                                        type="text"
                                                        className={`form-control border-start-0 ps-0 ${errors.first_name ? 'is-invalid' : ''}`}
                                                        id="first_name"
                                                        name="first_name"
                                                        value={formData.first_name}
                                                        onChange={handleInputChange}
                                                        placeholder="First name"
                                                        required={!isSignIn}
                                                    />
                                                </div>
                                                {errors.first_name && (
                                                    <div className="invalid-feedback d-block">
                                                        {errors.first_name}
                                                    </div>
                                                )}
                                            </div>
                                            <div className="col">
                                                <label htmlFor="last_name" className="form-label fw-semibold">
                                                    Last Name
                                                </label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light border-end-0">
                                                        <FaUser className="text-muted" />
                                                    </span>
                                                    <input
                                                        type="text"
                                                        className={`form-control border-start-0 ps-0 ${errors.last_name ? 'is-invalid' : ''}`}
                                                        id="last_name"
                                                        name="last_name"
                                                        value={formData.last_name}
                                                        onChange={handleInputChange}
                                                        placeholder="Last name"
                                                        required={!isSignIn}
                                                    />
                                                </div>
                                                {errors.last_name && (
                                                    <div className="invalid-feedback d-block">
                                                        {errors.last_name}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    <motion.div className="mb-3" variants={itemVariants}>
                                        <label htmlFor="email" className="form-label fw-semibold">
                                            Email Address
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0">
                                                <FaEnvelope className="text-muted" />
                                            </span>
                                            <motion.input
                                                type="email"
                                                className={`form-control border-start-0 ps-0 ${errors.email ? 'is-invalid' : ''}`}
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                placeholder="Enter your email"
                                                whileFocus={{ scale: 1.02 }}
                                                transition={{ type: "spring", stiffness: 300 }}
                                                required
                                            />
                                        </div>
                                        <AnimatePresence>
                                            {errors.email && (
                                                <motion.div
                                                    className="invalid-feedback d-block"
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                >
                                                    {errors.email}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>

                                    <motion.div className="mb-3" variants={itemVariants}>
                                        <label htmlFor="password" className="form-label fw-semibold">
                                            Password
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text bg-light border-end-0">
                                                <FaLock className="text-muted" />
                                            </span>
                                            <motion.input
                                                type={showPassword ? 'text' : 'password'}
                                                className={`form-control border-start-0 border-end-0 ps-0 ${errors.password ? 'is-invalid' : ''}`}
                                                id="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleInputChange}
                                                placeholder="Enter your password"
                                                whileFocus={{ scale: 1.02 }}
                                                transition={{ type: "spring", stiffness: 300 }}
                                                required
                                            />
                                            <motion.button
                                                type="button"
                                                className="btn btn-outline-secondary border-start-0"
                                                onClick={() => setShowPassword(!showPassword)}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                                            </motion.button>
                                        </div>
                                        <AnimatePresence>
                                            {errors.password && (
                                                <motion.div
                                                    className="invalid-feedback d-block"
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                >
                                                    {errors.password}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>

                                    <AnimatePresence>
                                        {!isSignIn && (
                                            <motion.div
                                                className="mb-3"
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <label htmlFor="confirmPassword" className="form-label fw-semibold">
                                                    Confirm Password
                                                </label>
                                                <div className="input-group">
                                                    <span className="input-group-text bg-light border-end-0">
                                                        <FaLock className="text-muted" />
                                                    </span>
                                                    <motion.input
                                                        type={showConfirmPassword ? 'text' : 'password'}
                                                        className={`form-control border-start-0 border-end-0 ps-0 ${errors.confirmPassword ? 'is-invalid' : ''}`}
                                                        id="confirmPassword"
                                                        name="confirmPassword"
                                                        value={formData.confirmPassword}
                                                        onChange={handleInputChange}
                                                        placeholder="Confirm your password"
                                                        whileFocus={{ scale: 1.02 }}
                                                        transition={{ type: "spring", stiffness: 300 }}
                                                        required={!isSignIn}
                                                    />
                                                    <motion.button
                                                        type="button"
                                                        className="btn btn-outline-secondary border-start-0"
                                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                    >
                                                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                                    </motion.button>
                                                </div>
                                                <AnimatePresence>
                                                    {errors.confirmPassword && (
                                                        <motion.div
                                                            className="invalid-feedback d-block"
                                                            initial={{ opacity: 0, y: -10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            exit={{ opacity: 0, y: -10 }}
                                                        >
                                                            {errors.confirmPassword}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <motion.div
                                        className="d-grid mb-3"
                                        variants={itemVariants}
                                    >
                                        <motion.button
                                            type="submit"
                                            className="btn btn-primary btn-lg fw-semibold"
                                            disabled={isLoading}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <AnimatePresence mode="wait">
                                                {isLoading ? (
                                                    <motion.div
                                                        key="loading"
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                        className="d-flex align-items-center justify-content-center"
                                                    >
                                                        <div className="spinner-border spinner-border-sm me-2" role="status">
                                                            <span className="visually-hidden">Loading...</span>
                                                        </div>
                                                        Processing...
                                                    </motion.div>
                                                ) : (
                                                    <motion.span
                                                        key="text"
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                    >
                                                        {isSignIn ? 'Sign In' : 'Create Account'}
                                                    </motion.span>
                                                )}
                                            </AnimatePresence>
                                        </motion.button>
                                    </motion.div>

                                    {isSignIn && (
                                        <motion.div
                                            className="text-center mb-3"
                                            variants={itemVariants}
                                        >
                                            <motion.button
                                                type="button"
                                                className="btn btn-link text-decoration-none p-0"
                                                onClick={() => onForgotPassword?.(formData.email)}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                Forgot your password?
                                            </motion.button>
                                        </motion.div>
                                    )}
                                </form>

                                {/* Social Login */}
                                <motion.div
                                    className="text-center mb-3"
                                    variants={itemVariants}
                                >
                                    <div className="position-relative">
                                        <hr className="text-muted" />
                                        <span className="position-absolute top-50 start-50 translate-middle bg-white px-3 text-muted small">
                                            or continue with
                                        </span>
                                    </div>
                                </motion.div>

                                <motion.div
                                    className="d-flex gap-2 mb-4"
                                    variants={itemVariants}
                                >
                                    <motion.button
                                        type="button"
                                        className="btn btn-outline-secondary flex-fill d-flex align-items-center justify-content-center gap-2"
                                        onClick={() => handleSocialLogin('Google')}
                                        whileHover={{ backgroundColor: '#000000' }}
                                       
                                    >
                                        <FaGoogle />
                                        Google
                                    </motion.button>
                                    <motion.button
                                        type="button"
                                        className="btn btn-outline-secondary flex-fill d-flex align-items-center justify-content-center gap-2"
                                        onClick={() => handleSocialLogin('GitHub')}
                                        whileHover={{ backgroundColor: '#000000' }}
                                        
                                    >
                                        <FaGithub />
                                        GitHub
                                    </motion.button>
                                </motion.div>
                            </div>

                            {/* Footer */}
                            <motion.div
                                className="card-footer bg-light border-0 text-center py-3"
                                variants={itemVariants}
                            >
                                <motion.button
                                    type="button"
                                    className="btn btn-link text-decoration-none p-0 fw-semibold"
                                    onClick={() => setIsSignIn(!isSignIn)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {isSignIn
                                        ? "Don't have an account? Sign Up"
                                        : "Already have an account? Sign In"
                                    }
                                </motion.button>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            <style dangerouslySetInnerHTML={{
                __html: `
                    .bg-gradient-primary {
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    }

                    .card {
                        backdrop-filter: blur(10px);
                        background: rgba(255, 255, 255, 0.95);
                    }

                    .form-control:focus {
                        border-color: #667eea;
                        box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
                    }

                    .btn-primary {
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        border: none;
                    }

                    .btn-primary:hover {
                        background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
                    }

                    .hover-lift {
                        transition: transform 0.2s ease;
                    }

                    .hover-lift:hover {
                        transform: translateY(-2px);
                    }

                    @media (max-width: 576px) {
                        .card {
                            margin: 1rem;
                        }

                        .d-flex.gap-2 {
                            flex-direction: column;
                        }

                        .btn {
                            margin-bottom: 0.5rem;
                        }
                    }
                `
            }} />
        </div>
    );
};

export default SignInForm;