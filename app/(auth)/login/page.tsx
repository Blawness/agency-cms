import { LoginForm } from "../../../components/forms/login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-12">
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  );
}
