import assert from "node:assert";
import { describe, it } from "node:test";
import { merge } from "./index.js";

describe("Sample Test", () => {
  it("This is a sample test case", () => {
    console.log("Executing sample test case...");
  });
});

describe("Merge Function Tests", () => {
  it("should merge three collections correctly", () => {
    const collection_1 = [1, 4, 7];
    const collection_2 = [8, 5, 2];
    const collection_3 = [3, 6, 9];
    const result = merge(collection_1, collection_2, collection_3);
    const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    assert.deepStrictEqual(result, expected);
  });

  it("should merge three collections correctly", () => {
    const collection_1 = [1, 4, 7];
    const collection_2 = [9, 8, 6, 5, 2];
    const collection_3 = [3];
    const result = merge(collection_1, collection_2, collection_3);
    const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    assert.deepStrictEqual(result, expected);
  });

  it("should merge three collections correctly", () => {
    const collection_1 = [1, 3, 4, 7];
    const collection_2 = [9, 8, 6, 5, 2];
    const collection_3 = [] as number[];
    const result = merge(collection_1, collection_2, collection_3);
    const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    assert.deepStrictEqual(result, expected);
  });

  it("should merge three collections correctly", () => {
    const collection_1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const collection_2 = [] as number[];;
    const collection_3 = [] as number[];
    const result = merge(collection_1, collection_2, collection_3);
    const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    assert.deepStrictEqual(result, expected);
  });

});