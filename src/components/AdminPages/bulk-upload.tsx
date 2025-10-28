import React from "react";
import {
  Card,
  CardBody,
  Button,
  Tabs,
  Tab,
  Select,
  SelectItem,
  Input
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
export const BulkUpload: React.FC = () => {
  const [selectedTab, setSelectedTab] = React.useState<"candidates" | "questions">("candidates");
  const [uploadType, setUploadType] = React.useState<string>("candidates");
  const [uploadedFiles, setUploadedFiles] = React.useState<string[]>([]);
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [error, setError] = React.useState("");
  const navigate = useNavigate();
  const handleTabChange = (key: React.Key) => {
    const tab = key as "candidates" | "questions";
    setSelectedTab(tab);
    setUploadType(tab);
    navigate(`/my-admin/${tab}`);
  };



  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];

      if (uploadedFiles.includes(file.name)) {
        setError(`File "${file.name}" has already been uploaded.`);
        return;
      }

      setSelectedFile(file);
      setUploadedFiles([...uploadedFiles, file.name]);
      setError(""); // clear previous error
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      setError(`Please select File to upload.`);
      return;
    }

    console.log(`Uploading ${selectedFile.name} for ${uploadType}`);
    // Implement actual upload functionality here
  };

  const handleDownloadTemplate = (type: "candidates" | "questions") => {
    console.log(`Downloading ${type} template`);
    // Implement actual template download functionality here
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Icon icon="lucide:upload" className="text-primary-500" width={24} height={24} />
          <h1 className="text-2xl font-semibold text-slate-800">Bulk Upload</h1>
        </div>

        <div className="flex gap-2">
          <Button
            color={selectedTab === "candidates" ? "primary" : "default"}
            variant={selectedTab === "candidates" ? "solid" : "bordered"}
            onPress={() => handleTabChange("candidates")}
          >
            Candidates
          </Button>
          <Button
            color={selectedTab === "questions" ? "primary" : "default"}
            variant={selectedTab === "questions" ? "solid" : "bordered"}
            onPress={() => handleTabChange("questions")}
          >
            Questions
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="shadow-sm">
            <CardBody className="p-6">
              <h2 className="text-lg font-medium mb-6">Upload File</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Upload Type <span className="text-red-500">*</span>
                  </label>
                  <Select
                    aria-label="Select Upload Type"
                    placeholder="Select upload type"
                    selectedKeys={[uploadType]}
                    onChange={(e) => setUploadType(e.target.value)}
                    className="w-full"
                  >
                    <SelectItem key="select" >Select upload type</SelectItem>
                    <SelectItem key="candidates" >Candidates</SelectItem>
                    <SelectItem key="questions" >Questions</SelectItem>
                    {/* <SelectItem key="candidates" value="candidates">Candidates</SelectItem>
                    <SelectItem key="questions" value="questions">Questions</SelectItem> */}
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Select File <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept=".xlsx,.xls,.csv"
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
                  {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                  <p className="text-xs text-slate-500 mt-2">
                    Supported formats: Excel (.xlsx, .xls) or CSV (.csv)
                  </p>
                </div>

                <Button
                  color="primary"
                  fullWidth
                  startContent={<Icon icon="lucide:upload-cloud" />}
                  onPress={handleUpload}
                  className="mt-4"
                >
                  Start Upload
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <div className="space-y-6">
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Upload Guidelines</h2>

                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-600 font-medium mb-2">
                      <Icon icon="lucide:info" />
                      <span>Candidates Upload</span>
                    </div>
                    <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                      <li>Required: username, email</li>
                      <li>Optional: first_name, last_name, phone</li>
                      <li>Passwords auto-generated</li>
                      <li>Emails sent automatically</li>
                    </ul>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-green-600 font-medium mb-2">
                      <Icon icon="lucide:info" />
                      <span>Questions Upload</span>
                    </div>
                    <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                      <li>Required: title, question_type, category, correct_answer</li>
                      <li>Optional: difficulty, marks, description, options, tags</li>
                      <li>Supports all question types</li>
                    </ul>
                  </div>

                  <div className="bg-amber-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-amber-600 font-medium mb-2">
                      <Icon icon="lucide:alert-triangle" />
                      <span>Important Notes</span>
                    </div>
                    <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                      <li>Check file format before uploading</li>
                      <li>Backup data before bulk operations</li>
                      <li>Large files may take time to process</li>
                    </ul>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Download Templates</h2>

                <div className="space-y-3">
                  <Button
                    variant="bordered"
                    fullWidth
                    startContent={<Icon icon="lucide:download" />}
                    onPress={() => handleDownloadTemplate("candidates")}
                    className="justify-start"
                  >
                    Candidates Template
                  </Button>

                  <Button
                    variant="bordered"
                    fullWidth
                    startContent={<Icon icon="lucide:download" />}
                    onPress={() => handleDownloadTemplate("questions")}
                    className="justify-start"
                  >
                    Questions Template
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};