import { TUser } from './auth.type';

type TStatus = 'COMPLETED' | 'CANCELLED' | 'PENDING';

export type TAppointment = {
    id: string;
    doctorId: string;
    patientId: string;
    date: string;
    status: TStatus;
    createdAt: string;
    updatedAt: string;
    doctor: TUser;
    patient: TUser;
};
