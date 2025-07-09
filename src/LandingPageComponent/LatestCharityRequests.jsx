import React from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const LatestCharityRequests = () => {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["latestCharityRequests"],
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/charity-requests/latest`
      );
      return res.data;
    },
  });

  if (isLoading) return <p>Loading charity requests...</p>;
  if (error) return <p>Error loading requests</p>;

  return (
    <section>
      <h2>Latest Charity Requests</h2>
      {data.length === 0 ? (
        <p>No recent requests found.</p>
      ) : (
        data.map((request) => (
          <div key={request._id}>
            <img
              src={request.charityImage}
              alt={request.charityName}
              width={80}
            />
            <h3>{request.charityName}</h3>
            <p>{request.requestDescription}</p>
            <p>Food Donation: {request.foodDonationTitle}</p>
          </div>
        ))
      )}
    </section>
  );
};

export default LatestCharityRequests;
