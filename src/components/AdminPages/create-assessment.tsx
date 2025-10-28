import React from "react";
import {
  Card,
  CardBody,
  Button,
  Input,
  Textarea,
  Checkbox,
  Switch,
  Select,
  SelectItem
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate, useLocation } from "react-router-dom";
export const CreateAssessment = () => {
  const [formData, setFormData] = React.useState({
    title: "",
    description: "",
    duration: "",
    categories: [] as string[],
    startDate: "",
    endDate: "",
    instructions: ""
  });
  const [shuffleQuestions, setShuffleQuestions] = React.useState(false);
  const [shuffleOptions, setShuffleOptions] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const assessmentToEdit = location.state?.assessment;

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };


 React.useEffect(() => {
    if (assessmentToEdit) {
      // Format and set the form data
      setFormData({
        title: assessmentToEdit.title || "",
        description: assessmentToEdit.description || "",
        duration: assessmentToEdit.duration ? extractDuration(assessmentToEdit.duration) : "",  // Extract numeric part, e.g., "60" from "60 mins"
        categories: assessmentToEdit.categories || [],
        startDate: formatDateForInput(assessmentToEdit.startDate) || "",  // Format date for datetime-local
        endDate: formatDateForInput(assessmentToEdit.endDate) || "",  // Format date for datetime-local
        instructions: assessmentToEdit.instructions || ""
      });
      setShuffleQuestions(assessmentToEdit.shuffleQuestions || false);  // Assuming this field exists or defaults to false
      setShuffleOptions(assessmentToEdit.shuffleOptions || false);  // Assuming this field exists or defaults to false
    }
  }, [assessmentToEdit]);


   const extractDuration = (durationString: string) => {
    const match = durationString.match(/(\d+)/);  // Regex to get the number
    return match ? match[0] : "";  // Return the number as string
  };

    const formatDateForInput = (dateString: string) => {
    const date = new Date(dateString);
    if (!isNaN(date.getTime())) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');  // Months are 0-based
      const day = String(date.getDate()).padStart(2, '0');
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      return `${year}-${month}-${day}T${hours}:${minutes}`;  // e.g., "2025-10-06T17:27"
    }
    return "";  // Return empty if invalid date
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting assessment data:", {
      ...formData,
      shuffleQuestions,
      shuffleOptions
    });
    if (assessmentToEdit) {

  alert("Assessment updated successfully!");
    } else {

alert("Assessment created successfully!");
}
    // Implement actual submission logic here
    alert("Assessment created successfully!");
    navigate("/my-admin/assessments");
  };
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">{assessmentToEdit ? "Edit Assessment" : "Create Assessment"}</h1>
        <Button
          variant="bordered"
          startContent={<Icon icon="lucide:arrow-left" />}
          onPress={() => { navigate("/my-admin/assessments") }}
        >
          Back to Assessments
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="shadow-sm">
            <CardBody className="p-6">
              <h2 className="text-lg font-medium mb-6">Assessment Details</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Assessment Title <span className="text-red-500">*</span>
                  </label>
                  <Input
                    value={formData.title}
                    onValueChange={(value) => handleInputChange("title", value)}
                    placeholder="Enter assessment title"
                    isRequired
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Description
                  </label>
                  <Textarea
                    value={formData.description}
                    onValueChange={(value) => handleInputChange("description", value)}
                    placeholder="Enter assessment description (optional)"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Duration (minutes) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      value={formData.duration}
                      onValueChange={(value) => handleInputChange("duration", value)}
                      placeholder="Enter duration in minutes"
                      isRequired
                      min="1"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      Total time allowed for the assessment
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Duration: 0 hours 0 minutes
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Categories
                    </label>
                    <Select
                      aria-label="Select Categories"
                      selectionMode="multiple"
                      placeholder="Select categories"
                      selectedKeys={formData.categories}
                      onSelectionChange={(keys) => handleInputChange("categories", Array.from(keys as Set<string>))}
                      className="w-full"
                    >
                      <SelectItem key="Python">Python</SelectItem>
                      <SelectItem key="Programming">Programming</SelectItem>
                      <SelectItem key="SQL">SQL</SelectItem>
                    </Select>
                    <p className="text-xs text-slate-500 mt-1">
                      Hold Ctrl/Cmd to select multiple categories
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Start Date <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="datetime-local"
                      value={formData.startDate}
                      onValueChange={(value) => handleInputChange("startDate", value)}
                      isRequired
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      End Date <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="datetime-local"
                      value={formData.endDate}
                      onValueChange={(value) => handleInputChange("endDate", value)}
                      isRequired
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Instructions
                  </label>
                  <Textarea
                    value={formData.instructions}
                    onValueChange={(value) => handleInputChange("instructions", value)}
                    placeholder="Enter instructions for candidates (optional)"
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center">
                    <Switch
                      isSelected={shuffleQuestions}
                      onValueChange={setShuffleQuestions}
                    />
                    <div className="ml-2">
                      <p className="text-sm font-medium">Shuffle Questions</p>
                      <p className="text-xs text-slate-500">Randomize question order for each candidate</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Switch
                      isSelected={shuffleOptions}
                      onValueChange={setShuffleOptions}
                    />
                    <div className="ml-2">
                      <p className="text-sm font-medium">Shuffle Options</p>
                      <p className="text-xs text-slate-500">Randomize MCQ options order</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    type="submit"
                    color="primary"
                    className="flex-1"
                    startContent={<Icon icon="lucide:check-circle" />}
                  >
                   {assessmentToEdit ? "Update Assessment" : "Create Assessment"}
                  </Button>

                  <Button
                    type="button"
                    variant="flat"
                    color="default"
                    className="flex-1"
                    onPress={() => navigate("/my-admin/assessments")}
                  >
                    Cancel
                  </Button>
                </div>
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
                    <span>Assessment Creation Tips</span>
                  </div>
                  <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                    <li>Choose a descriptive title for your assessment</li>
                    <li>Set appropriate duration based on question complexity</li>
                    <li>Select relevant categories for better organization</li>
                    <li>Enable question/option shuffling to prevent cheating</li>
                    <li>Provide clear instructions for candidates</li>
                  </ul>
                </div>

                <div className="bg-amber-50 p-4 rounded-lg mb-4">
                  <div className="flex items-center gap-2 text-amber-600 font-medium mb-2">
                    <Icon icon="lucide:alert-triangle" />
                    <span>Important Notes</span>
                  </div>
                  <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                    <li>You can add questions after creating the assessment</li>
                    <li>Assessment will be inactive until you add questions</li>
                    <li>You can assign candidates after question selection</li>
                    <li>Double-check dates and times before publishing</li>
                  </ul>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-green-600 font-medium mb-2">
                    <Icon icon="lucide:check-circle" />
                    <span>Best Practices</span>
                  </div>
                  <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                    <li>Add 10-15% extra time for reading instructions</li>
                    <li>Use categories to organize questions by topic</li>
                    <li>Test the assessment yourself before assigning</li>
                    <li>Set clear start and end times to avoid confusion</li>
                  </ul>
                </div>
              </CardBody>
            </Card>

            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Time Settings Guide</h2>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-1">Recommended Durations:</p>
                    <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                      <li><span className="font-medium">Quiz:</span> 15-30 minutes</li>
                      <li><span className="font-medium">Test:</span> 45-60 minutes</li>
                      <li><span className="font-medium">Exam:</span> 90-120 minutes</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-1">Time Planning:</p>
                    <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                      <li><span className="font-medium">MCQ:</span> 1-2 minutes per question</li>
                      <li><span className="font-medium">Coding:</span> 5-10 minutes per question</li>
                      <li><span className="font-medium">Subjective:</span> 3-5 minutes per question</li>
                    </ul>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};