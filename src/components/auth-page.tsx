import React from "react";
import { Card, CardBody, Tabs, Tab } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate, useLocation } from "react-router-dom";
import { LoginForm } from "./login-form";
import { SignupForm } from "./signup-form";

interface AuthPageProps {
  onAuthSuccess?: () => void;
  initialTab?: "login" | "signup";
}

export const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess, initialTab }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Determine selected tab from URL
  const getSelectedTab = () => {
    const path = location.pathname;
    if (path.includes('/login')) return "login";
    if (path.includes('/signup')) return "signup";
    return initialTab || "login";
  };

  const [selected, setSelected] = React.useState(getSelectedTab());

  // Update selected tab when URL changes
  React.useEffect(() => {
    setSelected(getSelectedTab());
  }, [location.pathname]);

  const handleTabChange = (key: React.Key) => {
    const newTab = key as string;
    setSelected(newTab);
    
    // Navigate to the corresponding URL
    if (newTab === "login") {
      navigate("/login");
    } else if (newTab === "signup") {
      navigate("/signup");
    }
  };

  return (
    <div 
      className="min-h-screen w-full p-6 flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
    >
      <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden max-w-5xl w-full">
        {/* Left side - Branding */}
        <div 
          className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center items-center text-white"
          style={{ background: "hsl(var(--heroui-primary-600))" }}
        >
          <div className="max-w-md mx-auto text-center">
            {/* Logo */}
            <div className="mb-6 flex justify-center">
              <img 
                src="https://zecdata.com/assets/zecdatalogo.webp" 
                alt="Zecdata Logo" 
                className="h-16"
              />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Assessment Portal</h1>
            <p className="text-lg opacity-90 mb-8">
              Access your account to manage assessments, view results, and track candidate progress.
            </p>
            <div className="flex justify-center gap-8 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <Icon icon="lucide:check-circle" width={20} />
                <span>Secure Access</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon="lucide:shield-check" width={20} />
                <span>Protected Data</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Auth Form */}
        <div className="w-full md:w-1/2 p-6 md:p-12 flex items-center justify-center">
          <div className="w-full max-w-md">
            <Card className="shadow-none border-none">
              <CardBody className="p-0">
                <Tabs
                  aria-label="Authentication options"
                  selectedKey={selected}
                  onSelectionChange={handleTabChange}
                  variant="underlined"
                  classNames={{
                    tabList: "gap-6 mb-6",
                    cursor: "w-full",
                    tab: "px-0 h-12 text-base font-medium",
                    tabContent: "group-data-[selected=true]:text-purple-600"
                  }}
                >
                  <Tab key="login" title="Login">
                    <div className="py-4">
                      <LoginForm onSuccess={onAuthSuccess} />
                    </div>
                  </Tab>
                  <Tab key="signup" title="Sign Up">
                    <div className="py-4">
                      <SignupForm onSuccess={onAuthSuccess} />
                    </div>
                  </Tab>
                </Tabs>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};