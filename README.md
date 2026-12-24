# Spring Lab

**[Open Spring Lab](https://ayzonsmoke.github.io/spring-lab/)**

Explore how mass and stiffness affect a spring’s extension, stored energy and oscillation period. This independent revision lab follows AQA A-level Physics 7408.

To use the simulation offline, download `index.html` and open it in a modern browser. No build or account is required.

**Save your readings before reloading.** Use the CSV button in the Lab notebook to export each dataset. Reloading clears the readings.

## Publish on GitHub Pages

1. Create a GitHub repository. Upload index.html and README.md directly to its root and commit to main.
2. In Settings → Pages, choose Deploy from a branch. Select main and /(root), then Save.
3. Once deployment finishes, open Visit site from Pages. See [GitHub’s publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Suggested lesson

1. Set k to 30 N/m. Compare 100 g and 200 g. Extension doubles from 32.7 to 65.4 mm while stored energy quadruples. Explain both changes using the graph.
2. Set 250 g and 30 N/m. Pause at an extreme and switch between traces. Predict the signs of velocity and acceleration a quarter period later. From the lower extreme the velocity becomes negative and acceleration reaches zero. T is about 0.574 s.
3. Keep amplitude at 10 mm and stiffness at 30 N/m. Collect three timings at each of 100, 200, 300, 400 and 500 g. Use real timings to study scatter. Model readings are deterministic and repeated clicks give identical results. The expected slope is 1.316 s²/kg. Compare k from both experiments using 100 × |estimate − set value| / set value.
4. Export each dataset separately. Calculate means and uncertainties externally. The app fits all current-stiffness readings by ordinary least squares with a free intercept, including any mixture of entered and model timings. Undo removes the most recent table row. Reset settings preserves readings.

### Timing a real spring

Start the stopwatch as the mass passes equilibrium. Count that crossing as zero. Stop at the tenth return through equilibrium in the same direction.

Timing 10 oscillations reduces the percentage uncertainty caused by human reaction time. If the total time is 6.0 s, the period is **T = 6.0 ÷ 10 = 0.60 s**.

Suppose the uncertainty in each stopwatch measurement is ±0.2 s. How much does timing ten cycles help?

| Cycles timed | Elapsed time | Uncertainty in one period | Percentage uncertainty |
| --- | --- | --- | --- |
| 1 | 0.6 s | ±0.2 s | 33% |
| 10 | 6.0 s | ±0.02 s | 3.3% |

The same start and stop uncertainty is spread over ten cycles. Repeat the measurement three times and compare the periods before calculating the mean.

## Scope and sources

- [AQA mechanics and materials §3.4](https://www.aqa.org.uk/subjects/physics/a-level/physics-7408/specification/subject-content/mechanics-and-materials) informs the force law, work graph and discussion of elastic behaviour.
- [AQA further mechanics §3.6](https://www.aqa.org.uk/subjects/physics/a-level/physics-7408/specification/subject-content/further-mechanics-and-thermal-physics-a-level-only) informs the SHM equations, phase relationships and energy plots.
- [AQA practical handbook, practical 7](https://filestore.aqa.org.uk/resources/physics/AQA-7407-7408-PHBK.PDF#page=94) informs the timing method. This covers the spring investigation only. The full practical also includes a simple pendulum. Simulation supports preparation and analysis and cannot replace hands-on assessment.

The model uses g = 9.81 m/s² and exact sinusoidal motion from rest. The amplitude control is capped at the static extension rounded down to whole millimetres or 50 mm, whichever is smaller, to keep the spring in tension or just unloaded. Time shown is simulation time. Damping and plastic deformation are discussed only. All CSS, SVG and JavaScript are embedded in index.html.
