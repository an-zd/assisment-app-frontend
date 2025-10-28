import React from "react";
import { Card, CardBody } from "@heroui/react";
import { Icon } from "@iconify/react";

interface StatsCardProps {
  title: string;
  value: string;
  icon: string;
  trend: string;
  color: "blue" | "green" | "cyan" | "amber" | "red" | "purple";
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, trend, color }) => {
  const colorMap = {
    blue: "from-blue-500 to-blue-600 text-blue-100",
    green: "from-green-500 to-green-600 text-green-100",
    cyan: "from-cyan-500 to-cyan-600 text-cyan-100",
    amber: "from-amber-500 to-amber-600 text-amber-100",
    red: "from-red-500 to-red-600 text-red-100",
    purple: "from-purple-500 to-purple-600 text-purple-100",
  };

  return (
    <Card className="shadow-md rounded-xl overflow-hidden">
      <CardBody className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <h3 className="text-2xl font-semibold mt-1">{value}</h3>
            <p className="text-xs text-green-600 mt-1">{trend}</p>
          </div>
          <div className={`rounded-full p-3 bg-gradient-to-br ${colorMap[color]}`}>
            <Icon icon={icon} width={24} height={24} />
          </div>
        </div>
      </CardBody>
    </Card>
  );
};