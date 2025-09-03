import { TAppointment } from "@/types/appointment.type";
import { baseApi } from "./baseApi";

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
    }),
});

export const { useCreateAppointmentMutation } = appointmentApi;
