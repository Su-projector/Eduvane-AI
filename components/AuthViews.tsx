import React, { useState } from 'react';
import { Layout } from './Layout';
import { UserRole } from '../types';
import { saveUserProfile } from '../services/persistenceService';

interface AuthProps {
  mode: 'SIGN_IN' | 'SIGN_UP';
  onComplete: () => void;
  onSwitch: () => void;
  onBack: () => void;
}

export const AuthView: React.FC<AuthProps> = ({ mode, onComplete, onSwitch, onBack }) => {
  const isSignUp = mode === 'SIGN_UP';
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSignUp && selectedRole) {
        saveUserProfile({ name, role: selectedRole });
    }
    setTimeout(onComplete, 800);
  };

  return (
    <Layout headerAction={<button onClick={onBack} className="text-sm text-brand-muted hover:text-white">← Back</button>}>
      <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-md mx-auto">
        <div className="w-full bg-brand-card p-8 rounded-2xl shadow-xl border border-brand-border/50">
          <h2 className="text-2xl font-serif text-white mb-2">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className="text-brand-muted mb-8 text-sm">
            {isSignUp 
              ? 'Save your progress and track learning over time.' 
              : 'Sign in to access your learning history.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Name Input (Sign Up Only) */}
            {isSignUp && (
              <div className="animate-fade-in">
                <label className="block text-xs font-medium text-brand-muted uppercase tracking-wider mb-1">Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-brand-bg border border-brand-border text-white focus:ring-2 focus:ring-brand-teal/50 focus:border-brand-teal outline-none transition-all placeholder-brand-muted/30"
                  placeholder="Jane Doe"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-brand-muted uppercase tracking-wider mb-1">Email</label>
              <input 
                type="email" 
                required 
                className="w-full px-4 py-3 rounded-lg bg-brand-bg border border-brand-border text-white focus:ring-2 focus:ring-brand-teal/50 focus:border-brand-teal outline-none transition-all placeholder-brand-muted/30"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-brand-muted uppercase tracking-wider mb-1">Password</label>
              <input 
                type="password" 
                required 
                className="w-full px-4 py-3 rounded-lg bg-brand-bg border border-brand-border text-white focus:ring-2 focus:ring-brand-teal/50 focus:border-brand-teal outline-none transition-all placeholder-brand-muted/30"
                placeholder="••••••••"
              />
            </div>
            
            {/* Role Selection (Sign Up Only) */}
            {isSignUp && (
              <div className="pt-2 animate-fade-in">
                <label className="block text-xs font-medium text-brand-muted uppercase tracking-wider mb-2">
                  I am a...
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedRole('TEACHER')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedRole === 'TEACHER' 
                        ? 'bg-brand-teal/10 border-brand-teal text-white ring-1 ring-brand-teal' 
                        : 'bg-brand-bg border-brand-border text-brand-muted hover:border-brand-muted'
                    }`}
                  >
                    <div className="font-medium text-sm mb-0.5">Teacher</div>
                    <div className="text-[10px] opacity-70 leading-tight">Review and analyze student work</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole('STUDENT')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedRole === 'STUDENT' 
                        ? 'bg-brand-teal/10 border-brand-teal text-white ring-1 ring-brand-teal' 
                        : 'bg-brand-bg border-brand-border text-brand-muted hover:border-brand-muted'
                    }`}
                  >
                    <div className="font-medium text-sm mb-0.5">Student</div>
                    <div className="text-[10px] opacity-70 leading-tight">Practice and receive feedback</div>
                  </button>
                </div>
              </div>
            )}

            <button 
              type="submit"
              disabled={isSignUp && (!selectedRole || !name)}
              className="w-full bg-brand-surface border border-brand-border/50 text-white py-3 rounded-lg font-medium mt-6 hover:bg-brand-border transition-colors hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-brand-muted">
            {isSignUp ? "Already have an account? " : "Don't have an account? "}
            <button onClick={onSwitch} className="text-brand-teal hover:text-white transition-colors font-medium">
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};