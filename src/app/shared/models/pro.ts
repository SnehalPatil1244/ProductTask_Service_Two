export interface Iproduct {
    pName: string;
    Pdetail: string;
    pStatus: IEnumProduct;
    pId: string;
}

export enum IEnumProduct {
    Inprogress = 'Inprogress',
    Dispatch = 'Dispatch',
    Delivered  = 'Delivered'
}

export interface Ires<T>{
    msg : string;
    data : T
}