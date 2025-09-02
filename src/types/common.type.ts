export type TMeta = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export type TResponseSuccessType = {
    data: any;
    meta?: TMeta;
};

export type TResponseErrorType = {
    statusCode: number;
    message: string;
};
