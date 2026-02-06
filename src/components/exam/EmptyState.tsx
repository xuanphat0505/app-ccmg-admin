import { Inbox, Plus } from "lucide-react";

interface EmptyStateProps {
  type: "questions" | "exams";
  onAddClick: () => void;
  onLearnMore?: () => void;
}

export const EmptyState = ({
  type,
  onAddClick,
  onLearnMore,
}: EmptyStateProps) => {
  const content = {
    questions: {
      title: "Chưa có câu hỏi nào",
      description:
        "Bắt đầu xây dựng ngân hàng câu hỏi của bạn. Thêm câu hỏi mới để tạo nền tảng cho các bài kiểm tra.",
      buttonText: "Thêm câu hỏi đầu tiên",
    },
    exams: {
      title: "Chưa có đề thi nào",
      description:
        "Tạo đề thi từ ngân hàng câu hỏi có sẵn. Kết hợp các câu hỏi để tạo bài kiểm tra hoàn chỉnh.",
      buttonText: "Tạo đề thi đầu tiên",
    },
  };

  const { title, description, buttonText } = content[type];

  return (
    <div className="bg-white rounded-2xl shadow-md border-2 border-dashed border-gray-200 p-16">
      <div className="flex flex-col items-center justify-center text-center max-w-md mx-auto">
        {/* Icon */}
        <div className="relative mb-6">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl flex items-center justify-center shadow-lg">
            <Inbox className="w-12 h-12 text-[#0088cc]" strokeWidth={1.5} />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-xs font-bold">0</span>
          </div>
        </div>

        {/* Text */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-500 text-base leading-relaxed mb-6">
          {description}
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onAddClick}
            className="flex items-center justify-center gap-2 bg-[#0088cc] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#0077b3] transition-all shadow-md hover:shadow-lg"
          >
            <Plus className="w-5 h-5" />
            {buttonText}
          </button>
          <button
            onClick={onLearnMore}
            className="px-6 py-3 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-all border border-gray-200"
          >
            Tìm hiểu thêm
          </button>
        </div>
      </div>
    </div>
  );
};
