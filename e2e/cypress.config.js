const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/index.js',
    fixturesFolder: 'cypress/fixtures',
    videosFolder: 'cypress/videos',
    setupNodeEvents(on, config) {
      return require('./cypress/plugins/index.js')(on, config) || config
    },
  },
})
