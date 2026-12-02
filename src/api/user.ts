import Request from "@/utils/service";

export function login(email: string, password: string) {
  return Request<API.tokenResponse>("/api/users/login", {
    method: "POST",
    data: {
      email,
      password,
    },
  });
}
