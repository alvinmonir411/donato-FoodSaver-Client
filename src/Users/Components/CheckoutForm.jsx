import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useEffect, useState, useContext } from "react";
import "../Components/common.css";
import useAxiosSecure from "./../../Hooks/useAxiosSecure";
import { toast } from "react-toastify";
import { AuthContext } from "../../Auth/AuthProvider";

const CheckoutForm = ({ setIsModalOpen, formData }) => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const stripe = useStripe();
  const elements = useElements();
  console.log(formData);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [clientSecret, setClientSecret] = useState("");

  // 1. Create payment intent on component load
  useEffect(() => {
    axiosSecure
      .post(`create-payment-intent`, { amount: 25 })
      .then((res) => setClientSecret(res.data.clientSecret))
      .catch((err) => {
        console.error("Failed to create payment intent", err);
        toast.error("Payment initialization failed.");
      });
  }, [axiosSecure]);

  // 2. Handle payment submit
  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);
    setError(null);

    if (!stripe || !elements) {
      setError("Stripe not loaded properly.");
      setProcessing(false);
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) {
      setError("Card element not found.");
      setProcessing(false);
      return;
    }

    // 3. Create payment method
    const { error: paymentMethodError, paymentMethod } =
      await stripe.createPaymentMethod({
        type: "card",
        card,
      });

    if (paymentMethodError) {
      setError(paymentMethodError.message);
      setProcessing(false);
      return;
    }

    // 4. Confirm payment
    const { error: confirmError, paymentIntent } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod.id,
      });

    if (confirmError) {
      setError(confirmError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      try {
        // 5. Save to backend
        const response = await axiosSecure.post(`/charity_role_requests`, {
          ...formData,
          email: user?.email,
          transactionId: paymentIntent.id,
          amount: 25,
          status: "Paid",
          requestStatus: "Pending",
          createdAt: new Date(),
        });

        toast.success(response.data.message || "Payment successful!");
        setIsModalOpen(false);
        elements.getElement(CardElement).clear();
      } catch (error) {
        if (error.response?.data?.message) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Failed to submit charity request.");
        }
      }
    }

    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement
        options={{
          style: {
            base: {
              fontSize: "16px",
              color: "#424770",
              "::placeholder": {
                color: "#aab7c4",
              },
            },
            invalid: {
              color: "#9e2146",
            },
          },
        }}
        onChange={(event) => {
          if (event.error) {
            setError(event.error.message);
          } else {
            setError(null);
          }
        }}
      />

      {error && <p className="text-red-500 mt-2">{error}</p>}

      <button
        type="submit"
        disabled={!stripe || processing}
        className="mt-5 btn btn-primary w-full"
      >
        {processing ? "Processing..." : "Pay $25"}
      </button>
    </form>
  );
};

export default CheckoutForm;
