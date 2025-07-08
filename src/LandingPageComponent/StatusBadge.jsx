const StatusBadge = ({ label, value }) => {
  const colorMap = {
    Available: "bg-green-500",
    Requested: "bg-yellow-500",
    PickedUp: "bg-gray-500",
    Accepted: "bg-green-600",
    Rejected: "bg-red-600",
    Pending: "bg-yellow-400",
    Confirmed: "bg-green-700",
  };

  return (
    <p>
      <strong>{label} Status:</strong>{" "}
      <span
        className={`inline-block px-3 py-1 text-sm rounded text-white ${
          colorMap[value] || "bg-gray-400"
        }`}
      >
        {value}
      </span>
    </p>
  );
};

export default StatusBadge;
