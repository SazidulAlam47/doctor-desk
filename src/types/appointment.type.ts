import { TUser } from "./auth.type";

export type TAppointment = {
    id: string;
    doctorId: string;
    patientId: string;
    date: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    doctor: TUser;
    patient: TUser;
};
