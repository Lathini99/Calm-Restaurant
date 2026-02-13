import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTimestamp(timestamp: string | number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString(); // or use custom formatting logic
}

export function formatTime(time: string): string {
  // Check if time contains 'PM' or 'AM' and format it correctly
  const timePattern = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i;
  const match = time.match(timePattern);

  if (match) {
    const hours = parseInt(match[1]);
    const minutes = match[2];
    const ampm = match[3].toUpperCase();

    let formattedHours = hours;
    if (ampm === 'PM' && hours < 12) {
      formattedHours = hours + 12;
    } else if (ampm === 'AM' && hours === 12) {
      formattedHours = 0; // midnight case
    }

    return `${formattedHours}:${minutes}`;
  }

  // If time is already in 24-hour format (like "20:00"), return it directly
  const time24HourPattern = /^(\d{2}):(\d{2})$/;
  if (time.match(time24HourPattern)) {
    return time;
  }

  // Fallback for invalid times
  return "Invalid Time";
}
