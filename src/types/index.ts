export type Category=
|"전자기기"
|"패션"
|"식품"
|"도서"
|"생활용품";


//상품옵션
export interface ProductOption{
    name: string;
    values: string[];
}

export interface Product{
    id:number;
    name:string;
    price:number;
    category:Category;
    image: string;
    description:string;
    stock:number;
    rating:number;
    reviewCount:number;
    options?:ProductOption[]
    isBest?:boolean;
    isNew?:boolean;
}

//장바구니 아이템

export interface CartItem{
    id:number;
    product:Product;
    quantity:number;
    selectedOptions?:{[key:string]:string};
}

export interface FilterState{
    category:Category|"all";
    minPrice:number;
    maxPrice:number;
    sortBy: "popular"|"price-low"|"price-high"|"newest"
}
