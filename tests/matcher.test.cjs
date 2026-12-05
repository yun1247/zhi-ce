const assert = require("node:assert/strict");
const test = require("node:test");
const CareerMatcher = require("../engine/matcher.js");
const { careers } = require("../data/careers.json");

test("skill coverage is 0, 50 or 100 for a career requiring two skills", () => {
  const matcher = new CareerMatcher([{ traits: { skills: ["JavaScript", "CSS"] } }]);
  for (const [skills, expected] of [
    [[], 0],
    [["javascript"], 50],
    [["javascript", "css"], 100],
  ]) {
    const [result] = matcher.match({ skills });
    assert.equal(result.details.skills, expected);
    assert.equal(result.score, expected);
  }
});

test("sample career results have finite, descending percentages", () => {
  const matcher = new CareerMatcher(careers);
  const results = matcher.match({
    personality: { R: 3, I: 5, A: 4, S: 2, E: 3, C: 3 },
    interests: ["编程"],
    skills: ["JavaScript"],
    workstyle: ["独立工作"],
    lifestyle: [],
    values: ["成长机会"],
  });
  assert.equal(results.length, careers.length);
  assert.ok(results.length > 0);
  for (const [index, { score }] of results.entries()) {
    assert.ok(Number.isInteger(score) && score >= 0 && score <= 100);
    if (index) assert.ok(score <= results[index - 1].score);
  }
});
