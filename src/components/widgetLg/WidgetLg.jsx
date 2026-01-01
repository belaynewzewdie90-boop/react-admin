import "./widgetLg.css";
import { useState } from "react";

export default function WidgetLg() {
  const [transactions, setTransactions] = useState([
    {
      id: 1,
      customer: "Susan Carol",
      date: "2 Jun 2021",
      amount: "$122.00",
      status: "Approved",
    },
    {
      id: 2,
      customer: "Mike Ross",
      date: "1 Jun 2021",
      amount: "$432.00",
      status: "Declined",
    },
    {
      id: 3,
      customer: "John Doe",
      date: "28 May 2021",
      amount: "$322.00",
      status: "Pending",
    },
    {
      id: 4,
      customer: "Anna Keller",
      date: "25 May 2021",
      amount: "$822.00",
      status: "Approved",
    },
  ]);

  const handleStatusChange = (id) => {
    setTransactions(
      transactions.map((t) => {
        if (t.id === id) {
          if (t.status === "Approved") return { ...t, status: "Pending" };
          if (t.status === "Pending") return { ...t, status: "Declined" };
          if (t.status === "Declined") return { ...t, status: "Approved" };
        }
        return t;
      })
    );
  };

  const Button = ({ type, onClick }) => (
    <button className={"widgetLgButton " + type} onClick={onClick}>
      {type}
    </button>
  );

  return (
    <div className="widgetLg">
      <h3 className="widgetLgTitle">Latest Transactions</h3>
      <table className="widgetLgTable">
        <tr className="widgetLgTr">
          <th className="widgetLgTh">Customer</th>
          <th className="widgetLgTh">Date</th>
          <th className="widgetLgTh">Amount</th>
          <th className="widgetLgTh">Status</th>
        </tr>
        {transactions.map((t) => (
          <tr className="widgetLgTr" key={t.id}>
            <td className="widgetLgUser">
              <img
                src="https://images.pexels.com/photos/4172933/pexels-photo-4172933.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=80"
                alt=""
                className="widgetLgImg"
              />
              <span className="widgetLgName">{t.customer}</span>
            </td>
            <td className="widgetLgDate">{t.date}</td>
            <td className="widgetLgAmount">{t.amount}</td>
            <td className="widgetLgStatus">
              <Button
                type={t.status}
                onClick={() => handleStatusChange(t.id)}
              />
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
}
