import { TLoginResponse, TUser } from '@/types';
import { baseApi } from './baseApi';

const authApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        login: build.mutation<TLoginResponse, any>({
            query: (data) => ({
                url: '/auth/login',
                method: 'POST',
                data,
            }),
            invalidatesTags: ['me'],
        }),
        registerPatient: build.mutation<TUser, any>({
            query: (data) => ({
                url: '/auth/register/patient',
                method: 'POST',
                data,
            }),
            invalidatesTags: ['me'],
        }),
        registerDoctor: build.mutation<TUser, any>({
            query: (data) => ({
                url: '/auth/register/doctor',
                method: 'POST',
                data,
            }),
            invalidatesTags: ['me', 'doctor'],
        }),
    }),
});

export const {
    useLoginMutation,
    useRegisterDoctorMutation,
    useRegisterPatientMutation,
} = authApi;
