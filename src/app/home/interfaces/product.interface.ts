export interface Product {
    productId:    number;
    name:         string;
    description:  string;
    price:        number;
    imgUrl:       string;
    imgUrlLocal:  null;
    sku:          string;
    stock:        number;
    creationDate: Date;
    updateDate:   null;
    categoryId:   number;
}


export interface ProductResponse {
    pageNumber: number;
    pageSize:   number;
    totalPages: number;
    items:      Product[]; 
}