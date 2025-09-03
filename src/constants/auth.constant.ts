import { SelectOptions } from '@/components/form/DSelect';

export const authKey = 'token';

export const doctorRegisterDefaultValues = {
    name: '',
    email: '',
    password: '',
    specialization: '',
    photo_url: undefined,
};

export const loginDefaultValues = {
    email: '',
    password: '',
    role: '',
};

export const roleOptions: SelectOptions = [
    {
        label: 'Patient',
        value: 'PATIENT',
    },
    {
        label: 'Doctor',
        value: 'DOCTOR',
    },
];
