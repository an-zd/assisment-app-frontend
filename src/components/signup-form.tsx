import React from "react";
import { Input, Button, RadioGroup, Radio } from "@heroui/react"
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom"

export const SignupForm: React.FC = () => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState("candidate")
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [errors, setErrors] = React.useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const navigate = useNavigate()

  const validateForm = () => {
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
    } = {};
    
    if (!name.trim()) {
      newErrors.name = "Name is required";
    }
    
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
    
    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      setIsSubmitting(true)

      setTimeout(() => {
        console.log("Signup submitted:", { name, email, password, role })

        localStorage.setItem("isAuthenticated", "true")
        localStorage.setItem("userRole", role)
        localStorage.setItem("userName", name)

        setIsSubmitting(false)

        if (role === "Admin") {
          navigate("/my-admin/dashboard")
        } else {
          navigate("/candidate/dashboard")
        }
      }, 1500)
    }
  }

  const handleGoogleSignup = () => {
    console.log("Google signup clicked")
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("userRole", role)
    localStorage.setItem("userName", "Google User")

    if (role === "Admin") {
      navigate("/my-admin/dashboard")
    } else {
      navigate("/candidate/dashboard")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Full Name"
        placeholder="Enter your full name"
        value={name}
        onValueChange={setName}
        isInvalid={!!errors.name}
        errorMessage={errors.name}
        isRequired
      />
      
      <Input
        type="email"
        label="Email"
        placeholder="Enter your email"
        value={email}
        onValueChange={setEmail}
        isInvalid={!!errors.email}
        errorMessage={errors.email}
        isRequired
      />
      
      <Input
        type="password"
        label="Password"
        placeholder="Create a password"
        value={password}
        onValueChange={setPassword}
        isInvalid={!!errors.password}
        errorMessage={errors.password}
        isRequired
      />
      
      <Input
        type="password"
        label="Confirm Password"
        placeholder="Confirm your password"
        value={confirmPassword}
        onValueChange={setConfirmPassword}
        isInvalid={!!errors.confirmPassword}
        errorMessage={errors.confirmPassword}
        isRequired
      />

      {/* <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Sign up as</label>
        <RadioGroup
          value={role}
          onValueChange={setRole}
          orientation="horizontal"
          className="mt-2"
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
      
      <div className="pt-2 space-y-4">
        <Button 
          type="submit" 
          color="primary" 
          fullWidth 
          isLoading={isSubmitting}
          className="h-12 rounded-xl font-medium"
          style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
        >
          Create Account
        </Button>
        
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-slate-500">Or sign up with</span>
          </div>
        </div>
        
        <Button 
          type="button"
          variant="bordered" 
          fullWidth
          onPress={handleGoogleSignup}
          startContent={<Icon icon="logos:google-icon" width={18} height={18} />}
          className="h-12 rounded-xl font-medium"
        >
          Continue with Google
        </Button>
      </div>
    </form>
  );
};