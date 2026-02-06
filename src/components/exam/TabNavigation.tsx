import { FileQuestion, FileText } from "lucide-react";

interface TabNavigationProps {
  activeTab: "questions" | "exams";
  onTabChange: (tab: "questions" | "exams") => void;
  questionCount?: number;
  examCount?: number;
}

export const TabNavigation = ({
  activeTab,
  onTabChange,
  questionCount = 0,
  examCount = 0,
}: TabNavigationProps) => {
  return (
    <div className="bg-white border-b border-gray-100 overflow-x-auto scrollbar-hide">
      <div className="px-4 md:px-8 flex gap-1 min-w-max">
        <button
          onClick={() => onTabChange("questions")}
          className={`flex items-center gap-2 px-4 py-3 md:px-6 md:py-4 font-semibold text-sm transition-all relative ${
            activeTab === "questions"
              ? "text-[#0088cc]"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <FileQuestion className="w-5 h-5" />
          <span>Câu hỏi</span>
          <span
            className={`ml-1 px-2 py-0.5 rounded-full text-xs font-medium ${
              activeTab === "questions"
                ? "bg-blue-100 text-[#0088cc]"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {questionCount}
          </span>
          {activeTab === "questions" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0088cc]" />
          )}
        </button>

        <button
          onClick={() => onTabChange("exams")}
          className={`flex items-center gap-2 px-4 py-3 md:px-6 md:py-4 font-semibold text-sm transition-all relative ${
            activeTab === "exams"
              ? "text-[#0088cc]"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <FileText className="w-5 h-5" />
          <span>Đề thi</span>
          <span
            className={`ml-1 px-2 py-0.5 rounded-full text-xs font-medium ${
              activeTab === "exams"
                ? "bg-blue-100 text-[#0088cc]"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {examCount}
          </span>
          {activeTab === "exams" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0088cc]" />
          )}
        </button>
      </div>
    </div>
  );
};
