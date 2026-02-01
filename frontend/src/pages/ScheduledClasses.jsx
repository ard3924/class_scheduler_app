import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

const ScheduledClasses = () => {
  const [slots, setSlots] = useState([]);
  const navigate = useNavigate();

  const fetchSlots = async () => {
    const res = await API.get("/slots");
    setSlots(res.data);
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const deleteSlot = async (id) => {
    await API.delete(`/slots/${id}`);
    fetchSlots();
  };

  // Group slots by month-year
  const groupedSlots = slots.reduce((acc, slot) => {
    const key = `${slot.month}-${slot.year}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(slot);
    return acc;
  }, {});

  return (
    <div className="px-16 py-10 bg-white min-h-screen">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-14">
        <h1 className="text-3xl font-semibold">Scheduled Classes</h1>

        <button
          onClick={() => navigate("/calendar")}
          className="bg-[#6B437A] text-white px-6 py-3 rounded-md font-medium"
        >
          Add New Slot
        </button>
      </div>

      {/* Month Sections */}
      {Object.keys(groupedSlots).map((key) => {
        const [month, year] = key.split("-");
        const monthName = new Date(year, month).toLocaleString("default", {
          month: "long",
        });

        return (
          <div key={key} className="mb-16">
            
            {/* Month title */}
            <div className="mb-6 text-xl font-medium leading-tight">
              {monthName}
              <br />
              {year}
            </div>

            {/* Slots grid */}
            <div className="grid grid-cols-7 gap-6">
              {groupedSlots[key].map((slot) => (
                <div key={slot._id} className="flex flex-col items-center">
                  
                  {/* Slot card */}
                  <div className="w-32 h-36 bg-[#E6E0FF] rounded flex flex-col justify-between p-3">
                    <div>
                      <p className="text-sm font-medium">
                        Day {slot.dayNumber}
                      </p>
                      <p className="text-xs text-gray-700">
                        {slot.topic}
                      </p>
                    </div>

                    <p className="text-lg font-semibold text-right">
                      {new Date(slot.date).getDate().toString().padStart(2, "0")}
                    </p>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={() => deleteSlot(slot._id)}
                    className="mt-3 w-28 py-1 border border-gray-400 rounded text-sm hover:bg-gray-100"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ScheduledClasses;
