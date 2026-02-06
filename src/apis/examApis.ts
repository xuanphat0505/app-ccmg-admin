import axiosClient from "./axiosClient";

export interface CreateExamDto {
  name: string;
  description?: string;
  category: "CO_SO" | "CHUYEN_MON";
  time: number;
  questions: {
    questionId: string;
    point: number;
    order: number;
  }[];
}

export const examApis = {
  getAll: (params?: { category?: string }) => {
    return axiosClient.get("/exams", { params });
  },

  getById: (id: string) => {
    return axiosClient.get(`/exams/${id}`);
  },

  create: (data: CreateExamDto) => {
    return axiosClient.post("/exams", data);
  },

  update: (id: string, data: Partial<CreateExamDto>) => {
    return axiosClient.put(`/exams/${id}`, data);
  },

  delete: (id: string) => {
    return axiosClient.delete(`/exams/${id}`);
  },
};
