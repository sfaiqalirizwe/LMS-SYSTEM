import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../../services/api";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("Verifying your payment...");

  useEffect(() => {
    let cancelled = false;

    const verify = async () => {
      if (!sessionId) {
        setStatus("error");
        setMessage("Payment session ID is missing.");
        return;
      }

      try {
        const { data } = await api.get(`/purchases/verify/${encodeURIComponent(sessionId)}`);

        if (cancelled) return;

        if (data.paymentStatus === "paid") {
          setStatus("success");
          setMessage("Your course has been added to My Courses.");
          return;
        }

        setStatus("pending");
        setMessage("Payment is still being confirmed. Please wait a moment.");
      } catch (error) {
        if (cancelled) return;
        console.error("Payment verification error:", error);
        setStatus("error");
        setMessage(error.response?.data?.message || "We could not verify the payment yet.");
      }
    };

    verify();

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  return (
    <div className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xl">
        <div className="text-6xl">{status === "success" ? "✅" : status === "error" ? "⚠️" : "⏳"}</div>
        <h1 className="mt-5 text-3xl font-bold text-slate-900">
          {status === "success" ? "Payment Successful!" : status === "pending" ? "Payment Processing" : status === "error" ? "Payment Verification" : "Verifying Payment"}
        </h1>
        <p className="mt-3 text-slate-600">{message}</p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to="/my-courses" className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">My Courses</Link>
          <Link to="/courses" className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">Browse Courses</Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
