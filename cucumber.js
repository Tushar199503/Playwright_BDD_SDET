module.exports = {
    default:{
      require: ["playwright-utils/fixture.ts", "tests/step-definitions/*.ts"],
      format:['progress'],
      paths: ["tests/features/*.feature"],
      requireModule: ["ts-node/register"],
    },
};