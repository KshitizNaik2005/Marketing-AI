import { motion } from "framer-motion";

function StatCard({ title, value, icon, gradient }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className={`p-6 rounded-2xl shadow-lg text-white ${gradient}`}
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm opacity-80">{title}</h3>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className="text-4xl opacity-80">{icon}</div>
      </div>
    </motion.div>
  );
}

export default StatCard;