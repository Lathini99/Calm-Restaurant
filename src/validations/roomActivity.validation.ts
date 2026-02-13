import * as z from 'zod';

export const ActivitySchema = z.object({
    activityName: z.string().min(1, "Activity Name is required."),
    description: z.string().min(10, "Description must be at least 10 characters."),
})