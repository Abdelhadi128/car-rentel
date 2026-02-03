import { Button } from "@/components/ui/button";
import { H1 } from "@/components/ui/typography";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { UserRole } from "@/types";

interface FormData {
  email: string;
  password: string;
}

interface FormErrors {
  email: string;
  password: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm() {
  // const navigate = useNavigate();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });
  
  const [errors, setErrors] = useState<FormErrors>({
    email: "",
    password: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string): string => {
    if (!email) {
      return "Email is required";
    }
    if (!EMAIL_REGEX.test(email)) {
      return "Please enter a valid email address";
    }
    return "";
  };

  const validatePassword = (password: string): string => {
    if (!password) {
      return "Password is required";
    }
    return "";
  };

  const validateForm = (): boolean => {
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    setErrors({
      email: emailError,
      password: passwordError,
    });

    return !emailError && !passwordError;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await login({...formData, remember:false});
      if (result.success) {
        toast.success("Logged in successfully!");
        navigate(result?.user?.role === UserRole.Admin ? "/admin" : "/");
      }else {
        toast.error("Login failed. Please check your credentials.");
      }
      

    } catch (error) {
      console.error("Login error:", error);
      // Optionally set a general error message
      setErrors((prev) => ({
        ...prev,
        email: "Invalid credentials. Please try again.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full sm:w-8/12 md:w-5/12 z-20 py-10 my-10 rounded-2xl bg-white/70 dark:bg-neutral-900/70">
      <H1 className="text-center">Login to your account</H1>
      
      <form onSubmit={handleSubmit} className="p-5 w-full">
        {/* Email */}
        <div className="mb-6">
          <label 
            htmlFor="email" 
            className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100"
          >
            Email address
          </label>
          <Input
            className="bg-gray-50"
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="john.doe@company.com"
            disabled={isSubmitting}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-sm text-red-600 dark:text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-6">
          <label 
            htmlFor="password" 
            className="block mb-2.5 text-sm font-medium text-gray-900 dark:text-gray-100"
          >
            Password
          </label>
          <Input
            className="bg-gray-50"
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="•••••••••"
            disabled={isSubmitting}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
          />
          {errors.password && (
            <p id="password-error" className="mt-2 text-sm text-red-600 dark:text-red-400">
              {errors.password}
            </p>
          )}
        </div>

        <Button 
          type="submit" 
          className="w-full" 
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>

        <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
          Don't have an account?{" "}
          <span 
            onClick={() => navigate("/register")}
            className="font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                navigate("/register");
              }
            }}
          >
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}