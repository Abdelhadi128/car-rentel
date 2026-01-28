import { Button } from "@/components/ui/button";
import { H1 } from "@/components/ui/typography";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function SignupForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
    image: null as File | null,
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
    image: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const navigate = useNavigate();
  const { register } = useAuth();

  // Cleanup preview URL on unmount
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      // Validate file size (2MB)
      if (file.size > 2048 * 1024) {
        setErrors((prev) => ({ ...prev, image: "Image must be less than 2MB" }));
        return;
      }

      // Validate file type
      const validType = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml"];
      if (!validType.includes(file.type)) {
        setErrors((prev) => ({ ...prev, image: "Invalid file type" }));
        return;
      }

      // Store the actual File object
      setForm((prev) => ({ ...prev, image: file }));

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);

      // Clear error
      setErrors((prev) => ({ ...prev, image: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setErrors({
      firstName: !form.firstName ? "First name is required" : "",
      lastName: !form.lastName ? "Last name is required" : "",
      phone: !form.phone ? "Phone is required" : "",
      email: !form.email
        ? "Email is required"
        : !emailRegex.test(form.email)
        ? "Invalid email address"
        : "",
      password: !form.password
        ? "Password is required"
        : form.password !== form.password_confirmation
        ? "Passwords do not match"
        : "",
      image: "",
    });

    setIsSubmitting(true);
    if (
      !form.email ||
      !form.firstName ||
      !form.lastName ||
      !form.password ||
      !form.password_confirmation ||
      !form.phone
    ) {
      setIsSubmitting(false);
      return;
    }

    try {
      // Create FormData
      const formData = new FormData();
      formData.append("first_name", form.firstName);
      formData.append("last_name", form.lastName);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("role", "user");
      formData.append("password", form.password);
      formData.append("password_confirmation", form.password_confirmation);

      // Only append image if it exists
      if (form.image) {
        formData.append("image", form.image);
      }

      const res = await register(formData);

      if (res.success) {
        navigate("/dashboard");
      }
    } catch (error: any) {
      console.error("Error:", error);

      // Handle backend validation errors
      if (error.response?.data?.errors) {
        const backendErrors: Record<string, string> = {};
        Object.keys(error.response.data.errors).forEach((key) => {
          const formattedKey =
            key === "first_name"
              ? "firstName"
              : key === "last_name"
              ? "lastName"
              : key;
          backendErrors[formattedKey] = error.response.data.errors[key][0];
        });
        setErrors((prev) => ({ ...prev, ...backendErrors }));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative z-20 w-full max-w-md rounded-2xl bg-white/80 dark:bg-neutral-900/80 p-6 sm:p-8 shadow-xl">
      <H1 className="text-center mb-6">Create account</H1>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* First & Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">
              First Name
            </label>
            <Input
              disabled={isSubmitting}
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="John"
            />
            {errors.firstName && (
              <p className="text-xs text-red-600 mt-1">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">
              Last Name
            </label>
            <Input
              disabled={isSubmitting}
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Doe"
            />
            {errors.lastName && (
              <p className="text-xs text-red-600 mt-1">{errors.lastName}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">
            Email
          </label>
          <Input
            disabled={isSubmitting}
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@doe.com"
          />
          {errors.email && (
            <p className="text-xs text-red-600 mt-1">{errors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">
            Phone
          </label>
          <Input
            disabled={isSubmitting}
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+212 000-000-000"
          />
          {errors.phone && (
            <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">
            Password
          </label>
          <Input
            disabled={isSubmitting}
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Min. 8 characters"
          />
          {errors.password && (
            <p className="text-xs text-red-600 mt-1">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">
            Confirm Password
          </label>
          <Input
            disabled={isSubmitting}
            type="password"
            name="password_confirmation"
            value={form.password_confirmation}
            onChange={handleChange}
          />
        </div>

        {/* Profile Picture */}
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-600 dark:text-primary-300 transition-colors">
            Profile Picture (Optional)
          </label>
          <Input
            disabled={isSubmitting}
            type="file"
            name="image"
            accept="image/png,image/jpeg,image/jpg,image/svg+xml"
            onChange={handleImageInput}
          />
          {errors.image && (
            <p className="text-xs text-red-600 mt-1">{errors.image}</p>
          )}

          {/* ✅ Image Preview */}
          {preview && (
            <div className="mt-3">
              <img
                src={preview}
                alt="Preview"
                className="w-24 h-24 object-cover rounded-full border-2 border-gray-300"
              />
            </div>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create account"}
        </Button>

        <p className="text-sm text-center text-gray-700 dark:text-gray-300">
          Already have an account?
          <span
            onClick={() => navigate("/login")}
            className="ml-1 text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            Log in
          </span>
        </p>
      </form>
    </div>
  );
}