import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Mail, Lock, User as UserIcon } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().trim().email({ message: 'Invalid email' }).max(255),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }).max(72),
});

const signupSchema = loginSchema.extend({
  displayName: z.string().trim().min(2, { message: 'Name too short' }).max(50),
});

const AuthPage = () => {
  const [params] = useSearchParams();
  const initialMode = params.get('mode') === 'signup' ? 'signup' : 'login';
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { user, isReady } = useAuth();
  const navigate = useNavigate();
  const { isRTL } = useLanguage();

  useEffect(() => {
    if (isReady && user) navigate('/', { replace: true });
  }, [isReady, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'signup') {
        const parsed = signupSchema.safeParse({ email, password, displayName });
        if (!parsed.success) {
          toast({ title: 'Validation error', description: parsed.error.issues[0].message, variant: 'destructive' });
          return;
        }
        const { error } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { display_name: parsed.data.displayName },
          },
        });
        if (error) throw error;
        toast({ title: isRTL ? 'تم التسجيل بنجاح' : 'Account created', description: isRTL ? 'مرحباً بك!' : 'Welcome!' });
      } else {
        const parsed = loginSchema.safeParse({ email, password });
        if (!parsed.success) {
          toast({ title: 'Validation error', description: parsed.error.issues[0].message, variant: 'destructive' });
          return;
        }
        const { error } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (error) throw error;
        toast({ title: isRTL ? 'تم تسجيل الدخول' : 'Signed in' });
      }
    } catch (err: any) {
      const msg = err?.message ?? 'Authentication failed';
      toast({
        title: isRTL ? 'خطأ' : 'Error',
        description: msg.includes('Invalid login') ? (isRTL ? 'بيانات الدخول غير صحيحة' : 'Invalid email or password') : msg,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <section className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[70vh]">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-xl">
          <div className="text-center mb-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground mb-3">
              <span className="font-arabic text-xl font-bold">نور</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              {mode === 'login'
                ? (isRTL ? 'تسجيل الدخول' : 'Sign In')
                : (isRTL ? 'إنشاء حساب' : 'Create Account')}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {isRTL ? 'مرحباً بك في نور المعرفة' : 'Welcome to Noor Al-Maarifa'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div className="space-y-2">
                <Label htmlFor="name">{isRTL ? 'الاسم' : 'Display Name'}</Label>
                <div className="relative">
                  <UserIcon className="absolute top-3 start-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name" value={displayName} onChange={e => setDisplayName(e.target.value)}
                    className="ps-10" required maxLength={50}
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">{isRTL ? 'البريد الإلكتروني' : 'Email'}</Label>
              <div className="relative">
                <Mail className="absolute top-3 start-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email" type="email" value={email} onChange={e => setEmail(e.target.value)}
                  className="ps-10" required maxLength={255} autoComplete="email"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{isRTL ? 'كلمة المرور' : 'Password'}</Label>
              <div className="relative">
                <Lock className="absolute top-3 start-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password" type="password" value={password} onChange={e => setPassword(e.target.value)}
                  className="ps-10" required minLength={6} maxLength={72}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin me-2" />}
              {mode === 'login'
                ? (isRTL ? 'دخول' : 'Sign In')
                : (isRTL ? 'إنشاء حساب' : 'Sign Up')}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            {mode === 'login'
              ? (isRTL ? 'ليس لديك حساب؟ ' : "Don't have an account? ")
              : (isRTL ? 'لديك حساب بالفعل؟ ' : 'Already have an account? ')}
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="text-primary font-medium hover:underline"
            >
              {mode === 'login'
                ? (isRTL ? 'سجّل الآن' : 'Sign up')
                : (isRTL ? 'دخول' : 'Sign in')}
            </button>
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default AuthPage;
