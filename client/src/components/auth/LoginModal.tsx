import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, CheckCircle, Globe } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { useAuthStore } from '../../store/useAuthStore';
import { authApi } from '../../api';
import toast from 'react-hot-toast';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Min 6 characters'),
});
type FormData = z.infer<typeof schema>;

export default function LoginModal() {
  const { loginModalOpen, closeLogin, openSignup, setUser } = useAuthStore();
  const [tab, setTab] = useState<'customer' | 'vendor'>('customer');
  const [showPass, setShowPass] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await authApi.login(data.email, data.password, tab);
      setUser(res.data.user, res.data.token);
      setSuccess(true);
      setTimeout(() => { setSuccess(false); reset(); }, 1500);
      toast.success(`Welcome back, ${res.data.user.name.split(' ')[0]}!`);
    } catch {
      // Demo: mock login
      const mockUser = {
        id: 'demo',
        email: data.email,
        name: data.email.split('@')[0],
        role: tab === 'vendor' ? 'VENDOR' as const : 'CUSTOMER' as const,
        createdAt: new Date().toISOString(),
      };
      setUser(mockUser, 'demo-token');
      setSuccess(true);
      setTimeout(() => { setSuccess(false); reset(); }, 1500);
      toast.success(`Welcome back!`);
    }
  };

  return (
    <Modal isOpen={loginModalOpen} onClose={closeLogin}>
      <div className="p-6">
        <h2 className="text-xl font-syne font-800 text-[#1A0A00] mb-1">Welcome back</h2>
        <p className="text-sm font-outfit text-[#6B5C52] mb-5">Sign in to your VendorSphere account</p>

        {/* Tabs */}
        <div className="flex gap-1 bg-[#F5EDE6] p-1 rounded-xl mb-5">
          {(['customer', 'vendor'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="relative flex-1 py-2 text-sm font-outfit font-medium rounded-lg capitalize"
              style={{ color: tab === t ? '#FF6B00' : '#6B5C52' }}
            >
              {tab === t && (
                <motion.span layoutId="login-tab" className="absolute inset-0 bg-white rounded-lg shadow-sm"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
              <span className="relative z-10">{t === 'vendor' ? '🏪 Vendor' : '👤 Customer'}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center py-8"
            >
              <motion.div
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-3"
              >
                <CheckCircle size={32} className="text-green-500" />
              </motion.div>
              <p className="font-syne font-700 text-[#1A0A00]">Logged in!</p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              {/* Floating label email */}
              <FloatingInput
                label="Email address"
                type="email"
                error={errors.email?.message}
                {...register('email')}
              />
              <div className="relative">
                <FloatingInput
                  label="Password"
                  type={showPass ? 'text' : 'password'}
                  error={errors.password?.message}
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-3.5 text-[#6B5C52] hover:text-[#FF6B00]"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>

              <Button type="submit" fullWidth loading={isSubmitting}>
                Sign In
              </Button>

              <div className="relative flex items-center gap-3">
                <div className="flex-1 h-px bg-[rgba(255,107,0,0.15)]" />
                <span className="text-xs font-outfit text-[#6B5C52]">or</span>
                <div className="flex-1 h-px bg-[rgba(255,107,0,0.15)]" />
              </div>

              <Button type="button" variant="outline" fullWidth icon={<Globe size={15} />}>
                Continue with Google
              </Button>

              <p className="text-center text-xs font-outfit text-[#6B5C52]">
                No account?{' '}
                <button
                  type="button"
                  onClick={() => { closeLogin(); openSignup(); }}
                  className="text-[#FF6B00] font-medium hover:underline"
                >
                  Sign up free
                </button>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  );
}

import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ label, error, ...props }, ref) => {
    return (
      <div>
        <div className="relative">
          <input
            ref={ref}
            placeholder=" "
            className={`peer w-full px-4 pt-5 pb-2 rounded-xl border text-sm font-outfit text-[#1A0A00] bg-white focus:outline-none transition
              ${error ? 'border-red-400 focus:ring-2 focus:ring-red-100' : 'border-[rgba(255,107,0,0.2)] focus:border-[#FF6B00] focus:ring-2 focus:ring-[rgba(255,107,0,0.1)]'}`}
            {...props}
          />
          <label className="absolute left-4 top-3.5 text-xs font-outfit text-[#6B5C52] transition-all duration-200
            peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5
            peer-focus:text-xs peer-focus:top-1.5 peer-focus:text-[#FF6B00]
            peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:top-1.5">
            {label}
          </label>
        </div>
        {error && <p className="mt-1 text-xs font-outfit text-red-500">{error}</p>}
      </div>
    );
  }
);
FloatingInput.displayName = 'FloatingInput';
