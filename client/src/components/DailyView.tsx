import { ClassEventCard } from "./ClassEventCard";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format24To12Hour } from "@/lib/timeFormatter";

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
  courseId?: string;
  teacherId?: string;
  studentGroupId?: string;
}

interface DailyViewProps {
  events: ClassEvent[];
  selectedDay: string;
  onEventClick: (event: ClassEvent) => void;
  onEventDragStart?: (event: ClassEvent) => void;
}

export function DailyView({ events, selectedDay, onEventClick, onEventDragStart }: DailyViewProps) {
  const timeSlots = [
    "08:00", "09:00", "10:00", "11:00", "12:00",
    "13:00", "14:00", "15:00", "16:00", "17:00"
  ];

  const dayEvents = events.filter(e => e.day === selectedDay);

  const getEventsForSlot = (time: string) => {
    return dayEvents.filter(event => event.startTime === time);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="min-w-max">
            <div className="sticky top-0 z-20 bg-background border-b p-4">
              <div className="text-lg font-semibold">{selectedDay}</div>
            </div>

            <div className="divide-y">
              {timeSlots.map((time) => {
                const slotEvents = getEventsForSlot(time);
                return (
                  <div key={time} className="flex border-b" data-testid={`row-time-${time}`}>
                    <div className="w-24 flex-shrink-0 p-4 bg-muted/30 border-r">
                      <span className="text-xs text-muted-foreground font-medium">
                        {format24To12Hour(time)}
                      </span>
                    </div>
                    <div
                      className="flex-1 p-4 min-h-[100px] hover-elevate"
                      data-testid={`cell-${selectedDay.toLowerCase()}-${time}`}
                    >
                      {slotEvents.length === 0 ? (
                        <div className="h-full border border-dashed border-border/50 rounded-md" />
                      ) : (
                        <div className="space-y-2">
                          {slotEvents.map((event) => (
                            <ClassEventCard
                              key={event.id}
                              event={event}
                              onClick={() => onEventClick(event)}
                              onDragStart={() => onEventDragStart?.(event)}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
