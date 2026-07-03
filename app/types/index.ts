export interface Address{
    city:string;
    country:string;
}

export interface UserCardProps{
    name:string;
    age:number;
    isStudent:boolean;
}

export interface UserCardComplexProps{
    name:string;
    address:Address;
    hobbies:string[];
    scores:number[];
    onGreet?:(name:string)=>void;
}

export interface ProductCardProps{
    id:string;
    title:string;
    price:number;
    currency?: 'EUR' | 'USD' | 'XAF';
    inStock:boolean;
    tags:string[];
    imageUrl:string;
    onBuy?:(productId:string)=>void;
}