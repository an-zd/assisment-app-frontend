import React from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Tabs,
  Tab,
  Chip,
  Pagination
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { i } from "framer-motion/client";
import { useNavigate } from "react-router-dom";
interface Assessment {
  id: string;
  title: string;
  categories: string[];
  duration: string;
  startDate: string;
  endDate: string;
  status: "Active" | "Inactive" | "Completed" | "Upcoming";
  questions: number | string;
  level: number;
  isAI?: boolean;
  tags?: string[];
}

interface AssessmentManagementProps {
  onCreateAssessment?: () => void;
}
export const AssessmentManagement: React.FC<AssessmentManagementProps> = ({ onCreateAssessment }) => {
  const [selectedTab, setSelectedTab] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const rowsPerPage = 10;
  const navigate = useNavigate();
  // Sample assessment data
  const assessments: Assessment[] = [
    {
      id: "1",
      title: "Online_test_01",
      categories: [],
      duration: "60 mins",
      startDate: "Oct 06, 2025 17:27",
      endDate: "Oct 13, 2025 17:27",
      status: "Active",
      questions: 13,
      level: 1
    },
    {
      id: "2",
      title: "Test 02",
      categories: [],
      duration: "20 mins",
      startDate: "Oct 10, 2025 13:15",
      endDate: "Oct 17, 2025 13:15",
      status: "Active",
      questions: 10,
      level: 1
    },
    {
      id: "3",
      title: "SQL MCQ",
      categories: ["Python", "SQL"],
      duration: "45 mins",
      startDate: "Oct 11, 2025 11:51",
      endDate: "Oct 13, 2025 22:00",
      status: "Completed",
      questions: 10,
      level: 1
    },
    {
      id: "4",
      title: "AI",
      categories: ["Data Scientist", "Fresher"],
      duration: "10 mins",
      startDate: "Oct 09, 2025 12:15",
      endDate: "Oct 12, 2025 12:15",
      status: "Active",
      questions: "2 (AI Generated)",
      level: 2,
      isAI: true
    },
  ];

  const filteredAssessments = React.useMemo(() => {
    if (selectedTab === "all") return assessments;

    return assessments.filter(assessment => {
      if (selectedTab === "active") return assessment.status === "Active";
      if (selectedTab === "upcoming") return assessment.status === "Upcoming";
      if (selectedTab === "completed") return assessment.status === "Completed";
      return true;
    });
  }, [assessments, selectedTab]);

  const paginatedAssessments = React.useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    return filteredAssessments.slice(start, end);
  }, [filteredAssessments, page]);

  const handleCreateAssessment = () => {
    if (onCreateAssessment) {
      onCreateAssessment();
    } else {
      console.log("Create assessment clicked");
    }
  };

  const handleAIAssessment = () => {
    console.log("AI assessment clicked");
  };

  const handleTabChange = (key: React.Key) => {
    setSelectedTab(key as string);
  };

  const renderCell = (assessment: Assessment, columnKey: string) => {
    switch (columnKey) {
      case "title":
        return (
          <div className="flex flex-col gap-1">
            <div className="font-medium">{assessment.title}</div>
            <div className="flex flex-wrap gap-1">
              <Chip
                size="sm"
                variant="flat"
                color="primary"
                className="text-xs"
              >
                Level {assessment.level}
              </Chip>
              {assessment.isAI && (
                <Chip
                  size="sm"
                  variant="flat"
                  color="success"
                  startContent={<Icon icon="lucide:cpu" className="text-xs" />}
                  className="text-xs"
                >
                  AI Level {assessment.level}
                </Chip>
              )}
              {!assessment.isAI && (
                <Chip
                  size="sm"
                  variant="flat"
                  color="default"
                  className="text-xs"
                >
                  Inactive
                </Chip>
              )}
            </div>
          </div>
        );
      case "categories":
        return (
          <div className="flex flex-wrap gap-1">
            {assessment.categories && assessment.categories.length > 0 ? (
              assessment.categories.map((category, index) => (
                <Chip
                  key={index}
                  size="sm"
                  variant="flat"
                  color={ category === "Python" ? "primary" : category === "SQL" ? "secondary" : category === "Data Scientist" ? "success" : "warning" } className="text-xs"
                >
                  {category}
                </Chip>
              ))
            ) : (
              <div>__</div>
            )}
          </div>

        );
      case "duration":
        return <div>{assessment.duration}</div>;
      case "startDate":
        return <div>{assessment.startDate}</div>;
      case "endDate":
        return <div>{assessment.endDate}</div>;
      case "status":
        return (
          <Chip
            size="sm"
            color={assessment.status === "Active" ? "success" : assessment.status === "Inactive" ? "warning" : "default"}
            className="text-xs"
          >
            {assessment.status}
          </Chip>
        );
      case "questions":
        return <div>{assessment.questions}</div>;
      case "actions":
        return (
          <div className="flex justify-center gap-2">
            <Button
              isIconOnly
              size="sm"
              variant="bordered"
              color="primary"
              onPress={() => navigate(`/my-admin/assessment/${assessment.id}`)}
            >
              <Icon icon="lucide:eye" width={18} />
            </Button>
            <Button
              isIconOnly
              size="sm"
              variant="bordered"
              color="neutral" 
              onPress={() => navigate(`/my-admin/assessment/${assessment.id}/edit`, { state: { assessment } })}
            >
              <Icon icon="lucide:edit" width={18} />
            </Button>
            <Button
              isIconOnly
              size="sm"
              variant="bordered"
              color="success"
              onPress={() => console.log("Share assessment:", assessment.id)}
            >
              <Icon icon="lucide:share" width={18} />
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
        <h1 className="text-2xl font-semibold text-slate-800">Assessment Management</h1>
        <div className="flex gap-2">
          <Button
            color="primary"
            startContent={<Icon icon="lucide:plus-circle" />}
            onPress={() => navigate("/my-admin/assessment/create")}
          >
            Create Assessment
          </Button>
          <Button
            color="success"
            startContent={<Icon icon="lucide:cpu" />}
            onPress={() => navigate("/my-admin/ai-assessments/create")}
          >
            AI Assessment
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <Tabs
          aria-label="Assessment filters"
          selectedKey={selectedTab}
          onSelectionChange={handleTabChange}
          variant="underlined"
          color="primary"
          classNames={{
            tab: "px-6",
          }}
        >
          <Tab key="all" title="All Assessments" />
          <Tab key="active" title="Active" />
          <Tab key="upcoming" title="Upcoming" />
          <Tab key="completed" title="Completed" />
        </Tabs>

        <div className="mt-6">
          <Table
            aria-label="Assessments table"
            removeWrapper
          >
            <TableHeader>
              <TableColumn key="title">Title</TableColumn>
              <TableColumn key="categories">Categories</TableColumn>
              <TableColumn key="duration">Duration</TableColumn>
              <TableColumn key="startDate">Start Date</TableColumn>
              <TableColumn key="endDate">End Date</TableColumn>
              <TableColumn key="status">Status</TableColumn>
              <TableColumn key="questions">Questions</TableColumn>
              <TableColumn key="actions" align="center">Actions</TableColumn>
            </TableHeader>
            <TableBody items={paginatedAssessments}>
              {(item) => (
                <TableRow key={item.id} className={item.isAI ? "bg-green-50" : ""}>
                  {(columnKey) => (
                    <TableCell>{renderCell(item, columnKey.toString())}</TableCell>
                  )}
                </TableRow>
              )}
            </TableBody>
          </Table>

          {filteredAssessments.length > rowsPerPage && (
            <div className="flex justify-center mt-4">
              <Pagination
                total={Math.ceil(filteredAssessments.length / rowsPerPage)}
                page={page}
                onChange={setPage}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};