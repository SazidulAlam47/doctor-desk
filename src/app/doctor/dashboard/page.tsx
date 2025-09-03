'use client';
import Container from '@/components/Container';
import PaginationSection from '@/components/PaginationSection';
import {
    useGetAllDoctorAppointmentQuery,
    useUpdateAppointmentStatusMutation,
} from '@/redux/api/appointmentApi';
import { useState } from 'react';
import Button from '@/components/Button';
import Loader from '@/components/Loader';
import Chip from '@/components/Chip';
import moment from 'moment';
import Swal from 'sweetalert2';
import { TAppointment } from '@/types/appointment.type';
import { toast } from 'sonner';
import StatusSelect from '@/components/StatusSelect';
import DateFilter from './components/DateFilter';

const DoctorDashboardPage = () => {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState('');
    const [date, setDate] = useState('');

    const [updateAppointmentStatus] = useUpdateAppointmentStatusMutation();

    const { data: appointmentsData, isLoading } =
        useGetAllDoctorAppointmentQuery({
            page,
            limit: 10,
            status,
            date,
        });

    const handleCancel = (appointment: TAppointment) => {
        Swal.fire({
            title: 'Cancel Appointment?',
            text: `Cancel Appointment with ${
                appointment.patient.name
            } on ${moment(appointment.date).format('D MMM, YY')}?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, Cancel it!',
            cancelButtonText: 'No',
        }).then(async (result) => {
            if (result.isConfirmed) {
                const toastId = toast.loading('Canceling Appointment...');

                const data = {
                    status: 'CANCELLED',
                    appointment_id: appointment.id,
                };

                try {
                    await updateAppointmentStatus(data).unwrap();

                    toast.success('Your Appointment has been Canceled', {
                        id: toastId,
                    });
                } catch (error: any) {
                    toast.error(
                        error.message || error.data || 'Something went wrong',
                        {
                            id: toastId,
                        },
                    );
                }
            }
        });
    };

    const handleComplete = (appointment: TAppointment) => {
        Swal.fire({
            title: 'Complete Appointment?',
            text: `Complete Appointment with ${
                appointment.patient.name
            } on ${moment(appointment.date).format('D MMM, YY')}?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, Complete it!',
            cancelButtonText: 'No',
        }).then(async (result) => {
            if (result.isConfirmed) {
                const toastId = toast.loading('Completing Appointment...');

                const data = {
                    status: 'COMPLETED',
                    appointment_id: appointment.id,
                };

                try {
                    await updateAppointmentStatus(data).unwrap();

                    toast.success('Your Appointment has been Completed', {
                        id: toastId,
                    });
                } catch (error: any) {
                    toast.error(
                        error.message || error.data || 'Something went wrong',
                        {
                            id: toastId,
                        },
                    );
                }
            }
        });
    };

    if (isLoading) {
        return <Loader />;
    }

    return (
        <Container className="py-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    My Appointments
                </h1>
                <div className="flex gap-2 items-center">
                    <DateFilter setDate={setDate} />
                    <StatusSelect setStatus={setStatus} setPage={setPage} />
                </div>
            </div>

            {appointmentsData?.appointments?.length ? (
                <div className="overflow-x-auto shadow rounded-lg bg-white border border-gray-200 mt-4">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Patient Name
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {appointmentsData?.appointments.map(
                                (appointment) => (
                                    <tr
                                        key={appointment.id}
                                        className="hover:bg-gray-50"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {appointment.patient?.name}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                            {moment(appointment.date).format(
                                                'Do MMMM, YYYY',
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <Chip
                                                label={
                                                    appointment.status ||
                                                    'PENDING'
                                                }
                                                variant={
                                                    appointment.status ===
                                                    'PENDING'
                                                        ? 'yellow'
                                                        : appointment.status ===
                                                            'COMPLETED'
                                                          ? 'green'
                                                          : 'red'
                                                }
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm flex items-center gap-3">
                                            {appointment.status ===
                                                'PENDING' && (
                                                <>
                                                    <Button
                                                        onClick={() =>
                                                            handleComplete(
                                                                appointment,
                                                            )
                                                        }
                                                        className="w-auto px-2.5 py-1.5 bg-green-600 hover:bg-green-700"
                                                    >
                                                        Complete
                                                    </Button>
                                                    <Button
                                                        onClick={() =>
                                                            handleCancel(
                                                                appointment,
                                                            )
                                                        }
                                                        className="w-auto px-2.5 py-1.5 bg-red-600 hover:bg-red-700"
                                                    >
                                                        Cancel
                                                    </Button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ),
                            )}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="text-center py-12 text-gray-500">
                    No appointments found.
                </div>
            )}

            <PaginationSection
                meta={appointmentsData?.meta}
                setPage={setPage}
                dataName="appointments"
            />
        </Container>
    );
};

export default DoctorDashboardPage;
