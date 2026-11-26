import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../hooks/useAuth';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;

export default function AuthPage() {
  const [active, setActive] = useState<'login' | 'register'>('login');
  const navigate = useNavigate();
  const { login, register: registerUser } = useAuth();

  const loginForm = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });
  const registerForm = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  async function handleLogin(values: LoginFormValues) {
    await login.mutateAsync(values);
    navigate('/dashboard');
  }

  async function handleRegister(values: RegisterFormValues) {
    await registerUser.mutateAsync(values);
    navigate('/dashboard');
  }

  return (
    <div className="mx-auto max-w-2xl px-6 pb-24 pt-12 sm:px-8">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
        <div className="flex flex-col gap-4 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Welcome back</p>
          <h1 className="text-3xl font-semibold text-white">Secure sign in for premium property tools</h1>
        </div>
        <div className="mt-8 flex items-center justify-center gap-4 rounded-full bg-slate-900/80 p-2">
          <button
            type="button"
            onClick={() => setActive('login')}
            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${active === 'login' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'}`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setActive('register')}
            className={`rounded-full px-5 py-3 text-sm font-semibold transition ${active === 'register' ? 'bg-cyan-400 text-slate-950' : 'text-slate-300 hover:text-white'}`}
          >
            Register
          </button>
        </div>
        <div className="mt-10">
          {active === 'login' ? (
            <form className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft" onSubmit={loginForm.handleSubmit(handleLogin)}>
              <div>
                <label className="block text-sm font-medium text-slate-300">Email</label>
                <input
                  type="email"
                  {...loginForm.register('email')}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                />
                {loginForm.formState.errors.email && <p className="mt-2 text-xs text-rose-400">{loginForm.formState.errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300">Password</label>
                <input
                  type="password"
                  {...loginForm.register('password')}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                />
                {loginForm.formState.errors.password && <p className="mt-2 text-xs text-rose-400">{loginForm.formState.errors.password.message}</p>}
              </div>
              {login.error && <p className="text-sm text-rose-400">{login.error.message}</p>}
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95"
                disabled={login.status === 'pending'}
              >
                {login.status === 'pending' ? 'Signing in…' : 'Sign in'}
              </button>
              <p className="text-center text-sm text-slate-400">
                New here? <button type="button" className="text-cyan-300 hover:text-cyan-200" onClick={() => setActive('register')}>Create account</button>
              </p>
            </form>
          ) : (
            <form className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft" onSubmit={registerForm.handleSubmit(handleRegister)}>
              <div>
                <label className="block text-sm font-medium text-slate-300">Full name</label>
                <input
                  {...registerForm.register('name')}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                />
                {registerForm.formState.errors.name && <p className="mt-2 text-xs text-rose-400">{registerForm.formState.errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300">Email</label>
                <input
                  type="email"
                  {...registerForm.register('email')}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                />
                {registerForm.formState.errors.email && <p className="mt-2 text-xs text-rose-400">{registerForm.formState.errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300">Password</label>
                <input
                  type="password"
                  {...registerForm.register('password')}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
                />
                {registerForm.formState.errors.password && <p className="mt-2 text-xs text-rose-400">{registerForm.formState.errors.password.message}</p>}
              </div>
              {registerUser.error && <p className="text-sm text-rose-400">{registerUser.error.message}</p>}
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95"
                disabled={registerUser.status === 'pending'}
              >
                {registerUser.status === 'pending' ? 'Creating account…' : 'Create account'}
              </button>
              <p className="text-center text-sm text-slate-400">
                Already have an account? <button type="button" className="text-cyan-300 hover:text-cyan-200" onClick={() => setActive('login')}>Sign in</button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
