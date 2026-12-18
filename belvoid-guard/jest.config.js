// Babel config is inline (not a babel.config.js file) so it never leaks into the Forge bundler.
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests', '<rootDir>/__mocks__'],
  transform: {
    '\\.[jt]sx?$': ['babel-jest', {
      configFile: false,
      babelrc: false,
      presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
    }],
  },
  collectCoverageFrom: ['src/engine/**/*.js', 'src/storage/**/*.js', 'src/handlers/**/*.js', 'src/utils/**/*.js'],
};
