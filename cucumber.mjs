export default {
  default: {
    paths: ["features/**/*.feature"],
    format: ["progress", "html:reports/cucumber-report.html"],
    parallel: 1,
    publishQuiet: true,
  },
};
