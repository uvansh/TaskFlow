import axios from "axios"
import type { ApiErrorResponse } from "../types/error";
import { ApiError } from "./ApiError";

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 15000
});

apiClient.interceptors.response.use(
    response => response,
    (error: unknown) => {
        if (axios.isAxiosError<ApiErrorResponse>(error)) {
            const response = error.response;

            if (response) {
                return Promise.reject(
                    new ApiError(
                        response.data?.message || "Request failed",
                        response.status,
                        response.data?.fieldErrors ?? {}
                    )
                );
            }
            return Promise.reject(
                new ApiError("Unable to connect to the server")
            );
        }
        return Promise.reject(error);
    }
);


export default apiClient;