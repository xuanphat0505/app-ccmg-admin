import { ArrowLeft } from "lucide-react";

const QuestionHeader = ({ onCancel }: { onCancel: () => void }) => {
  return (
    <div className="bg-gray-50 px-8 py-6 border-b border-gray-100 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onCancel}
          className="p-2 -ml-2 hover:bg-white rounded-full transition-all text-gray-500 hover:text-gray-700 hover:shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Thêm câu hỏi mới</h2>
          <p className="text-sm text-gray-500">
            Nhập thông tin câu hỏi và các lựa chọn đáp án
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuestionHeader;
