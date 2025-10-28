import React from "react";
import { Input, Button, Checkbox, RadioGroup, Radio } from "@heroui/react"
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom"
interface LoginFormProps {
  onSuccess?: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState("candidate")
  const [rememberMe, setRememberMe] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errors, setErrors] = React.useState<{
    email?: string;
    password?: string;
  }>({});

  const navigate = useNavigate()

  const validateForm = () => {
    const newErrors: {
      email?: string;
      password?: string;
    } = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        console.log("Login submitted:", { email, password, rememberMe, role })

        localStorage.setItem("isAuthenticated", "true")
        localStorage.setItem("userRole", role)
        localStorage.setItem("userName", email.split("@")[0])

        setIsSubmitting(false)

        if (role === "Admin") {
          navigate("/my-admin/dashboard")
        } else {
          navigate("/candidate/dashboard")
        }

        if (onSuccess) {
          onSuccess()
        }
      }, 1500);
    }
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked")
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("userRole", role)
    localStorage.setItem("userName", "Google User")

    if (role === "candidate") {
      navigate("/candidate/dashboard")
    } else {
      navigate("/my-admin/dashboard")
    }

    if (onSuccess) {
      onSuccess()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        type="email"
        label="Email"
        placeholder="Enter your email"
        value={email}
        onValueChange={setEmail}
        isInvalid={!!errors.email}
        errorMessage={errors.email}
        isRequired
        classNames={{
          input: "text-base",
          inputWrapper: "h-12"
        }}
      />

      <Input
        type="password"
        label="Password"
        placeholder="Enter your password"
        value={password}
        onValueChange={setPassword}
        isInvalid={!!errors.password}
        errorMessage={errors.password}
        isRequired
        classNames={{
          input: "text-base",
          inputWrapper: "h-12"
        }}
      />

      {/* <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Login as</label>
        <RadioGroup
          value={role}
          onValueChange={setRole}
          orientation="horizontal"
          classNames={{
            wrapper: "gap-6",
          }}
        >
          <Radio value="candidate">
            Candidate
          </Radio>
          <Radio value="admin">
            Admin
          </Radio>
        </RadioGroup>
      </div> */}


      <div className="flex justify-between items-center">
        <Checkbox
          size="sm"
          isSelected={rememberMe}
          onValueChange={setRememberMe}
        >
          Remember me
        </Checkbox>
        <button
          type="button"
          className="text-sm text-purple-600 hover:text-purple-700 transition-colors font-medium"
        >
          Forgot Password?
        </button>
      </div>

      <div className="space-y-4 pt-2">
        <Button
          type="submit"
          fullWidth
          isLoading={isSubmitting}
          className="h-12 rounded-xl font-medium text-white"
          style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
        >
          Login
        </Button>

        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-slate-500">Or continue with</span>
          </div>
        </div>

        <Button
          type="button"
          variant="bordered"
          fullWidth
          onPress={handleGoogleLogin}
          startContent={<Icon icon="logos:google-icon" width={18} height={18} />}
          className="h-12 rounded-xl font-medium"
        >
          Continue with Google
        </Button>
      </div>
    </form>
  );
};