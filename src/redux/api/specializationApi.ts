import { baseApi } from './baseApi';

const specializationApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getAllSpecializations: build.query<string[], any>({
            query: () => ({
                url: '/specializations',
                method: 'GET',
            }),
            providesTags: ['specialization'],
        }),
    }),
});

export const { useGetAllSpecializationsQuery } = specializationApi;
