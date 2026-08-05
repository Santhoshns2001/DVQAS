import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MailCheck } from "lucide-react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { authApi } from "@/api/auth.api";
import { isValidEmail } from "@/utils/validators";
import { ROUTES } from "@/utils/constants";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [confirmation, setConfirmation] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter a valid work email.");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const res = await authApi.forgotPassword({ email });
      setConfirmation(res.message);
      setIsSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSent) {
    return (
      <AuthLayout
        title="Check your inbox"
        subtitle="We've sent password reset instructions."
      >
        <div className="rounded-md border border-pass-100 bg-pass-100 px-4 py-3.5 text-sm text-pass-700">
          <MailCheck className="mb-2 h-5 w-5" />
          {confirmation}
        </div>
        <Link
          to={ROUTES.login}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-signal-600 hover:text-signal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter the work email linked to your auditor account."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Work email"
          type="email"
          autoComplete="email"
          placeholder="you@vqa-motors.com"
          icon={<Mail className="h-4 w-4" />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error ?? undefined}
        />

        <Button type="submit" fullWidth isLoading={isSubmitting}>
          Send reset link
        </Button>

        <Link
          to={ROUTES.login}
          className="flex items-center justify-center gap-1.5 text-sm font-medium text-ink-700 hover:text-ink-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to sign in
        </Link>
      </form>
    </AuthLayout>
  );
}
