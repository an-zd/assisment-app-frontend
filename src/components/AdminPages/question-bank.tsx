import React from "react";
import { 
  Table, 
  TableHeader, 
  TableColumn, 
  TableBody, 
  TableRow, 
  TableCell, 
  Button, 
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Input,
  Checkbox,
  Pagination
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
interface Question {
  id: string;
  text: string;
  type: "MCQ (Single Correct)" | "Coding";
  category: "Programming" | "Python" | string;
  difficulty: "Easy" | "Medium" | "Hard";
  marks: number;
  createdBy: string;
}

export const QuestionBank: React.FC = () => {
  const [selectedKeys, setSelectedKeys] = React.useState<Set<string>>(new Set([]));
  const [page, setPage] = React.useState(1);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState("All Categories");
  const [levelFilter, setLevelFilter] = React.useState("All Levels");
  const [typeFilter, setTypeFilter] = React.useState("All Types");
  const rowsPerPage = 10;
  const navigate = useNavigate();
  // Sample question data
  const questions: Question[] = [
    { id: "1", text: "Which command stages changes for commit ?", type: "Coding", category: "Programming", difficulty: "Easy", marks: 1, createdBy: "assessify" },
    { id: "2", text: "What does git reset --hard do?", type: "MCQ (Single Correct)", category: "Programming", difficulty: "Medium", marks: 1, createdBy: "assessify" },
    { id: "3", text: "How do you squash the last 3 commits into one?", type: "MCQ (Single Correct)", category: "Programming", difficulty: "Hard", marks: 1, createdBy: "assessify" },
    { id: "4", text: "Which clause is used to filter records?", type: "MCQ (Single Correct)", category: "Programming", difficulty: "Easy", marks: 1, createdBy: "assessify" },
    { id: "5", text: "Which SQL statement is used to combine rows from two ...", type: "MCQ (Single Correct)", category: "Programming", difficulty: "Medium", marks: 1, createdBy: "assessify" },
    { id: "6", text: "Which SQL command is used to remove a table completely?", type: "MCQ (Single Correct)", category: "Programming", difficulty: "Hard", marks: 1, createdBy: "assessify" },
    { id: "7", text: "Which of these is a mutable data type?", type: "MCQ (Single Correct)", category: "Programming", difficulty: "Easy", marks: 1, createdBy: "assessify" },
    { id: "8", text: "What will be the output of 3 * \"ab\"?", type: "MCQ (Single Correct)", category: "Programming", difficulty: "Medium", marks: 1, createdBy: "assessify" },
    { id: "9", text: "What will be the output of bool([])?", type: "MCQ (Single Correct)", category: "Programming", difficulty: "Hard", marks: 1, createdBy: "assessify" },
    { id: "10", text: "What is the purpose of docker-compose.yml ?", type: "MCQ (Single Correct)", category: "Programming", difficulty: "Medium", marks: 1, createdBy: "assessify" },
    { id: "11", text: "write a function that returns a dictionary mapping each department ...", type: "Coding", category: "Python", difficulty: "Medium", marks: 10, createdBy: "assessify" },
    { id: "12", text: "Write a function that takes an integer and returns the ...", type: "Coding", category: "Python", difficulty: "Easy", marks: 4, createdBy: "assessify" },
  ];

  const filteredQuestions = React.useMemo(() => {
    let filtered = [...questions];
    
    if (searchQuery) {
      filtered = filtered.filter(question => 
        question.text.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (categoryFilter !== "All Categories") {
      filtered = filtered.filter(question => question.category === categoryFilter);
    }
    
    if (levelFilter !== "All Levels") {
      filtered = filtered.filter(question => {
        if (levelFilter === "Easy") return question.difficulty === "Easy";
        if (levelFilter === "Medium") return question.difficulty === "Medium";
        if (levelFilter === "Hard") return question.difficulty === "Hard";
        return true;
      });
    }
    
    if (typeFilter !== "All Types") {
      filtered = filtered.filter(question => {
        if (typeFilter === "MCQ") return question.type.includes("MCQ");
        if (typeFilter === "Coding") return question.type === "Coding";
        return true;
      });
    }
    
    return filtered;
  }, [questions, searchQuery, categoryFilter, levelFilter, typeFilter]);

  const paginatedQuestions = React.useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    
    return filteredQuestions.slice(start, end);
  }, [filteredQuestions, page]);

  const handleSelectionChange = (keys: Set<string>) => {
    setSelectedKeys(keys);
  };

  const handleAddCodingQuestion = () => {
    console.log("Add coding question clicked");
  };

  const handleImport = () => {
    console.log("Import clicked");
  };

  const handleExport = () => {
    console.log("Export clicked");
  };

  const handleFilter = () => {
    console.log("Filter applied");
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500 text-white";
      case "Medium":
        return "bg-yellow-500 text-white";
      case "Hard":
        return "bg-red-500 text-white";
      default:
        return "bg-default-100";
    }
  };

  const getTypeColor = (type: string) => {
    return type.includes("MCQ") 
      ? "bg-cyan-500 text-white" 
      : "bg-blue-500 text-white";
  };

  const renderCell = (question: Question, columnKey: string) => {
    switch (columnKey) {
      case "question":
        return <div className="max-w-md truncate">{question.text}</div>;
      case "type":
        return (
          <div className={`px-2 py-1 rounded-full text-xs inline-block ${getTypeColor(question.type)}`}>
            {question.type}
          </div>
        );
      case "category":
        return <div>{question.category}</div>;
      case "difficulty":
        return (
          <div className={`px-2 py-1 rounded-full text-xs inline-block ${getDifficultyColor(question.difficulty)}`}>
            {question.difficulty}
          </div>
        );
      case "marks":
        return <div className="text-center">{question.marks}</div>;
      case "createdBy":
        return <div>{question.createdBy}</div>;
      case "actions":
        return (
          <div className="flex justify-center gap-2">
            <Button 
              isIconOnly 
              size="sm" 
              variant="light" 
              color="primary"
              onPress={() =>navigate(`/my-admin/question/${question.id}/edit`, { state: { question } }) }
            >
              <Icon icon="lucide:edit" width={18} />
            </Button>
            <Button 
              isIconOnly 
              size="sm" 
              variant="light" 
              color="danger"
              onPress={() => console.log("Delete question:", question.id)}
            >
              <Icon icon="lucide:trash-2" width={18} />
            </Button>
          </div>
        );
      default:
        return <div>-</div>;
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">Question Bank</h1>
        <div className="flex gap-2">
          <Button 
            color="primary" 
            startContent={<Icon icon="lucide:plus" />}
            onPress={()=>navigate("/my-admin/question/add")}
          >
            Add Question
          </Button>
          <Button 
            color="success" 
            startContent={<Icon icon="lucide:code" />}
            onPress={() => navigate("/my-admin/question/add", { state: { questionType: "Coding" } })}
          >
            Add Coding Question
          </Button>
          <Button 
            variant="bordered" 
            startContent={<Icon icon="lucide:upload" />}
            onPress={() => navigate("/my-admin/questions/import")}
          >
            Import
          </Button>
          <Button 
            variant="bordered" 
            startContent={<Icon icon="lucide:download" />}
            onPress={handleExport}
          >
            Export
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-wrap gap-4 mb-4">
          <Dropdown>
            <DropdownTrigger>
              <Button variant="bordered">
                {categoryFilter} <Icon icon="lucide:chevron-down" className="ml-2" width={16} />
              </Button>
            </DropdownTrigger>
            <DropdownMenu 
              aria-label="Category filter"
              onAction={(key) => setCategoryFilter(key as string)}
            >
              <DropdownItem key="All Categories">All Categories</DropdownItem>
              <DropdownItem key="Programming">Programming</DropdownItem>
              <DropdownItem key="Python">Python</DropdownItem>
            </DropdownMenu>
          </Dropdown>

          <Dropdown>
            <DropdownTrigger>
              <Button variant="bordered">
                {levelFilter} <Icon icon="lucide:chevron-down" className="ml-2" width={16} />
              </Button>
            </DropdownTrigger>
            <DropdownMenu 
              aria-label="Level filter"
              onAction={(key) => setLevelFilter(key as string)}
            >
              <DropdownItem key="All Levels">All Levels</DropdownItem>
              <DropdownItem key="Easy">Easy</DropdownItem>
              <DropdownItem key="Medium">Medium</DropdownItem>
              <DropdownItem key="Hard">Hard</DropdownItem>
            </DropdownMenu>
          </Dropdown>

          <Dropdown>
            <DropdownTrigger>
              <Button variant="bordered">
                {typeFilter} <Icon icon="lucide:chevron-down" className="ml-2" width={16} />
              </Button>
            </DropdownTrigger>
            <DropdownMenu 
              aria-label="Type filter"
              onAction={(key) => setTypeFilter(key as string)}
            >
              <DropdownItem key="All Types">All Types</DropdownItem>
              <DropdownItem key="MCQ">MCQ</DropdownItem>
              <DropdownItem key="Coding">Coding</DropdownItem>
            </DropdownMenu>
          </Dropdown>

          <Input
            placeholder="Search questions..."
            value={searchQuery}
            onValueChange={setSearchQuery}
            className="w-full md:w-64"
          />

          <Button 
            color="primary" 
            startContent={<Icon icon="lucide:filter" />}
            onPress={handleFilter}
          >
            Filter
          </Button>
        </div>

        {selectedKeys.size > 0 && (
          <div className="mb-4">
            <Button 
              color="danger" 
              variant="flat"
              startContent={<Icon icon="lucide:trash-2" />}
              onPress={() => console.log("Delete selected:", Array.from(selectedKeys))}
            >
              Delete Selected
            </Button>
          </div>
        )}

        <Table
          aria-label="Questions table"
          selectionMode="multiple"
          selectedKeys={selectedKeys}
          onSelectionChange={handleSelectionChange as any}
          removeWrapper
        >
          <TableHeader>
            <TableColumn key="question">Question</TableColumn>
            <TableColumn key="type">Type</TableColumn>
            <TableColumn key="category">Category</TableColumn>
            <TableColumn key="difficulty">Difficulty</TableColumn>
            <TableColumn key="marks">Marks</TableColumn>
            <TableColumn key="createdBy">Created By</TableColumn>
            <TableColumn key="actions" align="center">Actions</TableColumn>
          </TableHeader>
          <TableBody items={paginatedQuestions}>
            {(item) => (
              <TableRow key={item.id}>
                {(columnKey) => (
                  <TableCell>{renderCell(item, columnKey.toString())}</TableCell>
                )}
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-500">
            {selectedKeys.size} of {filteredQuestions.length} selected
          </span>
          <Pagination
            total={Math.ceil(filteredQuestions.length / rowsPerPage)}
            page={page}
            onChange={setPage}
          />
        </div>
      </div>
    </div>
  );
};