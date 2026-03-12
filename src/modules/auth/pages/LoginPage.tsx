import { zodResolver } from '@hookform/resolvers/zod';
import { LockKeyhole, LogIn, Network, ShieldCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

import { superAdminCredentials } from '../constants';
import { authService } from '../services/authService';
import { useAuthStore } from '../store/useAuthStore';
import { loginFormSchema, type LoginFormSchema } from '../validation';

type RedirectState = {
  from?: {
    pathname?: string;
  };
};

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const setSession = useAuthStore((state) => state.setSession);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormSchema>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: LoginFormSchema) => {
    try {
      const authSession = await authService.login(values);
      console.log('authSession', authSession);

      setSession(authSession);
      toast.success('Login successful.');
    // Then navigate based on role
    switch (authSession.user.role) {
      case 'SUPER_ADMIN':
        navigate('/');
        break;
    case 'MANAGER':
  console.log("manager detected")
  setTimeout(() => {
    navigate('/hello-world')
  }, 100)
  break
      default:
        navigate('/', { replace: true });
    }
    } catch (error: any) {
      toast.error(error.message || 'Invalid credentials');
    }
  };
  return (
    <div className="min-h-screen bg-[var(--color-app-bg)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="erp-panel erp-gradient-brand hidden overflow-hidden border-transparent p-8 text-white lg:block">
          <div className="max-w-xl">
            <div className="flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-white/14 shadow-[0_14px_30px_rgba(15,23,42,0.16)]">
              <Network className="h-8 w-8" />
            </div>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.32em] text-white/72">
              Jzarr ERP
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight">
              Relationship Department Control Center
            </h1>
            <p className="mt-5 text-sm leading-8 text-white/82">
              Sign in as Super Admin to access the ERP dashboard, clients, contracts, invoices,
              reports, templates, calendar, and role management modules.
            </p>

            <div className="mt-10 grid gap-4">
              <div className="rounded-[1.25rem] bg-white/10 px-5 py-4 backdrop-blur">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5" />
                  <p className="text-sm font-extrabold">Super Admin Access</p>
                </div>
                <p className="mt-2 text-sm text-white/78">
                  Full control across operational, billing, reporting, and access modules.
                </p>
              </div>
              <div className="rounded-[1.25rem] bg-white/10 px-5 py-4 backdrop-blur">
                <div className="flex items-center gap-3">
                  <LockKeyhole className="h-5 w-5" />
                  <p className="text-sm font-extrabold">Frontend Authentication</p>
                </div>
                <p className="mt-2 text-sm text-white/78">
                  This login is frontend-only for now and will later be replaced by your Node.js /
                  Express authentication API and database-backed sessions.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="erp-panel mx-auto w-full max-w-xl overflow-hidden border-white/80 p-6 sm:p-8">
          <div className="mx-auto max-w-md">
            <div className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-[var(--gradient-brand)] text-white shadow-[0_14px_28px_rgba(109,132,242,0.26)]">
              <LogIn className="h-7 w-7" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.28em] text-sky-600">
              Secure Login
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              Super Admin Sign In
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              Authenticate first. After login, the dashboard will open automatically.
            </p>

            <div className="mt-6 rounded-[1.2rem] border border-sky-100 bg-sky-50/80 px-4 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-700">
                Demo Credentials
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-700">
                Email: {superAdminCredentials.email}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                Password: {superAdminCredentials.password}
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
              <div>
                <label className="erp-form-label" htmlFor="email">
                  Email
                </label>
                <input id="email" type="email" className="erp-form-input" {...register('email')} />
                {errors.email ? <p className="erp-form-error">{errors.email.message}</p> : null}
              </div>

              <div>
                <label className="erp-form-label" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className="erp-form-input"
                  {...register('password')}
                />
                {errors.password ? (
                  <p className="erp-form-error">{errors.password.message}</p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-brand-600)] px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(17,117,222,0.28)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <LogIn className="h-4 w-4" />
                {isSubmitting ? 'Signing In...' : 'Login to Dashboard'}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
