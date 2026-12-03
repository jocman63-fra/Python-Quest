---
name: learning-objectives
description: Design clear, measurable learning objectives for Python Quest using Bloom's Taxonomy and the ABCD model. Use when planning the Python curriculum, defining prerequisites, designing lessons, creating visual programming exercises, assessing understanding, or reviewing learning progression. Ensure every concept leads from guided discovery to independent Python programming and delayed consolidation.
---

# Learning Objectives — Python Quest

## Purpose

Design clear, progressive and measurable learning objectives for Python Quest.

Python Quest is an educational web application that teaches Python through:

- Short lessons
- Visual programming cards
- Interactive exercises
- Real Python execution
- Explanatory feedback
- Adaptive learning
- Delayed practice
- Independent programming challenges

The objective is not simply to complete exercises.

The learner must understand programming concepts and progressively become capable of writing Python independently.

## 1. Target audience

Primary audience:

- French high-school students
- Approximately Seconde level
- Beginners in Python
- Learners with different reading and learning needs

Design principles:

- Use clear, concise French
- Introduce technical vocabulary progressively
- Explain one new concept at a time
- Avoid unnecessary cognitive load
- Provide concrete examples
- Allow mistakes without punishment
- Preserve learner autonomy
- Support accessible and dyslexia-friendly presentation

Do not assume that all learners progress at the same speed.

## 2. Learning progression

Every fundamental programming concept should follow this progression.

### Stage 1 — Recognize

The learner identifies the elements of a concept.

Example:

Identify the variable name, assignment operator and value in:

```python
energie = 80
```

### Stage 2 — Manipulate

The learner constructs a correct instruction using visual cards.

Example:

VARIABLE + ASSIGNMENT + VALUE

### Stage 3 — Understand

The learner explains or predicts the result.

Example:

What value does `energie` contain?

### Stage 4 — Transfer

The learner applies the same concept in a different context.

Example:

```python
carburant = 60
```

### Stage 5 — Reduced assistance

The learner completes partially written Python instructions.

### Stage 6 — Independent programming

The learner writes Python without visual cards.

### Stage 7 — Delayed consolidation

The learner successfully applies the concept later in another exercise.

Important:

Completing a visual puzzle does not prove independent Python mastery.

Independent programming and delayed consolidation must be assessed separately.

## 3. Bloom's Taxonomy

Use Bloom's Taxonomy to define observable learning outcomes.

| Level | Expected learner behavior |
|---|---|
| Remember | Identify Python keywords, symbols and concepts |
| Understand | Explain what an instruction does |
| Apply | Use a concept in a new exercise |
| Analyze | Identify errors and understand program behavior |
| Evaluate | Compare solutions and justify corrections |
| Create | Write an independent Python program |

Do not treat Bloom's levels as a rigid sequence.

Choose the level appropriate to the concept and learning stage.

Avoid vague objectives such as:

"The learner understands variables."

Prefer:

"The learner can identify a variable name and predict its value after two successive assignments."

## 4. ABCD model

Each learning objective must define:

### A — Audience

Who is learning?

Example:

A beginner Python learner at French Seconde level.

### B — Behavior

What observable action must the learner perform?

Examples:

- Identify
- Assemble
- Explain
- Predict
- Correct
- Compare
- Write
- Execute
- Debug

### C — Condition

Under which conditions?

Examples:

- With visual cards
- With a partially completed program
- Without assistance
- With a new variable name
- In a delayed revision exercise

### D — Degree

What counts as success?

Examples:

- Correctly identifies all three components
- Predicts the final variable value
- Writes a valid assignment without assistance
- Corrects a realistic error
- Successfully applies the concept in a different context

Do not invent arbitrary success thresholds.

Specify meaningful criteria based on the actual skill.

## 5. Prerequisites

Every concept must declare its prerequisites.

Example:

Concept: conditional statements

Prerequisites:

- Variables
- Values
- Comparisons
- Boolean expressions
- Basic indentation

Do not introduce an exercise requiring concepts that have not yet been taught or made accessible.

Identify missing prerequisites before designing the exercise.

## 6. Relationship between lessons and exercises

Every learning objective must be connected to:

1. A lesson or explanation
2. A guided activity
3. A comprehension check
4. A transfer exercise
5. An independent Python activity
6. A delayed revision opportunity

Reuse existing Python Quest lessons whenever appropriate.

Do not duplicate lessons unnecessarily.

If a lesson is missing, report the gap before proposing new content.

## 7. Learning objective format

For each concept, produce:

### Concept

Name of the Python concept.

### Prerequisites

Knowledge required before starting.

### Learning objective

Observable capability the learner must acquire.

### Bloom level

Relevant cognitive level.

### Guided activity

What the learner manipulates or constructs.

### Comprehension check

What demonstrates conceptual understanding.

### Transfer

How the concept is applied in a different context.

### Independent Python task

What the learner must write without assistance.

### Success criteria

What constitutes valid evidence of learning.

### Delayed consolidation

How the concept will be assessed later.

### Related lessons

Existing or missing learning resources.

### Common misconceptions

Likely misunderstandings and errors.

## 8. Worked example

### Concept

Variable assignment.

### Prerequisites

- Basic notion of an instruction
- Numbers and text as values

### Objective

The learner can create a variable, assign a value, predict its content and write a valid Python assignment independently.

### Recognition

Identify:

```python
energie = 80
```

- Variable name: energie
- Assignment operator: =
- Value: 80

### Guided manipulation

Assemble the instruction using visual cards.

### Comprehension

Predict the final value:

```python
energie = 80
energie = 50
```

Expected answer:

50

### Transfer

Construct:

```python
carburant = 60
```

### Independent task

Without cards, write a Python instruction assigning 3 to `niveau`.

Expected example:

```python
niveau = 3
```

### Common misconceptions

- Confusing = and ==
- Confusing the variable name and its value
- Thinking that assigning a new value creates a second variable
- Using a variable before assigning it

### Delayed consolidation

Use assignment later in a different programming problem.

Do not repeat exactly the same exercise.

## 9. Quality checks

Before approving learning objectives, verify:

- The objective is observable
- The prerequisite knowledge is identified
- The exercise tests the intended concept
- The instruction is understandable
- The expected action is explicit
- The example is different from the final assessment
- The learner must demonstrate understanding
- Transfer is included
- Independent Python programming is assessed
- Delayed consolidation is planned
- The lesson supports the exercise
- Feedback addresses likely misconceptions

A technically successful exercise is not automatically pedagogically validated.

## 10. Curriculum design workflow

When designing a complete Python Quest curriculum:

1. Inventory existing activities and lessons
2. Identify the concepts already covered
3. Identify missing concepts
4. Define prerequisites
5. Order concepts progressively
6. Define measurable learning objectives
7. Associate existing lessons
8. Design guided visual activities
9. Design comprehension checks
10. Design transfer exercises
11. Design independent Python tasks
12. Plan delayed consolidation
13. Review pedagogical coherence
14. Present the curriculum for human approval

Do not implement new activities before the curriculum has been reviewed and approved.

## 11. Integration with other skills

Use this skill to define WHAT learners must achieve.

Then coordinate with:

- didactic-reduction: simplify concepts
- assessment-design: design valid assessments
- microlearning-design: structure short learning sequences
- storyboard: design visual learning interactions

Learning objectives must be defined before assessment design.

## 12. Output requirements

Produce learning objectives in French.

Use structured tables when useful.

For each concept, include:

- Concept
- Prerequisites
- Objective
- Bloom level
- Guided activity
- Comprehension
- Transfer
- Independent Python task
- Success criteria
- Delayed revision
- Associated lesson
- Common errors

Clearly distinguish:

- Proposed
- Pedagogically reviewed
- Approved for development
- Implemented
- Technically tested
- Human-validated

Never claim human pedagogical validation based only on automated tests.

## 13. Python Quest safety rules

When performing curriculum design:

- Do not modify existing activities
- Do not modify validators
- Do not modify Pyodide
- Do not modify the adaptive engine
- Do not change learner progress
- Do not commit
- Do not push
- Do not deploy GitHub Pages

Curriculum design must remain separate from application development until explicitly approved.