import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableOptionItem } from "../question";

interface Option {
  id: string;
  key: string;
  text: string;
  isCorrect: boolean;
}

interface SortableOptionListProps {
  options: Option[];
  onReorder: (newOptions: Option[]) => void;
  onTextChange: (index: number, value: string) => void;
  onCorrectToggle: (index: number) => void;
  onRemove: (index: number) => void;
}

const SortableOptionList = ({
  options,
  onReorder,
  onTextChange,
  onCorrectToggle,
  onRemove,
}: SortableOptionListProps) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Require 8px movement before drag starts
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = options.findIndex((opt) => opt.id === active.id);
      const newIndex = options.findIndex((opt) => opt.id === over.id);

      const reorderedOptions = arrayMove(options, oldIndex, newIndex);

      // Re-assign display keys (A, B, C...) based on new order
      // But keep stable IDs!
      const updatedOptions = reorderedOptions.map((opt, idx) => ({
        ...opt,
        key: String.fromCharCode(65 + idx),
      }));

      onReorder(updatedOptions);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={options.map((opt) => opt.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-3">
          {options.map((option, index) => (
            <SortableOptionItem
              key={option.id}
              option={option}
              index={index}
              onTextChange={onTextChange}
              onCorrectToggle={onCorrectToggle}
              onRemove={onRemove}
              canRemove={options.length > 2}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};

export default SortableOptionList;
