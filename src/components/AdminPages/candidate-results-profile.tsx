import React, { useState } from "react";
import {
  Card,
  CardBody,
  Chip,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";

export const CandidateResultsProfile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const navigate = useNavigate();
  const candidateInfo = {
    name: "jay pratap",
    email: "jaypratap.d@zecdata.com",
    role: "Candidate"
  };

  const assessmentResults = [
    {
      id: 1,
      assessment: "Python-01",
      completedOn: "16 Oct 2025, 13:06",
      score: 20.0,
      totalMarks: 40.0,
      percentage: 50.00,
      status: "Completed",
      proctoring: "4 Alert(s)",
      proctoringData: {
        totalIncidents: 10,
        incidents: [
          {
            type: "Tab Switch",
            severity: "High",
            description: "Tab switch (count=1)",
            timestamp: "15 Oct 2025, 20:01:16"
          },
          {
            type: "Fullscreen Exit",
            severity: "High",
            description: "Candidate exited fullscreen (count=2)",
            timestamp: "15 Oct 2025, 20:00:48"
          },
          {
            type: "No Face Detected",
            severity: "Medium",
            description: "No face detected in frame",
            timestamp: "15 Oct 2025, 20:00:37",
            hasView: true
          },
          {
            type: "Fullscreen Exit",
            severity: "High",
            description: "Candidate exited fullscreen (count=1)",
            timestamp: "15 Oct 2025, 20:00:30"
          },
          {
            type: "Fullscreen Exit",
            severity: "High",
            description: "Candidate exited fullscreen (count=1)",
            timestamp: "15 Oct 2025, 19:58:55"
          },
          {
            type: "Tab Switch",
            severity: "High",
            description: "App switch (count=1)",
            timestamp: "15 Oct 2025, 19:58:43"
          },
          {
            type: "No Face Detected",
            severity: "Medium",
            description: "No face detected in frame",
            timestamp: "15 Oct 2025, 19:58:35",
            hasView: true
          },
          {
            type: "Fullscreen Exit",
            severity: "High",
            description: "Candidate exited fullscreen",
            timestamp: "15 Oct 2025, 19:56:57"
          },
          {
            type: "Fullscreen Exit",
            severity: "High",
            description: "Candidate exited fullscreen",
            timestamp: "15 Oct 2025, 19:56:57"
          },
          {
            type: "Fullscreen Exit",
            severity: "High",
            description: "Candidate exited fullscreen",
            timestamp: "15 Oct 2025, 19:56:57"
          }
        ]
      }
    }
  ];

  const getPercentageColor = (percentage) => {
    if (percentage >= 80) return 'success';
    if (percentage >= 60) return 'primary';
    if (percentage >= 40) return 'warning';
    return 'danger';
  };

  const getSeverityColor = (severity) => {
    switch (severity.toLowerCase()) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const handleProctoringClick = (result) => {
    setSelectedAssessment(result);
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
            <h1 className="text-2xl font-semibold text-slate-800">Assessment Results</h1>
        </div>
        <Button
          variant="bordered"
          startContent={<Icon icon="lucide:arrow-left" />}
          onPress={() => navigate(-1)}
        >
          Back to Results
        </Button>
      </div>
      {/* Candidate Profile Card */}
      <Card className="shadow-sm mb-6">
        <CardBody className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">
              {candidateInfo.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-slate-800">{candidateInfo.name}</h1>
              <p className="text-slate-600">{candidateInfo.email}</p>
              <Chip color="primary" size="sm" className="mt-2">
                {candidateInfo.role}
              </Chip>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Assessment Results Section */}
      <Card className="shadow-sm">
        <CardBody className="p-0">
          <div className="bg-blue-600 text-white px-6 py-3">
            <h2 className="text-lg font-semibold">Assessment Results</h2>
          </div>

          <div className="p-6">
            <Table
              aria-label="Assessment results table"
              classNames={{
                wrapper: "shadow-none"
              }}
            >
              <TableHeader>
                <TableColumn>#</TableColumn>
                <TableColumn>ASSESSMENT</TableColumn>
                <TableColumn>COMPLETED ON</TableColumn>
                <TableColumn>SCORE</TableColumn>
                <TableColumn>TOTAL MARKS</TableColumn>
                <TableColumn>PERCENTAGE</TableColumn>
                <TableColumn>STATUS</TableColumn>
                <TableColumn>PROCTORING</TableColumn>
              </TableHeader>
              <TableBody>
                {assessmentResults.map((result) => (
                  <TableRow key={result.id}>
                    <TableCell>{result.id}</TableCell>
                    <TableCell>
                      <span className="font-medium text-blue-600 hover:underline cursor-pointer">
                        {result.assessment}
                      </span>
                    </TableCell>
                    <TableCell>{result.completedOn}</TableCell>
                    <TableCell>{result.score}</TableCell>
                    <TableCell>{result.totalMarks}</TableCell>
                    <TableCell>
                      <Chip
                        color={getPercentageColor(result.percentage)}
                        size="sm"
                        variant="flat"
                      >
                        {result.percentage.toFixed(2)}%
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <Chip color="success" size="sm" variant="flat">
                        {result.status}
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <Chip
                        color="warning"
                        size="sm"
                        variant="flat"
                        startContent={<Icon icon="lucide:alert-triangle" className="text-sm" />}
                        onClick={() => handleProctoringClick(result)}
                        className="cursor-pointer hover:opacity-80"
                      >
                        {result.proctoring}
                      </Chip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardBody>
      </Card>

      {/* Proctoring Incidents Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        size="2xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          <ModalHeader className="flex items-center gap-2 bg-yellow-50 border-b border-yellow-200">
            <Icon icon="lucide:alert-triangle" className="text-yellow-600 text-xl" />
            <div>
              <h3 className="text-lg font-semibold text-slate-800">
                Proctoring Incidents - {selectedAssessment?.assessment}
              </h3>
              <p className="text-sm font-normal text-slate-600">
                Total Incidents: {selectedAssessment?.proctoringData.totalIncidents}
              </p>
            </div>
          </ModalHeader>
          <ModalBody className="p-0">
            <div className="divide-y divide-slate-200">
              {selectedAssessment?.proctoringData.incidents.map((incident, index) => (
                <div key={index} className="p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Chip
                          color={getSeverityColor(incident.severity)}
                          size="sm"
                          variant="flat"
                        >
                          {incident.severity}
                        </Chip>
                        <span className="font-semibold text-slate-800">{incident.type}</span>
                      </div>
                      <p className="text-sm text-slate-600 mb-1">{incident.description}</p>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Icon icon="lucide:clock" className="text-xs" />
                        <span>{incident.timestamp}</span>
                      </div>
                    </div>
                    {incident.hasView && (
                      <Button
                        size="sm"
                        color="primary"
                        variant="bordered"
                        startContent={<Icon icon="lucide:eye" />}
                      >
                        View
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ModalBody>
          <ModalFooter className="border-t border-slate-200">
            <Button
              color="default"
              variant="light"
              onPress={() => setIsModalOpen(false)}
            >
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
};