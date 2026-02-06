import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Check, Trash2 } from "lucide-react";

interface Option {
  id: string;
  key: string;
  text: string;
  isCorrect: boolean;
}

interface SortableOptionItemProps {
  option: Option;
  index: number;
  onTextChange: (index: number, value: string) => void;
  onCorrectToggle: (index: number) => void;
  onRemove: (index: number) => void;
  canRemove: boolean;
}

const SortableOptionItem = ({
  option,
  index,
  onTextChange,
  onCorrectToggle,
  onRemove,
  canRemove,
}: SortableOptionItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: option.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-4 p-5 rounded-2xl border transition-all ${
        option.isCorrect
          ? "border-[#00d68f] bg-[#00d68f]/5"
          : "border-gray-200 hover:border-gray-300"
      } ${isDragging ? "shadow-lg z-50" : ""}`}
    >
      {/* Drag Handle */}
      <button
        type="button"
        className="cursor-grab active:cursor-grabbing p-1.5 hover:bg-gray-100 rounded-lg transition-colors shrink-0"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-5 h-5 text-gray-400" />
      </button>

      {/* Option Key */}
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 text-gray-600 font-bold text-base shrink-0 border border-gray-200">
        {option.key}
      </div>

      {/* Option Text Input */}
      <div className="flex-1">
        <input
          type="text"
          value={option.text}
          onChange={(e) => onTextChange(index, e.target.value)}
          placeholder={`Nhập đáp án ${option.key}...`}
          className="w-full bg-transparent border-none p-0 text-lg font-medium focus:ring-0 focus:outline-none placeholder:text-gray-400 text-gray-900"
          required
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Correct Answer Toggle */}
        <button
          type="button"
          onClick={() => onCorrectToggle(index)}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
            option.isCorrect
              ? "bg-[#00d68f] text-white shadow-sm"
              : "bg-gray-100 text-gray-400 hover:bg-gray-200"
          }`}
          title="Đánh dấu là đáp án đúng"
        >
          <Check className="w-4 h-4" />
        </button>

        {/* Remove Button */}
        {canRemove && (
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all ml-1"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
export default SortableOptionItem;
