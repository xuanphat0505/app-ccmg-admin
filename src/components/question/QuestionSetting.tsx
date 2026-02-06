import React from "react";

interface QuestionSettingProps {
  category: string;
  setCategory: (category: string) => void;
  explanation: string;
  setExplanation: (explanation: string) => void;
  onCancel: () => void;
}

const QuestionSetting: React.FC<QuestionSettingProps> = ({
  category,
  setCategory,
  explanation,
  setExplanation,
  onCancel,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-6">
        {/* Category */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 block">
            Chuyên đề
          </label>
          <div className="relative">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 bg-white border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-[#0088cc]/30 focus:border-[#0088cc] text-sm text-gray-700 font-medium"
            >
              <option value="CO_SO">Cơ sở</option>
              <option value="CHUYEN_MON">Chuyên môn</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        {/* Explanation */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 block">
            Giải thích đáp án
          </label>
          <textarea
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="Nhập giải thích cho đáp án đúng (tùy chọn)..."
            className="w-full min-h-[120px] p-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0088cc]/30 focus:border-[#0088cc] transition-all resize-none text-sm"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 px-4 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-all"
        >
          Hủy bỏ
        </button>
        <button
          type="submit"
          className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#0088cc] to-[#0066aa] text-white font-semibold text-sm shadow-md hover:shadow-lg hover:from-[#0077b3] hover:to-[#005588] transition-all"
        >
          Lưu câu hỏi
        </button>
      </div>
    </div>
  );
};

export default QuestionSetting;
