import React, { useState } from 'react';
import Button from '@/components/Button';
import 'react-responsive-modal/styles.css';
import { Modal } from 'react-responsive-modal';
import DInput from '@/components/form/DInput';
import DForm from '@/components/form/DForm';
import { FieldValues } from 'react-hook-form';
import { TUser } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { bookAppointmentSchema } from '@/schemas/appointment.schema';
import { toast } from 'sonner';
import { useCreateAppointmentMutation } from '@/redux/api/appointmentApi';
import { useRouter } from 'next/navigation';

type BookAppointmentModalProps = {
    doctor: TUser;
};

const BookAppointmentModal = ({ doctor }: BookAppointmentModalProps) => {
    const router = useRouter();
    const [open, setOpen] = useState(false);

    const [createAppointment] = useCreateAppointmentMutation();

    const handleSubmit = async (data: FieldValues) => {
        setOpen(false);

        const newAppointment = {
            doctorId: doctor.id,
            date: data.date,
        };

        const toastId = toast.loading('Booking Appointment...');

        try {
            await createAppointment(newAppointment).unwrap();

            router.push('/patient/appointments');
            toast.success('Appointment booked!', { id: toastId });
        } catch (error: any) {
            toast.error(error.message || error.data || 'Something went wrong', {
                id: toastId,
            });
        }
    };

    return (
        <div>
            <Button
                onClick={() => setOpen(true)}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
                Book Appointment
            </Button>

            <Modal open={open} onClose={() => setOpen(false)} center>
                <div className="p-3 mt-1 space-y-3">
                    <h2 className="text-2xl">Book a Appointment</h2>
                    <p>Book a Appointment with {doctor.name}</p>
                    <DForm
                        onSubmit={handleSubmit}
                        resolver={zodResolver(bookAppointmentSchema)}
                    >
                        <DInput name="date" label="Date" type="date" />
                        <Button type="submit">Book</Button>
                    </DForm>
                </div>
            </Modal>
        </div>
    );
};

export default BookAppointmentModal;
