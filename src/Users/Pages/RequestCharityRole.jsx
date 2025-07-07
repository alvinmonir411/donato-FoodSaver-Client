import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "./../../Auth/AuthProvider";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../Components/CheckoutForm";
import { loadStripe } from "@stripe/stripe-js";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { toast } from "react-toastify";

const stripePromise = loadStripe(`${import.meta.env.VITE_STIPE_PK}`);

const RequestCharityRole = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [requestStatus, setRequestStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      userName: user?.displayName || "",
      userEmail: user?.email || "",
      organization: "",
      mission: "",
    },
  });

  // Check if user has already applied
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const res = await axiosSecure.get(
          `/charity_role_requests/check/${user.email}`
        );
        if (res.data.requestStatus) {
          console.log(res.data);
          setRequestStatus(res.data.status);
        }
      } catch (error) {
        console.error("Failed to check request status");
      }
    };

    if (user?.email) {
      checkStatus();
    }
  }, [user, axiosSecure]);

  const onFormSubmit = async (data) => {
    try {
      const res = await axiosSecure.get(
        `/charity_role_requests/check/${user.email}`
      );

      if (res.data.applied) {
        toast.error(
          "You have already applied for charity role. Please wait for admin approval."
        );
        return;
      }

      // Open Stripe modal
      setIsModalOpen(true);
    } catch (err) {
      toast.error("Failed to check previous application. Try again.");
    }
  };

  const onPaymentSuccess = () => {
    setIsModalOpen(false);
    reset();
    setRequestStatus("Pending");
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded mt-10">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">
        Request Charity Role
      </h2>

      {requestStatus && (
        <div
          className={`mb-4 p-4 rounded text-sm font-medium ${
            requestStatus === "Approved"
              ? "bg-green-100 text-green-800"
              : requestStatus === "Pending"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          Your charity request status: <strong>{requestStatus}</strong>
        </div>
      )}

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <fieldset
          disabled={requestStatus === "Approved" || requestStatus === "Pending"}
        >
          <div className="mb-4">
            <label className="block font-medium">Name</label>
            <input
              type="text"
              readOnly
              {...register("userName")}
              className="input input-bordered w-full"
            />
          </div>

          <div className="mb-4">
            <label className="block font-medium">Email</label>
            <input
              type="email"
              readOnly
              {...register("userEmail")}
              className="input input-bordered w-full"
            />
          </div>

          <div className="mb-4">
            <label className="block font-medium">Organization Name</label>
            <input
              type="text"
              {...register("organization", {
                required: "Organization is required",
              })}
              className="input input-bordered w-full"
            />
            {errors.organization && (
              <p className="text-red-500 text-sm mt-1">
                {errors.organization.message}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label className="block font-medium">Mission Statement</label>
            <textarea
              {...register("mission", { required: "Mission is required" })}
              className="textarea textarea-bordered w-full"
            />
            {errors.mission && (
              <p className="text-red-500 text-sm mt-1">
                {errors.mission.message}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary w-full">
            Pay $25 & Submit Request
          </button>
        </fieldset>
      </form>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-lg w-full max-w-md relative"
              initial={{ y: 50, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 50, scale: 0.95 }}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-2 right-3 text-lg text-red-600"
              >
                ✕
              </button>
              <h3 className="text-xl font-semibold mb-4 text-blue-600">
                Your request is ready!
              </h3>
              <p className="text-gray-700">
                Thank you, <strong>{user?.displayName}</strong>, for requesting
                a Charity Role.
              </p>
              <div className="m-10">
                <Elements stripe={stripePromise}>
                  <CheckoutForm
                    setIsModalOpen={setIsModalOpen}
                    onSuccess={onPaymentSuccess}
                  />
                </Elements>
              </div>
              <div className="mt-6 text-right">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="btn btn-sm btn-primary"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RequestCharityRole;
