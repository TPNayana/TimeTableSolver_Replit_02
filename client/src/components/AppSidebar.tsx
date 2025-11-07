import { Calendar, Upload, Download, Plus, Settings, HelpCircle, Users, BookOpen, GraduationCap } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

interface AppSidebarProps {
  onUploadClick: () => void;
  onNewClassClick: () => void;
}

export function AppSidebar({ onUploadClick, onNewClassClick }: AppSidebarProps) {
  const [selectedView, setSelectedView] = useState<"daily" | "weekly">("weekly");
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>(["CS", "MATH"]);
  const [filtersOpen, setFiltersOpen] = useState(true);

  const departments = ["CS", "MATH", "PHY", "CHEM", "BIO"];
  
  const toggleDepartment = (dept: string) => {
    setSelectedDepartments(prev => 
      prev.includes(dept) 
        ? prev.filter(d => d !== dept)
        : [...prev, dept]
    );
  };

  const handleExport = () => {
    window.location.href = '/api/export/schedule';
  };

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <div className="p-6 pb-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <h1 className="text-lg font-semibold" data-testid="text-app-title">Timetable Scheduler</h1>
            </div>
          </div>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>VIEW</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="flex gap-2 px-4">
              <Button
                size="sm"
                variant={selectedView === "daily" ? "default" : "outline"}
                className="flex-1"
                onClick={() => setSelectedView("daily")}
                data-testid="button-view-daily"
              >
                Daily
              </Button>
              <Button
                size="sm"
                variant={selectedView === "weekly" ? "default" : "outline"}
                className="flex-1"
                onClick={() => setSelectedView("weekly")}
                data-testid="button-view-weekly"
              >
                Weekly
              </Button>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>DATE</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="px-4">
              <Button variant="outline" className="w-full justify-start gap-2" data-testid="button-date-picker">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">Dec 9-13, 2024</span>
              </Button>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator className="my-2" />

        <Collapsible open={filtersOpen} onOpenChange={setFiltersOpen}>
          <SidebarGroup>
            <CollapsibleTrigger asChild>
              <SidebarGroupLabel className="cursor-pointer flex items-center justify-between px-4 hover-elevate">
                FILTERS
                <ChevronDown className={`h-4 w-4 transition-transform ${filtersOpen ? '' : '-rotate-90'}`} />
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarGroupContent>
                <div className="px-4 space-y-3">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-2 block">
                      Departments
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {departments.map((dept) => (
                        <Badge
                          key={dept}
                          variant={selectedDepartments.includes(dept) ? "default" : "outline"}
                          className="cursor-pointer"
                          onClick={() => toggleDepartment(dept)}
                          data-testid={`badge-department-${dept.toLowerCase()}`}
                        >
                          {dept}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>

        <Separator className="my-2" />

        <SidebarGroup>
          <SidebarGroupLabel>QUICK ACTIONS</SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="px-4 space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start gap-2"
                onClick={onUploadClick}
                data-testid="button-upload-csv"
              >
                <Upload className="h-4 w-4" />
                Upload CSV
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start gap-2"
                onClick={handleExport}
                data-testid="button-export"
              >
                <Download className="h-4 w-4" />
                Export Schedule
              </Button>
              <Button 
                variant="default" 
                className="w-full justify-start gap-2"
                onClick={onNewClassClick}
                data-testid="button-new-class"
              >
                <Plus className="h-4 w-4" />
                New Class
              </Button>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton data-testid="button-settings">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton data-testid="button-help">
              <HelpCircle className="h-4 w-4" />
              <span>Help</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
