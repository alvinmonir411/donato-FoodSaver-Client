// components/ProfileInfo.jsx
import React from "react";

const ProfileInfo = ({ user, role }) => {
  if (!user) return null;

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6 space-y-4 text-center">
      <img
        src={user.photoURL || "https://i.ibb.co/L6kWf4T/avatar.png"}
        alt="Profile"
        className="w-24 h-24 mx-auto rounded-full object-cover"
      />
      <h2 className="text-2xl font-bold">{user.displayName || "Unnamed"}</h2>
      <p className="text-gray-600">{user.email}</p>
      <p className="text-lg font-bold text-indigo-600 ">Role: {role}</p>

      {/* You can pass additional content using children */}
    </div>
  );
};

export default ProfileInfo;
