# Math-Practice

A responsive Algebra 1 Semester 1 practice app based on the supplied 60-skill study guide.

## Run locally

```sh
npm install
npm run dev
npm test
npm run build
```

## Current features

- All 60 curriculum skills grouped into 10 topics.
- Worked examples and lesson explanations for each skill.
- Three deterministic generated practice variants per skill.
- Mastery progression: complete the original example, then earn three correct answers in a row; an incorrect practice answer resets the streak.
- Local-device progress persistence using localStorage.
- Responsive layout, animated MATH PRACTICE splash screen, and a coordinate-plane plotting tool where learners can add/remove points.
- A 20-question cumulative assessment, answer review, and an 80% passing threshold, unlocked after all 60 skills are mastered.
- GitHub Actions runs automated tests and a Vite production build on pushes to main.

## Important limitations

- The coordinate plane is a plotting practice aid; it does not yet automatically grade a learner's plotted line against each question.
- Answer checking supports exact text, normalized forms, numeric values, and equivalent fractions/decimals, but it is not a full symbolic algebra engine. For complex equation responses, formatting and equivalent forms may still matter.
- Questions are generated from authored templates, not copied from DeltaMath or another proprietary question bank.
- The live Render deployment must be checked independently; a passing GitHub build does not by itself prove the hosted site is current or functioning.

## Deployment

The Render Blueprint in `render.yaml` builds with `npm install && npm run build` and publishes `dist` as a static site.
