import React from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import ClipCard from "./ClipCard";

export default function Timeline({ slides, onReorder, onCaptionChange }) {
  function handleDragEnd(result) {
    if (!result.destination) return;
    const reordered = Array.from(slides);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);
    onReorder(reordered);
  }
  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="timeline">
        {provided => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {slides.map((clip, index) => (
              <Draggable key={clip.id} draggableId={String(clip.id)} index={index}>
                {(provided, snapshot) => (
                  <ClipCard
                    clip={clip}
                    provided={provided}
                    snapshot={snapshot}
                    onChange={onCaptionChange}
                  />
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
