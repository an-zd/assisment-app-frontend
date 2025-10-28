import React from "react";
import { 
  Table, 
  TableHeader, 
  TableColumn, 
  TableBody, 
  TableRow, 
  TableCell, 
  Input, 
  Button, 
  Checkbox,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Pagination
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
interface Candidate {
  id: string;
  username: string;
  name: string;
  email: string;
  phone: string;
  joined: string;
}
interface CandidateManagementProps {
  onAddCandidate?: () => void;
}

export const CandidateManagement: React.FC<CandidateManagementProps> = ({ onAddCandidate }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState("");
  const [startDate, setStartDate] = React.useState("");
  const [endDate, setEndDate] = React.useState("");
  const [selectedKeys, setSelectedKeys] = React.useState<Set<string>>(new Set([]));
  const [page, setPage] = React.useState(1);
  const rowsPerPage = 10;

  // Sample candidate data
  const candidates: Candidate[] = [
    { id: "1", username: "abhishek", name: "abhishek jain", email: "abhishek@zecdata.com", phone: "123", joined: "Oct 10, 2025" },
    { id: "2", username: "ved", name: "ved gupta", email: "vedika.g@zecdata.com", phone: "6261127310", joined: "Oct 10, 2025" },
    { id: "3", username: "pawan.n@zecdata.com", name: "Pawan Nagar", email: "pawan.n@zecdata.com", phone: "0000000000", joined: "Oct 06, 2025" },
    { id: "4", username: "vijay.g@zecdata.com", name: "Vijay Goyal", email: "vijay.g@zecdata.com", phone: "0000000000", joined: "Oct 06, 2025" },
    { id: "5", username: "divya.n@zecdata.com", name: "Divya Nigam", email: "divya.n@zecdata.com", phone: "0000000000", joined: "Oct 06, 2025" },
    { id: "6", username: "sonika.r@zecdata.com", name: "Sonika Raghuwanshi", email: "sonika.r@zecdata.com", phone: "0000000000", joined: "Oct 06, 2025" },
    
  ];

  const filteredCandidates = React.useMemo(() => {
    let filtered = [...candidates];
    
    if (searchQuery) {
      filtered = filtered.filter(candidate => 
        candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        candidate.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        candidate.username.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Add date filtering logic here if needed
    
    return filtered;
  }, [candidates, searchQuery]);

  const paginatedCandidates = React.useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    
    return filteredCandidates.slice(start, end);
  }, [filteredCandidates, page]);

  const handleSelectionChange = (keys: Set<string>) => {
    console.log("Selected keys:", Array.from(keys));
    setSelectedKeys(keys);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search logic is already handled in the filteredCandidates memo
  };

  const handleDeleteSelected = () => {
    console.log("Deleting selected candidates:", Array.from(selectedKeys));
    // Implement delete logic here
  };

  const handleAddCandidate = () => {
    if (onAddCandidate) {
      onAddCandidate();
    } else {
      navigate("/my-admin/candidates/add");
    }
  };

  const handleImport = () => {
    console.log("Import clicked");
    // Implement import logic here
  };

  const handleExport = () => {
    console.log("Export clicked");
    // Implement export logic here
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setStartDate("");
    setEndDate("");
  };

  const renderCell = (candidate: Candidate, columnKey: string) => {
    switch (columnKey) {
      case "username":
        return <div>{candidate.username}</div>;
      case "name":
        return <div>{candidate.name}</div>;
      case "email":
        return <div>{candidate.email}</div>;
      case "phone":
        return <div>{candidate.phone}</div>;
      case "joined":
        return <div>{candidate.joined}</div>;
      case "actions":
        return (
          <div className="flex justify-center">
            <Button 
              isIconOnly 
              size="sm" 
              variant="light" 
              color="danger"
              onPress={() => console.log("Delete candidate:", candidate.id)}
            >
              <Icon icon="lucide:trash-2" width={18} />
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
        <h1 className="text-2xl font-semibold text-slate-800">Candidate Management</h1>
        <div className="flex gap-2">
          <Button 
            color="primary" 
            startContent={<Icon icon="lucide:plus" />}
            onPress={handleAddCandidate}
          >
            Add Candidate
          </Button>
          <Button 
            variant="bordered" 
            startContent={<Icon icon="lucide:upload" />}
            onPress={()=>navigate("/my-admin/candidates/import")}
          >
            Import
          </Button>
          <Button 
            variant="bordered" 
            startContent={<Icon icon="lucide:download" />}
            onPress={handleExport}
          >
            Export
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <form onSubmit={handleSearch} className="flex-1 flex gap-2">
            <Input
              placeholder="Search candidates..."
              value={searchQuery}
              onValueChange={setSearchQuery}
              startContent={<Icon icon="lucide:search" className="text-default-400" />}
              className="flex-1"
            />
            <Button type="submit" color="primary">
              <Icon icon="lucide:search" />
            </Button>
          </form>
          
          <div className="flex gap-2">
            <Input
              type="date"
              placeholder="Start Date"
              value={startDate}
              onValueChange={setStartDate}
              className="w-40"
            />
            <Input
              type="date"
              placeholder="End Date"
              value={endDate}
              onValueChange={setEndDate}
              className="w-40"
            />
            <Button 
              variant="light" 
              onPress={handleClearFilters}
              isIconOnly
            >
              <Icon icon="lucide:x" />
            </Button>
            <Button 
              variant="light" 
              startContent={<Icon icon="lucide:filter" />}
            >
              Filter
            </Button>
          </div>
        </div>

        {selectedKeys.size > 0 && (
          <div className="mb-4">
            <Button 
              color="danger" 
              variant="flat"
              startContent={<Icon icon="lucide:trash-2" />}
              onPress={handleDeleteSelected}
            >
              Delete Selected
            </Button>
          </div>
        )}

        <Table
          aria-label="Candidates table"
          selectionMode="multiple"
          selectedKeys={selectedKeys}
          onSelectionChange={handleSelectionChange as any}
          removeWrapper
        >
          <TableHeader>
            <TableColumn key="username">Username</TableColumn>
            <TableColumn key="name">Name</TableColumn>
            <TableColumn key="email">Email</TableColumn>
            <TableColumn key="phone">Phone</TableColumn>
            <TableColumn key="joined">Joined</TableColumn>
            <TableColumn key="actions" align="center">Actions</TableColumn>
          </TableHeader>
          <TableBody items={paginatedCandidates}>
            {(item) => (
              <TableRow key={item.id}>
                {(columnKey) => (
                  <TableCell>{renderCell(item, columnKey.toString())}</TableCell>
                )}
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-500">
            {selectedKeys.size} of {filteredCandidates.length} selected
          </span>
          <Pagination
            total={Math.ceil(filteredCandidates.length / rowsPerPage)}
            page={page}
            onChange={setPage}
          />
        </div>
      </div>
    </div>
  );
};
  