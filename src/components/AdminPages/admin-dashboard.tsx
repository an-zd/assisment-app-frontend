import React from "react"
import { useNavigate } from "react-router-dom"
import { StatsCard } from "../stats-card"
import { RecentItemsCard } from "./recent-items-card"

import { Button } from "@heroui/react"
import { Icon } from "@iconify/react"


export const AdminDashboard = () => {
  const navigate = useNavigate()

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-slate-800">Dashboard</h1>
      </div>

      {/* Quick Actions */}
      <section className="mb-8">
        <h2 className="text-lg font-medium text-slate-700 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            className="h-12 bg-gradient-to-r from-blue-500 to-blue-600"
            startContent={<Icon icon="lucide:user-plus" />}
            onPress={() => navigate("/my-admin/candidates/add")}
          >
            Add Candidate
          </Button>
          <Button
            className="h-12 bg-gradient-to-r from-green-500 to-green-600"
            startContent={<Icon icon="lucide:file-plus" />}
            onPress={() => navigate("/my-admin/assessment/create")}
          >
            Create Assessment
          </Button>
          <Button
            className="h-12 bg-gradient-to-r from-cyan-500 to-cyan-600"
            startContent={<Icon icon="lucide:plus-circle" />}
            onPress={() => navigate("/my-admin/question/add")}
          >
            Add Question
          </Button>
          <Button
            className="h-12 bg-gradient-to-r from-yellow-500 to-yellow-600"
            startContent={<Icon icon="lucide:upload" />}
            onPress={() => navigate("/my-admin/bulk-upload")}
          >
            Bulk Upload
          </Button>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="mb-8">
        <h2 className="text-lg font-medium text-slate-700 mb-4">Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div onClick={() => navigate("/my-admin/candidates")} className="cursor-pointer">
            <StatsCard
              title="Total Candidates"
              value="1,248"
              icon="lucide:users"
              trend="+12% from last month"
              color="blue"
            />
          </div>
          <div onClick={() => navigate("/my-admin/assessments")} className="cursor-pointer">
            <StatsCard
              title="Total Assessments"
              value="84"
              icon="lucide:clipboard-list"
              trend="+7% from last month"
              color="green"
            />
          </div>
          <div onClick={() => navigate("/my-admin/questions")} className="cursor-pointer">
            <StatsCard
              title="Total Questions"
              value="2,560"
              icon="lucide:help-circle"
              trend="+18% from last month"
              color="amber"
            />
          </div>
          <div onClick={() => navigate("/my-admin/results")} className="cursor-pointer">
            <StatsCard
              title="Results & Analytics"
              value="32"
              icon="lucide:activity"
              trend="+24% from last month"
              color="cyan"
            />
          </div>
        </div>
      </section>

      {/* Recent Items */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentItemsCard
          title="Recent Assessments"
          icon="lucide:clipboard-list"
          items={[
            { name: "Frontend Developer Assessment", time: "2 hours ago", status: "Active" },
            { name: "Python Data Science Test", time: "5 hours ago", status: "Active" },
            { name: "UX Design Challenge", time: "Yesterday", status: "Completed" },
            { name: "DevOps Engineer Assessment", time: "2 days ago", status: "Active" },
            { name: "Product Manager Interview", time: "3 days ago", status: "Completed" },
          ]}
          type="assessment"
        />

        <RecentItemsCard
          title="Recent Candidates"
          icon="lucide:users"
          items={[
            { name: "alex.johnson@example.com", time: "1 hour ago", status: "Pending" },
            { name: "sarah.miller@example.com", time: "3 hours ago", status: "Completed" },
            { name: "david.wilson@example.com", time: "Yesterday", status: "In Progress" },
            { name: "emma.brown@example.com", time: "Yesterday", status: "Completed" },
            { name: "michael.davis@example.com", time: "3 days ago", status: "Pending" },
          ]}
          type="candidate"
        />
      </section>
    </div>
  )
}