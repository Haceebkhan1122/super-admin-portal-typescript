import httpService from "./httpservice";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id?: number;
    email?: string;
    role?: string;
    name?: string;
    // add other user fields you need
  };
}

export const loginUser = async (
  payload: LoginRequest,
  signal?: AbortSignal
): Promise<LoginResponse> => {
  const response = await httpService.post<{ message: string; data: LoginResponse }>(
    "/dashboard/login",
    payload,
    { signal }
  );

  return response.data.data;
};
