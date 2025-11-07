import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, Check } from "lucide-react";

interface ClassEvent {
  id: string;
  courseName: string;
  courseCode: string;
  teacherName: string;
  studentGroup: string;
  day: string;
  startTime: string;
  endTime: string;
}

interface EditClassModalProps {
  open: boolean;
  onClose: () => void;
  event: ClassEvent | null;
  onSave: (event: ClassEvent) => void;
  onDelete?: (id: string) => void;
  suggestions?: Array<{
    day: string;
    time: string;
    available: boolean;
    conflicts: string[];
  }>;
}

export function EditClassModal({ open, onClose, event, onSave, onDelete, suggestions }: EditClassModalProps) {
  const [formData, setFormData] = useState<ClassEvent>(
    event || {
      id: "",
      courseName: "",
      courseCode: "",
      teacherName: "",
      studentGroup: "",
      day: "Monday",
      startTime: "09:00",
      endTime: "10:00",
    }
  );

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const handleDelete = () => {
    if (event && onDelete) {
      onDelete(event.id);
      onClose();
    }
  };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const times = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" data-testid="modal-edit-class">
        <DialogHeader>
          <DialogTitle>{event ? 'Edit Class' : 'New Class'}</DialogTitle>
          <DialogDescription>
            {event ? 'Modify class details and schedule' : 'Add a new class to the timetable'}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="courseName">Course Name</Label>
              <Input
                id="courseName"
                value={formData.courseName}
                onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                placeholder="e.g., Data Structures"
                data-testid="input-course-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="courseCode">Course Code</Label>
              <Input
                id="courseCode"
                value={formData.courseCode}
                onChange={(e) => setFormData({ ...formData, courseCode: e.target.value })}
                placeholder="e.g., CS201"
                data-testid="input-course-code"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="teacher">Teacher</Label>
              <Select
                value={formData.teacherName}
                onValueChange={(value) => setFormData({ ...formData, teacherName: value })}
              >
                <SelectTrigger data-testid="select-teacher">
                  <SelectValue placeholder="Select teacher" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dr. Smith">Dr. Smith</SelectItem>
                  <SelectItem value="Prof. Johnson">Prof. Johnson</SelectItem>
                  <SelectItem value="Dr. Williams">Dr. Williams</SelectItem>
                  <SelectItem value="Prof. Brown">Prof. Brown</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="studentGroup">Student Group</Label>
              <Select
                value={formData.studentGroup}
                onValueChange={(value) => setFormData({ ...formData, studentGroup: value })}
              >
                <SelectTrigger data-testid="select-student-group">
                  <SelectValue placeholder="Select group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CS-3A">CS-3A</SelectItem>
                  <SelectItem value="CS-3B">CS-3B</SelectItem>
                  <SelectItem value="MATH-2A">MATH-2A</SelectItem>
                  <SelectItem value="MATH-2B">MATH-2B</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="day">Day</Label>
              <Select
                value={formData.day}
                onValueChange={(value) => setFormData({ ...formData, day: value })}
              >
                <SelectTrigger data-testid="select-day">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {days.map((day) => (
                    <SelectItem key={day} value={day}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="startTime">Start Time</Label>
              <Select
                value={formData.startTime}
                onValueChange={(value) => setFormData({ ...formData, startTime: value })}
              >
                <SelectTrigger data-testid="select-start-time">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {times.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="endTime">End Time</Label>
              <Select
                value={formData.endTime}
                onValueChange={(value) => setFormData({ ...formData, endTime: value })}
              >
                <SelectTrigger data-testid="select-end-time">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {times.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {suggestions && suggestions.length > 0 && (
            <>
              <Separator />
              <div className="space-y-2">
                <Label className="text-xs font-medium uppercase tracking-wide">
                  Smart Suggestions
                </Label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {suggestions.map((suggestion, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-md border ${
                        suggestion.available
                          ? 'border-border bg-card hover-elevate cursor-pointer'
                          : 'border-destructive/50 bg-destructive/5'
                      }`}
                      onClick={() => {
                        if (suggestion.available) {
                          setFormData({
                            ...formData,
                            day: suggestion.day,
                            startTime: suggestion.time,
                          });
                        }
                      }}
                      data-testid={`suggestion-${idx}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {suggestion.available ? (
                            <Check className="h-4 w-4 text-primary" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-destructive" />
                          )}
                          <span className="text-sm font-medium">
                            {suggestion.day}, {suggestion.time}
                          </span>
                        </div>
                        {!suggestion.available && (
                          <span className="text-xs text-destructive">
                            {suggestion.conflicts.length} conflict(s)
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <DialogFooter className="gap-2">
          {event && onDelete && (
            <Button 
              variant="destructive" 
              onClick={handleDelete} 
              className="mr-auto"
              data-testid="button-delete-class"
            >
              Delete Class
            </Button>
          )}
          <Button variant="outline" onClick={onClose} data-testid="button-cancel-edit">
            Cancel
          </Button>
          <Button onClick={handleSave} data-testid="button-save-class">
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
