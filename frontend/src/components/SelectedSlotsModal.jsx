const SelectedSlotsModal = ({ slots, onDelete, onClose, onConfirm }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      
      {/* Modal container */}
      <div className="relative bg-white w-[1200px] rounded-2xl px-10 py-8">
        
        {/* Close icon */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-300 text-white flex items-center justify-center text-xl"
        >
          ×
        </button>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center mb-10">
          Slelcted Slots
        </h2>

        {/* Slots */}
        <div className="grid grid-cols-7 gap-6 mb-12">
          {slots.map((slot, index) => (
            <div key={index} className="flex flex-col items-center">
              
              {/* Schedule label */}
              <p className="font-medium mb-2">
                {index + 1}ᵗʰ Schedule
              </p>

              {/* Slot card */}
              <div className="w-32 h-24 bg-[#6B437A] rounded-md text-white flex items-center justify-between px-4">
                <p className="text-lg font-semibold">
                  {new Date(slot.date)
                    .getDate()
                    .toString()
                    .padStart(2, "0")}
                </p>

                <div className="text-right text-xs">
                  <p className="font-medium">
                    Day {slot.dayNumber}
                  </p>
                  <p>{slot.topic}</p>
                </div>
              </div>

              {/* Delete */}
              <button
                onClick={() => onDelete(slot)}
                className="mt-3 w-28 py-1 border border-gray-400 rounded text-sm hover:bg-gray-100"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex justify-center gap-6">
          <button
            onClick={onClose}
            className="px-10 py-3 bg-gray-300 rounded text-black font-medium"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-12 py-3 bg-[#6B437A] text-white rounded font-medium"
          >
            Ok
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectedSlotsModal;
