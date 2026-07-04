"use client";

import { AlertTriangle } from "lucide-react";
import React from "react";

import { Button } from "./Button";

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error("[ErrorBoundary]", error, info);
  }

  reset = () => this.setState({ hasError: false, error: null });

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-red-500/20 bg-red-500/5 p-12 text-center">
            <AlertTriangle className="h-10 w-10 text-red-400" />
            <div>
              <h3 className="text-base font-semibold text-white">
                Something went wrong
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                {this.state.error?.message ?? "An unexpected error occurred"}
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={this.reset}>
              Try again
            </Button>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
