module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    requireModule: ['tsx'],
    require: ['support/**/*.ts', 'step-definitions/**/*.ts'],
    format: ['progress'],
    publishQuiet: true,
    defaultTimeout: 30000
  }
};