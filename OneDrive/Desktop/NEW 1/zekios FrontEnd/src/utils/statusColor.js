// @ts-nocheck
export const statusColor = (status) => {
  const map = {
    "Pending": "bg-gray-100 text-gray-700",
    "Under Review": "bg-blue-100 text-blue-700",
    "Accepted": "bg-green-100 text-green-700",
    "Rejected": "bg-red-100 text-red-700",
    "Needs Revision": "bg-amber-100 text-amber-700",
    "Passed to Incubation": "bg-green-100 text-green-700",
    "Needs Improvement": "bg-amber-100 text-amber-700",
    "Approved": "bg-green-100 text-green-700",
  };
  return map[status] || "bg-gray-100 text-gray-700";
};
