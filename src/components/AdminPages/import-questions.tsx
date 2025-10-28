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
export const ImportQuestions: React.FC<{ onBackToQuestions?: () => void }> = ({ 
  onBackToQuestions 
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
    alert("Questions imported successfully!");
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">Import Questions</h1>
        <Button 
          variant="bordered" 
          startContent={<Icon icon="lucide:arrow-left" />}
           onPress={() => navigate("/my-admin/questions")}
        >
          Back to Questions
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
                  Import Questions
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
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li className="flex items-start gap-2">
                        <code className="bg-red-50 text-red-700 px-2 py-0.5 rounded text-xs">title</code>
                        <span className="text-xs">- Question title</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-red-50 text-red-700 px-2 py-0.5 rounded text-xs">question_type</code>
                        <span className="text-xs">- Type of question</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-red-50 text-red-700 px-2 py-0.5 rounded text-xs">category</code>
                        <span className="text-xs">- Question category</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-red-50 text-red-700 px-2 py-0.5 rounded text-xs">correct_answer</code>
                        <span className="text-xs">- Correct answer</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-700 mb-2">Optional Columns:</p>
                    <ul className="space-y-2 text-sm text-slate-600">
                      <li className="flex items-start gap-2">
                        <code className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">description</code>
                        <span className="text-xs">- Question description</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">difficulty</code>
                        <span className="text-xs">- Easy/Medium/Hard</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">marks</code>
                        <span className="text-xs">- Marks weightage</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">option1, option2...</code>
                        <span className="text-xs">- MCQ options</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <code className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">tags</code>
                        <span className="text-xs">- Comma separated tags</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex items-start gap-2 text-blue-700 mb-2">
                      <Icon icon="lucide:info" className="mt-0.5" />
                      <span className="text-xs font-medium">Sample Format</span>
                    </div>
                    <div className="bg-white p-2 rounded text-xs overflow-x-auto">
                      <pre className="whitespace-pre-wrap break-words">
{`title,question_type,category,difficulty,marks,option1,option2,...
"What is Python?",mcq_single,Programming,easy,1,Interpreted,Compiled,...
"2+2=?",mcq_single,Math,easy,1,3,4,5,6,8,math,addition`}
                      </pre>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="shadow-sm bg-amber-50">
              <CardBody className="p-6">
                <div className="flex items-start gap-2 text-amber-700 mb-3">
                  <Icon icon="lucide:alert-triangle" className="mt-0.5" />
                  <h3 className="text-sm font-medium">Question Types</h3>
                </div>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-start gap-2">
                    <code className="bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">mcq_single</code>
                    <span>- Single choice MCQ</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <code className="bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">mcq_multiple</code>
                    <span>- Multiple choice MCQ</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <code className="bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">coding</code>
                    <span>- Coding question</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <code className="bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">subjective</code>
                    <span>- Descriptive answer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <code className="bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">true_false</code>
                    <span>- True/False</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <code className="bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">fill_blank</code>
                    <span>- Fill in the blanks</span>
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
                    const template = "title,question_type,category,difficulty,marks,option1,option2,option3,option4,correct_answer,description,tags\n";
                    const blob = new Blob([template], { type: 'text/csv' });
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'question_import_template.csv';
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