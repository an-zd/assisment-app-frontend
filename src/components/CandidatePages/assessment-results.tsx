import React, { useState } from "react";
import { Card, CardBody, Button, Chip, Divider, Textarea } from "@heroui/react";
import { Icon } from "@iconify/react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import { useNavigate } from "react-router-dom";
interface Question {
  id: number;
  question: string;
  difficulty: "MCQ-Single-Correct" | "MCQ-Multiple-Correct";
  topics: string[];
  yourAnswer: string;
  correctAnswer: string;
  status: "correct" | "incorrect" | "not-attempted";
}

const AssessmentResults: React.FC = () => {
  const [rating, setRating] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>("");
  const navigate = useNavigate();
  const assessmentData = {
    title: "Testing_01",
    overallScore: 0.0,
    marksObtained: 0,
    totalMarks: 5,
    duration: "30 mins",
    started: "Oct 17, 2025 11:35",
    submitted: "Oct 17, 2025 11:36",
    timeTaken: "00:01:11",
    status: "Completed"
  };

  const questions: Question[] = [
    {
      id: 1,
      question: "Which command stages changes for commit ?",
      difficulty: "MCQ-Single-Correct",
      topics: ["Explore", "Incorrect"],
      yourAnswer: "Not attempted",
      correctAnswer: "C",
      status: "not-attempted"
    },
    {
      id: 2,
      question: "What does git reset --hard do?",
      difficulty: "MCQ-Single-Correct",
      topics: ["Explore", "Incorrect"],
      yourAnswer: "Not attempted",
      correctAnswer: "B",
      status: "not-attempted"
    },
    {
      id: 3,
      question: "How do you squash the last 3 commits into one?",
      difficulty: "MCQ-Single-Correct",
      topics: ["Explore", "Incorrect"],
      yourAnswer: "Not attempted",
      correctAnswer: "B",
      status: "not-attempted"
    },
    {
      id: 4,
      question: "Which clause is used to filter records?",
      difficulty: "MCQ-Single-Correct",
      topics: ["Explore", "Incorrect"],
      yourAnswer: "Not attempted",
      correctAnswer: "A",
      status: "not-attempted"
    },
    {
      id: 5,
      question: "Which of these is a mutable data type?",
      difficulty: "MCQ-Single-Correct",
      topics: ["Explore", "Incorrect"],
      yourAnswer: "Not attempted",
      correctAnswer: "B",
      status: "not-attempted"
    }
  ];

  const chartData = [
    { name: "Correct Answers", value: 0, color: "#10b981" },
    { name: "Incorrect Answers", value: 0, color: "#ef4444" },
    { name: "Not Attempted", value: 5, color: "#6b7280" }
  ];

  const COLORS = ["#10b981", "#ef4444", "#6b7280"];

  const handleRatingClick = (value: number) => {
    setRating(value);
  };

  const handleSubmitFeedback = () => {
    console.log("Feedback submitted:", { rating, feedback });
    // Handle feedback submission
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className=" mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Assessment Results: {assessmentData.title}
          </h1>
          <Button
            variant="bordered"
            startContent={<Icon icon="lucide:arrow-left" width={18} />}
            className="font-medium"
            onPress={()=>navigate(-1)}
          >
            Back
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Performance Summary & Questions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance Summary Card */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-semibold mb-4">Performance Summary</h2>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600">
                      {assessmentData.overallScore}%
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Overall Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900">
                      {assessmentData.marksObtained}/{assessmentData.totalMarks}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Marks Obtained</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-cyan-500">
                      {assessmentData.duration}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Duration</div>
                  </div>
                </div>

                <Divider className="my-4" />

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Started:</span>
                    <span className="ml-2 text-gray-600">{assessmentData.started}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Time Taken:</span>
                    <span className="ml-2 text-gray-600">{assessmentData.timeTaken}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Submitted:</span>
                    <span className="ml-2 text-gray-600">{assessmentData.submitted}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Status:</span>
                    <Chip color="success" size="sm" className="ml-2">
                      {assessmentData.status}
                    </Chip>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Question-wise Performance */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-semibold mb-4">Question-wise Performance</h2>
                
                <div className="space-y-4">
                  {questions.map((q) => (
                    <div key={q.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-gray-900">Question {q.id}</span>
                            <Chip color="danger" size="sm" variant="flat">
                              0/1
                            </Chip>
                          </div>
                          <p className="text-sm text-gray-700 mb-3">{q.question}</p>
                          
                          <div className="flex flex-wrap gap-2 mb-3">
                            <Chip size="sm" variant="flat" className="bg-gray-700 text-white">
                              {q.difficulty}
                            </Chip>
                            <Chip size="sm" color="primary" variant="flat">
                              Explore
                            </Chip>
                            <Chip size="sm" color="danger" variant="flat">
                              Incorrect
                            </Chip>
                          </div>

                          <div className="space-y-1 text-sm">
                            <div>
                              <span className="font-medium text-gray-700">Your Answer:</span>
                              <span className="ml-2 text-red-600">{q.yourAnswer}</span>
                            </div>
                            <div>
                              <span className="font-medium text-gray-700">Correct Answer:</span>
                              <span className="ml-2 text-gray-900">{q.correctAnswer}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Right Column - Score Analysis & Feedback */}
          <div className="space-y-6">
            {/* Score Analysis Card */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-semibold mb-4">Score Analysis</h2>
                
                <div className="flex justify-center mb-4">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span className="text-gray-700">Correct Answers</span>
                    </div>
                    <span className="font-semibold">0/5</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <span className="text-gray-700">Incorrect Answers</span>
                    </div>
                    <span className="font-semibold">0/5</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                      <span className="text-gray-700">Not Attempted</span>
                    </div>
                    <span className="font-semibold">5/5</span>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Provide Feedback Card */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-semibold mb-4">Provide Feedback</h2>
                
                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-3">Rating</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRatingClick(star)}
                        className="focus:outline-none"
                      >
                        <Icon
                          icon="lucide:star"
                          width={24}
                          className={`${
                            star <= rating
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-gray-300"
                          } transition-colors cursor-pointer`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-700 mb-2">Comments</p>
                  <Textarea
                    placeholder="Share your experience with this assessment..."
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    minRows={4}
                    className="w-full"
                  />
                </div>

                <Button
                  color="primary"
                  className="w-full font-medium bg-primary-600 text-white hover:bg-primary-700"
                  startContent={<Icon icon="lucide:send" width={18} />}
                  onClick={handleSubmitFeedback}
                >
                  Submit Feedback
                </Button>
              </CardBody>
            </Card>

             <Card className="shadow-sm border border-gray-200">
  <CardBody className="p-6">
    <h2 className="text-lg font-semibold mb-4">Actions</h2>
    <div className="flex flex-col gap-3">
      {/* Back to Dashboard */}
      <Button
        color="primary"
        variant="bordered"
        className="w-full font-medium border-primary-600 text-primary-600 transition-all duration-300 hover:bg-primary-600 hover:text-white"
        startContent={<Icon icon="lucide:arrow-left" width={18} />}
        onPress={() => navigate("/candidate/dashboard")}
      >
        Back to Dashboard
      </Button>

      {/* Print Result */}
      <Button
        color="success"
        variant="bordered"
        className="w-full font-medium border-green-600 text-green-600 transition-all duration-300 hover:bg-green-600 hover:text-white"
        startContent={<Icon icon="lucide:printer" width={18} />}
        onPress={() => console.log("Print Result clicked")}
      >
        Print Result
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

export default AssessmentResults;