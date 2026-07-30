import {createDefaultEsmPreset} from 'ts-jest'

const defatultEsmPreset = createDefaultEsmPreset()

/** @type {import("jest").Config} **/
export default {
  ...defatultEsmPreset,
  testEnvironment: "node",
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1'
  }
};