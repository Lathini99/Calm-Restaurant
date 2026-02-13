
import { z } from 'zod';

export const FacilitySchema = z.object({
    facilityName: z.string().min(1, "Facility Name is required."),
    description: z.string().min(10, "Description must be at least 10 characters."),
});