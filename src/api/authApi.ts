import { backendApi } from "./backendApi"

export interface AuthPayload {
  username: string
  password: string
}

export interface AuthResponse {
  message: string
  user: {
    id: string
    username: string
  }
}

export async function signupUserApi(payload: AuthPayload): Promise<AuthResponse> {
  const { data } = await backendApi.post<AuthResponse>("/auth/signup", payload)
  return data
}

export async function loginUserApi(payload: AuthPayload): Promise<AuthResponse> {
  const { data } = await backendApi.post<AuthResponse>("/auth/login", payload)
  return data
}