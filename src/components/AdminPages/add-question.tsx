import React from "react";
import {
  Card,
  CardBody,
  Button,
  Input,
  Textarea,
  Select,
  SelectItem,
  Checkbox
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useLocation, useNavigate } from "react-router-dom";
import { nav } from "framer-motion/client";
export const AddQuestion = () => {
  const [formData, setFormData] = React.useState({
    title: "",
    questionType: "",
    category: "",
    difficulty: "",
    marks: "1",
    description: "",
    correctAnswer: "",
    tags: ""
  });
  const location = useLocation();
  const navigate = useNavigate();
  const questionTypefromNavigation = location.state?.questionType || "";
  const questionToEdit = location.state?.question;
  if (questionTypefromNavigation) {
    formData.questionType = questionTypefromNavigation;
  }
  const [options, setOptions] = React.useState([
    { id: 1, value: "" },
    { id: 2, value: "" },
    { id: 3, value: "" },
    { id: 4, value: "" }
  ]);

  const [testCases, setTestCases] = React.useState([
    { id: 1, input: "", expectedOutput: "", points: "1", hidden: false }
  ]);

  const [sampleInput, setSampleInput] = React.useState("");
  const [sampleOutput, setSampleOutput] = React.useState("");

  React.useEffect(() => {
    if (questionToEdit) {
      setFormData({
        title: questionToEdit.text || "",
        questionType: questionToEdit.type || "",
        category: questionToEdit.category || "",
        difficulty: questionToEdit.difficulty || "",
        marks: questionToEdit.marks.toString() || "1",
        description: "",
        correctAnswer: "",
        tags: ""
      });

      // If it's a coding question, pre-fill sample input/output if available (not in interface, so optional)
      if (questionToEdit.type === "Coding") {
        setSampleInput(questionToEdit.sampleInput || "");  // Assuming this might be passed
        setSampleOutput(questionToEdit.sampleOutput || "");  // Assuming this might be passed
        setTestCases(questionToEdit.testCases || testCases);  // Pre-fill test cases if passed
      }

      // Pre-fill options if it's an MCQ and options are passed (not in interface, so optional)
      if (questionToEdit.type.includes("MCQ") && questionToEdit.options) {
        setOptions(questionToEdit.options);  // Assuming options might be passed as an array
      }
    }
  }, [questionToEdit]);

  const handleInputChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleOptionChange = (id, value) => {
    setOptions(options.map(opt => opt.id === id ? { ...opt, value } : opt));
  };

  const addOption = () => {
    const newId = Math.max(...options.map(o => o.id)) + 1;
    setOptions([...options, { id: newId, value: "" }]);
  };

  const removeOption = (id) => {
    if (options.length > 2) {
      setOptions(options.filter(opt => opt.id !== id));
    }
  };

  const addTestCase = () => {
    const newId = Math.max(...testCases.map(tc => tc.id)) + 1;
    setTestCases([...testCases, { id: newId, input: "", expectedOutput: "", points: "1", hidden: false }]);
  };

  const removeTestCase = (id) => {
    if (testCases.length > 1) {
      setTestCases(testCases.filter(tc => tc.id !== id));
    }
  };

  const updateTestCase = (id, field, value) => {
    setTestCases(testCases.map(tc =>
      tc.id === id ? { ...tc, [field]: value } : tc
    ));
  };

  const handleSubmit = () => {
    console.log("Submitting question data:", formData, options, testCases);
    if (questionToEdit) {
      alert("Question updated successfully!");
    } else {
      alert("Question added successfully!");
    }
    navigate("/my-admin/questions");
  };

  const renderQuestionTypeFields = () => {
    switch (formData.questionType) {
      case "MCQ Single":
      case "MCQ Multiple":
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {options.map((option, index) => (
                <div key={option.id}>
                  <label className="block text-sm font-medium mb-2">
                    Option {index + 1}
                  </label>
                  <div className="flex items-center gap-2">
                    <Input
                      value={option.value}
                      onValueChange={(value) => handleOptionChange(option.id, value)}
                      placeholder={`Option ${index + 1}`}
                      className="flex-1"
                    />
                    {options.length > 2 && (
                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                        color="danger"
                        onPress={() => removeOption(option.id)}
                      >
                        <Icon icon="lucide:trash-2" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Button
              size="sm"
              color="primary"
              variant="light"
              startContent={<Icon icon="lucide:plus" />}
              onPress={addOption}
            >
              Add Option
            </Button>

            <div>
              <label className="block text-sm font-medium mb-2">
                Correct Answer <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.correctAnswer}
                onValueChange={(value) => handleInputChange("correctAnswer", value)}
                placeholder={formData.questionType === "MCQ Single"
                  ? "Enter option letter (A, B, C, D)"
                  : "Enter comma separated letters (A,C)"}
                isRequired
              />
              <p className="text-xs text-slate-500 mt-1">
                For MCQ: Enter option letter (A, B, C, D). For multiple correct: comma separated (A,C). Not required for coding questions.
              </p>
            </div>
          </div>
        );

      case "Coding":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Tags
              </label>
              <Input
                value={formData.tags}
                onValueChange={(value) => handleInputChange("tags", value)}
                placeholder="Comma separated tags (optional)"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Sample Input
                </label>
                <Textarea
                  value={sampleInput}
                  onValueChange={setSampleInput}
                  placeholder="Enter sample input"
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Sample Output
                </label>
                <Textarea
                  value={sampleOutput}
                  onValueChange={setSampleOutput}
                  placeholder="Enter sample output"
                  rows={4}
                />
              </div>
            </div>

            <div className="border-t pt-4 mt-4">
              <h3 className="text-md font-medium mb-2">Test Cases (for Coding questions)</h3>
              <p className="text-xs text-slate-500 mb-4">
                Add multiple test cases. Mark as Hidden if you don't want candidates to see expected output.
              </p>

              <div className="space-y-4">
                {testCases.map((testCase, index) => (
                  <Card key={testCase.id} className="shadow-sm">
                    <CardBody className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-medium">Test Case {index + 1}</h4>
                        {testCases.length > 1 && (
                          <Button
                            size="sm"
                            color="danger"
                            variant="light"
                            onPress={() => removeTestCase(testCase.id)}
                          >
                            Remove
                          </Button>
                        )}
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium mb-1">Input</label>
                          <Textarea
                            value={testCase.input}
                            onValueChange={(value) => updateTestCase(testCase.id, "input", value)}
                            placeholder="stdin for this testcase"
                            rows={3}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium mb-1">Expected Output</label>
                          <Textarea
                            value={testCase.expectedOutput}
                            onValueChange={(value) => updateTestCase(testCase.id, "expectedOutput", value)}
                            placeholder="expected stdout"
                            rows={3}
                          />
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="w-32">
                            <label className="block text-sm font-medium mb-1">Points</label>
                            <Input
                              type="number"
                              value={testCase.points}
                              onValueChange={(value) => updateTestCase(testCase.id, "points", value)}
                              min="1"
                            />
                          </div>
                          <div className="flex items-center gap-2 pt-6">
                            <Checkbox
                              isSelected={testCase.hidden}
                              onValueChange={(checked) => updateTestCase(testCase.id, "hidden", checked)}
                            >
                              Hidden
                            </Checkbox>
                          </div>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>

              <Button
                color="primary"
                variant="bordered"
                startContent={<Icon icon="lucide:plus-circle" />}
                onPress={addTestCase}
                className="mt-4"
              >
                Add Test Case
              </Button>
            </div>
          </div>
        );

      case "True/False":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Select the correct answer:
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="truefalse"
                    value="true"
                    onChange={() => handleInputChange("correctAnswer", "True")}
                    checked={formData.correctAnswer === "True"}
                    className="w-4 h-4"
                  />
                  <span>True</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="truefalse"
                    value="false"
                    onChange={() => handleInputChange("correctAnswer", "False")}
                    checked={formData.correctAnswer === "False"}
                    className="w-4 h-4"
                  />
                  <span>False</span>
                </label>
              </div>
            </div>
          </div>
        );

      case "Fill Blanks":
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm mb-2">
                Use [blank] to indicate where blanks should appear in your question text.
              </p>
              <p className="text-xs text-slate-600">
                Example: The capital of France is [blank].
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Answers for Blanks (in order)
              </label>
              <Textarea
                placeholder="Enter answers for each blank, one per line"
                rows={3}
                value={formData.correctAnswer}
                onValueChange={(value) => handleInputChange("correctAnswer", value)}
              />
              <p className="text-xs text-slate-500 mt-1">
                Enter one answer per line, in the same order as blanks appear in the question
              </p>
            </div>
          </div>
        );

      case "Subjective":
        return (
          <div className="space-y-4">
            <div className="bg-amber-50 p-3 rounded-lg">
              <p className="text-sm text-amber-800">
                Subjective questions require manual evaluation. No correct answer needed.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">{questionToEdit ? "Edit Question" : "Add New Question"}</h1>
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
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Question Title <span className="text-red-500">*</span>
                  </label>
                  <Input
                    value={formData.title}
                    onValueChange={(value) => handleInputChange("title", value)}
                    placeholder="Enter question title"
                    isRequired
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Question Type <span className="text-red-500">*</span>
                    </label>
                    <Select
                      placeholder="Select question type"
                      selectedKeys={formData.questionType ? [formData.questionType] : []}
                      onChange={(e) => handleInputChange("questionType", e.target.value)}
                      isRequired
                      aria-label="Question Type"
                    >
                      <SelectItem key="MCQ Single">MCQ (Single Correct)</SelectItem>
                      <SelectItem key="MCQ Multiple">MCQ (Multiple Correct)</SelectItem>
                      <SelectItem key="Coding">Coding</SelectItem>
                      <SelectItem key="Subjective">Subjective</SelectItem>
                      <SelectItem key="True/False">True/False</SelectItem>
                      <SelectItem key="Fill Blanks">Fill Blanks</SelectItem>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <Select
                      placeholder="Select category"
                      aria-label="Category"
                      selectedKeys={formData.category ? [formData.category] : []}
                      onChange={(e) => handleInputChange("category", e.target.value)}
                      isRequired
                    >
                      <SelectItem key="Programming">Programming</SelectItem>
                      <SelectItem key="Python">Python</SelectItem>
                      <SelectItem key="SQL">SQL</SelectItem>
                      <SelectItem key="Data Science">Data Science</SelectItem>
                      <SelectItem key="Web Development">Web Development</SelectItem>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Difficulty <span className="text-red-500">*</span>
                    </label>
                    <Select
                      placeholder="Select difficulty"
                      aria-label="Difficulty"
                      selectedKeys={formData.difficulty ? [formData.difficulty] : []}
                      onChange={(e) => handleInputChange("difficulty", e.target.value)}
                      isRequired
                    >
                      <SelectItem key="Easy">Easy</SelectItem>
                      <SelectItem key="Medium">Medium</SelectItem>
                      <SelectItem key="Hard">Hard</SelectItem>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Marks <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      value={formData.marks}
                      onValueChange={(value) => handleInputChange("marks", value)}
                      placeholder="Enter marks"
                      isRequired
                      min="1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Description
                  </label>
                  <Textarea
                    value={formData.description}
                    onValueChange={(value) => handleInputChange("description", value)}
                    placeholder="Additional question description (optional)"
                    rows={4}
                  />
                </div>

                {formData.questionType && formData.questionType !== "Coding" && (
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Tags
                    </label>
                    <Input
                      value={formData.tags}
                      onValueChange={(value) => handleInputChange("tags", value)}
                      placeholder="Comma separated tags (optional)"
                    />
                  </div>
                )}

                {renderQuestionTypeFields()}

                <Button
                  color="primary"
                  fullWidth
                  size="lg"
                  startContent={<Icon icon="lucide:plus-circle" />}
                  onPress={handleSubmit}
                >
                  {questionToEdit ? "Update Question" : "Add Question"}
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <div className="space-y-6">
            <Card className="shadow-sm bg-blue-50">
              <CardBody className="p-6">
                <div className="flex items-center gap-2 text-blue-700 font-medium mb-3">
                  <Icon icon="lucide:info" />
                  <h2 className="text-lg">Supported Types</h2>
                </div>

                <ul className="space-y-2 text-sm text-slate-700">
                  <li><strong>MCQ Single:</strong> Single correct answer</li>
                  <li><strong>MCQ Multiple:</strong> Multiple correct answers</li>
                  <li><strong>Coding:</strong> Programming questions</li>
                  <li><strong>Subjective:</strong> Descriptive answers</li>
                  <li><strong>True/False:</strong> Boolean questions</li>
                  <li><strong>Fill Blanks:</strong> Fill in the blanks</li>
                </ul>
              </CardBody>
            </Card>

            <Card className="shadow-sm bg-amber-50">
              <CardBody className="p-6">
                <div className="flex items-center gap-2 text-amber-700 font-medium mb-3">
                  <Icon icon="lucide:alert-triangle" />
                  <h2 className="text-lg">Format Guidelines</h2>
                </div>

                <ul className="space-y-2 text-sm text-slate-700">
                  <li><strong>MCQ:</strong> Options required, correct answer as A/B/C/D</li>
                  <li><strong>Coding:</strong> Sample input/output recommended, but use Test Cases below for real evaluation</li>
                  <li>Hidden testcases will not be shown to candidates</li>
                </ul>
              </CardBody>
            </Card>

            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-medium mb-4">Best Practices</h2>

                <ul className="space-y-2 text-sm text-slate-700">
                  <li>• Keep questions clear and concise</li>
                  <li>• Provide sufficient context for candidates</li>
                  <li>• For coding questions, include sample input/output</li>
                  <li>• Use appropriate difficulty levels</li>
                  <li>• Add relevant tags to make questions searchable</li>
                  <li>• Review questions for accuracy before adding</li>
                </ul>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};