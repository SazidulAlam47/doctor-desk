export type TRole = 'DOCTOR' | 'PATIENT';

export type TUser = {
    id: string;
    name: string;
    email: string;
    role: TRole;
    photo_url: any;
    specialization: any;
};

export type TLoginResponse = {
    user: TUser;
    token: string;
};
