import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Activity } from 'lucide-react';
import { useLogin } from "../../hooks/useLogin";
import { useNavigate } from "react-router-dom";

type LoginProps = {
  onLogin?: () => void;
};

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate()
  const { login, loading, error: loginError } = useLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    try {
      const result = await login(email, password);

      if (result) {
        onLogin?.();
        navigate('/dashboard', { replace: true });
      } else {
        setError("Login failed. Please check credentials.");
      }
    } catch (err) {
      console.log("Login failed", err);
      setError("Login failed. Try again later.");
    }
  };

  const goToForgotPassword = () => {
    navigate("/forgot-password");
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center px-4 sm:px-6">
      <div className="w-full max-w-md sm:max-w-lg">
        <div className="bg-white rounded-lg shadow-lg p-5 sm:p-8">

          {/* Logo and Heading */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center justify-center 
          w-14 h-14 sm:w-16 sm:h-16 
          bg-gradient-to-br from-blue-500 to-green-500 rounded-full mb-4">
              <Activity className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
            </div>

            <h1 className="mb-2 text-xl sm:text-2xl font-semibold">
              Super Admin Login
            </h1>

            <p className="text-sm sm:text-base text-gray-600">
              Access the Vital Scan Admin Portal
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm">
                Email / Mobile Number
              </Label>
              <Input
                id="email"
                type="text"
                placeholder="admin@vitalscan.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Remember + Forgot */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(Boolean(checked))}
                />
                <label
                  htmlFor="remember"
                  className="text-sm text-gray-600 cursor-pointer"
                >
                  Remember me
                </label>
              </div>

              <button
                type="button"
                onClick={goToForgotPassword}
                className="text-sm text-blue-600 hover:text-blue-700 text-left sm:text-right"
              >
                Forgot Password?
              </button>
            </div>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
                {error}
              </div>
            )}

            <Button
              disabled={loading}
              type="submit"
              className="w-full py-2.5 sm:py-3 bg-[#0F345A] hover:bg-[#0F345A]/90 text-white"
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 sm:mt-8 pt-6 border-t text-center text-xs sm:text-sm text-gray-500">
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
            <span className="mx-2">|</span>
            <a href="#" className="hover:text-blue-600">Terms of Use</a>
          </div>

        </div>
      </div>
    </div>

  );
}