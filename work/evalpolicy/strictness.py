"""How often does the example policy block a candidate that is no worse than the baseline?

Simulates paired core.qa results for a candidate whose true accuracy equals the
baseline's in every language, then runs the real evalpolicy gate on them.
Synthetic data only. Needs: pip install "evalpolicy @ git+https://github.com/ushukkla/evalpolicy"

    python strictness.py [reps]
"""
import sys

import numpy as np

from evalpolicy.engine import evaluate
from evalpolicy.policy import Policy
from evalpolicy.schema import EvalRun, SampleResult

LANGS = ("en", "de", "hi")
CHURN = 0.08  # share of questions whose result flips, half in each direction


def policy(margin):
    rule = {"id": "core-qa-no-regression", "eval": "core.qa", "type": "non_regression",
            "margin": margin, "slice_by": "language", "min_slice_samples": 100, "cluster_by": "doc_id"}
    return Policy.model_validate({"name": "sim", "settings": {"alpha": 0.05}, "rules": [rule]})


def run(scores, meta, model):
    samples = [SampleResult(sample_id=str(i), score=float(s), metadata=m)
               for i, (s, m) in enumerate(zip(scores, meta))]
    return EvalRun(eval_id="core.qa", metric="accuracy", model=model, samples=samples)


def simulate(per_lang, margin, reps, seed=2026):
    rng, p = np.random.default_rng(seed), policy(margin)
    meta = [{"language": lang, "doc_id": f"{lang}-{j // 4}"} for lang in LANGS for j in range(per_lang)]
    tally = {"pass": 0, "fail": 0, "inconclusive": 0}
    for _ in range(reps):
        base = (rng.random(len(meta)) < 0.75).astype(float)
        cand, u = base.copy(), rng.random(len(meta))
        cand[(base == 1) & (u < CHURN / 2 / 0.75)] = 0.0  # equal expected losses...
        cand[(base == 0) & (u < CHURN / 2 / 0.25)] = 1.0  # ...and gains
        tally[evaluate(p, [run(cand, meta, "cand")], [run(base, meta, "base")]).verdict.value] += 1
    return {k: v / reps for k, v in tally.items()}


if __name__ == "__main__":
    reps = int(sys.argv[1]) if len(sys.argv) > 1 else 1000
    print(f"{reps} simulated releases per row; candidate has no true change in any language")
    for per_lang, margin in ((400, 0.02), (1200, 0.02), (2000, 0.02), (400, 0.04)):
        r = simulate(per_lang, margin, reps)
        print(f"{per_lang:>5} per language, margin {margin:.2f}:  "
              f"pass {r['pass']:.0%}  inconclusive {r['inconclusive']:.0%}  fail {r['fail']:.1%}")
