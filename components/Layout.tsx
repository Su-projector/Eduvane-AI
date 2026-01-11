import React from 'react';
import { Logo } from './Logo';

interface LayoutProps {
  children: React.ReactNode;
  headerAction?: React.ReactNode;
  hideHeader?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, headerAction, hideHeader = false }) => {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans selection:bg-brand-teal selection:text-brand-bg flex flex-col">
      {/* Sticky Header - Dark Mode */}
      {!hideHeader && (
        <header className="sticky top-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-border/50 h-16 flex items-center justify-between px-6">
            <div className="flex items-center gap-3">
                {/* Centralized Logo */}
                <div className="text-brand-teal">
                   <Logo className="w-6 h-6" />
                </div>
                <span className="font-semibold text-lg tracking-tight text-white font-serif">Eduvane AI</span>
            </div>
            <div className="text-sm font-medium text-brand-muted">
                {headerAction || "Standalone MVP"}
            </div>
        </header>
      )}

      <main className="flex-grow w-full max-w-5xl mx-auto p-6 md:p-12">
        {children}
      </main>

      <footer className="py-12 text-center text-brand-muted text-sm border-t border-brand-border/30 mt-auto bg-brand-bg">
        <p>© {new Date().getFullYear()} Eduvane AI. Detova Labs.</p>
        <p className="mt-2 text-xs opacity-60">Turning student work into learning intelligence.</p>
      </footer>
    </div>
  );
};