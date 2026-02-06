import { Search, Tag, Plus } from "lucide-react";

interface SearchToolbarProps {
  activeTab: "questions" | "exams";
  searchTerm?: string;
  category?: string;
  onAddClick: () => void;
  onSearchChange?: (value: string) => void;
  onCategoryChange?: (value: string) => void;
}

export const SearchToolbar = ({
  activeTab,
  searchTerm,
  category,
  onAddClick,
  onSearchChange,
  onCategoryChange,
}: SearchToolbarProps) => {
  return (
    <div className="bg-white rounded-xl md:rounded-2xl shadow-md border border-gray-100 p-4 md:p-6 mb-4 md:mb-6">
      <div className="flex flex-col xl:flex-row gap-4 items-center justify-between">
        {/* Left side - Search and Filter */}
        <div className="flex flex-col md:flex-row gap-3 w-full xl:w-auto">
          {/* Search */}
          <div className="relative group w-full md:w-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#0088cc] transition-colors" />
            <input
              type="text"
              value={searchTerm}
              placeholder="Tìm kiếm câu hỏi..."
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="w-full md:w-80 pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0088cc]/30 focus:border-[#0088cc] focus:bg-white transition-all"
            />
          </div>

          {/* Category Filter */}
          <div className="relative group w-full md:w-auto">
            <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-all cursor-pointer w-full md:w-auto min-w-[200px]">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-3 pointer-events-none z-10">
                <Tag className="w-5 h-5 text-orange-500 shrink-0" />
                <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  Chuyên đề:
                </span>
              </div>
              <select
                value={category || "all"}
                onChange={(e) => onCategoryChange?.(e.target.value)}
                className="py-3 bg-transparent border-none text-sm font-semibold text-gray-800 focus:ring-0 cursor-pointer outline-none pl-36 pr-8 appearance-none md:appearance-auto"
              >
                <option value="all">Tất cả</option>
                <option value="CO_SO">Cơ sở</option>
                <option value="CHUYEN_MON">Chuyên môn</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right side - Action Button */}
        <button
          onClick={onAddClick}
          className="w-full xl:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-[#0088cc] to-[#0066aa] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:shadow-lg hover:scale-105 active:scale-95 transition-all shadow-md"
        >
          <Plus className="w-5 h-5" />
          {activeTab === "questions" ? "Thêm câu hỏi" : "Tạo đề thi"}
        </button>
      </div>
    </div>
  );
};
