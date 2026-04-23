import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SignInForm from '../SignInForm/SignInForm';

const SignInPage: React.FC = () => {
    const navigate = useNavigate();

    const handleSignIn = async (email: string, password: string) => {
        try {
            // Replace this URL with your real login endpoint
            const response = await axios.post('http://127.0.0.1:8000/api/signin', {
                email,
                password
            });

            console.log('Sign In success:', response.data);
            navigate('/merge');
        } catch (error: any) {
            console.error('Sign In error:', error);
            alert(error?.response?.data?.message || 'Login failed. Please check your credentials.');
        }
    };

    const handleSignUp = async (first_name: string, last_name: string, email: string, password: string, confirmPassword: string) => {
        try {
            if (password !== confirmPassword) {
                alert('Passwords do not match.');
                return;
            }

            // Replace this URL with your real signup endpoint
            const response = await axios.post('http://127.0.0.1:8000/api/register', {
                first_name,
                last_name,
                email,
                password,
                password_confirmation: confirmPassword
            });

            console.log('Sign Up success:', response.data);
            navigate('/merge');
        } catch (error: any) {
            console.error('Sign Up error:', error);
            alert(error?.response?.data?.message || 'Signup failed. Please try again.');
        }
    };

    const handleForgotPassword = async (email: string) => {
        try {
            // Replace this URL with your real forgot-password endpoint
            const response = await axios.post('/api/forgot-password', {
                email
            });

            console.log('Forgot Password request sent:', response.data);
            alert('If this email is registered, you will receive reset instructions shortly.');
        } catch (error: any) {
            console.error('Forgot Password error:', error);
            alert(error?.response?.data?.message || 'Unable to send reset instructions.');
        }
    };

    return (
        <div className="min-vh-100">
            <SignInForm
                onSignIn={handleSignIn}
                onSignUp={handleSignUp}
                onForgotPassword={handleForgotPassword}
            />
        </div>
    );
};

export default SignInPage;