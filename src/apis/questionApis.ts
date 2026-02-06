import axiosClient from "./axiosClient";

export interface QuestionOption {
  key: string;
  text: string;
  isCorrect: boolean;
}

export interface CreateQuestionDto {
  content: string;
  options: QuestionOption[];
  category: "CO_SO" | "CHUYEN_MON";
  explanation?: string;
}

export const questionApis = {
  getAll: (params?: { category?: string }) => {
    return axiosClient.get("/questions", { params });
  },

  create: (data: CreateQuestionDto) => {
    return axiosClient.post("/questions", data);
  },

  update: (id: string, data: Partial<CreateQuestionDto>) => {
    return axiosClient.put(`/questions/${id}`, data);
  },

  delete: (id: string) => {
    return axiosClient.delete(`/questions/${id}`);
  },
};
