import React from "react";
import { 
  Card, 
  CardBody, 
  Button,
  Select,
  SelectItem
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
export const ImportCandidates: React.FC<{ onBackToCandidates?: () => void }> = ({ 
  onBackToCandidates 
}) => {
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [fileFormat, setFileFormat] = React.useState("");
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      // Auto-detect file format
      const extension = file.name.split('.').pop()?.toLowerCase();
      if (extension === 'csv') {
        setFileFormat('csv');
      } else if (extension === 'xlsx' || extension === 'xls') {
        setFileFormat('excel');
      }
    }
  };

  const handleImport = () => {
    if (!selectedFile) {
      alert("Please select a file first");
      return;
    }
    
    console.log("Importing file:", selectedFile);
    console.log("File format:", fileFormat);
    
    // Implement actual import logic here
    alert("Candidates imported successfully!");
  };
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">Import Candidates</h1>
        <Button 
          variant="bordered" 
          startContent={<Icon icon="lucide:arrow-left" />}
          onPress={() => navigate('/my-admin/candidates')}
        >
          Back to Candidates
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="shadow-sm">
            <CardBody className="p-6">
              <h2 className="text-lg font-medium mb-6">Upload Excel/CSV File</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Select File
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={handleFileSelect}
                    className="block w-full text-sm text-slate-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-lg file:border-0
                      file:text-sm file:font-medium
                      file:bg-primary-50 file:text-primary-700
                      hover:file:bg-primary-100
                      cursor-pointer"
                  />
                  {selectedFile && (
                    <p className="mt-2 text-sm text-slate-600">
                      Selected: {selectedFile.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    File Format
                  </label>
                  <Select
                    placeholder="Excel (.xlsx) or CSV (.csv)"
                    selectedKeys={fileFormat ? [fileFormat] : []}
                    onChange={(e) => setFileFormat(e.target.value)}
                    value={fileFormat}
                  >
                    <SelectItem key="excel" value="excel">
                      Excel (.xlsx)
                    </SelectItem>
                    <SelectItem key="csv" value="csv">
                      CSV (.csv)
                    </SelectItem>
                  </Select>
                </div>

                <Button 
                  color="primary" 
                  fullWidth
                  size="lg"
                  startContent={<Icon icon="lucide:upload" />}
                  onPress={handleImport}
                  isDisabled={!selectedFile}
                >
                  Import Candidates
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <div className="space-y-6">
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">File Format Requirements</h2>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-slate-700 mb-2">Required Columns:</p>
                    <ul className="space-y-1 text-sm text-slate-600">
                      <li className="flex items-start gap-2">
                        <code className="bg-red-50 text-red-700 px-2 py-0.5 rounded text-xs">username</code>
                        <span className="text-xs">- Unique username</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-red-50 text-red-700 px-2 py-0.5 rounded text-xs">email</code>
                        <span className="text-xs">- Email address</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-700 mb-2">Optional Columns:</p>
                    <ul className="space-y-1 text-sm text-slate-600">
                      <li className="flex items-start gap-2">
                        <code className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">first_name</code>
                        <span className="text-xs">- First name</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">last_name</code>
                        <span className="text-xs">- Last name</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">phone</code>
                        <span className="text-xs">- Phone number</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex items-start gap-2 text-blue-700 mb-2">
                      <Icon icon="lucide:info" className="mt-0.5" />
                      <span className="text-xs font-medium">Sample Format</span>
                    </div>
                    <pre className="bg-white p-2 rounded text-xs overflow-x-auto">
{`username,email,first_name,last_name,phone
john_doe,john@example.com,John,Doe,1234567890
jane_smith,jane@example.com,Jane,Smith,0987654321`}
                    </pre>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="shadow-sm bg-amber-50">
              <CardBody className="p-6">
                <div className="flex items-start gap-2 text-amber-700 mb-3">
                  <Icon icon="lucide:alert-triangle" className="mt-0.5" />
                  <h3 className="text-sm font-medium">Important</h3>
                </div>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Passwords are auto-generated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Emails are sent automatically</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Duplicate usernames will be skipped</span>
                  </li>
                </ul>
              </CardBody>
            </Card>

            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Download Template</h2>
                <Button 
                  variant="bordered" 
                  fullWidth
                  startContent={<Icon icon="lucide:download" />}
                  onPress={() => {
                    // Create sample CSV template
                    const template = "username,email,first_name,last_name,phone\n";
                    const blob = new Blob([template], { type: 'text/csv' });
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'candidate_import_template.csv';
                    a.click();
                    window.URL.revokeObjectURL(url);
                  }}
                >
                  Download Excel Template
                </Button>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};