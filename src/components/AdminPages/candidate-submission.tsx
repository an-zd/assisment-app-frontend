import React from "react";
import { 
  Card, 
  CardBody, 
  Button,
  Chip,
  Accordion,
  AccordionItem
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
export const CandidateSubmission = () => {
  const submissionData = {
    candidateName: "jay pratap",
    assessmentName: "Python-01",
    overallScore: "50.0%",
    correctAnswered: "10/12",
    questionsAttempted: "10/12",
    timeTaken: "00:14:47"
  };

  const [expandedQuestion, setExpandedQuestion] = React.useState("1");
  const navigate = useNavigate();
  const questions = [
    {
      id: "Q1",
      text: "What will be the output of the following code?",
      code: "def add_items(list1=[1], list1_args[0]): return list1.pop(last_items[0], principal_items[0], principal_items[1])",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "B",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q2",
      text: "What is the output of the following code?",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q3",
      text: "Which of the following is not a valid set operation",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q4",
      text: "Which of the following is used to create an anonymous...",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q5",
      text: "Which method is used to get all keys from a...",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q6",
      text: "What is the output of...",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q7",
      text: "What is the result of this code?",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q8",
      text: "Which of the following can be used to create a...",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q9",
      text: "Which of the following are valid ways to define a...",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q10",
      text: "Which of the following statements about Python tuples are true?",
      type: "MCQ (Single Correct)",
      difficulty: "Easy",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Correct",
      marks: "1/1"
    },
    {
      id: "Q11",
      text: "Count Frequency of Words in a String",
      type: "Coding",
      difficulty: "Medium",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Incorrect",
      marks: "0/4"
    },
    {
      id: "Q12",
      text: "Take input an array, move all zeroes to the end...",
      type: "Coding",
      difficulty: "Hard",
      candidateAnswer: "",
      correctAnswer: "",
      status: "Incorrect",
      marks: "0/3"
    }
  ];

  const getStatusColor = (status) => {
    return status === "Correct" ? "success" : "danger";
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty.toLowerCase()) {
      case 'easy': return 'success';
      case 'medium': return 'warning';
      case 'hard': return 'danger';
      default: return 'default';
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            {submissionData.candidateName}'s Submissions
            <span className="text-slate-500 font-normal ml-2">- {submissionData.assessmentName}</span>
          </h1>
        </div>
        <Button 
          variant="bordered" 
          startContent={<Icon icon="lucide:arrow-left" />}
          onPress={()=>navigate(-1)}
        >
          Back to Results
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-sm">
          <CardBody className="p-6 text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{submissionData.overallScore}</div>
            <div className="text-sm text-slate-600">Overall Score</div>
          </CardBody>
        </Card>
        
        <Card className="shadow-sm">
          <CardBody className="p-6 text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">{submissionData.correctAnswered}</div>
            <div className="text-sm text-slate-600">Correct Answered</div>
          </CardBody>
        </Card>
        
        <Card className="shadow-sm">
          <CardBody className="p-6 text-center">
            <div className="text-4xl font-bold text-cyan-600 mb-2">{submissionData.questionsAttempted}</div>
            <div className="text-sm text-slate-600">Questions Attempted</div>
          </CardBody>
        </Card>
        
        <Card className="shadow-sm">
          <CardBody className="p-6 text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">{submissionData.timeTaken}</div>
            <div className="text-sm text-slate-600">Time Taken</div>
          </CardBody>
        </Card>
      </div>

      {/* Question-wise Submissions */}
      <Card className="shadow-sm">
        <CardBody className="p-6">
          <h2 className="text-lg font-semibold mb-4">Question-wise Submissions</h2>
          
          <Accordion 
            selectedKeys={[expandedQuestion]} 
            onSelectionChange={(keys) => setExpandedQuestion(Array.from(keys)[0])}
          >
            {questions.map((question, index) => (
              <AccordionItem
                key={String(index + 1)}
                aria-label={`Question ${question.id}`}
                title={
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-3">
                      <span className="font-medium">{question.id}:</span>
                      <span className="text-slate-700">{question.text}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Chip color={getStatusColor(question.status)} size="sm" variant="flat">
                        {question.status}
                      </Chip>
                      <Chip color="primary" size="sm" variant="flat">
                        {question.marks}
                      </Chip>
                    </div>
                  </div>
                }
              >
                <div className="p-4 bg-slate-50 rounded-lg space-y-4">
                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium mb-2">Question:</h4>
                    <p className="text-slate-700 mb-3">{question.text}</p>
                    {question.code && (
                      <pre className="bg-slate-100 p-3 rounded text-sm overflow-x-auto">
                        <code>{question.code}</code>
                      </pre>
                    )}
                  </div>

                  {question.candidateAnswer && (
                    <div className="bg-white p-4 rounded border">
                      <h4 className="font-medium mb-2">Candidate's Answer:</h4>
                      <p className="text-slate-700">{question.candidateAnswer}</p>
                    </div>
                  )}

                  {question.correctAnswer && (
                    <div className="bg-white p-4 rounded border">
                      <h4 className="font-medium mb-2">Correct Answer:</h4>
                      <p className="text-slate-700">{question.correctAnswer}</p>
                    </div>
                  )}

                  <div className="flex items-center gap-4 pt-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-600">Question Type:</span>
                      <Chip color="primary" size="sm" variant="flat">{question.type}</Chip>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-600">Difficulty:</span>
                      <Chip color={getDifficultyColor(question.difficulty)} size="sm">
                        {question.difficulty}
                      </Chip>
                    </div>
                  </div>
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </CardBody>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        <Button 
          variant="bordered"
          startContent={<Icon icon="lucide:arrow-left" />}
          onPress={()=>navigate(-1)}
        >
          Back to Results
        </Button>
        <Button 
          color="primary"
          startContent={<Icon icon="lucide:printer" />}
        >
          Print Submission
        </Button>
      </div>
    </div>
  );
};