'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Eye, EyeOff, User } from 'lucide-react';
import { signIn } from 'next-auth/react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

import { Button } from '@/app/components/ui';

interface RegisterFormProps {
  onSubmit?: (name: string, email: string, password: string) => void;
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { handleSubmit, getFieldProps, errors, touched } = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    onSubmit: async (values) => {
      setIsLoading(true);
      setError('');

      try {
        if (onSubmit) {
          onSubmit(values.name, values.email, values.password);
        } else {
     
          const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/register`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              name: values.name,
              email: values.email,
              password: values.password,
            }),
          });

          const data = await response.json();

          if (!response.ok) {
            
            if (data.errors && Array.isArray(data.errors)) {
              const errorMessages = data.errors.map((err: any) => err.msg).join('. ');
              setError(errorMessages);
            } else {
              setError(data.message || 'Registration failed. Please try again.');
            }
            return;
          }

          const result = await signIn('credentials', {
            email: values.email,
            password: values.password,
            redirect: false,
          });

          if (result?.ok) {
            router.push('/dashboard');
            router.refresh();
          }
        }
      } catch (error) {
        console.error('Register error:', error);
        setError('Registration failed. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .max(50, 'Must be 50 characters or less')
        .required('Name is required'),
      email: Yup.string()
        .required('Email is required')
        .email('Must be a valid email'),
      password: Yup.string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters'),
      confirmPassword: Yup.string()
        .required('Confirm password is required')
        .oneOf([Yup.ref('password')], 'Passwords must match'),
    }),
  });

  return (
    <form onSubmit={handleSubmit} autoComplete="off" noValidate className="space-y-6">
     
      <div>
        <label htmlFor="name" className="label-base">
          Full Name
        </label>
        <div className="relative">
          <User className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none z-10" />
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            className="input-base pl-12"
            {...getFieldProps('name')}
          />
        </div>
        {touched.name && errors.name && (
          <div className="flex items-center gap-1.5 mt-2 text-red-600">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">{errors.name}</span>
          </div>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email" className="label-base">
          Email
        </label>
        <div className="relative">
          <Mail className="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none z-10" />
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="input-base pl-12"
            {...getFieldProps('email')}
          />
        </div>
        {touched.email && errors.email && (
          <div className="flex items-center gap-1.5 mt-2 text-red-600">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">{errors.email}</span>
          </div>
        )}
      </div>

      {/* Password Field */}
      <div>
        <label htmlFor="password" className="label-base">
          Password
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-500 transition-colors z-10"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="At least 8 characters"
            className="input-base pr-12"
            {...getFieldProps('password')}
          />
        </div>
        {touched.password && errors.password && (
          <div className="flex items-center gap-1.5 mt-2 text-red-600">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">{errors.password}</span>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="confirmPassword" className="label-base">
          Confirm Password
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-500 transition-colors z-10"
          >
            {showConfirmPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
          <input
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
            className="input-base pr-12"
            {...getFieldProps('confirmPassword')}
          />
        </div>
        {touched.confirmPassword && errors.confirmPassword && (
          <div className="flex items-center gap-1.5 mt-2 text-red-600">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">{errors.confirmPassword}</span>
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      <Button
        type="submit"
        variant="gradient-cyan"
        className="w-full"
        disabled={isLoading}>
        {isLoading ? 'Creating account...' : 'Create account'}
      </Button>

      <p className="text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link
          href="/login"
          className="text-cyan-600 hover:text-cyan-700 transition-colors font-semibold">
          Sign in
        </Link>
      </p>
    </form>
  );
}
