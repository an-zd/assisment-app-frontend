import React from "react";
import {
  Card,
  CardBody,
  Button,
  Input
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
export const AddCandidate = () => {
  const [formData, setFormData] = React.useState({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    phone: ""
  });
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const handleInputChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting candidate data:", formData, selectedFile);
    // Implement actual submission logic here
    alert("Candidate added successfully!");
    navigate("/my-admin/candidates");
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">Add New Candidate</h1>
        <Button
          variant="bordered"
          startContent={<Icon icon="lucide:arrow-left" />}
          onPress={() => {
            navigate("/my-admin/candidates");
          }}
        >
          Back to Candidates
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="shadow-sm">
            <CardBody className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Username <span className="text-red-500">*</span>
                    </label>
                    <Input
                      value={formData.username}
                      onValueChange={(value) => handleInputChange("username", value)}
                      placeholder="Enter username"
                      isRequired
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onValueChange={(value) => handleInputChange("email", value)}
                      placeholder="Enter email address"
                      isRequired
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      First Name
                    </label>
                    <Input
                      value={formData.firstName}
                      onValueChange={(value) => handleInputChange("firstName", value)}
                      placeholder="Enter first name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Last Name
                    </label>
                    <Input
                      value={formData.lastName}
                      onValueChange={(value) => handleInputChange("lastName", value)}
                      placeholder="Enter last name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Phone
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onValueChange={(value) => handleInputChange("phone", value)}
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Profile Photo
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                      />
                      <Button
                        variant="bordered"
                        onPress={() => fileInputRef.current?.click()}
                        className="flex-grow"
                      >
                        {selectedFile ? selectedFile.name : "Choose File"}
                      </Button>
                      {selectedFile && (
                        <Button
                          isIconOnly
                          color="danger"
                          variant="light"
                          onPress={() => setSelectedFile(null)}
                        >
                          <Icon icon="lucide:x" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  color="primary"
                  fullWidth
                  startContent={<Icon icon="lucide:user-plus" />}
                >
                  Add Candidate
                </Button>
              </form>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <div className="space-y-6">
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Quick Tips</h2>

                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <div className="flex items-center gap-2 text-blue-600 font-medium mb-2">
                    <Icon icon="lucide:info" />
                    <span>Candidate Creation Tips</span>
                  </div>
                  <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                    <li>Username should be unique and memorable</li>
                    <li>Use a strong password for security</li>
                    <li>Email is required for sending credentials</li>
                    <li>Profile photo is optional</li>
                  </ul>
                </div>

                <div className="bg-amber-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-amber-600 font-medium mb-2">
                    <Icon icon="lucide:alert-triangle" />
                    <span>Important Notes</span>
                  </div>
                  <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                    <li>Credentials will be sent via email automatically</li>
                    <li>Candidate role is automatically assigned</li>
                    <li>For bulk upload, use the import feature</li>
                  </ul>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};