import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const server = await createServer({
  configFile: path.join(root, 'vite.config.ts'),
  root,
  logLevel: 'error',
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const [python, mathematics, references, mathReferences] = await Promise.all([
    server.ssrLoadModule('/src/content/worlds.ts'),
    server.ssrLoadModule('/src/content/mathWorlds.ts'),
    server.ssrLoadModule('/src/content/reference-solutions.test-data.ts'),
    server.ssrLoadModule('/src/content/math-reference-solutions.test-data.ts'),
  ])
  const worlds = [...python.worlds, ...mathematics.mathWorlds]
  const solutions = { ...references.referenceSolutions, ...mathReferences.mathReferenceSolutions }
  const inventory = worlds.flatMap((world, worldIndex) => world.activities.map((activity, activityIndex) => {
    const solution = solutions[activity.id]
    return {
      id: activity.id,
      campaign: worldIndex < python.worlds.length ? 'python' : 'math',
      worldId: world.id,
      world: world.title,
      chapter: worldIndex < python.worlds.length ? worldIndex + 1 : worldIndex - python.worlds.length + 1,
      order: activityIndex + 1,
      type: activity.type,
      title: activity.title,
      skill: activity.skill,
      secondarySkills: activity.secondarySkills ?? [],
      difficulty: activity.type === 'code' ? activity.level : activity.type === 'debug' ? 'debug' : activity.format,
      boss: activity.type === 'code' && activity.level === 'boss',
      starter: activity.type === 'quiz' ? undefined : activity.starter,
      example: activity.type === 'quiz' ? undefined : activity.example,
      validation: activity.validation,
      hasReference: Boolean(solution),
      referenceSolution: solution?.solution,
      acceptedVariants: solution?.variants ?? [],
      quiz: activity.type === 'quiz'
        ? { format: activity.format, prompt: activity.prompt, options: activity.options, acceptedAnswers: activity.validation.acceptedAnswers }
        : undefined,
    }
  }))
  const output = path.join(root, 'docs', 'activity-inventory-after.json')
  await fs.writeFile(output, `${JSON.stringify(inventory, null, 2)}\n`, 'utf8')
  console.log(`Wrote ${inventory.length} activity records to ${path.relative(root, output)}`)
} finally {
  await server.close()
}
