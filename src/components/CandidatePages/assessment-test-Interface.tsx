import React from "react";
import { 
  Card, 
  CardBody, 
  Button,
  Radio,
  RadioGroup,
  Chip
} from "@heroui/react";
import { Icon } from "@iconify/react";

export const AssessmentTestInterface = () => {
  const [selectedAnswer, setSelectedAnswer] = React.useState("");
  const [currentQuestion, setCurrentQuestion] = React.useState(1);
  const [timeRemaining, setTimeRemaining] = React.useState("00:29:18");
  const [isProctoringActive, setIsProctoringActive] = React.useState(true);
  const [cameraStream, setCameraStream] = React.useState(null);
  const videoRef = React.useRef(null);

  const assessmentData = {
    title: "Testing_01",
    totalQuestions: 5,
    questions: [
      {
        id: 1,
        number: 1,
        type: "MCQ (Single Correct)",
        marks: 1,
        text: "Which command stages changes for commit ?",
        options: [
          { id: "A", text: "git commit" },
          { id: "B", text: "git stage" },
          { id: "C", text: "git add" },
          { id: "D", text: "git push" }
        ]
      }
    ]
  };

  // Initialize camera on component mount
  React.useEffect(() => {
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: false 
        });
        setCameraStream(stream);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Camera error:", error);
        setIsProctoringActive(false);
      }
    };

    initCamera();

    // Cleanup function
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Timer countdown
  React.useEffect(() => {
    const timer = setInterval(() => {
      // Timer logic here
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < assessmentData.totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleSubmit = () => {
    const confirmed = window.confirm("Are you sure you want to submit the assessment?");
    if (confirmed) {
      console.log("Assessment submitted");
      alert("Assessment submitted successfully!");
    }
  };

  const handleQuestionNavigation = (questionNum) => {
    setCurrentQuestion(questionNum);
  };

  const currentQuestionData = assessmentData.questions[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Icon icon="lucide:clipboard-list" width={24} />
            <span className="text-lg font-semibold">ASSESSMENT PLATFORM</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
              <Icon icon="lucide:user" width={18} />
              <span>anil</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content - Left Side */}
          <div className="lg:col-span-3 space-y-6">
            {/* Title and Timer */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-2xl font-semibold text-slate-800">
                    {assessmentData.title}
                  </h1>
                  <Chip 
                    color="danger" 
                    variant="flat"
                    size="lg"
                    startContent={<Icon icon="lucide:clock" />}
                  >
                    {timeRemaining}
                  </Chip>
                </div>
              </CardBody>
            </Card>

            {/* Question Navigation */}
            <Card className="shadow-sm">
              <CardBody className="p-4">
                <div className="flex items-center gap-2">
                  {Array.from({ length: assessmentData.totalQuestions }, (_, i) => i + 1).map((num) => (
                    <Button
                      key={num}
                      size="sm"
                      color={num === currentQuestion ? "primary" : "default"}
                      variant={num === currentQuestion ? "solid" : "bordered"}
                      onPress={() => handleQuestionNavigation(num)}
                      className="min-w-[40px]"
                    >
                      {num}
                    </Button>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Question Card */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-slate-800">
                      Question {currentQuestionData.number} of {assessmentData.totalQuestions}
                    </h2>
                    <div className="flex items-center gap-2">
                      <Chip color="default" size="sm" variant="flat">
                        {currentQuestionData.type}
                      </Chip>
                      <Chip color="primary" size="sm">
                        {currentQuestionData.marks} marks
                      </Chip>
                    </div>
                  </div>

                  <p className="text-slate-700 text-base mb-6">
                    {currentQuestionData.text}
                  </p>

                  <RadioGroup
                    value={selectedAnswer}
                    onValueChange={setSelectedAnswer}
                  >
                    {currentQuestionData.options.map((option) => (
                      <Radio 
                        key={option.id} 
                        value={option.id}
                        className="mb-3"
                      >
                        <span className="font-medium mr-2">{option.id}.</span>
                        {option.text}
                      </Radio>
                    ))}
                  </RadioGroup>
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-6 border-t">
                  <Button
                    variant="bordered"
                    startContent={<Icon icon="lucide:arrow-left" />}
                    onPress={handlePrevious}
                    isDisabled={currentQuestion === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    color="primary"
                    endContent={<Icon icon="lucide:arrow-right" />}
                    onPress={handleNext}
                    isDisabled={currentQuestion === assessmentData.totalQuestions}
                  >
                    Next
                  </Button>
                  <Button
                    color="success"
                    startContent={<Icon icon="lucide:check-circle" />}
                    onPress={handleSubmit}
                  >
                    Submit
                  </Button>
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Right Sidebar - Camera Feed */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <Card className="shadow-sm">
                <CardBody className="p-4">
                  <div className="aspect-[3/4] bg-slate-900 rounded-lg overflow-hidden relative">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    {!isProctoringActive && (
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
                        <div className="text-center text-white">
                          <Icon icon="lucide:video-off" width={40} className="mx-auto mb-2" />
                          <p className="text-sm">Camera unavailable</p>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isProctoringActive ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
                    <span className={`text-sm font-medium ${isProctoringActive ? 'text-green-600' : 'text-red-600'}`}>
                      {isProctoringActive ? 'Proctoring Active' : 'Proctoring Inactive'}
                    </span>
                  </div>

                  <div className="mt-4 p-3 bg-amber-50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Icon icon="lucide:alert-triangle" className="text-amber-600 mt-0.5 flex-shrink-0" width={16} />
                      <p className="text-xs text-amber-800">
                        Do not exit fullscreen or switch tabs. This may trigger warnings.
                      </p>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};