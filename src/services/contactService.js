import { API_ENDPOINTS } from "./api";

export const sendContactMessage = async (formData) => {
  const response = await fetch(API_ENDPOINTS.CONTACT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to send message");
  }

  return data;
};