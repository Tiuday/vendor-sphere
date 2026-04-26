import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { FloatingInput } from './LoginModal';
import { useAuthStore } from '../../store/useAuthStore';
import toast from 'react-hot-toast';

const schema = z.object({
  name: z.string().min(2, 'Min 2 chars'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Min 6 characters'),
  role: z.enum(['CUSTOMER', 'VENDOR']),
});
type FormData = z.infer<typeof schema>;

export default function SignupModal() {
  const { signupModalOpen, closeSignup, openLogin, setUser } = useAuthStore();
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'CUSTOMER' },
  });
  const role = watch('role');

  const onSubmit = async (data: FormData) => {
    try {
      const mockUser = {
        id: 'demo-new',
        email: data.email,
        name: data.name,
        role: data.role,
        createdAt: new Date().toISOString(),
      };
      setUser(mockUser, 'demo-token');
      setSuccess(true);
      toast.success('Account created! Welcome to VendorSphere!');
    } catch {
      toast.error('Something went wrong');
    }
  };

  return (
    <Modal isOpen={signupModalOpen} onClose={closeSignup}>
      <div className="p-6">
        <h2 className="text-xl font-syne font-800 text-[#1A0A00] mb-1">Join VendorSphere</h2>
        <p className="text-sm font-outfit text-[#6B5C52] mb-5">Create your free account</p>

        {/* Role selector */}
        <div className="flex gap-3 mb-5">
          {[
            { value: 'CUSTOMER', label: '👤 Buyer', desc: 'Browse & order' },
            { value: 'VENDOR', label: '🏪 Vendor', desc: 'List & sell' },
          ].map((opt) => (
            <motion.button
              key={opt.value}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setValue('role', opt.value as 'CUSTOMER' | 'VENDOR')}
              className={`flex-1 p-3 rounded-xl border-2 text-center transition-colors ${
                role === opt.value
                  ? 'border-[#FF6B00] bg-[#FFF4EC]'
                  : 'border-[rgba(255,107,0,0.15)] hover:border-[rgba(255,107,0,0.3)]'
              }`}
            >
              <div className="font-syne font-700 text-[#1A0A00] text-sm mb-0.5">{opt.label}</div>
              <div className="text-xs font-outfit text-[#6B5C52]">{opt.desc}</div>
            </motion.button>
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
              <p className="font-syne font-700 text-[#1A0A00]">Account created!</p>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <FloatingInput label="Full name" type="text" error={errors.name?.message} {...register('name')} />
              <FloatingInput label="Email address" type="email" error={errors.email?.message} {...register('email')} />
              <FloatingInput label="Password" type="password" error={errors.password?.message} {...register('password')} />

              <Button type="submit" fullWidth loading={isSubmitting}>
                Create Account
              </Button>

              <p className="text-center text-xs font-outfit text-[#6B5C52]">
                Already have an account?{' '}
                <button type="button" onClick={() => { closeSignup(); openLogin(); }} className="text-[#FF6B00] font-medium hover:underline">
                  Sign in
                </button>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  );
}
