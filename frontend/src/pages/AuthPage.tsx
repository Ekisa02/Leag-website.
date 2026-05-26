import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Leaf, Mail, Lock, User, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { authService, getAuthErrorMessage } from '@/services/auth.service';
import { useNotificationStore } from '@/store/notification.store';

const signInSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const signUpSchema = z.object({
  displayName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type SignInData = z.infer<typeof signInSchema>;
type SignUpData = z.infer<typeof signUpSchema>;

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

export const AuthPage: React.FC = () => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const navigate = useNavigate();
  const { addNotification } = useNotificationStore();

  const signInForm = useForm<SignInData>({ resolver: zodResolver(signInSchema) });
  const signUpForm = useForm<SignUpData>({ resolver: zodResolver(signUpSchema) });

  const handleSignIn = async (data: SignInData) => {
    setIsLoading(true);
    try {
      await authService.signIn(data.email, data.password);
      navigate('/dashboard');
    } catch (error: any) {
      addNotification({
        type: 'error',
        title: 'Sign in failed',
        message: getAuthErrorMessage(error.code),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (data: SignUpData) => {
    setIsLoading(true);
    try {
      await authService.signUp(data.email, data.password, data.displayName);
      navigate('/dashboard');
    } catch (error: any) {
      addNotification({
        type: 'error',
        title: 'Account creation failed',
        message: getAuthErrorMessage(error.code),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogle = async () => {
    setIsGoogleLoading(true);
    try {
      await authService.signInWithGoogle();
      navigate('/dashboard');
    } catch (error: any) {
      addNotification({
        type: 'error',
        title: 'Google sign-in failed',
        message: getAuthErrorMessage(error.code),
      });
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-white/5" />
      <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-white/5" />

      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="w-full max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="w-14 h-14 rounded-2xl gradient-leaf flex items-center justify-center shadow-xl mb-3">
            <Leaf size={28} className="text-white" />
          </div>
          <span className="font-bold text-white font-poppins text-xl">AgroShield360</span>
          <span className="text-white/50 text-xs mt-1">Climate-Smart Agricultural Platform</span>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[var(--radius-xl)] shadow-2xl overflow-hidden"
        >
          {/* Tabs */}
          <div className="grid grid-cols-2 border-b border-[var(--color-border)]">
            {(['signin', 'signup'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`py-4 text-sm font-semibold transition-all relative ${
                  mode === m
                    ? 'text-[var(--color-leaf-dark)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]'
                }`}
              >
                {m === 'signin' ? 'Sign In' : 'Create Account'}
                {mode === m && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-[var(--color-leaf)] rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {mode === 'signin' ? (
                <motion.form
                  key="signin"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={signInForm.handleSubmit(handleSignIn)}
                  className="space-y-4"
                >
                  <div>
                    <p className="text-lg font-bold text-[var(--color-text-primary)] font-poppins">Welcome back</p>
                    <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Sign in to your farming dashboard</p>
                  </div>

                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="farmer@example.com"
                    leftIcon={<Mail size={16} />}
                    {...signInForm.register('email')}
                    error={signInForm.formState.errors.email?.message}
                  />

                  <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Your password"
                    leftIcon={<Lock size={16} />}
                    rightIcon={
                      <button type="button" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    }
                    {...signInForm.register('password')}
                    error={signInForm.formState.errors.password?.message}
                  />

                  <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
                    Sign In
                  </Button>

                  <div className="relative flex items-center gap-3">
                    <div className="flex-1 h-px bg-[var(--color-border)]" />
                    <span className="text-xs text-[var(--color-text-muted)]">or</span>
                    <div className="flex-1 h-px bg-[var(--color-border)]" />
                  </div>

                  <Button
                    type="button"
                    variant="secondary"
                    fullWidth
                    size="lg"
                    isLoading={isGoogleLoading}
                    leftIcon={<GoogleIcon />}
                    onClick={handleGoogle}
                  >
                    Continue with Google
                  </Button>
                </motion.form>
              ) : (
                <motion.form
                  key="signup"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={signUpForm.handleSubmit(handleSignUp)}
                  className="space-y-4"
                >
                  <div>
                    <p className="text-lg font-bold text-[var(--color-text-primary)] font-poppins">Join AgroShield360</p>
                    <p className="text-sm text-[var(--color-text-muted)] mt-0.5">Create your free farming account</p>
                  </div>

                  <Input
                    label="Full Name"
                    placeholder="Your name"
                    leftIcon={<User size={16} />}
                    {...signUpForm.register('displayName')}
                    error={signUpForm.formState.errors.displayName?.message}
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="farmer@example.com"
                    leftIcon={<Mail size={16} />}
                    {...signUpForm.register('email')}
                    error={signUpForm.formState.errors.email?.message}
                  />

                  <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="At least 6 characters"
                    leftIcon={<Lock size={16} />}
                    rightIcon={
                      <button type="button" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    }
                    {...signUpForm.register('password')}
                    error={signUpForm.formState.errors.password?.message}
                  />

                  <Input
                    label="Confirm Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Repeat your password"
                    leftIcon={<Lock size={16} />}
                    {...signUpForm.register('confirmPassword')}
                    error={signUpForm.formState.errors.confirmPassword?.message}
                  />

                  <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
                    Create Account
                  </Button>

                  <div className="relative flex items-center gap-3">
                    <div className="flex-1 h-px bg-[var(--color-border)]" />
                    <span className="text-xs text-[var(--color-text-muted)]">or</span>
                    <div className="flex-1 h-px bg-[var(--color-border)]" />
                  </div>

                  <Button
                    type="button"
                    variant="secondary"
                    fullWidth
                    size="lg"
                    isLoading={isGoogleLoading}
                    leftIcon={<GoogleIcon />}
                    onClick={handleGoogle}
                  >
                    Continue with Google
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <div className="px-6 pb-5 text-center">
            <p className="text-xs text-[var(--color-text-muted)]">
              By continuing, you agree to our{' '}
              <a href="#" className="text-[var(--color-leaf)] hover:underline">Terms</a> and{' '}
              <a href="#" className="text-[var(--color-leaf)] hover:underline">Privacy Policy</a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
