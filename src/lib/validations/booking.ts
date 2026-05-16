import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  pickupAddress: z.string().min(5, "Please enter a valid pickup address"),
  destinationAddress: z.string().min(5, "Please enter a valid destination address"),
  itemCategory: z.enum([
    "LUGGAGE", "FURNITURE", "MATTRESS", "APPLIANCE",
    "PARCEL", "BICYCLE", "CAR_PARTS", "OTHER"
  ]),
  itemDescription: z.string().min(5, "Please describe your items"),
  numberOfItems: z.number().int().min(1, "At least 1 item required"),
  weight: z.number().optional(),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  additionalNotes: z.string().optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
