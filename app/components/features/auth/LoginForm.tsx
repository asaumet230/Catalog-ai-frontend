'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Eye, EyeOff } from 'lucide-react';
import { signIn } from 'next-auth/react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Button } from '@/app/components/ui';

interface LoginFormProps {
  onSubmit?: (email: string, password: string) => void;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { handleSubmit, getFieldProps, errors, touched } = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    onSubmit: async (values) => {
      setIsLoading(true);
      setError('');

      try {
        if (onSubmit) {
          await onSubmit(values.email, values.password);
        } else {
          const result = await signIn('credentials', {
            email: values.email,
            password: values.password,
            redirect: false,
          });

          if (result?.error) {
            // Provide more specific error messages
            if (result.error === 'CredentialsSignin') {
              setError('Invalid email or password. Please check your credentials and try again.');
            } else {
              setError('Authentication failed. Please try again.');
            }
            return;
          }

          if (result?.ok) {
            router.push('/dashboard');
            router.refresh();
          }
        }
      } catch (error) {
        console.error('Login error:', error);
        setError('An error occurred. Please try again.');
      } finally {
        setIsLoading(false);
      }
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .required('Email is required')
        .email('Must be a valid email'),
      password: Yup.string()
        .required('Password is required')
        .min(8, 'Password must be at least 8 characters'),
    }),
  });

  return (
    <form onSubmit={handleSubmit} autoComplete="off" noValidate className="space-y-6">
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
        <div className="flex items-center justify-between mb-3">
          <label htmlFor="password" className="label-base mb-0">
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-sm text-cyan-600 font-semibold hover:text-cyan-700 transition-colors">
            Forgot password?
          </Link>
        </div>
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
            placeholder="Enter your password"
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

      {/* Error Message */}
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

      {/* Submit Button */}
      <Button
        type="submit"
        variant="gradient-cyan"
        className="w-full"
        disabled={isLoading}
      >
        {isLoading ? 'Signing in...' : 'Sign in'}
      </Button>

      {/* Sign Up Link */}
      <p className="text-center text-sm text-slate-600">
        Don't have an account?{' '}
        <Link
          href="/register"
          className="text-cyan-600 hover:text-cyan-700 transition-colors font-semibold">
          Sign up
        </Link>
      </p>
    </form>
  );
}
