import { useState } from "react";
import { message } from "antd";
import QuestionHeader from "./QuestionHeader";
import { questionApis } from "../../apis/questionApis";
import QuestionContent from "./QuestionContent";
import QuestionSetting from "./QuestionSetting";

interface Option {
  id: string;
  key: string;
  text: string;
  isCorrect: boolean;
}

interface QuestionFormProps {
  initialData?: any; // Should ideally be a proper type
  onCancel: () => void;
  onSubmit: (data: any) => void;
}
const QuestionForm = ({
  initialData,
  onCancel,
  onSubmit,
}: QuestionFormProps) => {
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState(initialData?.category || "CO_SO");
  const [explanation, setExplanation] = useState(
    initialData?.explanation || "",
  );

  // Parse options if editing, or set default
  const [options, setOptions] = useState<Option[]>(
    initialData?.options?.map((opt: any) => ({
      ...opt,
      id: opt.id || opt.key, // Ensure id exists
    })) || [
      { id: "1", key: "A", text: "", isCorrect: false },
      { id: "2", key: "B", text: "", isCorrect: false },
      { id: "3", key: "C", text: "", isCorrect: false },
      { id: "4", key: "D", text: "", isCorrect: false },
    ],
  );

  const handleOptionTextChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = { ...newOptions[index], text: value };
    setOptions(newOptions);
  };

  const handleCorrectToggle = (index: number) => {
    const newOptions = [...options];
    // Set only one correct answer
    newOptions.forEach((opt) => (opt.isCorrect = false));
    newOptions[index].isCorrect = true;
    setOptions(newOptions);
  };

  const handleRemoveOption = (index: number) => {
    const newOptions = options.filter((_, i) => i !== index);
    // Re-index keys
    const reIndexedOptions = newOptions.map((opt, i) => ({
      ...opt,
      key: String.fromCharCode(65 + i),
    }));
    setOptions(reIndexedOptions);
  };

  const handleReorder = (newOptions: Option[]) => {
    setOptions(newOptions);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Transform options to match backend DTO (remove id, keep key/text/isCorrect)
    const formattedOptions = options.map(({ key, text, isCorrect }) => ({
      key,
      text,
      isCorrect,
    }));

    const formData = {
      content,
      category: category as "CO_SO" | "CHUYEN_MON",
      explanation,
      options: formattedOptions,
    };

    try {
      if (initialData?._id) {
        await questionApis.update(initialData._id, formData);
        message.success("Cập nhật câu hỏi thành công!");
      } else {
        await questionApis.create(formData);
        message.success("Tạo câu hỏi mới thành công!");
      }
      onSubmit(formData); // Notify parent (Home) about success
    } catch (error) {
      console.error("Failed to save question:", error);
      message.error("Có lỗi xảy ra khi lưu câu hỏi. Vui lòng thử lại.");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-fade-in-up">
      {/* Header */}
      <QuestionHeader onCancel={onCancel} />

      <form onSubmit={handleSubmit} className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <QuestionContent
            content={content}
            setContent={setContent}
            options={options}
            handleReorder={handleReorder}
            handleOptionTextChange={handleOptionTextChange}
            handleCorrectToggle={handleCorrectToggle}
            handleRemoveOption={handleRemoveOption}
          />

          {/* Sidebar Settings */}
          <QuestionSetting
            category={category}
            setCategory={setCategory}
            explanation={explanation}
            setExplanation={setExplanation}
            onCancel={onCancel}
          />
        </div>
      </form>
    </div>
  );
};

export default QuestionForm;
