import { api } from "./client";

export const fetchProductData = async (category, token) => {
    try {
        const response = await api.get("/fetchProductData", {
            params: { category },
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error while fetching product:", error);
        throw error;
    }
};
