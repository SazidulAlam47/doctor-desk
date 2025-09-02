import { TMeta, TUser } from "@/types";
import { baseApi } from "./baseApi";

const doctorApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getAllDoctors: build.query({
            query: (args: Record<string, unknown>) => ({
                url: "/doctors",
                method: "GET",
                params: args,
            }),
            transformResponse: (response: TUser[], meta: TMeta) => {
                return {
                    doctors: response,
                    meta,
                };
            },
            providesTags: ["specialization"],
        }),
    }),
});

export const { useGetAllDoctorsQuery } = doctorApi;
