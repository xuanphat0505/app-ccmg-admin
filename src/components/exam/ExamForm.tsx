import { useState, useEffect } from "react";
import { message } from "antd";
import {
  Search,
  Shuffle,
  ListChecks,
  Clock,
  BookOpen,
  FileText,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { questionApis } from "../../apis/questionApis";
import { examApis } from "../../apis/examApis";

interface ExamFormProps {
  initialData?: any;
  onCancel: () => void;
  onSubmit: (data?: any) => void;
}

export const ExamForm = ({
  initialData,
  onCancel,
  onSubmit,
}: ExamFormProps) => {
  // Constants
  const QUESTION_COUNTS = {
    CO_SO: 30,
    CHUYEN_MON: 40,
  };

  const [name, setName] = useState(initialData?.name || "");
  const [description] = useState(
    initialData?.description || "",
  );
  const [time, setTime] = useState(initialData?.time || 120);
  const [category, setCategory] = useState<"CO_SO" | "CHUYEN_MON">(
    initialData?.category || "CO_SO",
  );

  // Selection Mode: 'manual' or 'random'
  const [mode, setMode] = useState<"manual" | "random">("manual");

  // Data
  const [availableQuestions, setAvailableQuestions] = useState<any[]>([]);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<Set<string>>(
    () => {
      if (initialData?.questions) {
        // Handle populated questions where questionId might be populated object or just id
        const ids = initialData.questions.map(
          (q: any) => q.questionId?._id || q.questionId,
        );
        return new Set(ids);
      }
      return new Set();
    },
  );

  const [loading, setLoading] = useState(false);
  // Random count is driven by category rules
  const requiredCount = QUESTION_COUNTS[category];

  // Fetch questions when category changes
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        // Ensure fetching questions for the selected category
        const res = await questionApis.getAll({ category });
        const data = Array.isArray(res) ? res : (res as any)?.data || res;
        setAvailableQuestions(data || []);
      } catch (error) {
        console.error("Failed to fetch questions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [category]);

  const handleToggleQuestion = (id: string) => {
    const newSelected = new Set(selectedQuestionIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedQuestionIds(newSelected);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      message.warning("Vui lòng nhập tên đề thi!");
      return;
    }

    if (time <= 0) {
      message.warning("Thời gian làm bài phải lớn hơn 0 phút!");
      return;
    }

    let finalQuestionList: {
      questionId: string;
      order: number;
      point: number;
    }[] = [];

    if (mode === "random") {
      // Logic for auto-generating random questions on submit
      if (availableQuestions.length === 0) {
        message.warning("Không có câu hỏi nào để chọn!");
        return;
      }

      const targetCount = QUESTION_COUNTS[category];

      if (availableQuestions.length < targetCount) {
        message.warning(
          `Ngân hàng câu hỏi không đủ số lượng! Cần ${targetCount} câu, hiện có ${availableQuestions.length} câu.`,
        );
        return;
      }

      const count = targetCount;
      const shuffled = [...availableQuestions];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      const selected = shuffled.slice(0, count);

      finalQuestionList = selected.map((q, index) => ({
        questionId: q._id,
        order: index + 1,
        point: 10 / selected.length,
      }));
    } else {
      // Manual mode logic
      const targetCount = QUESTION_COUNTS[category];

      if (selectedQuestionIds.size !== targetCount) {
        message.warning(
          `Vui lòng chọn đúng ${targetCount} câu hỏi cho đề thi ${category === "CO_SO" ? "Cơ sở" : "Chuyên môn"}! (Hiện tại: ${selectedQuestionIds.size})`,
        );
        return;
      }

      finalQuestionList = Array.from(selectedQuestionIds).map((id, index) => ({
        questionId: id,
        order: index + 1,
        point: 10 / selectedQuestionIds.size,
      }));
    }

    const formData = {
      name,
      description,
      category,
      time,
      questions: finalQuestionList,
    };

    try {
      if (initialData?._id) {
        await examApis.update(initialData._id, formData);
        message.success("Cập nhật đề thi thành công!");
      } else {
        await examApis.create(formData);
        message.success(
          `Tạo đề thi mới thành công với ${finalQuestionList.length} câu hỏi!`,
        );
      }
      onSubmit(formData);
    } catch (error) {
      console.error("Failed to save exam:", error);
      message.error("Có lỗi xảy ra khi lưu đề thi.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-fade-in-up flex flex-col h-[calc(100vh-100px)]">
      {/* Header */}
      <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={onCancel}
            className="p-2 -ml-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Tạo đề thi mới</h2>
            <p className="text-sm text-gray-500 mt-1">
              Thiết lập thông tin và chọn câu hỏi
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-all"
          >
            Hủy bỏ
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg bg-[#0088cc] text-white font-medium hover:bg-[#0077b3] shadow-md transition-all"
          >
            {mode === "manual"
              ? `Hoàn tất (${selectedQuestionIds.size}/${QUESTION_COUNTS[category]})`
              : `Tạo đề thi (${QUESTION_COUNTS[category]} câu ngẫu nhiên)`}
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Exam Settings */}
        <div className="w-80 bg-gray-50 border-r border-gray-100 p-6 overflow-y-auto">
          <div className="space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Tên đề thi{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ví dụ: Đề thi sát hạch tháng 5..."
                className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0088cc]/30 focus:border-[#0088cc] text-sm"
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Chuyên đề
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0088cc]/30 focus:border-[#0088cc] text-sm"
              >
                <option value="CO_SO">Kiến thức Cơ sở</option>
                <option value="CHUYEN_MON">Kiến thức Chuyên môn</option>
              </select>
            </div>

            {/* Time */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Thời gian (phút)
              </label>
              <input
                type="number"
                value={time}
                onChange={(e) => setTime(Number(e.target.value))}
                className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0088cc]/30 focus:border-[#0088cc] text-sm"
              />
            </div>

            {/* Selection Mode */}
            <div className="pt-4 border-t border-gray-200">
              <label className="text-sm font-semibold text-gray-700 block mb-3">
                Chế độ chọn câu hỏi
              </label>
              <div className="flex p-1 bg-gray-200 rounded-lg">
                <button
                  onClick={() => setMode("manual")}
                  className={`flex-1 py-2 text-xs font-medium rounded-md transition-all flex items-center justify-center gap-1 ${
                    mode === "manual"
                      ? "bg-white shadow-sm text-gray-900"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <ListChecks className="w-3.5 h-3.5" /> Thủ công
                </button>
                <button
                  onClick={() => setMode("random")}
                  className={`flex-1 py-2 text-xs font-medium rounded-md transition-all flex items-center justify-center gap-1 ${
                    mode === "random"
                      ? "bg-white shadow-sm text-gray-900"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Shuffle className="w-3.5 h-3.5" /> Ngẫu nhiên
                </button>
              </div>
            </div>

            {mode === "random" && (
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 space-y-3">
                <p className="text-xs text-blue-800">
                  Chọn ngẫu nhiên câu hỏi từ ngân hàng đề{" "}
                  <b>{category === "CO_SO" ? "Cơ sở" : "Chuyên môn"}</b>.
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Số lượng:</span>
                  <input
                    type="number"
                    value={requiredCount}
                    disabled
                    className="w-20 p-1.5 text-center bg-gray-100 border border-gray-200 rounded-lg text-sm font-semibold text-gray-500 cursor-not-allowed"
                  />
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Tổng câu hỏi:</span>
                <span className="font-semibold text-gray-900">
                  {availableQuestions.length}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-gray-500">Đã chọn:</span>
                <span className="font-bold text-[#0088cc]">
                  {selectedQuestionIds.size}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content: Question List */}
        <div className="flex-1 bg-white p-6 overflow-y-auto">
          <div className="mb-4 flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm câu hỏi..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#0088cc]"
              />
            </div>
          </div>

          <div className="space-y-3">
            {loading ? (
              <div className="text-center py-12 text-gray-500">
                Đang tải câu hỏi...
              </div>
            ) : availableQuestions.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <p className="text-gray-500">
                  Chưa có câu hỏi nào trong chuyên đề này.
                </p>
              </div>
            ) : (
              availableQuestions.map((q) => (
                <div
                  key={q._id}
                  onClick={() => handleToggleQuestion(q._id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md flex items-start gap-4 ${
                    selectedQuestionIds.has(q._id)
                      ? "bg-blue-50 border-blue-200 ring-1 ring-blue-200"
                      : "bg-white border-gray-100 hover:border-blue-100"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 flex-shrink-0 transition-all ${
                      selectedQuestionIds.has(q._id)
                        ? "bg-blue-500 border-blue-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedQuestionIds.has(q._id) && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    )}
                  </div>

                  <div className="flex-1">
                    <p className="text-gray-900 text-sm font-medium line-clamp-2">
                      {q.content}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                        {q.options.length} đáp án
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
