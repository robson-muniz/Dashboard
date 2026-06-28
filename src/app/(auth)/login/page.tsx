"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "@/lib/validators";
import { useAuthStore } from "@/store/auth.store";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Zap, Lock, Mail } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import type { Metadata } from "next";

export default function LoginPage() {
  const { login, isLoading, error, clearError } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    clearError();
    await login(data.email, data.password);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-sm">
      {/* Logo */}
      <div className="mb-8 flex flex-col items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/30">
          <Zap className="h-6 w-6 text-white" />
        </div>
        <div className="text-center">
          <h1 className="text-xl font-bold text-white">{APP_NAME}</h1>
          <p className="mt-1 text-sm text-slate-400">
            Sign in to your admin account
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-5 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Credentials hint */}
      <div className="mb-5 rounded-lg border border-indigo-500/20 bg-indigo-500/5 px-4 py-3 text-xs text-slate-400">
        <span className="font-medium text-indigo-400">Demo credentials:</span>{" "}
        admin@saas.dev / password
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="admin@saas.dev"
          required
          autoComplete="email"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          required
          autoComplete="current-password"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.password?.message}
          {...register("password")}
        />

        <div className="flex items-center justify-end">
          <button
            type="button"
            className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          className="w-full"
          loading={isLoading}
          size="lg"
        >
          Sign In
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        By signing in, you agree to our{" "}
        <span className="text-indigo-400 hover:underline cursor-pointer">Terms of Service</span>
        {" "}and{" "}
        <span className="text-indigo-400 hover:underline cursor-pointer">Privacy Policy</span>.
      </p>
    </div>
  );
}
