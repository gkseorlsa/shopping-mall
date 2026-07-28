import { createContext } from "react";
import type { Category, FilterState, Product } from "../types";

interface ProductContextType{
    products:Product[];
    getProduct:(id:number)=>Product|undefined;
    getBestProducts:()=>Product[];
    getNewProducts:()=>Product[];
    getProductsByCategory:(category:Category|"all")=>Product[];
    filterProducts:(filter:FilterState)=>Product[];
}


const ProductContext=createContext<ProductContextType|undefined>(undefined);