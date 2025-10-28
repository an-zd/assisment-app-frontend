import React from "react";
import { 
  Card, 
  CardBody, 
  Button,
  Input,
  Select,
  SelectItem,
  Chip,
  Badge
} from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useParams } from "react-router-dom"; 
export const AssessmentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState("");
  const [selectedType, setSelectedType] = React.useState("");
  const [selectedDifficulty, setSelectedDifficulty] = React.useState("");
  const [count, setCount] = React.useState("");
  const navigate = useNavigate();
  const questions = [
    { id: 1, text: "Which command stages changes for commit ?", type: "MCQ (Single Correct)", tags: ["easy", "1 marks"] },
    { id: 2, text: "What does git reset --hard do?", type: "MCQ (Single Correct)", tags: ["medium", "1 marks"] },
    { id: 3, text: "How do you squash the last 3 commits into one?", type: "MCQ (Single Correct)", tags: ["hard", "1 marks"] },
    { id: 4, text: "Which clause is used to filter records?", type: "MCQ (Single Correct)", tags: ["easy", "1 marks"] },
    { id: 5, text: "Which SQL statement is used to combine rows from two or more tables based on a related column?", type: "MCQ (Single Correct)", tags: ["medium", "1 marks"] },
    { id: 6, text: "Which SQL command is used to remove a table completely?", type: "MCQ (Single Correct)", tags: ["easy", "1 marks"] },
    { id: 7, text: "Which of these is a mutable data type?", type: "MCQ (Single Correct)", tags: ["easy", "1 marks"] },
    { id: 8, text: "What will be the output of 3 * *ab*?", type: "MCQ (Single Correct)", tags: ["medium", "1 marks"] },
    { id: 9, text: "What will be the output of bool([])?", type: "MCQ (Single Correct)", tags: ["easy", "1 marks"] },
    { id: 10, text: "What is the purpose of docker-compose.yml ?", type: "MCQ (Single Correct)", tags: ["medium", "1 marks"] },
    { id: 11, text: "write a function that returns a dictionary mapping each department to the name of the highest-paid employee in that department. use the function format which mention in description.", type: "MCQ (Single Correct)", tags: ["hard", "3 marks"] }
  ];

  const addedQuestions = [
    { id: 1, text: "Which command stages changes for commit ?", tags: ["Programming", "easy"] },
    { id: 2, text: "What does git reset --hard do?", tags: ["Programming", "medium"] },
    { id: 3, text: "How do you squash the last 3 commits into one?", tags: ["Programming", "hard"] },
    { id: 4, text: "Which clause is used to filter records?", tags: ["Programming", "easy"] },
    { id: 5, text: "Which SQL statement is used to combine rows from two or more tables based on a related column?", tags: ["Programming", "medium"] }
  ];
  const assessmentData = {
    "1": { title: "Online_test_01", duration: "60 minutes", questions: 13, startDate: "Oct 06, 2025 17:27", endDate: "Oct 13, 2025 17:27", status: "Inactive" },
    "2": { title: "Test 02", duration: "20 minutes", questions: 10, startDate: "Oct 10, 2025 13:15", endDate: "Oct 17, 2025 13:15", status: "Active" },
    "3": { title: "SQL MCQ", duration: "45 minutes", questions: 10, startDate: "Oct 11, 2025 11:51", endDate: "Oct 13, 2025 22:00", status: "Active" },
    "4": { title: "AI", duration: "10 minutes", questions: "2 (AI Generated)", startDate: "Oct 09, 2025 12:15", endDate: "Oct 12, 2025 12:15", status: "Active" },
  };

    const currentAssessment = assessmentData[id || "1"] || { title: "Unknown Assessment", duration: "-", questions: "-", startDate: "-", endDate: "-", status: "Inactive" };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 p-6">
      <div className="mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-slate-800">{currentAssessment.title} </h1>
          <div className="flex gap-2">
            <Button 
              variant="bordered"
              startContent={<Icon icon="lucide:arrow-left" />}
              onPress={() => navigate(`/my-admin/assessments`)}
            >
              Go Back
            </Button>
            <Button 
              color="primary"
              startContent={<Icon icon="lucide:users" />}
              onPress={() => navigate(`/my-admin/assessment/${id}/assign`)}
            >
              Assign
            </Button>
            <Button 
              color="success"
              startContent={<Icon icon="lucide:bar-chart" />}
              className="bg-green-600 text-white"
              onPress={() => navigate(`/my-admin/results/assessment/${id}`)}
            >
              Results
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Assessment Details & Questions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Assessment Details Card */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Assessment Details</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-slate-700">Description:</p>
                      <p className="text-sm text-slate-600">Attempt all Question.</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">Duration:</p>
                      <p className="text-sm text-slate-600">{currentAssessment.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">Total Questions:</p>
                      <p className="text-sm text-slate-600">{currentAssessment.questions}</p> 
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-slate-700">Start Date:</p>
                      <p className="text-sm text-slate-600">{currentAssessment.startDate}</p> 
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">End Date:</p>
                      <p className="text-sm text-slate-600">{currentAssessment.endDate}</p> 
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">Status:</p>
                      <Chip size="sm" className="bg-slate-400 text-white">{currentAssessment.status}</Chip> 
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Questions List Card */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Questions (13)</h2>
                
                <div className="space-y-3">
                  {questions.map((question, index) => (
                    <div key={question.id} className="flex items-start justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-800 mb-2">
                          Q{index + 1}: {question.text}
                        </p>
                        <div className="flex items-center gap-2">
                          <Chip size="sm" className="bg-slate-600 text-white text-xs">
                            {question.type}
                          </Chip>
                          {question.tags.map((tag, idx) => (
                            <Chip 
                              key={idx} 
                              size="sm" 
                              className={
                                tag === "easy" ? "bg-cyan-400 text-white text-xs" :
                                tag === "medium" ? "bg-cyan-400 text-white text-xs" :
                                tag === "hard" ? "bg-cyan-400 text-white text-xs" :
                                "bg-blue-500 text-white text-xs"
                              }
                            >
                              {tag}
                            </Chip>
                          ))}
                        </div>
                      </div>
                      <Button
                        isIconOnly
                        size="sm"
                        color="danger"
                        variant="flat"
                        className="ml-4"
                      >
                        <Icon icon="lucide:trash-2" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>

          {/* Right Side - Add Questions & Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Add Questions Card */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Add Questions</h2>
                
                {/* Search */}
                <div className="mb-4">
                  <Input
                    placeholder="Search questions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    endContent={
                      <Button 
                        isIconOnly 
                        size="sm" 
                        color="primary"
                        className="min-w-unit-8 w-8 h-8"
                      >
                        <Icon icon="lucide:search" />
                      </Button>
                    }
                    classNames={{
                      input: "text-sm"
                    }}
                  />
                </div>

                {/* Added Questions List */}
                <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                  {addedQuestions.map((question) => (
                    <div key={question.id} className="flex items-start justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-800 mb-1 truncate">{question.text}</p>
                        <div className="flex gap-1 flex-wrap">
                          {question.tags.map((tag, idx) => (
                            <Chip key={idx} size="sm" className="bg-slate-600 text-white text-xs">
                              {tag}
                            </Chip>
                          ))}
                        </div>
                      </div>
                      <Button
                        isIconOnly
                        size="sm"
                        color="success"
                        variant="flat"
                        className="ml-2 flex-shrink-0"
                      >
                        <Icon icon="lucide:plus" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Auto-fill from Question Bank */}
            <Card className="shadow-sm bg-blue-50">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-3">Auto-fill from Question Bank</h2>
                <p className="text-xs text-slate-600 mb-4">
                  Create rules to add multiple questions at once. Each rule = Category + Type + Difficulty + Count.
                </p>
                
                <div className="space-y-3">
                  <Select
                    aria-label="Select Category"
                    placeholder="-- Select Category --"
                    selectedKeys={selectedCategory ? [selectedCategory] : []}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    size="sm"
                    variant="bordered"
                  >
                    <SelectItem key="programming" value="programming">
                      Programming
                    </SelectItem>
                    <SelectItem key="database" value="database">
                      Database
                    </SelectItem>
                    <SelectItem key="general" value="general">
                      General
                    </SelectItem>
                  </Select>

                  <Select
                    placeholder="Any Type"
                    aria-label="Select Type"
                    selectedKeys={selectedType ? [selectedType] : []}
                    onChange={(e) => setSelectedType(e.target.value)}
                    size="sm"
                    variant="bordered"
                  >
                    <SelectItem key="mcq_single" value="mcq_single">
                      MCQ (Single Correct)
                    </SelectItem>
                    <SelectItem key="mcq_multiple" value="mcq_multiple">
                      MCQ (Multiple Correct)
                    </SelectItem>
                    <SelectItem key="coding" value="coding">
                      Coding
                    </SelectItem>
                  </Select>

                  <div className="flex gap-2">
                    <Select
                      placeholder="Any Difficulty"
                      aria-label="Select Difficulty"
                      selectedKeys={selectedDifficulty ? [selectedDifficulty] : []}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                      size="sm"
                      variant="bordered"
                      className="flex-1"
                    >
                      <SelectItem key="easy" value="easy">
                        Easy
                      </SelectItem>
                      <SelectItem key="medium" value="medium">
                        Medium
                      </SelectItem>
                      <SelectItem key="hard" value="hard">
                        Hard
                      </SelectItem>
                    </Select>
                    <Input
                      placeholder="Count"
                      value={count}
                      onChange={(e) => setCount(e.target.value)}
                      size="sm"
                      variant="bordered"
                      className="w-24"
                    />
                    <Button
                      isIconOnly
                      size="sm"
                      color="danger"
                      variant="flat"
                    >
                      <Icon icon="lucide:x" />
                    </Button>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="bordered"
                      startContent={<Icon icon="lucide:plus" />}
                      fullWidth
                    >
                      Add Rule
                    </Button>
                    <Button
                      size="sm"
                      color="success"
                      className="bg-green-600 text-white"
                      fullWidth
                    >
                      Auto-Fill Questions
                    </Button>
                  </div>

                  <p className="text-xs text-slate-600 mt-2">
                    Note: already-added questions will be skipped. If insufficient questions exist, available ones will be added and you'll be shown warnings.
                  </p>
                </div>
              </CardBody>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Quick Actions</h2>
                
                <div className="space-y-2">
                  <Button
                    color="primary"
                    fullWidth
                    startContent={<Icon icon="lucide:users" />}
                    onPress={() => navigate(`/my-admin/assessment/${id}/assign`)}
                  >
                    Assign
                  </Button>
                  <Button
                    color="success"
                    variant="bordered"
                    fullWidth
                    startContent={<Icon icon="lucide:bar-chart" />}
                    onPress={() => navigate(`/my-admin/results/assessment/${id}`)}
                  >
                    Results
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