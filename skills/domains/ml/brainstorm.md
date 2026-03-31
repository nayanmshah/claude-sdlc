---
name: domains/ml/brainstorm
version: 1.0.0
abstract: false
extends: base/brainstorm
mixins: []
sections:
  - objective
  - context
  - inputs
  - instructions
  - output-format
  - constraints
extend:
  - instructions
  - output-format
override:
  - constraints
---

## instructions

### ML-Specific Considerations:
- **Problem framing**: Is this actually an ML problem, or can it be solved with rules/heuristics first?
- **Data assessment**: What data exists? What data is needed? Data quality, volume, and labeling requirements.
- **Model selection strategy**: Off-the-shelf models (OpenAI, Anthropic, HuggingFace) vs fine-tuning vs training from scratch
- **Evaluation strategy**: How will model quality be measured? What are acceptable performance thresholds?
- **Feedback loops**: How does model performance improve over time? Active learning, RLHF, periodic retraining?
- **Serving requirements**: Latency constraints, throughput, batch vs real-time inference
- **Build vs buy**: In most cases, fine-tuning an existing foundation model beats training from scratch

## output-format

### ML-Specific Additions:
- **ML Approach Matrix**: Problem formulation | Model approach | Data requirements | Estimated performance | Cost
- **Data Requirements**: Volume, format, labeling needs, data pipeline sketch
- **Evaluation Framework**: Metrics, baselines, acceptable thresholds, evaluation dataset strategy

## constraints

- Always evaluate "do we need ML at all?" first — simpler solutions are preferred when sufficient
- Data privacy implications of every approach must be addressed
- Model serving cost must be estimated for production load
- Bias and fairness considerations must be explicitly addressed for user-facing ML features
- Foundation model fine-tuning should be the default choice over training from scratch
