export default {
  // Имя отчёта
  name: "Работа с нестабильными тестами",
  // Путь к папке с отчётом
  output: "./allure-report",
  // Путь к файлу с историей тестов
  historyPath: "./history.jsonl",
  // Плагины
  plugins: {
    // awesome - базовый плагин для Allure 3
    awesome: {
      options: {
        reportLanguage: "ru",
      },
    },
  },
};
