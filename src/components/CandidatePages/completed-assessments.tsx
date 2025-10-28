import React from "react";
import { Card, CardBody, Button, Chip } from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

interface Assessment {
  id: string;
  title: string;
  score: number;
  maxScore: number;
  percentage: number;
  duration: string;
  completedDate: string;
  status: "completed";
}

const CompletedAssessments: React.FC = () => {

  const navigate = useNavigate();
  const assessments: Assessment[] = [
    {
      id: "1",
      title: "Testing_01",
      score: 0.0,
      maxScore: 5.0,
      percentage: 0.0,
      duration: "30 minutes",
      completedDate: "Oct 17, 2025 11:36",
      status: "completed"
    },
    {
      id: "2",
      title: "Test 02",
      score: 0.0,
      maxScore: 10.0,
      percentage: 0.0,
      duration: "20 minutes",
      completedDate: "Oct 17, 2025 11:43",
      status: "completed"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Completed Assessments</h1>
          <Button
            variant="bordered"
            startContent={<Icon icon="lucide:arrow-left" width={18} />}
            className="font-medium"
            onPress={() => navigate("/candidate/dashboard")}
          >
            Back to Dashboard
          </Button>
        </div>
        <div className="space-y-4">
          {assessments.map((assessment) => (
            <Card key={assessment.id} className="shadow-sm border border-gray-200">
              <CardBody className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h2 className="text-xl font-semibold text-gray-900">
                        {assessment.title}
                      </h2>
                      <Chip
                        color="success"
                        variant="flat"
                        size="sm"
                        className="font-semibold"
                      >
                        Completed
                      </Chip>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-700">Score:</span>
                        <span className="text-sm text-gray-900">
                          {assessment.score}/{assessment.maxScore} ({assessment.percentage}%)
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Icon icon="lucide:clock" width={16} className="text-gray-500" />
                        <span className="text-sm text-gray-600">
                          Duration: {assessment.duration}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Icon icon="lucide:calendar" width={16} className="text-gray-500" />
                        <span className="text-sm text-gray-600">
                          Completed: {assessment.completedDate}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <Button
                        color="primary"
                        size="sm"
                        startContent={<Icon icon="lucide:eye" width={16} />}
                        className="font-medium"
                        onPress={() => navigate(`/assessment/${assessment.id}/result`)}
                      >
                        View Result
                      </Button>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompletedAssessments;