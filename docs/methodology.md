# Methodology

## Purpose
This site presents policy and political research samples. It must be credible to a reader who checks it, so every number and claim follows the rules below.

## Content status
Every item carries one of four labels: **Sample**, **In Progress**, **Completed**, **Published**.
- Sample: shows structure or method. Contains no real findings. All research articles, policy briefs, case studies and dashboard datasets currently shipped in this repository are practice samples. The dashboard values are synthetic; no verified statistical dataset is currently loaded.
- Do not mark an item Completed or Published unless the work is real, finished and checked. Never describe a sample as a client assignment.

## Data rules
1. **Verified** and **synthetic** datasets are kept in separate lists in `src/data/datasets.js` (`verifiedDatasets`, `syntheticDatasets`). Never move values from one to the other.
2. Synthetic data always shows the banner `SAMPLE DATA – FOR DEMONSTRATION ONLY`, and its CSV rows carry a `data_status` column.
3. A verified figure needs: indicator name, value, unit, reference year, geographical coverage, original source URL and publication date (if available).
4. Take figures from the **original** release (MoSPI, RBI, Ministry of Finance and so on), not from news articles or summaries.
5. Do not mix financial years (April–March), calendar years and survey years. State which one each figure uses. For budgets, state the stage: budget estimate, revised estimate or actuals.
6. If a figure cannot be verified, leave it out or use a labelled synthetic value. Do not estimate from memory.

## Political and electoral work
- Political and electoral pages are practice simulations, not campaign work, client assignments or professional political consulting experience.
- Use public data only (for example Election Commission of India results). No invented surveys, ground reports or election intelligence.
- Do not infer or claim caste, religion, individual voter preferences or voting intention. Use only appropriately aggregated, lawful public information and explain limitations.
- Document constituency boundary changes before comparing election years.

## Claims about the author
Only real qualifications, employment and skills appear. UPSC preparation is described as independent study, not employment or a qualification. Skill levels are self-assessed and show their basis.

## Automatic checks
`npm run validate` runs before every build. It stops the build if a publication, project, brief or dataset is missing required fields, lacks an https source URL, or breaks the labelling rules above.
