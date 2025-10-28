import React ,{ useState , useEffect }from "react";
import {
    Card,
    CardBody,
    Button,
    Chip,
    Progress,
    Table,
    TableHeader,
    TableColumn,
    TableBody,
    TableRow,
    TableCell
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { nav } from "framer-motion/client";
import { useNavigate,useParams,useLocation} from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
export const AssessmentResults = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const passedResult = location.state?.result;
    const { id } = useParams<{ id: string }>();
    const [assessmentData, setAssessmentData] = useState({
        name: passedResult?.assessmentTitle || "Default Assessment",
        totalCandidates: 4,  // You might fetch or derive this
        completed: 4,
        averageScore: "0.0%",
        pending: 0
    });
  const [candidateResults, setCandidateResults] = useState([
        {
            id: 1,
            name: "Divya Nigan",
            email: "divya.n@zecdata.com",
            score: "14.60/23.0",
            percentage: 63.5,
            status: "Completed",
            timeTaken: "-"
        },
        {
            id: 2,
            name: "Sonika Raghuwanshi",
            email: "sonika.r@zecdata.com",
            score: "11.32/23.0",
            percentage: 49.2,
            status: "Completed",
            timeTaken: "-"
        },
        {
            id: 3,
            name: "Vijay Ginjal",
            email: "vijay.g@zecdata.com",
            score: "10.42/23.0",
            percentage: 45.3,
            status: "Completed",
            timeTaken: "-"
        },
        {
            id: 4,
            name: "Pawan Nagar",
            email: "pawan.n@zecdata.com",
            score: "7.60/23.0",
            percentage: 33.0,
            status: "Completed",
            timeTaken: "-"
        }
   ]);


       useEffect(() => {
        if (id && passedResult) {
            // Example: Fetch or derive data based on the ID
            // This is a placeholder; replace with actual fetching logic
            const fetchAssessmentData = () => {
                // Simulate API call or data retrieval
                switch (id) {
                    case '3':  // Example: Match ID from assessmentResults
                        setAssessmentData({
                            name: passedResult.assessmentTitle || "Online_test_01",
                            totalCandidates: 4,
                            completed: 4,
                            averageScore: "51.9%",  // From original data
                            pending: 0
                        });
                        setCandidateResults([
                            { id: 1, name: "Pawan Nagar", email: "pawan.n@zecdata.com", score: "25.9%", percentage: 25.9, status: "Completed", timeTaken: "-" },
                            // Add more based on your data
                        ]);
                        // Set questionPerformance similarly
                        break;
                    // Add cases for other IDs
                    default:
                        break;
                }
            };

            fetchAssessmentData();
        }
    }, [id, passedResult]);

    const questionPerformance = [
        { id: "Q1", text: "Which command stops changes tot...", type: "MCQ (Single Correct)", difficulty: "Easy", marks: 1, attempts: 4, accuracy: "100%", avgScore: "0.8/1" },
        { id: "Q2", text: "What does git reset --hard...", type: "MCQ (Single Correct)", difficulty: "Medium", marks: 1, attempts: 4, accuracy: "25%", avgScore: "0.8/1" },
        { id: "Q3", text: "What do you regarthe the...", type: "MCQ (Single Correct)", difficulty: "Hard", marks: 1, attempts: 4, accuracy: "0%", avgScore: "0.9/1" },
        { id: "Q4", text: "How would you merge the...", type: "MCQ (Single Correct)", difficulty: "Easy", marks: 1, attempts: 4, accuracy: "100%", avgScore: "1.0/1" },
        { id: "Q5", text: "A Git statement is called...", type: "MCQ (Single Correct)", difficulty: "Medium", marks: 1, attempts: 4, accuracy: "100%", avgScore: "1.0/1" },
        { id: "Q6", text: "A Git comment is called...", type: "MCQ (Single Correct)", difficulty: "Hard", marks: 1, attempts: 4, accuracy: "100%", avgScore: "1.0/1" },
        { id: "Q7", text: "What three is a...", type: "MCQ (Single Correct)", difficulty: "Easy", marks: 1, attempts: 4, accuracy: "100%", avgScore: "1.0/1" },
        { id: "Q8", text: "How can he the output...", type: "MCQ (Single Correct)", difficulty: "Medium", marks: 1, attempts: 4, accuracy: "100%", avgScore: "1.0/1" },
        { id: "Q9", text: "How can he the output...", type: "MCQ (Single Correct)", difficulty: "Hard", marks: 1, attempts: 4, accuracy: "0%", avgScore: "0.9/1" },
        { id: "Q10", text: "What is a jiggle of...", type: "MCQ (Single Correct)", difficulty: "Medium", marks: 1, attempts: 4, accuracy: "100%", avgScore: "1.0/1" },
        { id: "Q11", text: "Common small tables...", type: "Coding", difficulty: "Easy", marks: 4, attempts: 3, accuracy: "0%", avgScore: "2.3/4" },
        { id: "Q12", text: "Palindrome Numbers in Range...", type: "Coding", difficulty: "Medium", marks: 3, attempts: 3, accuracy: "0.0%", avgScore: "0.8/3" }
    ];

    const scoreDistribution = [
        { range: "0-20%", candidates: 0, color: "bg-red-500" },
        { range: "21-40%", candidates: 2, color: "bg-orange-500" },
        { range: "41-60%", candidates: 2, color: "bg-yellow-500" },
        { range: "61-80%", candidates: 0, color: "bg-blue-500" },
        { range: "81-100%", candidates: 0, color: "bg-green-500" }
    ];

    const topPerformers = [
        { email: "divya.n@zecdata.com", percentage: 63.5 },
        { email: "sonika.r@zecdata.com", percentage: 49.2 },
        { email: "vijay.g@zecdata.com", percentage: 45.3 },
        { email: "pawan.n@zecdata.com", percentage: 33.0 }
    ];

    const needImprovement = [
        { email: "pawan.n@zecdata.com", percentage: 33.0 },
        { email: "vijay.g@zecdata.com", percentage: 45.3 },
        { email: "sonika.r@zecdata.com", percentage: 49.2 },
        { email: "divya.n@zecdata.com", percentage: 63.5 }
    ];

    const assessmentDetails = {
        title: "Online_test_01",
        duration: "60 minutes",
        totalQuestions: 12,
        totalMarks: "17.0",
        startDate: "Oct 06, 2025 17:27",
        endDate: "Oct 13, 2025 17:27",
        categories: []
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty.toLowerCase()) {
            case 'easy': return 'success';
            case 'medium': return 'warning';
            case 'hard': return 'danger';
            default: return 'default';
        }
    };

    const pieData = scoreDistribution.map(item => ({
        name: item.range,
        value: item.candidates,
        fill: {
            'bg-red-500': '#ef4444',
            'bg-orange-500': '#f97316',
            'bg-yellow-500': '#eab308',
            'bg-blue-500': '#3b82f6',
            'bg-green-500': '#10b981'
        }[item.color]
    }));


    const getPercentageColor = (percentage) => {
        if (percentage >= 80) return 'success';
        if (percentage >= 60) return 'primary';
        if (percentage >= 40) return 'warning';
        return 'danger';
    };

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold text-slate-800">
                    Results: {assessmentData.name}
                </h1>
                <div className="flex gap-2">
                    <Button variant="bordered" onPress={() => navigate(-1)}>
                        Back to Results
                    </Button>
                    <Button color="primary" variant="bordered">
                        Export Results
                    </Button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card className="shadow-sm">
                    <CardBody className="p-6 text-center">
                        <div className="text-4xl font-bold text-blue-600 mb-2">{assessmentData.totalCandidates}</div>
                        <div className="text-sm text-slate-600">Total Candidates</div>
                    </CardBody>
                </Card>

                <Card className="shadow-sm">
                    <CardBody className="p-6 text-center">
                        <div className="text-4xl font-bold text-green-600 mb-2">{assessmentData.completed}</div>
                        <div className="text-sm text-slate-600">Completed</div>
                    </CardBody>
                </Card>

                <Card className="shadow-sm">
                    <CardBody className="p-6 text-center">
                        <div className="text-4xl font-bold text-cyan-600 mb-2">{assessmentData.averageScore}</div>
                        <div className="text-sm text-slate-600">Average Score</div>
                    </CardBody>
                </Card>

                <Card className="shadow-sm">
                    <CardBody className="p-6 text-center">
                        <div className="text-4xl font-bold text-orange-600 mb-2">{assessmentData.pending}</div>
                        <div className="text-sm text-slate-600">Pending</div>
                    </CardBody>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Section - Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Candidate Results */}
                    <Card className="shadow-sm">
                        <CardBody className="p-6">
                            <h2 className="text-lg font-semibold mb-4">Candidate Results</h2>

                            <Table aria-label="Candidate results table">
                                <TableHeader>
                                    <TableColumn>CANDIDATE</TableColumn>
                                    <TableColumn>EMAIL</TableColumn>
                                    <TableColumn>SCORE</TableColumn>
                                    <TableColumn>PERCENTAGE</TableColumn>
                                    <TableColumn>STATUS</TableColumn>
                                    <TableColumn>TIME TAKEN</TableColumn>
                                    <TableColumn>ACTIONS</TableColumn>
                                </TableHeader>
                                <TableBody>
                                    {candidateResults.map((candidate) => (
                                        <TableRow key={candidate.id}>
                                            <TableCell>{candidate.name}</TableCell>
                                            <TableCell>{candidate.email}</TableCell>
                                            <TableCell>{candidate.score}</TableCell>
                                            <TableCell>
                                                <Chip color={getPercentageColor(candidate.percentage)} size="sm">
                                                    {candidate.percentage}%
                                                </Chip>
                                            </TableCell>
                                            <TableCell>
                                                <Chip color="success" size="sm">{candidate.status}</Chip>
                                            </TableCell>
                                            <TableCell>{candidate.timeTaken}</TableCell>
                                            <TableCell>
                                                <div className="flex gap-2">
                                                    <Button size="sm" variant="bordered" onPress={() => navigate(`/my-admin/results/candidate/${candidate.id}`)}>
                                                        <Icon icon="lucide:eye" aria-hidden="true" />
                                                        View
                                                    </Button>
                                                    <Button size="sm" variant="bordered" onPress={() => navigate(`/my-admin/assessment/${id}/candidate/${candidate.id}`)}>
                                                        <Icon icon="lucide:download" aria-hidden="true" />
                                                        Submissions
                                                    </Button>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardBody>
                    </Card>

                    {/* Question-wise Performance */}
                    <Card className="shadow-sm">
                        <CardBody className="p-6">
                            <h2 className="text-lg font-semibold mb-4">Question-wise Performance</h2>

                            <Table aria-label="Question performance table">
                                <TableHeader>
                                    <TableColumn>QUESTION</TableColumn>
                                    <TableColumn>TYPE</TableColumn>
                                    <TableColumn>DIFFICULTY</TableColumn>
                                    <TableColumn>MARKS</TableColumn>
                                    <TableColumn>ATTEMPTS</TableColumn>
                                    <TableColumn>ACCURACY</TableColumn>
                                    <TableColumn>AVG. SCORE</TableColumn>
                                </TableHeader>
                                <TableBody>
                                    {questionPerformance.map((question) => (
                                        <TableRow key={question.id}>
                                            <TableCell>
                                                <div className="font-medium">{question.id}</div>
                                                <div className="text-xs text-slate-500 truncate max-w-xs">{question.text}</div>
                                            </TableCell>
                                            <TableCell>
                                                <Chip color="primary" size="sm" variant="flat">{question.type}</Chip>
                                            </TableCell>
                                            <TableCell>
                                                <Chip color={getDifficultyColor(question.difficulty)} size="sm">
                                                    {question.difficulty}
                                                </Chip>
                                            </TableCell>
                                            <TableCell>{question.marks}</TableCell>
                                            <TableCell>{question.attempts}</TableCell>
                                            <TableCell>
                                                <div className="w-24">
                                                    <Progress
                                                        value={parseFloat(question.accuracy)}
                                                        color="success"
                                                        size="sm"
                                                        className="mb-1"
                                                    />
                                                    <div className="text-xs text-slate-600">{question.accuracy}</div>
                                                </div>
                                            </TableCell>
                                            <TableCell>{question.avgScore}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardBody>
                    </Card>
                </div>

                {/* Right Section - Analytics */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Score Distribution */}
                    <Card className="shadow-sm">
                        <CardBody className="p-6">
                            <h2 className="text-lg font-semibold mb-4">Score Distribution</h2>

                            <div className="flex justify-center">
                                <div className="relative w-48 h-48">
                                    <PieChart width={200} height={200}>
                                        <Pie
                                            data={pieData}
                                            cx={100}
                                            cy={100}
                                            labelLine={false}
                                            outerRadius={80}
                                            dataKey="value"
                                        >
                                            {pieData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.fill} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend />
                                    </PieChart>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <div className="text-2xl font-bold">61.62%</div>
                                        <div className="text-xs text-slate-600">Avg. Completion</div>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                {scoreDistribution.map((dist, index) => (
                                    <div key={index}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-slate-600">{dist.range}</span>
                                            <span className="font-medium">{dist.candidates} candidates</span>
                                        </div>
                                        <Progress
                                            value={(dist.candidates / assessmentData.totalCandidates) * 100}
                                            classNames={{
                                                indicator: dist.color
                                            }}
                                            size="sm"
                                        />
                                    </div>
                                ))}
                            </div>
                        </CardBody>
                    </Card>

                    {/* Performance Analytics */}
                    <Card className="shadow-sm">
                        <CardBody className="p-6">
                            <h2 className="text-lg font-semibold mb-4">Performance Analytics</h2>

                            <div className="mb-4">
                                <h3 className="text-sm font-medium text-slate-700 mb-3">Top Performers</h3>
                                <div className="space-y-2">
                                    {topPerformers.map((performer, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <span className="text-sm text-slate-600">{performer.email}</span>
                                            <Chip color="success" size="sm">{performer.percentage}%</Chip>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-slate-700 mb-3">Need Improvement</h3>
                                <div className="space-y-2">
                                    {needImprovement.map((performer, index) => (
                                        <div key={index} className="flex items-center justify-between">
                                            <span className="text-sm text-slate-600">{performer.email}</span>
                                            <Chip color="danger" size="sm">{performer.percentage}%</Chip>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    {/* Assessment Details */}
                    <Card className="shadow-sm">
                        <CardBody className="p-6">
                            <h2 className="text-lg font-semibold mb-4">Assessment Details</h2>

                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Title:</span>
                                    <span className="font-medium">{assessmentDetails.title}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Duration:</span>
                                    <span className="font-medium">{assessmentDetails.duration}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Total Questions:</span>
                                    <span className="font-medium">{assessmentDetails.totalQuestions}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Total Marks:</span>
                                    <span className="font-medium">{assessmentDetails.totalMarks}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Start Date:</span>
                                    <span className="font-medium">{assessmentDetails.startDate}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600">End Date:</span>
                                    <span className="font-medium">{assessmentDetails.endDate}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Categories:</span>
                                    <span className="font-medium">-</span>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>
        </div>
    );
};