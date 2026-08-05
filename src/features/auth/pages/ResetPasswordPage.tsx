import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { CheckCircle2, Lock } from "lucide-react";
import { clsx } from "clsx";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authApi } from "@/api/auth.api";
import { getPasswordStrength, passwordsMatch } from "@/utils/validators";
import { ROUTES } from "@/utils/constants";

const strengthColors = ["bg-fail-600", "bg-fail-600", "bg-amber-500", "bg-signal-600", "bg-pass-600"];

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token") ?? "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (!passwordsMatch(password, confirmPassword)) {
      setError("Passwords do not match.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      await authApi.resetPassword({ token, password, confirmPassword });
      setIsDone(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isDone) {
    return (
      <AuthLayout title="Password updated" subtitle="You can now sign in with your new password.">
        <div className="rounded-md border border-pass-100 bg-pass-100 px-4 py-3.5 text-sm text-pass-700">
          <CheckCircle2 className="mb-2 h-5 w-5" />
          Your password has been reset successfully.
        </div>
        <Button fullWidth className="mt-6" onClick={() => navigate(ROUTES.login)}>
          Continue to sign in
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Choose a strong password you haven't used before."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {error && (
          <div className="rounded-md border border-fail-100 bg-fail-100 px-3.5 py-2.5 text-sm text-fail-700">
            {error}
          </div>
        )}

        <div>
          <Input
            label="New password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            icon={<Lock className="h-4 w-4" />}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {password.length > 0 && (
            <div className="mt-2">
              <div className="flex gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={clsx(
                      "h-1 flex-1 rounded-full",
                      i < strength.score ? strengthColors[strength.score] : "bg-steel-200"
                    )}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-ink-500">{strength.label} password</p>
            </div>
          )}
        </div>

        <Input
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          icon={<Lock className="h-4 w-4" />}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <Button type="submit" fullWidth isLoading={isSubmitting}>
          Reset password
        </Button>

        <Link
          to={ROUTES.login}
          className="block text-center text-sm font-medium text-ink-700 hover:text-ink-900"
        >
          Back to sign in
        </Link>
      </form>
    </AuthLayout>
  );
}
