import { Trash2, Edit, ChevronDown, ChevronUp, Check } from "lucide-react";
import { useState } from "react";

interface QuestionOption {
  key: string;
  text: string;
  isCorrect: boolean;
}

interface Question {
  _id: string;
  content: string;
  category: "CO_SO" | "CHUYEN_MON";
  options: QuestionOption[];
  explanation?: string;
}

interface QuestionItemProps {
  question: Question;
  index: number;
  onEdit?: (question: Question) => void;
  onDelete?: (id: string) => void;
}

const QuestionItem = ({
  question,
  index,
  onEdit,
  onDelete,
}: QuestionItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getCategoryLabel = (cat: string) => {
    return cat === "CO_SO" ? "Cơ sở" : "Chuyên môn";
  };

  const getCategoryColor = (cat: string) => {
    return cat === "CO_SO"
      ? "bg-purple-100 text-purple-700 border-purple-200"
      : "bg-blue-100 text-blue-700 border-blue-200";
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200">
      <div
        className="p-3 md:p-4 flex items-start gap-3 md:gap-4 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Index Badge */}
        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100 font-semibold text-gray-500 text-sm">
          {index + 1}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`px-2 py-0.5 rounded textxs font-medium border ${getCategoryColor(
                question.category,
              )} text-xs`}
            >
              {getCategoryLabel(question.category)}
            </span>
            <span className="text-gray-400 text-xs">
              • {question.options.length} lựa chọn
            </span>
          </div>
          <h3 className="text-gray-900 font-medium text-base line-clamp-2 leading-relaxed">
            {question.content}
          </h3>
        </div>

        {/* Actions */}
        <div
          className="flex items-center gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => onEdit?.(question)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Chỉnh sửa"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete?.(question._id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Xóa"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-gray-200 mx-1" />
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors"
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-0 border-t border-dashed border-gray-100 mt-2">
          <div className="grid gap-2 mt-4">
            {question.options.map((opt, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-3 p-3 rounded-lg border ${
                  opt.isCorrect
                    ? "bg-green-50 border-green-200"
                    : "bg-white border-gray-100"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold border ${
                    opt.isCorrect
                      ? "bg-green-500 border-green-500 text-white"
                      : "bg-gray-100 border-gray-200 text-gray-500"
                  }`}
                >
                  {opt.key}
                </div>
                <span
                  className={`flex-1 text-sm ${
                    opt.isCorrect
                      ? "text-green-800 font-medium"
                      : "text-gray-600"
                  }`}
                >
                  {opt.text}
                </span>
                {opt.isCorrect && (
                  <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          {question.explanation && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wide mb-1 block">
                Giải thích
              </span>
              <p className="text-blue-900 text-sm">{question.explanation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuestionItem;
