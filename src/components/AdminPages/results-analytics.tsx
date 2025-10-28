import React from "react";
import { 
  Table, 
  TableHeader, 
  TableColumn, 
  TableBody, 
  TableRow, 
  TableCell, 
  Button, 
  Card, 
  CardBody,
  Avatar,
  Chip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
interface AssessmentResult {
  id: number;
  assessmentTitle: string;
  assessmentType: string;
  candidate: string;
  email: string;
  status: "Assigned" | "Completed";
  score: string | number;
  completed: string;
}

export const ResultsAnalytics: React.FC = () => {
  const [activeFilter, setActiveFilter] = React.useState<"All" | "Completed" | "Pending">("All");
  const navigate = useNavigate();
  // Sample assessment results data
  const assessmentResults: AssessmentResult[] = [
    { 
      id: 1, 
      assessmentTitle: "AI", 
      assessmentType: "AI Interview",
      candidate: "ved gupta", 
      email: "vedika.g@zecdata.com", 
      status: "Assigned", 
      score: "-", 
      completed: "-" 
    },
    { 
      id: 2, 
      assessmentTitle: "SQL MCQ", 
      assessmentType: "Regular Assessment",
      candidate: "Vijay Goyal", 
      email: "vijay.g@zecdata.com", 
      status: "Assigned", 
      score: "-", 
      completed: "-" 
    },
    { 
      id: 3, 
      assessmentTitle: "Online_test_01", 
      assessmentType: "Regular Assessment",
      candidate: "Pawan Nagar", 
      email: "pawan.n@zecdata.com", 
      status: "Completed", 
      score: "25.9%", 
      completed: "Oct 13, 2025" 
    },
    { 
      id: 4, 
      assessmentTitle: "SQL MCQ", 
      assessmentType: "Regular Assessment",
      candidate: "Sonika Raghuwanshi", 
      email: "sonika.r@zecdata.com", 
      status: "Completed", 
      score: "100.0%", 
      completed: "Oct 13, 2025" 
    },
    { 
      id: 5, 
      assessmentTitle: "SQL MCQ", 
      assessmentType: "Regular Assessment",
      candidate: "Divya Nigam", 
      email: "divya.n@zecdata.com", 
      status: "Completed", 
      score: "90.0%", 
      completed: "Oct 11, 2025" 
    },
    { 
      id: 6, 
      assessmentTitle: "AI", 
      assessmentType: "AI Interview",
      candidate: "abhishek jain", 
      email: "abhishek@zecdata.com", 
      status: "Completed", 
      score: "4.0/10", 
      completed: "Oct 10, 2025" 
    },
    { 
      id: 7, 
      assessmentTitle: "Online_test_01", 
      assessmentType: "Regular Assessment",
      candidate: "Divya Nigam", 
      email: "divya.n@zecdata.com", 
      status: "Completed", 
      score: "51.9%", 
      completed: "Oct 07, 2025" 
    },
    { 
      id: 8, 
      assessmentTitle: "Online_test_01", 
      assessmentType: "Regular Assessment",
      candidate: "Sonika Raghuwanshi", 
      email: "sonika.r@zecdata.com", 
      status: "Completed", 
      score: "40.7%", 
      completed: "Oct 07, 2025" 
    }
  ];

  const filteredResults = React.useMemo(() => {
    if (activeFilter === "All") return assessmentResults;
    return assessmentResults.filter(result => 
      activeFilter === "Completed" ? result.status === "Completed" : result.status === "Assigned"
    );
  }, [assessmentResults, activeFilter]);

  // Summary metrics
  const totalAssessments = 4;
  const completedTests = 7;
  const totalCandidates = 6;
  const averageScore = "55.08%";

  const handlePrintReport = () => {
    console.log("Print report clicked");
    // Implement print functionality
  };


  const renderCell = (result: AssessmentResult, columnKey: string) => {
    switch (columnKey) {
      case "assessmentTitle":
        return (
          <div className="flex flex-col">
            <div className="font-medium">{result.assessmentTitle}</div>
            <div className="text-xs text-slate-500">{result.assessmentType}</div>
          </div>
        );
      case "candidate":
        return (
          <div className="flex items-center gap-2">
            <Avatar 
              src={`https://img.heroui.chat/image/avatar?w=32&h=32&u=${result.id}`} 
              size="sm"
              radius="full"
            />
            <span>{result.candidate}</span>
          </div>
        );
      case "email":
        return <div>{result.email}</div>;
      case "status":
        return (
          <Chip 
            size="sm" 
            variant="flat" 
            color={result.status === "Completed" ? "success" : "default"}
            className={result.status === "Completed" ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-800"}
          >
            {result.status}
          </Chip>
        );
      case "score":
        return <div className={result.score !== "-" ? "font-medium" : ""}>{result.score}</div>;
      case "completed":
        return <div>{result.completed}</div>;
      case "actions":
        return (
          <div className="flex justify-center">
            {result.status === "Completed" ? (
              <Button 
                color="primary" 
                size="sm" 
                startContent={<Icon icon="lucide:eye" width={16} />}
                onPress={()=>navigate(`/my-admin/results/assessment/${result.id}`,{state:{result}})}
              >
                View
              </Button>
            ) : (
              <div className="text-slate-400">Pending</div>
            )}
          </div>
        );
      default:
        return <div>{result[columnKey as keyof AssessmentResult]}</div>;
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Icon icon="lucide:bar-chart-2" className="text-primary-500" width={24} height={24} />
          <h1 className="text-2xl font-semibold text-slate-800">Results & Analytics</h1>
        </div>
        <Button 
          variant="bordered" 
          startContent={<Icon icon="lucide:printer" />}
          onPress={handlePrintReport}
        >
          Print Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="shadow-sm border border-blue-100">
          <CardBody className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-500">TOTAL ASSESSMENTS</p>
                <h3 className="text-2xl font-semibold mt-1">{totalAssessments}</h3>
              </div>
              <div className="text-blue-500">
                <Icon icon="lucide:file-text" width={24} height={24} />
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="shadow-sm border border-green-100">
          <CardBody className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">COMPLETED TESTS</p>
                <h3 className="text-2xl font-semibold mt-1">{completedTests}</h3>
              </div>
              <div className="text-green-600">
                <Icon icon="lucide:check-circle" width={24} height={24} />
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="shadow-sm border border-cyan-100">
          <CardBody className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-cyan-600">TOTAL CANDIDATES</p>
                <h3 className="text-2xl font-semibold mt-1">{totalCandidates}</h3>
              </div>
              <div className="text-cyan-600">
                <Icon icon="lucide:users" width={24} height={24} />
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="shadow-sm border border-amber-100">
          <CardBody className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-amber-600">AVERAGE SCORE</p>
                <h3 className="text-2xl font-semibold mt-1">{averageScore}</h3>
              </div>
              <div className="text-amber-600">
                <Icon icon="lucide:trophy" width={24} height={24} />
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Results Table */}
      <Card className="shadow-sm">
        <CardBody className="p-0">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon icon="lucide:list" className="text-primary-500" width={18} />
              <span className="font-medium">All Assessments & Candidates</span>
            </div>
            <div className="flex gap-2">
              <Button 
                size="sm" 
                variant={activeFilter === "All" ? "solid" : "bordered"}
                color={activeFilter === "All" ? "primary" : "default"}
                onPress={() => setActiveFilter("All")}
              >
                All
              </Button>
              <Button 
                size="sm" 
                variant={activeFilter === "Completed" ? "solid" : "bordered"}
                color={activeFilter === "Completed" ? "success" : "default"}
                onPress={() => setActiveFilter("Completed")}
              >
                Completed
              </Button>
              <Button 
                size="sm" 
                variant={activeFilter === "Pending" ? "solid" : "bordered"}
                color={activeFilter === "Pending" ? "warning" : "default"}
                onPress={() => setActiveFilter("Pending")}
              >
                Pending
              </Button>
            </div>
          </div>

          <Table
            aria-label="Assessment results table"
            removeWrapper
          >
            <TableHeader>
              <TableColumn key="id">#</TableColumn>
              <TableColumn key="assessmentTitle">Assessment Title</TableColumn>
              <TableColumn key="candidate">Candidate</TableColumn>
              <TableColumn key="email">Email</TableColumn>
              <TableColumn key="status">Status</TableColumn>
              <TableColumn key="score">Score</TableColumn>
              <TableColumn key="completed">Completed</TableColumn>
              <TableColumn key="actions">Actions</TableColumn>
            </TableHeader>
            <TableBody items={filteredResults}>
              {(item) => (
                <TableRow key={item.id}>
                  {(columnKey) => (
                    <TableCell>{renderCell(item, columnKey.toString())}</TableCell>
                  )}
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardBody>
      </Card>
    </div>
  );
};