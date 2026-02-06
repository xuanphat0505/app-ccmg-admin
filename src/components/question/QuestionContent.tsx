import type React from "react";
import { SortableOptionList } from "../question";

interface QuestionContentProps {
  content: string;
  setContent: (content: string) => void;
  options: any[];
  handleReorder: (newOrder: any[]) => void;
  handleOptionTextChange: (index: number, value: string) => void;
  handleCorrectToggle: (index: number) => void;
  handleRemoveOption: (index: number) => void;
}

const QuestionContent: React.FC<QuestionContentProps> = ({
  content,
  setContent,
  options,
  handleReorder,
  handleOptionTextChange,
  handleCorrectToggle,
  handleRemoveOption,
}) => {
  return (
    <div className="lg:col-span-2 space-y-6">
      {/* Question Content */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700 block">
          Nội dung câu hỏi <span className="text-red-500">*</span>
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Nhập nội dung câu hỏi..."
          className="w-full min-h-[120px] p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0088cc]/30 focus:border-[#0088cc] transition-all resize-y text-sm"
          required
        />
      </div>

      {/* Options */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-gray-700">
            Lựa chọn đáp án <span className="text-red-500">*</span>
          </label>
        </div>

        <SortableOptionList
          options={options}
          onReorder={handleReorder}
          onTextChange={handleOptionTextChange}
          onCorrectToggle={handleCorrectToggle}
          onRemove={handleRemoveOption}
        />
      </div>
    </div>
  );
};

export default QuestionContent;
