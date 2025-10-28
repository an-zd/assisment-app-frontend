import React from "react";
import { Card, CardBody, Button, Avatar } from "@heroui/react";
import { Icon } from "@iconify/react";

interface RecentItem {
  name: string;
  time: string;
  status: string;
}

interface RecentItemsCardProps {
  title: string;
  icon: string;
  items: RecentItem[];
  type: "assessment" | "candidate";
}

export const RecentItemsCard: React.FC<RecentItemsCardProps> = ({ title, icon, items, type }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
      case "completed":
        return "text-green-600 bg-green-50";
      case "pending":
        return "text-amber-600 bg-amber-50";
      case "in progress":
        return "text-blue-600 bg-blue-50";
      default:
        return "text-slate-600 bg-slate-50";
    }
  };

  return (
    <Card className="shadow-md rounded-xl overflow-hidden h-full">
      <CardBody className="p-0">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Icon icon={icon} className="text-primary-500" width={20} />
            <h3 className="text-lg font-medium">{title}</h3>
          </div>
          <Button
            variant="light"
            size="sm"
            endContent={<Icon icon="lucide:chevron-right" width={16} />}
          >
            View All
          </Button>
        </div>
        
        <div className="p-2">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                {type === "candidate" ? (
                  <Avatar 
                    src={`https://img.heroui.chat/image/avatar?w=200&h=200&u=${index + 10}`} 
                    size="sm"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                    <Icon icon="lucide:file-text" className="text-primary-500" width={16} />
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.time}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(item.status)}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};