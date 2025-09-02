export type TUser = {
    id: string;
    name: string;
    email: string;
    role: string;
    photo_url: any;
    specialization: any;
};

export type TLoginResponse = {
    user: TUser;
    token: string;
};
