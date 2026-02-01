import { useState } from "react";
import { generateBatches } from "../utils/calendarUtils";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import SelectedSlotsModal from "../components/SelectedSlotsModal";

const Calendar = () => {
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const batches = generateBatches(year, month);

  const toggleSlot = (slot) => {
    const exists = selectedSlots.find(
      (s) => s.date.toISOString() === slot.date.toISOString()
    );

    if (exists) {
      setSelectedSlots(
        selectedSlots.filter(
          (s) => s.date.toISOString() !== slot.date.toISOString()
        )
      );
    } else {
      setSelectedSlots([...selectedSlots, slot]);
    }
  };

  const submitSlots = async () => {
    await API.post("/slots", {
      slots: selectedSlots.map((s) => ({
        ...s,
        month: s.date.getMonth(),
        year: s.date.getFullYear(),
      })),
    });
    navigate("/scheduled");
  };

  return (
    <div className="px-14 py-10 bg-white min-h-screen">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold">Select your slots</h1>

        <div className="text-right">
          <p className="text-xl font-semibold mb-2">Monthly Schedule</p>
          <div className="flex items-center gap-4 justify-end">
            <button className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
              ‹
            </button>
            <span className="text-lg text-purple-400 font-medium">
              {new Date(year, month).toLocaleString("default", {
                month: "long",
                year: "numeric",
              })}
            </span>
            <button className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="flex gap-10">
        
        {/* Calendar grid */}
        <div className="flex-1">
          
          {/* Week days */}
          <div className="grid grid-cols-7 mb-4 text-purple-300 font-medium">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="text-center">
                {d}
              </div>
            ))}
          </div>

          {/* Slots */}
          <div className="grid grid-cols-7 gap-2">
            {batches.flat().map((slot) => {
              const selected = selectedSlots.some(
                (s) =>
                  s.date.toISOString() === slot.date.toISOString()
              );

              return (
                <div
                  key={slot.date}
                  onClick={() => toggleSlot(slot)}
                  className={`h-24 rounded-lg p-2 cursor-pointer flex flex-col justify-between
                    ${
                      selected
                        ? "bg-[#6B437A] text-white"
                        : "bg-[#E6E0FF] text-gray-700"
                    }`}
                >
                  <div>
                    <p className="text-sm font-medium">
                      Day {slot.dayNumber}
                    </p>
                    <p className="text-xs">
                      {slot.topic}
                    </p>
                  </div>

                  <p className="text-right font-semibold">
                    {slot.date.getDate().toString().padStart(2, "0")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right panel */}
        <div className="w-80">
          
          {/* Time info */}
          <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              🕘 <span className="font-medium">09:00 hs</span>
            </div>
            <div className="w-px h-6 bg-gray-300" />
            <div className="font-medium">06:00 hs</div>
          </div>

          {/* Topics list */}
          <div className="bg-gray-100 rounded-lg p-6 mb-6">
            {[1, 2, 3, 4, 5, 6, 7].map((d) => (
              <p key={d} className="mb-3">
                <span className="font-medium">Day {d}:</span>{" "}
                <span className="text-gray-600">Topic {d}</span>
              </p>
            ))}
          </div>

          {/* Submit */}
          <button
            onClick={() => setShowModal(true)}
            disabled={selectedSlots.length === 0}
            className="w-full h-12 bg-[#6B437A] text-white rounded font-medium"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <SelectedSlotsModal
          slots={selectedSlots}
          onDelete={(slot) =>
            setSelectedSlots(
              selectedSlots.filter(
                (s) =>
                  s.date.toISOString() !== slot.date.toISOString()
              )
            )
          }
          onClose={() => setShowModal(false)}
          onConfirm={submitSlots}
        />
      )}
    </div>
  );
};

export default Calendar;
