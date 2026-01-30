import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { FaUsers, FaShoppingCart, FaDollarSign } from "react-icons/fa";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [12000, 19000, 15000, 22000, 18000, 24000],
        borderColor: "rgba(75,192,192,1)",
        backgroundColor: "rgba(75,192,192,0.2)",
        tension: 0.4,
      },
    ],
  };

  const barData = {
    labels: ["Users", "Orders", "Products"],
    datasets: [
      {
        label: "Count",
        data: [150, 320, 50],
        backgroundColor: ["#007bff", "#28a745", "#ffc107"],
      },
    ],
  };

  return (
    <div>
      <h1>Dashboard</h1>

      <div className="row mt-4">
        {/* Card 1 */}
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-primary shadow">
            <div className="card-body d-flex align-items-center gap-3">
              <FaUsers size={40} />
              <div>
                <h5 className="card-title">Users</h5>
                <h3>150</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-success shadow">
            <div className="card-body d-flex align-items-center gap-3">
              <FaDollarSign size={40} />
              <div>
                <h5 className="card-title">Sales</h5>
                <h3>₹45,000</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-warning shadow">
            <div className="card-body d-flex align-items-center gap-3">
              <FaShoppingCart size={40} />
              <div>
                <h5 className="card-title">Orders</h5>
                <h3>320</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div className="row mt-4">
        <div className="col-md-6 mb-3">
          <div className="card shadow">
            <div className="card-body">
              <h5 className="card-title">Sales Over Time</h5>
              <Line data={lineData} />
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card shadow">
            <div className="card-body">
              <h5 className="card-title">Users / Orders / Products</h5>
              <Bar data={barData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
