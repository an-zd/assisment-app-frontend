import React from "react";
import { 
  Card, 
  CardBody, 
  Button, 
  Input,
  Checkbox,
  Chip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { nav } from "framer-motion/client";

import { useNavigate } from "react-router-dom";

export const AssignAssessment = () => {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCandidates, setSelectedCandidates] = React.useState([]);
  const navigate = useNavigate();
  const candidates = [
    {
      id: 1,
      name: "abhishek jain",
      email: "abhishek@zecdata.com",
      joinedDate: "Oct 10, 2025",
      candidateId: "123"
    },
    {
      id: 2,
      name: "Vedika",
      email: "vedika.g@zecdata.com",
      joinedDate: "Oct 15, 2025",
      candidateId: "000009"
    },
    {
      id: 3,
      name: "Pramod Dhote",
      email: "pramod.d@zecdata.com",
      joinedDate: "Oct 15, 2025",
      candidateId: "123456789"
    },
    {
      id: 4,
      name: "Himanshu",
      email: "himanshu.m@zecdata.com",
      joinedDate: "Oct 15, 2025",
      candidateId: "120000001"
    }
  ];

  const assessmentInfo = {
    name: "Online_test_01",
    description: "Attempt all Question.",
    duration: "60 minutes",
    questions: "12",
    startDate: "Oct 06, 2025 17:27",
    endDate: "Oct 13, 2025 17:27",
    status: "Inactive",
    alreadyAssigned: "Not assigned to any candidates yet"
  };

  const filteredCandidates = candidates.filter(candidate =>
    candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectAll = () => {
    if (selectedCandidates.length === filteredCandidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(filteredCandidates.map(c => c.id));
    }
  };

  const handleSelectCandidate = (id) => {
    if (selectedCandidates.includes(id)) {
      setSelectedCandidates(selectedCandidates.filter(cId => cId !== id));
    } else {
      setSelectedCandidates([...selectedCandidates, id]);
    }
  };

  const handleAssign = () => {
    console.log("Assigning to candidates:", selectedCandidates);
    alert(`Assessment assigned to ${selectedCandidates.length} candidate(s)!`);
  };

  return (
    <div className="p-6  mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">
          Assign Assessment: {assessmentInfo.name}
        </h1>
        <Button 
          variant="bordered" 
          startContent={<Icon icon="lucide:arrow-left" />}
          onPress={()=>navigate(-1)}
        >
          Back
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="shadow-sm">
            <CardBody className="p-6">
              <h2 className="text-lg font-semibold mb-4">Select Candidates to Assign</h2>
              
              <div className="flex items-center gap-4 mb-4">
                <Input
                  placeholder="Search candidates..."
                  value={searchQuery}
                  onValueChange={setSearchQuery}
                  startContent={<Icon icon="lucide:search" className="text-slate-400" />}
                  className="flex-1"
                />
                <Button
                  color="primary"
                  variant="light"
                  startContent={<Icon icon="lucide:check-square" />}
                  onPress={handleSelectAll}
                >
                  Select All
                </Button>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredCandidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="flex items-center gap-4 p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <Checkbox
                      isSelected={selectedCandidates.includes(candidate.id)}
                      onValueChange={() => handleSelectCandidate(candidate.id)}
                    />
                    <div className="flex-1">
                      <div className="font-medium text-slate-800">{candidate.name}</div>
                      <div className="text-sm text-slate-500">{candidate.email}</div>
                      <Chip size="sm" color="primary" className="mt-1">
                        {candidate.candidateId}
                      </Chip>
                    </div>
                    <div className="text-sm text-slate-500">
                      Joined: {candidate.joinedDate}
                    </div>
                  </div>
                ))}
              </div>

              <Button
                color="primary"
                fullWidth
                size="lg"
                className="mt-6"
                startContent={<Icon icon="lucide:user-check" />}
                onPress={handleAssign}
                isDisabled={selectedCandidates.length === 0}
              >
                Assign to Selected Candidates
              </Button>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <div className="space-y-6">
            <Card className="shadow-sm">
              <CardBody className="p-6">
                <h2 className="text-lg font-semibold mb-4">Assessment Information</h2>
                
                <div className="space-y-3">
                  <div className="text-lg font-medium text-slate-800">
                    {assessmentInfo.name}
                  </div>
                  <div className="text-sm text-slate-600">
                    {assessmentInfo.description}
                  </div>
                  
                  <div className="border-t pt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Duration:</span>
                      <span className="font-medium">{assessmentInfo.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Questions:</span>
                      <span className="font-medium">{assessmentInfo.questions}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Start Date:</span>
                      <span className="font-medium">{assessmentInfo.startDate}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">End Date:</span>
                      <span className="font-medium">{assessmentInfo.endDate}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Status:</span>
                      <Chip size="sm" color="default">{assessmentInfo.status}</Chip>
                    </div>
                  </div>
                  
                  <div className="border-t pt-3">
                    <div className="text-sm font-medium text-slate-700 mb-1">
                      Already Assigned To:
                    </div>
                    <div className="text-sm text-slate-500">
                      {assessmentInfo.alreadyAssigned}
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card className="shadow-sm bg-blue-50">
              <CardBody className="p-6">
                <div className="flex items-start gap-2 text-blue-700 mb-3">
                  <Icon icon="lucide:info" className="mt-0.5" />
                  <h3 className="font-medium">Important Notes</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Selected candidates will receive email notifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Assessment will appear in their dashboard</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>They can attempt it between start and end dates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>You can assign to multiple candidates at once</span>
                  </li>
                </ul>
              </CardBody>
            </Card>

            <Card className="shadow-sm bg-amber-50">
              <CardBody className="p-6">
                <div className="flex items-start gap-2 text-amber-700 mb-3">
                  <Icon icon="lucide:alert-triangle" className="mt-0.5" />
                  <h3 className="font-medium">Before Assigning</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Ensure assessment has enough questions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Check start and end dates are correct</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Verify duration is appropriate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span>•</span>
                    <span>Test the assessment yourself first</span>
                  </li>
                </ul>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};