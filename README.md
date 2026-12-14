# Math-Practice
Responsive Algebra 1 Semester 1 practice platform based on the user's 60-skill guide.

## Run locally
```sh
npm install
npm run dev
npm test
npm run build
```

Includes all 60 skill descriptions, 10 study topics, worked examples, local progress saving, and a consecutive-correct mastery counter.

**Current implementation limits:** The 60 examples are illustrative, not the original DeltaMath question bank. This first build reuses each displayed example for checking; truly randomized variants, robust symbolic-equivalence checking, interactive graph/table widgets, and a cumulative final assessment are not yet implemented. These are required follow-up engineering work before calling the platform complete.
