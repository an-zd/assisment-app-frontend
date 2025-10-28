import React from "react"
import { Card, CardBody, CardHeader, Tabs, Tab, Button, Progress } from "@heroui/react"
import { Icon } from "@iconify/react"

interface Assessment {
  id: string
  name: string
  status: "assigned" | "in-progress" | "completed"
  score?: number
  dueDate?: string
}

export const CandidateDashboard: React.FC = () => {
  const candidateName = localStorage.getItem("candidateName") || "User"

  // Mock data - replace with API calls
  const [assessments] = React.useState<Assessment[]>([
    {
      id: "1",
      name: "Frontend Developer Assessment",
      status: "completed",
      score: 85,
      dueDate: "2024-01-15",
    },
    {
      id: "2",
      name: "React Advanced Concepts",
      status: "completed",
      score: 92,
      dueDate: "2024-01-20",
    },
  ])

  const assignedCount = assessments.filter((a) => a.status === "assigned").length
  const inProgressCount = assessments.filter((a) => a.status === "in-progress").length
  const completedCount = assessments.filter((a) => a.status === "completed").length
  const averageScore =
    assessments.filter((a) => a.score).reduce((sum, a) => sum + (a.score || 0), 0) /
      assessments.filter((a) => a.score).length || 0

  return (
    <div className="p-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200">
          <CardBody className="py-6">
            <div className="flex items-start gap-4">
              <Icon icon="lucide:info" width={24} className="text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h2 className="text-xl font-semibold text-blue-900 mb-2">Welcome, {candidateName}!</h2>
                <p className="text-blue-700">
                  Here you can view your assigned assessments, check results, and track your progress.
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardBody className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">ASSIGNED ASSESSMENTS</p>
                <p className="text-3xl font-bold text-slate-800">{assignedCount}</p>
              </div>
              <Icon icon="lucide:inbox" width={32} className="text-blue-500" />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">IN PROGRESS</p>
                <p className="text-3xl font-bold text-slate-800">{inProgressCount}</p>
              </div>
              <Icon icon="lucide:clock" width={32} className="text-yellow-500" />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">COMPLETED</p>
                <p className="text-3xl font-bold text-slate-800">{completedCount}</p>
              </div>
              <Icon icon="lucide:check-circle" width={32} className="text-green-500" />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">AVERAGE SCORE</p>
                <p className="text-3xl font-bold text-slate-800">{averageScore.toFixed(1)}%</p>
              </div>
              <Icon icon="lucide:trending-up" width={32} className="text-cyan-500" />
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Assessments Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-col items-start px-6 py-4 border-b">
              <h3 className="text-lg font-semibold">My Assessments</h3>
            </CardHeader>
            <CardBody className="px-0 py-0">
              <Tabs aria-label="Assessment tabs" className="w-full">
                <Tab key="assigned" title={`Assigned (${assignedCount})`}>
                  <div className="p-6">
                    {assessments.filter((a) => a.status === "assigned").length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12">
                        <Icon icon="lucide:inbox" width={48} className="text-slate-300 mb-4" />
                        <p className="text-slate-500">No assigned assessments</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {assessments
                          .filter((a) => a.status === "assigned")
                          .map((assessment) => (
                            <div
                              key={assessment.id}
                              className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50"
                            >
                              <div>
                                <p className="font-medium text-slate-800">{assessment.name}</p>
                                <p className="text-sm text-slate-500">Due: {assessment.dueDate}</p>
                              </div>
                              <Button color="primary" size="sm">
                                Start Test
                              </Button>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </Tab>

                <Tab key="in-progress" title={`In Progress (${inProgressCount})`}>
                  <div className="p-6">
                    {assessments.filter((a) => a.status === "in-progress").length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12">
                        <Icon icon="lucide:clock" width={48} className="text-slate-300 mb-4" />
                        <p className="text-slate-500">No assessments in progress</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {assessments
                          .filter((a) => a.status === "in-progress")
                          .map((assessment) => (
                            <div
                              key={assessment.id}
                              className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50"
                            >
                              <div>
                                <p className="font-medium text-slate-800">{assessment.name}</p>
                                <p className="text-sm text-slate-500">Due: {assessment.dueDate}</p>
                              </div>
                              <Button color="warning" size="sm">
                                Continue
                              </Button>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </Tab>

                <Tab key="completed" title={`Completed (${completedCount})`}>
                  <div className="p-6">
                    {assessments.filter((a) => a.status === "completed").length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12">
                        <Icon icon="lucide:check-circle" width={48} className="text-slate-300 mb-4" />
                        <p className="text-slate-500">No completed assessments</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {assessments
                          .filter((a) => a.status === "completed")
                          .map((assessment) => (
                            <div
                              key={assessment.id}
                              className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50"
                            >
                              <div className="flex-1">
                                <p className="font-medium text-slate-800">{assessment.name}</p>
                                <div className="flex items-center gap-4 mt-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm text-slate-600">Score:</span>
                                    <span className="font-semibold text-slate-800">{assessment.score}%</span>
                                  </div>
                                  <Progress value={assessment.score || 0} className="flex-1 max-w-xs" />
                                </div>
                              </div>
                              <Button color="default" variant="light" size="sm">
                                View Results
                              </Button>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </Tab>
              </Tabs>
            </CardBody>
          </Card>
        </div>

        {/* Performance Summary */}
        <div>
          <Card>
            <CardHeader className="flex flex-col items-start px-6 py-4 border-b">
              <h3 className="text-lg font-semibold">Performance Summary</h3>
            </CardHeader>
            <CardBody className="py-6">
              <div className="text-center mb-6">
                <p className="text-5xl font-bold text-cyan-600">{averageScore.toFixed(1)}%</p>
                <p className="text-sm text-slate-600 mt-2">Average Score</p>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Best Performance</span>
                    <span className="text-sm font-semibold text-slate-800">
                      {Math.max(...assessments.filter((a) => a.score).map((a) => a.score || 0), 0)}%
                    </span>
                  </div>
                  <Progress
                    value={Math.max(...assessments.filter((a) => a.score).map((a) => a.score || 0), 0)}
                    className="h-2"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Assessments Completed</span>
                    <span className="text-sm font-semibold text-slate-800">{completedCount}</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Total Attempts</span>
                    <span className="text-sm font-semibold text-slate-800">{assessments.length}</span>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Upcoming Assessments */}
          <Card className="mt-6">
            <CardHeader className="flex flex-col items-start px-6 py-4 border-b">
              <h3 className="text-lg font-semibold">Upcoming Assessments</h3>
            </CardHeader>
            <CardBody className="py-6">
              {assessments.filter((a) => a.status === "assigned").length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8">
                  <Icon icon="lucide:calendar" width={40} className="text-slate-300 mb-3" />
                  <p className="text-sm text-slate-500">No upcoming assessments</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {assessments
                    .filter((a) => a.status === "assigned")
                    .map((assessment) => (
                      <div key={assessment.id} className="p-3 bg-slate-50 rounded-lg">
                        <p className="text-sm font-medium text-slate-800">{assessment.name}</p>
                        <p className="text-xs text-slate-500 mt-1">Due: {assessment.dueDate}</p>
                      </div>
                    ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}
