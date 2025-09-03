import { TAppointment } from "@/types/appointment.type";
import { baseApi } from "./baseApi";
import { TMeta } from "@/types";

const appointmentApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        createAppointment: build.mutation<TAppointment, any>({
            query: (data) => ({
                url: "/appointments",
                method: "POST",
                data,
            }),
            invalidatesTags: ["appointment"],
        }),
        getAllDoctorAppointment: build.query({
            query: (args: Record<string, unknown>) => ({
                url: "/appointments/doctor",
                method: "GET",
                params: args,
            }),
            transformResponse: (response: TAppointment[], meta: TMeta) => {
                return {
                    appointments: response,
                    meta,
                };
            },
            providesTags: ["appointment"],
        }),
        getAllPatientAppointment: build.query({
            query: (args: Record<string, unknown>) => ({
                url: "/appointments/patient",
                method: "GET",
                params: args,
            }),
            transformResponse: (response: TAppointment[], meta: TMeta) => {
                return {
                    appointments: response,
                    meta,
                };
            },
            providesTags: ["appointment"],
        }),
        updateAppointmentStatus: build.mutation<TAppointment, any>({
            query: (data) => ({
                url: "/appointments/update-status",
                method: "PATCH",
                data,
            }),
            invalidatesTags: ["appointment"],
        }),
    }),
});

export const {
    useCreateAppointmentMutation,
    useGetAllDoctorAppointmentQuery,
    useGetAllPatientAppointmentQuery,
    useUpdateAppointmentStatusMutation,
} = appointmentApi;
