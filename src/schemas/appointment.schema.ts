import z from "zod";

export const bookAppointmentSchema = z.object({
    date: z.string({ message: "Please select a date" }),
});
