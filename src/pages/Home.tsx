import { useState, useEffect } from "react";
import { message } from "antd";
import {
  PageHeader,
  TabNavigation,
  SearchToolbar,
  EmptyState,
  ExamItem,
} from "../components/exam";
import { QuestionForm, QuestionItem } from "../components/question";
import { ExamForm } from "../components/exam/ExamForm";
import { questionApis } from "../apis/questionApis";
import { examApis } from "../apis/examApis";

const Home = () => {
  const [activeTab, setActiveTab] = useState<"questions" | "exams">(
    "questions",
  );
  const [isCreating, setIsCreating] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [exams, setExams] = useState<any[]>([]);
  // Source data for search
  const [allQuestions, setAllQuestions] = useState<any[]>([]);
  const [allExams, setAllExams] = useState<any[]>([]);

  const [editingQuestion, setEditingQuestion] = useState<any>(null);

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const fetchQuestions = async () => {
    try {
      const res = await questionApis.getAll();
      const data = Array.isArray(res) ? res : (res as any)?.data || res;
      setQuestions(data);
      setAllQuestions(data);
    } catch (error) {
      console.error("Failed to fetch questions:", error);
    }
  };

  const fetchExams = async () => {
    try {
      const res = await examApis.getAll();
      const data = Array.isArray(res) ? res : (res as any)?.data || res;
      setExams(data);
      setAllExams(data);
    } catch (error) {
      console.error("Failed to fetch exams:", error);
    }
  };

  const refreshData = async () => {
    await Promise.all([fetchQuestions(), fetchExams()]);
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Unified Filter Effect
  useEffect(() => {
    const filterData = (source: any[], isQuestion: boolean) => {
      let filtered = [...source];

      // 1. Filter by Category
      if (filterCategory && filterCategory !== "all") {
        filtered = filtered.filter((item) => item.category === filterCategory);
      }

      // 2. Filter by Search
      if (searchTerm.trim()) {
        const lowerTerm = searchTerm.toLowerCase();
        filtered = filtered.filter((item) =>
          isQuestion
            ? item.content.toLowerCase().includes(lowerTerm)
            : item.name.toLowerCase().includes(lowerTerm),
        );
      }

      return filtered;
    };

    if (activeTab === "questions") {
      setQuestions(filterData(allQuestions, true));
    } else {
      setExams(filterData(allExams, false));
    }
  }, [searchTerm, filterCategory, allQuestions, allExams, activeTab]);

  const handleAddClick = () => {
    setEditingQuestion(null);
    setIsCreating(true);
  };

  const handleEdit = (item: any) => {
    setEditingQuestion(item);
    setIsCreating(true);
  };

  const handleDelete = async (id: string) => {
    const isQuestion = activeTab === "questions";
    const text = isQuestion ? "câu hỏi" : "đề thi";

    if (window.confirm(`Bạn có chắc chắn muốn xóa ${text} này không?`)) {
      try {
        if (isQuestion) {
          await questionApis.delete(id);
          await fetchQuestions();
        } else {
          await examApis.delete(id);
          await fetchExams();
        }
        message.success(`Đã xóa ${text} thành công!`);
      } catch (error) {
        console.error(`Failed to delete ${text}:`, error);
        message.error(`Có lỗi xảy ra khi xóa ${text}.`);
      }
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  const handleCategoryChange = (value: string) => {
    setFilterCategory(value);
  };

  const handleLearnMore = () => {
    console.log("Learn more");
    // TODO: Implement learn more logic
  };

  const handleCreateSubmit = async (data: any) => {
    console.log("Form submitted:", data);
    await refreshData(); // Refresh list
    setIsCreating(false);
    setEditingQuestion(null);
  };

  const handleCancelCreate = () => {
    setIsCreating(false);
    setEditingQuestion(null);
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Fixed Header Section */}
      {!isCreating && (
        <div className="flex-none z-10 px-3 pt-3 md:px-6 md:pt-6">
          <div className="max-w-7xl mx-auto bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <PageHeader
              title="Quản lý Câu hỏi & Đề thi"
              subtitle="Tạo, quản lý câu hỏi và xây dựng đề thi theo chuyên đề"
            />

            <TabNavigation
              activeTab={activeTab}
              onTabChange={setActiveTab}
              questionCount={questions?.length || 0}
              examCount={exams?.length || 0}
            />
          </div>
        </div>
      )}

      {/* Scrollable Content Section */}
      <div className="flex-1 overflow-y-scroll custom-scrollbar p-3 md:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Conditional Rendering: Form or List View */}
          {isCreating ? (
            activeTab === "questions" ? (
              <QuestionForm
                initialData={editingQuestion}
                onCancel={handleCancelCreate}
                onSubmit={handleCreateSubmit}
              />
            ) : (
              <ExamForm
                initialData={editingQuestion}
                onCancel={handleCancelCreate}
                onSubmit={handleCreateSubmit}
              />
            )
          ) : (
            <>
              {/* Toolbar */}
              <SearchToolbar
                activeTab={activeTab}
                searchTerm={searchTerm}
                category={filterCategory}
                onAddClick={handleAddClick}
                onSearchChange={handleSearchChange}
                onCategoryChange={handleCategoryChange}
              />

              {/* Content List */}
              {activeTab === "questions" ? (
                questions && questions.length > 0 ? (
                  <div className="space-y-4">
                    {questions.map((question, index) => (
                      <QuestionItem
                        key={question._id || index}
                        question={question}
                        index={index}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    type={activeTab}
                    onAddClick={handleAddClick}
                    onLearnMore={handleLearnMore}
                  />
                )
              ) : exams && exams.length > 0 ? (
                <div className="space-y-4">
                  {exams.map((exam, index) => (
                    <ExamItem
                      key={exam._id || index}
                      exam={exam}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  type={activeTab}
                  onAddClick={handleAddClick}
                  onLearnMore={handleLearnMore}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
