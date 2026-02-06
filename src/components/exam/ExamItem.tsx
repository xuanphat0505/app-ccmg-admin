import { Clock, BookOpen, FileText, Trash2, Edit } from "lucide-react";

interface Exam {
  _id: string;
  name: string;
  description?: string;
  category: "CO_SO" | "CHUYEN_MON";
  time: number;
  questions: any[];
  createdAt: string;
}

interface ExamItemProps {
  exam: Exam;
  onEdit?: (exam: Exam) => void;
  onDelete?: (id: string) => void;
}

export const ExamItem = ({ exam, onEdit, onDelete }: ExamItemProps) => {
  return (
    <div className="bg-white p-4 md:p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all animate-fade-in-up group overflow-hidden">
      <div className="flex flex-col md:flex-row items-start md:justify-between gap-4">
        <div className="flex-1 space-y-3 w-full min-w-0">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`p-2.5 rounded-xl shrink-0 ${
                exam.category === "CO_SO"
                  ? "bg-blue-50 text-blue-600"
                  : "bg-purple-50 text-purple-600"
              }`}
            >
              {exam.category === "CO_SO" ? (
                <BookOpen size={20} />
              ) : (
                <FileText size={20} />
              )}
            </div>

            <div className="flex-1 min-w-0 overflow-hidden">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap ${
                    exam.category === "CO_SO"
                      ? "bg-blue-50 text-blue-600 border-blue-100"
                      : "bg-purple-50 text-purple-600 border-purple-100"
                  }`}
                >
                  {exam.category === "CO_SO"
                    ? "KIẾN THỨC CƠ SỞ"
                    : "KIẾN THỨC CHUYÊN MÔN"}
                </span>
                <span className="text-gray-400 text-xs hidden sm:inline">
                  •
                </span>
                <span className="text-gray-500 text-xs flex items-center gap-1">
                  <Clock size={12} />
                  {exam.time} phút
                </span>
              </div>
              <h3 className="text-base md:text-lg font-bold text-gray-900 leading-tight group-hover:text-[#0088cc] transition-colors break-words overflow-wrap-anywhere">
                {exam.name}
              </h3>
              {exam.description && (
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                  {exam.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 pl-0 md:pl-[52px]">
            <div className="flex items-center gap-1.5 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
              <span className="font-semibold text-gray-900">
                {exam.questions.length}
              </span>
              <span className="text-xs">câu hỏi</span>
            </div>
            <div className="text-xs text-gray-400">
              Cập nhật: {new Date(exam.createdAt).toLocaleDateString("vi-VN")}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end border-t md:border-t-0 pt-3 md:pt-0 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit?.(exam)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 md:gap-0 p-2 text-gray-400 hover:text-[#0088cc] hover:bg-blue-50 rounded-lg transition-all bg-gray-50 md:bg-transparent"
            title="Chỉnh sửa"
          >
            <Edit size={18} />
            <span className="md:hidden text-sm font-medium text-gray-600">
              Sửa
            </span>
          </button>
          <button
            onClick={() => onDelete?.(exam._id)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 md:gap-0 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all bg-gray-50 md:bg-transparent"
            title="Xóa"
          >
            <Trash2 size={18} />
            <span className="md:hidden text-sm font-medium text-gray-600">
              Xóa
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
