import React, { useContext, useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../../Auth/AuthProvider";
import useUserRole from "../../Hooks/useUserRole";
import ProfileInfo from "./../../Shared/ProfileInfo";
import UpdateProfile from "./../../LinkComponent/UpdateProfile";

const backdropVariants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

const Adminprofile = () => {
  const { user } = useContext(AuthContext);
  const { role } = useUserRole();
  if (!user) return null;
  console.log(user?.displayName);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  // Close modal callback
  const handleCloseModal = () => setShowUpdateModal(false);

  return (
    <div className="py-10 px-4 shadow-2xl max-w-4xl mx-auto">
      <ProfileInfo user={user} role={role} />
      <button
        onClick={() => setShowUpdateModal(true)}
        className="btn mt-6 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-semibold shadow-md"
      >
        Update Profile
      </button>

      {/* Modal */}
      <AnimatePresence>
        {showUpdateModal && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0  z-40"
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={handleCloseModal} // Close modal if backdrop clicked
            />

            {/* Modal Container */}
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50 p-4 overflow-auto"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              aria-modal="true"
              role="dialog"
              tabIndex={-1}
            >
              <div className="bg-white rounded-xl shadow-lg max-w-lg w-full relative p-6">
                {/* Close Button */}
                <button
                  onClick={handleCloseModal}
                  className="absolute top-3 right-3 text-3xl font-bold transition"
                  aria-label="Close modal"
                >
                  &times;
                </button>

                {/* UpdateProfile Component */}
                <UpdateProfile onClose={handleCloseModal} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Adminprofile;
