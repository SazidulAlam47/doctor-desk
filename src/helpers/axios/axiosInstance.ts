import axios from 'axios';
import { getFromLocalStorage } from '../../utils/localStorage';
import { TResponseErrorType, TResponseSuccessType } from '@/types';
import { authKey } from '@/constants/auth.constant';

const axiosInstance = axios.create();
axiosInstance.defaults.headers.post['Content-Type'] = 'application/json';
axiosInstance.defaults.headers['Accept'] = 'application/json';
axiosInstance.defaults.baseURL = process.env.NEXT_PUBLIC_API_URL as string;
axiosInstance.defaults.withCredentials = true;

axiosInstance.interceptors.request.use(
    function (config) {
        const accessToken = getFromLocalStorage(authKey);
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    function (error) {
        return Promise.reject(error);
    },
);

axiosInstance.interceptors.response.use(
    // @ts-expect-error modify the response
    function (response) {
        const responseObject: TResponseSuccessType = {
            data: response?.data?.data,
            meta: {
                page: response?.data.page,
                limit: response?.data.limit,
                total: response?.data.total,
                totalPages: response?.data.totalPages,
            },
        };
        return responseObject;
    },
    async function (error) {
        const responseObject: TResponseErrorType = {
            statusCode: error?.status || 500,
            message: error?.response?.data?.message || 'Something went wrong!',
        };
        return Promise.reject(responseObject);
    },
);

export default axiosInstance;
