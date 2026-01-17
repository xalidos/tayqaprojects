import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  FaCalculator,
  FaWarehouse,
  FaShoppingCart,
  FaIndustry,
  FaUsers,
  FaChartBar,
  FaCheck,
} from "react-icons/fa";

const Products = () => {
  const { t } = useTranslation();

  const productFeatures = [
    {
      icon: <FaCalculator className="text-4xl" />,
      title: t("products.features.accounting"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <FaWarehouse className="text-4xl" />,
      title: t("products.features.inventory"),
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <FaShoppingCart className="text-4xl" />,
      title: t("products.features.sales"),
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <FaIndustry className="text-4xl" />,
      title: t("products.features.production"),
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: t("products.features.hr"),
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: <FaChartBar className="text-4xl" />,
      title: t("products.features.reporting"),
      color: "from-pink-500 to-rose-500",
    },
  ];

  const benefits = [
    "Tam avtomatlaşdırılmış biznes prosesləri",
    "Real vaxt məlumat analitikası",
    "Çoxsaylı modul inteqrasiyası",
    "Mobil və veb əsaslı giriş",
    "Təhlükəsiz bulud infrastrukturu",
    "7/24 texniki dəstək",
    "Müntəzəm yeniləmələr və təkmilləşdirmələr",
    "Fərdiləşdirilə bilən hesabat sistemləri",
  ];

  return (
    <div className="bg-dark-900 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text">{t("products.title")}</span>
          </h1>
          <p className="text-xl text-gray-400">{t("products.subtitle")}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-effect p-8 md:p-12 rounded-2xl mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-4">
              {t("products.logoErp")}
            </h2>
            <p className="text-xl text-gray-300">{t("products.logoErpDesc")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`bg-gradient-to-br ${feature.color} p-6 rounded-xl text-white shadow-lg`}
              >
                <div className="mb-3">{feature.icon}</div>
                <h3 className="text-lg font-bold">{feature.title}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Əsas Üstünlüklər</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="glass-effect p-4 rounded-lg flex items-center space-x-3 hover:bg-white/10 transition-colors"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-cyan rounded-full flex items-center justify-center">
                  <FaCheck className="text-white text-sm" />
                </div>
                <span className="text-gray-300">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
