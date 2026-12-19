import apiService from "@/api-service";
import { LoginRequest, LoginResponse } from "@/types/Auth";

export function login(request: LoginRequest): Promise<LoginResponse> {
    const response =  apiService.post<LoginResponse>("/Auth/Login", request);
    return response;
}