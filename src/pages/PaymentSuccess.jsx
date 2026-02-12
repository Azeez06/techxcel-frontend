import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axios";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const verifyPayment = async () => {
      const reference = searchParams.get("reference");

      if (!reference) {
        navigate("/dashboard");
        return;
      }

      try {
        await api.get(`/payments/verify/${reference}`);
        navigate("/dashboard");
      } catch (err) {
        console.error("Verification failed", err);
        navigate("/dashboard");
      }
    };

    verifyPayment();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <h2 className="text-xl font-semibold">
        Verifying payment, please wait...
      </h2>
    </div>
  );
}
