// utils/api.ts
import { useRouter } from "next/navigation";

export async function fetchWithAuth<T>(
  url: string,
  options: RequestInit = {},
  router?: ReturnType<typeof useRouter>
): Promise<T> {
  const token = localStorage.getItem("adminToken");

  if (!token) {
    if (router) {
      router.push("/admin/login");
    }
    throw new Error("No authentication token found. Please log in.");
  }

  const headers = {
    ...options.headers,
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      localStorage.removeItem("adminToken");
      if (router) {
        router.push("/admin/login");
      }
      throw new Error("Unauthorized: Invalid or expired token.");
    }

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Request failed.");
    }

    return await response.json() as T;
  } catch (error) {
    console.error("API request error:", error);
    throw error;
  }
}