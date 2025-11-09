import React from "react";
import { motion } from "framer-motion";
import { MdDragIndicator } from "react-icons/md";

export default function ClipCard({ clip, provided, snapshot, onChange }) {
  return (
    <motion.div
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      className={`flex gap-4 items-center p-4 mb-3 bg-white rounded-xl shadow hover:shadow-lg transition border-2
        ${snapshot.isDragging ? "border-blue-500" : "border-transparent"}
      `}
      layout
    >
      <MdDragIndicator className="text-xl text-blue-400" />
      {clip.type === "image" && (
        <img src={clip.src} alt="" className="h-16 w-12 object-cover rounded border" />
      )}
      <input
        className="border rounded p-2 flex-1 text-base"
        value={clip.caption}
        onChange={e => onChange(clip.id, e.target.value)}
      />
    </motion.div>
  );
}
