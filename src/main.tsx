import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface BoundaryState {
  hasError: boolean;
}

class RootErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('TEAMVB runtime error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-[#040712] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-white/10 bg-[#080e24] p-7 text-center">
            <h1 className="text-xl font-semibold text-white">TEAMVB Digital Universe</h1>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Something interrupted the interactive view on this device. Please reload the page to try again.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2.5 rounded-xl bg-cyan-400 text-[#040712] text-sm font-semibold cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href="https://github.com/bhairamdeen75-png/studyzone-releases/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-medium"
              >
                Official APK Releases
              </a>
            </div>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <RootErrorBoundary>
    <App />
  </RootErrorBoundary>
);
