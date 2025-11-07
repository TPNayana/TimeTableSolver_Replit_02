import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { CalendarGrid } from "@/components/CalendarGrid";
import { UploadModal } from "@/components/UploadModal";
import { EditClassModal } from "@/components/EditClassModal";
import { ConflictBanner } from "@/components/ConflictBanner";
import { ThemeToggle } from "@/components/ThemeToggle";

interface ClassEvent {
  id: string;
  courseName: string;
  courseCode: string;
  teacherName: string;
  studentGroup: string;
  day: string;
  startTime: string;
  endTime: string;
  hasConflict?: boolean;
}

export default function Home() {
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<ClassEvent | null>(null);
  const [showConflictBanner, setShowConflictBanner] = useState(true);

  const [events, setEvents] = useState<ClassEvent[]>([
    {
      id: "1",
      courseName: "Data Structures",
      courseCode: "CS201",
      teacherName: "Dr. Smith",
      studentGroup: "CS-3A",
      day: "Monday",
      startTime: "09:00",
      endTime: "10:00",
      hasConflict: false,
    },
    {
      id: "2",
      courseName: "Calculus II",
      courseCode: "MATH202",
      teacherName: "Prof. Johnson",
      studentGroup: "MATH-2B",
      day: "Monday",
      startTime: "10:00",
      endTime: "11:00",
      hasConflict: false,
    },
    {
      id: "3",
      courseName: "Database Systems",
      courseCode: "CS301",
      teacherName: "Dr. Smith",
      studentGroup: "CS-4A",
      day: "Tuesday",
      startTime: "09:00",
      endTime: "10:00",
      hasConflict: true,
    },
    {
      id: "4",
      courseName: "Linear Algebra",
      courseCode: "MATH301",
      teacherName: "Dr. Williams",
      studentGroup: "CS-3A",
      day: "Wednesday",
      startTime: "11:00",
      endTime: "12:00",
      hasConflict: false,
    },
    {
      id: "5",
      courseName: "Computer Networks",
      courseCode: "CS401",
      teacherName: "Prof. Brown",
      studentGroup: "CS-4A",
      day: "Thursday",
      startTime: "14:00",
      endTime: "15:00",
      hasConflict: false,
    },
    {
      id: "6",
      courseName: "Algorithms",
      courseCode: "CS202",
      teacherName: "Dr. Smith",
      studentGroup: "CS-3B",
      day: "Friday",
      startTime: "10:00",
      endTime: "11:00",
      hasConflict: true,
    },
  ]);

  const conflictCount = events.filter(e => e.hasConflict).length;

  const handleEventClick = (event: ClassEvent) => {
    setSelectedEvent(event);
    setEditModalOpen(true);
  };

  const handleNewClass = () => {
    setSelectedEvent(null);
    setEditModalOpen(true);
  };

  const handleSaveEvent = (event: ClassEvent) => {
    if (event.id) {
      setEvents(prev => prev.map(e => e.id === event.id ? event : e));
    } else {
      const newEvent = { ...event, id: Date.now().toString() };
      setEvents(prev => [...prev, newEvent]);
    }
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const handleUpload = (file: File) => {
    console.log('Processing file:', file.name);
  };

  const mockSuggestions = [
    {
      day: "Tuesday",
      time: "10:00",
      available: true,
      conflicts: [],
    },
    {
      day: "Wednesday",
      time: "14:00",
      available: true,
      conflicts: [],
    },
    {
      day: "Thursday",
      time: "09:00",
      available: false,
      conflicts: ["Dr. Smith teaching CS301"],
    },
  ];

  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <>
      {showConflictBanner && conflictCount > 0 && (
        <ConflictBanner
          conflictCount={conflictCount}
          onReview={() => console.log('Reviewing conflicts')}
          onDismiss={() => setShowConflictBanner(false)}
        />
      )}

      <SidebarProvider style={style as React.CSSProperties}>
        <div className="flex h-screen w-full">
          <AppSidebar
            onUploadClick={() => setUploadModalOpen(true)}
            onNewClassClick={handleNewClass}
          />
          <div className="flex flex-col flex-1">
            <header className="flex items-center justify-between p-4 border-b bg-card sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
                <h2 className="text-lg font-semibold" data-testid="text-page-title">
                  Weekly Schedule
                </h2>
              </div>
              <ThemeToggle />
            </header>
            <main className="flex-1 overflow-hidden p-4">
              <CalendarGrid
                events={events}
                onEventClick={handleEventClick}
                onEventDragStart={(event) => console.log('Dragging:', event)}
              />
            </main>
          </div>
        </div>
      </SidebarProvider>

      <UploadModal
        open={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        onUpload={handleUpload}
      />

      <EditClassModal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        event={selectedEvent}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        suggestions={mockSuggestions}
      />
    </>
  );
}
