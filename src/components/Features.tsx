import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  FaCloud,
  FaExpand,
  FaLock,
  FaLink,
  FaMobile,
  FaChartLine,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

const Features = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: <FaCloud className="text-5xl" />,
      title: t("features.cloudBased"),
      description: t("features.cloudBasedDesc"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <FaExpand className="text-5xl" />,
      title: t("features.scalable"),
      description: t("features.scalableDesc"),
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <FaLock className="text-5xl" />,
      title: t("features.secure"),
      description: t("features.secureDesc"),
      color: "from-red-500 to-orange-500",
    },
    {
      icon: <FaLink className="text-5xl" />,
      title: t("features.integrated"),
      description: t("features.integratedDesc"),
      color: "from-green-500 to-teal-500",
    },
    {
      icon: <FaMobile className="text-5xl" />,
      title: t("features.mobile"),
      description: t("features.mobileDesc"),
      color: "from-indigo-500 to-purple-500",
    },
    {
      icon: <FaChartLine className="text-5xl" />,
      title: t("features.analytics"),
      description: t("features.analyticsDesc"),
      color: "from-pink-500 to-rose-500",
    },
  ];

  const stats = [
    { number: "99.9%", label: "Uptime Təminatı" },
    { number: "24/7", label: "Texniki Dəstək" },
    { number: "500+", label: "Aktiv İstifadəçi" },
    { number: "50+", label: "Müştəri Şirkətləri" },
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
            <span className="gradient-text">{t("features.title")}</span>
          </h1>
          <p className="text-xl text-gray-400">{t("features.subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect rounded-2xl overflow-hidden"
            >
              <div
                className={`bg-gradient-to-br ${feature.color} p-8 text-white`}
              >
                {feature.icon}
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-effect p-8 md:p-12 rounded-2xl mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Statistikalar</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-effect p-8 rounded-2xl"
          >
            <FaCheckCircle className="text-5xl text-green-500 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">
              Sürətli Tətbiq
            </h3>
            <p className="text-gray-400 mb-4">
              Logo ERP sistemini biznesinizə sürətlə inteqrasiya edirik.
              Ortalama tətbiq müddəti 2-4 həftə.
            </p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" />
                <span>Sadə və sürətli quraşdırma</span>
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" />
                <span>Minimal iş prosesi kəsilməsi</span>
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" />
                <span>Peşəkar komanda dəstəyi</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-effect p-8 rounded-2xl"
          >
            <FaClock className="text-5xl text-blue-500 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-4">
              Davamlı Yeniləmələr
            </h3>
            <p className="text-gray-400 mb-4">
              Logo ERP daim təkmilləşdirilir və yeni funksiyalar əlavə olunur.
              Bütün yeniləmələr avtomatik təmin edilir.
            </p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-2" />
                <span>Aylıq funksional yeniləmələr</span>
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-2" />
                <span>Təhlükəsizlik patch-ləri</span>
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-2" />
                <span>Yeni texnologiya inteqrasiyaları</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Features;
