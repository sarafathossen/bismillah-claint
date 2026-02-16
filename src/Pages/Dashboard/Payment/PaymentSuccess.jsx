import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const PaymentSuccess = () => {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const [payment, setPayment] = useState(null);

  useEffect(() => {
    if (sessionId) {
      axios
        .get(`https://bismillah-tan.vercel.app/payment-success?session_id=${sessionId}`)
        .then(res => setPayment(res.data))
        .catch(err => console.error(err));
    }
  }, [sessionId]);

  return (
    <div>
      <h2 className="text-2xl font-bold">Payment Successful 🎉</h2>

      <p>Status: {payment?.status}</p>
      <p>Transaction ID: {payment?.transactionId}</p>
      <p>Amount Paid: ${payment?.amount}</p>
    </div>
  );
};

export default PaymentSuccess;
