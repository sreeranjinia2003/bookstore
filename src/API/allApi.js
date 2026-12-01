import apiservices from "./apiServices";

// Register API
export const registerAPI = async (reqBody) => {
    return await apiservices("POST", "/register", reqBody);
};
export const loginAPI = async (reqBody) => {
    return await apiservices("POST", "/login", reqBody);
};
export const GoogleLoginAPI = async (reqBody) => {
    return await apiservices("POST", "/google-login", reqBody);
};
// user edit api
export const userUpdateAPI = async (id,reqBody) => {
    return await apiservices("PUT", `/user/${id}`, reqBody);
};
// add book api
export const addBookAPI = async (reqBody) => {
    return await apiservices("POST", `/book`, reqBody);
};
// get home book api
export const homeBookAPI = async () => {
    return await apiservices("GET", `/home-books`, {});
};
// get all books api
export const allBookAPI = async (searckkey) => {
    return await apiservices("GET", `/books?search=${searckkey}`, {});
};
// get all user books api
export const userBookAPI = async () => {
    return await apiservices("GET", `/user-books`, {});
};
// get all books api
export const userBoughtBookAPI = async () => {
    return await apiservices("GET", `/purchased-books`, {});
};

export const deleteUserBookAPI = async (id) => {
    return await apiservices("DELETE", `/books/${id}`, {});
};

export const viewBookAPI = async (id) => {
    return await apiservices("GET", `/book/${id}`, {})
}
// payment api
export const PaymentAPI = async (id) => {
    return await apiservices("GET", `/make-payment/${id}`,{})
}
// verify payment api
export const verifyPaymentAPI = async (reqBody) => {
    return await apiservices("POST", `/verify-payment`,reqBody)
}
//all user api
export const alluserAPI = async () => {
    return await apiservices("GET", `/users`,{})
}
//admin book user api
export const adminBookAPI = async () => {
    return await apiservices("GET", `/admin-books`,{})
}
//admin book user api
export const editBookStatusAPI = async (id) => {
    return await apiservices("PUT", `/book-status/${id}`,{})
}
// admin edit api
export const adminUpdateAPI = async (id,reqBody) => {
    return await apiservices("PUT", `/admin-edit/${id}`, reqBody);
};
// get abstract api
export const getAbstractAPI = async (reqBody) => {
    return await apiservices("POST", `/books-ai`, reqBody);
};