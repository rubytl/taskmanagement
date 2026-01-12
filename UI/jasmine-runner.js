// Jasmine runner configuration for TypeScript
const Jasmine = require("jasmine");
const { SpecReporter } = require("jasmine-spec-reporter");
const path = require("path");

// Register ts-node to compile TypeScript files
require("ts-node").register({
  project: path.resolve(__dirname, "tsconfig.json"),
  compilerOptions: {
    module: "commonjs",
    esModuleInterop: true,
    allowSyntheticDefaultImports: true,
  },
});

const jasmine = new Jasmine();

// Load Jasmine configuration
jasmine.loadConfigFile(path.resolve(__dirname, "spec/support/jasmine.json"));

// Configure reporter
jasmine.env.clearReporters();
jasmine.addReporter(
  new SpecReporter({
    spec: {
      displayStacktrace: true,
    },
  })
);

// Run tests
jasmine.execute();
