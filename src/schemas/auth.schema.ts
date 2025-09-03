import z from 'zod';

export const patientRegisterSchema = z.object({
    name: z
        .string({ message: 'Please enter your name' })
        .min(1, 'Please enter your name'),
    email: z.email('Please enter a valid email'),
    password: z
        .string({ message: 'Please enter your password' })
        .min(6, 'Password must be at least 6 characters'),
    photo_url: z.url('Please enter a valid URL').optional(),
});

export const doctorRegisterSchema = z.object({
    name: z
        .string({ message: 'Please enter your name' })
        .min(2, 'Please enter your name'),
    email: z.email('Please enter a valid email'),
    password: z
        .string({ message: 'Please enter your password' })
        .min(6, 'Password must be at least 6 characters'),
    photo_url: z.url('Please enter a valid URL').optional().or(z.literal('')),
    specialization: z
        .string({ message: 'Please select a specialization' })
        .min(1, 'Please select a specialization'),
});

export const loginSchema = z.object({
    email: z.email('Please enter a valid email'),
    password: z
        .string({ message: 'Please enter your password' })
        .min(1, 'Please enter your password'),
    role: z.string().min(1, 'Please select your role'),
});
