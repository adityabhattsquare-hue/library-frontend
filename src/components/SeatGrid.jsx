import { useState } from "react";

export default function SeatGrid({ seats = [], onAssign }) {
  const [selectedShift, setSelectedShift] = useState("ALL");

  const shifts = ["ALL", "morning", "evening", "fullday"];

  // ---------- helpers ----------
  const getShiftData = (seat) => {
    if (selectedShift === "morning") return seat.morning;
    if (selectedShift === "evening") return seat.evening;
    if (selectedShift === "fullday") return seat.fullday;
    return null;
  };

  const isSeatAvailable = (seat) => {
    if (selectedShift === "morning") return !seat.morning.isOccupied;
    if (selectedShift === "evening") return !seat.evening.isOccupied;
    if (selectedShift === "fullday")
      return !seat.morning.isOccupied && !seat.evening.isOccupied;
    // ALL
    return !seat.morning.isOccupied && !seat.evening.isOccupied;
  };

  const getStudent = (seat) => {
    if (selectedShift === "morning") return seat.morning.student;
    if (selectedShift === "evening") return seat.evening.student;
    if (selectedShift === "fullday") return seat.fullday.student;
    return null;
  };

  // ---------- filtering ----------
  const filteredSeats =
    selectedShift === "ALL"||"morning"||"evening"
      ? seats
      : seats.filter((seat) => {
          if (selectedShift === "fullday")
            return seat.morning.isOccupied && seat.evening.isOccupied;
          return !getShiftData(seat)?.isOccupied;
        });

  return (
    <div className="space-y-6">
      {/* Shift Filter */}
      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <div className="flex flex-wrap gap-2">
          {shifts.map((shift) => (
            <button
              key={shift}
              onClick={() => setSelectedShift(shift)}
              className={`px-4 py-2 rounded-lg text-sm font-medium
                ${
                  selectedShift === shift
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
            >
              {shift}
            </button>
          ))}
        </div>
      </div>

      {/* Seat Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {filteredSeats.map((seat) => {
          const available = isSeatAvailable(seat);
          const student = getStudent(seat);

          return (
            <div
              key={seat._id}
              onClick={() => available && onAssign(seat)}
              className={`
                relative p-4 text-center cursor-pointer transition
                border-2 rounded-2xl shadow-sm
                ${
                  available
                    ? "bg-green-50 border-green-300 hover:shadow-green-200"
                    : "bg-red-50 border-red-300 hover:shadow-red-200"
                }
              `}
            >
              {/* status dot */}
              <div
                className={`absolute top-2 right-2 w-3 h-3 rounded-full ${
                  available ? "bg-green-500" : "bg-red-500"
                }`}
              />

              <p className="font-bold">Seat {seat.seatNumber}</p>

              {selectedShift !== "ALL" && (
                <span className="inline-block mt-1 px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">
                  {selectedShift}
                </span>
              )}

              {student && (
                <div className="mt-3 text-sm font-medium text-gray-700">
                  {student.name}
                </div>
              )
              }
            </div>
          );
        })}
      </div>

      {/* Footer stats */}
      <div className="flex justify-between text-sm text-gray-600">
        <span>
          Available:{" "}
          {
            seats.filter(
              (s) =>
                !s.morning.isOccupied || !s.evening.isOccupied
            ).length
          }
        </span>
        <span>
          Fully Occupied:{" "}
          {
            seats.filter(
              (s) => s.morning.isOccupied && s.evening.isOccupied
            ).length
          }
        </span>
      </div>
    </div>
  );
}
