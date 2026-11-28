import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const docs = path.join(root, 'docs')
const before = JSON.parse(await fs.readFile(path.join(docs, 'activity-inventory-before.json'), 'utf8'))
const after = JSON.parse(await fs.readFile(path.join(docs, 'activity-inventory-after.json'), 'utf8'))

assert.equal(after.length, 119, 'The activity count must remain 119.')
assert.deepEqual(after.map((activity) => activity.id), before.map((activity) => activity.id), 'Activity IDs and order must be preserved.')
assert.equal(after.filter((activity) => activity.campaign === 'python').length, 54)
assert.equal(after.filter((activity) => activity.campaign === 'math').length, 65)
assert.deepEqual({
  code: after.filter((activity) => activity.type === 'code').length,
  quiz: after.filter((activity) => activity.type === 'quiz').length,
  debug: after.filter((activity) => activity.type === 'debug').length,
  bosses: after.filter((activity) => activity.boss).length,
}, { code: 80, quiz: 26, debug: 13, bosses: 13 })

const primarySkills = new Set(after.map((activity) => activity.skill))
assert.ok(after.filter((activity) => activity.boss).every((activity) => activity.secondarySkills.length > 0), 'Every boss should list its supporting skills.')
for (const activity of after) {
  for (const skill of activity.secondarySkills) assert.ok(primarySkills.has(skill), `${activity.id}: unknown secondary skill ${skill}`)
  assert.ok(activity.validation, `${activity.id}: missing canonical validation`)
  if (activity.type === 'quiz') {
    assert.equal(activity.validation.kind, 'quiz', `${activity.id}: incorrect validator kind`)
    assert.ok(activity.validation.acceptedAnswers.length > 0, `${activity.id}: no accepted answer`)
  } else {
    assert.ok(activity.starter, `${activity.id}: no starter`)
    assert.equal(activity.validation.kind, 'code', `${activity.id}: incorrect validator kind`)
    assert.ok(activity.validation.checks, `${activity.id}: no code checks`)
    assert.ok(activity.hasReference && activity.referenceSolution, `${activity.id}: missing reference solution`)
    assert.ok(['stdout', 'variable', 'function', 'behavior', 'structure'].includes(activity.validation.mode), `${activity.id}: unsupported validation mode`)
  }
  assert.ok(!('check' in activity) && !('expectedOutput' in activity), `${activity.id}: legacy split validation fields remain`)
}

console.log('Inventory QA passed: 119 IDs preserved; 80 code, 26 quiz, 13 debug, 13 bosses; canonical validation and reference coverage complete.')
