import React from "react";
import { 
  Card, 
  CardBody, 
  Button,
  Input,
  Textarea,
  Checkbox
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { nav } from "framer-motion/client";
import { useNavigate } from "react-router-dom";
export const CreateAIAssessment: React.FC<{ onBack?: () => void }> = ({ onBack }) => {
  const [formData, setFormData] = React.useState({
    title: "",
    description: "",
    interviewRole: "",
    experienceLevel: "",
    duration: "",
    numberOfQuestions: "",
    startDateTime: "",
    endDateTime: "",
    instructions: "",
    geminiApiKey: "",
    enableVoiceRecording: true,
    enableCameraMonitoring: true,
    activeAssessment: true
  });
  const navigate = useNavigate();

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    console.log("Form Data:", formData);
    alert("AI Assessment created successfully!");
  };

  const handleCancel = () => {
    if (onBack) {
      onBack();
    } else {
      console.log("Cancel clicked");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-6">
      <div className=" mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <Icon icon="lucide:sparkles" className="text-green-600 text-xl" />
            </div>
            <h1 className="text-2xl font-semibold text-slate-800">
              Create AI Assessment (Level 2 Interview)
            </h1>
          </div>
          <Button 
            variant="bordered" 
            startContent={<Icon icon="lucide:arrow-left" />}
            onPress={()=>navigate("/my-admin/assessments")}
          >
            Back
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form - Left Side */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-6">AI Assessment Details</h2>
                
                <div className="space-y-6">
                  {/* Assessment Title */}
                  <div>
                    <Input
                      label="Assessment Title"
                      placeholder="Enter assessment title"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      isRequired
                      variant="bordered"
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <Textarea
                      label="Description"
                      placeholder="Describe the AI assessment"
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      variant="bordered"
                      minRows={4}
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                  </div>

                  {/* Interview Role and Experience Level */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Interview Role"
                      placeholder="Software Engineer"
                      value={formData.interviewRole}
                      onChange={(e) => handleInputChange("interviewRole", e.target.value)}
                      isRequired
                      variant="bordered"
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                    <Input
                      label="Experience Level"
                      placeholder="2-5 years"
                      value={formData.experienceLevel}
                      onChange={(e) => handleInputChange("experienceLevel", e.target.value)}
                      isRequired
                      variant="bordered"
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                  </div>

                  {/* Duration and Number of Questions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Duration (minutes)"
                      placeholder="Duration in minutes"
                      type="number"
                      value={formData.duration}
                      onChange={(e) => handleInputChange("duration", e.target.value)}
                      isRequired
                      variant="bordered"
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                    <Input
                      label="Number of Questions"
                      placeholder="5"
                      type="number"
                      value={formData.numberOfQuestions}
                      onChange={(e) => handleInputChange("numberOfQuestions", e.target.value)}
                      isRequired
                      variant="bordered"
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                  </div>

                  {/* Start and End Date & Time */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Start Date & Time"
                      type="datetime-local"
                      value={formData.startDateTime}
                      onChange={(e) => handleInputChange("startDateTime", e.target.value)}
                      isRequired
                      variant="bordered"
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                    <Input
                      label="End Date & Time"
                      type="datetime-local"
                      value={formData.endDateTime}
                      onChange={(e) => handleInputChange("endDateTime", e.target.value)}
                      isRequired
                      variant="bordered"
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                  </div>

                  {/* Instructions for Candidates */}
                  <div>
                    <Textarea
                      label="Instructions for Candidates"
                      placeholder="Instructions for candidates"
                      value={formData.instructions}
                      onChange={(e) => handleInputChange("instructions", e.target.value)}
                      variant="bordered"
                      minRows={4}
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                  </div>

                  {/* Gemini API Key */}
                  <div>
                    <Input
                      label="Gemini API Key (Optional)"
                      placeholder="Enter Gemini API key (optional - uses default if empty)"
                      value={formData.geminiApiKey}
                      onChange={(e) => handleInputChange("geminiApiKey", e.target.value)}
                      variant="bordered"
                      description="Leave empty to use system default API key"
                      classNames={{
                        label: "text-slate-700 font-medium",
                        input: "text-slate-900"
                      }}
                    />
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-3 pt-2">
                    <Checkbox
                      isSelected={formData.enableVoiceRecording}
                      onValueChange={(value) => handleInputChange("enableVoiceRecording", value)}
                      classNames={{
                        label: "text-slate-700"
                      }}
                    >
                      Enable Voice Recording (TTS/STT)
                    </Checkbox>
                    <Checkbox
                      isSelected={formData.enableCameraMonitoring}
                      onValueChange={(value) => handleInputChange("enableCameraMonitoring", value)}
                      classNames={{
                        label: "text-slate-700"
                      }}
                    >
                      Enable Camera Monitoring
                    </Checkbox>
                    <Checkbox
                      isSelected={formData.activeAssessment}
                      onValueChange={(value) => handleInputChange("activeAssessment", value)}
                      classNames={{
                        label: "text-slate-700"
                      }}
                    >
                      Active Assessment
                    </Checkbox>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-200">
                  <Button 
                    variant="bordered"
                    startContent={<Icon icon="lucide:x" />}
                    onPress={()=>navigate("/my-admin/assessments")}
                  >
                    Cancel
                  </Button>
                  <Button 
                    color="success"
                    startContent={<Icon icon="lucide:sparkles" />}
                    onPress={handleSubmit}
                    className="bg-green-600 text-white"
                  >
                    Create AI Assessment
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Features & Tips - Right Side */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-6">
              {/* AI Assessment Features */}
              <Card className="shadow-sm bg-blue-50">
                <CardBody className="p-6">
                  <div className="flex items-center gap-2 text-blue-700 mb-4">
                    <Icon icon="lucide:sparkles" className="text-xl" />
                    <h3 className="text-lg font-medium">AI Assessment Features</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Icon icon="lucide:brain" className="text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-slate-800">AI-Generated Questions:</span>
                        <span className="text-slate-600"> Personalized questions based on candidate's resume/tech stack</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Icon icon="lucide:mic" className="text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-slate-800">Voice Recording:</span>
                        <span className="text-slate-600"> Candidates can record voice answers with automatic transcription</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Icon icon="lucide:video" className="text-purple-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-slate-800">Camera Monitoring:</span>
                        <span className="text-slate-600"> Real-time video monitoring during interview</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Icon icon="lucide:clipboard-check" className="text-orange-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-slate-800">AI Feedback:</span>
                        <span className="text-slate-600"> Automated feedback and scoring on technical competency, communication, and problem-solving</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-slate-700">
                      <Icon icon="lucide:volume-2" className="text-indigo-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-slate-800">Text-to-Speech:</span>
                        <span className="text-slate-600"> Questions can be read aloud to candidates</span>
                      </div>
                    </li>
                  </ul>
                </CardBody>
              </Card>

              {/* Tips */}
              <Card className="shadow-sm bg-amber-50">
                <CardBody className="p-6">
                  <div className="flex items-center gap-2 text-amber-700 mb-4">
                    <Icon icon="lucide:lightbulb" className="text-xl" />
                    <h3 className="text-lg font-medium">Tips</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Set appropriate duration (typically <span className="font-medium text-blue-600">30-60 minutes</span> for AI interviews)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Choose role type carefully as it affects question generation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span><span className="font-medium text-blue-600">5-8 questions</span> work best for most interviews</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600">•</span>
                      <span>Enable voice recording for more natural interactions</span>
                    </li>
                  </ul>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};