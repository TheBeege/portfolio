---
title: Getting petabytes of medical imaging data into one place
description: How Beege led Lunit's first data management system for cancer screening AI training data, from per-project buckets and spreadsheets to one traceable system of record.
company: Lunit
period: 2021–2025
role: Proposed the data management system and data pipeline, and led product and project management for both
team: Grew the AI Platform team from one person into a product team of six (2 product managers, 1 program manager, 2 designers, 1 QA engineer), working with six data engineers
---

## The problem

Lunit builds AI that detects cancer in medical images. It trains and validates those models on data licensed from hospitals and partners around the world. This project covered the radiology side, the cancer screening products. When I took this on, radiology data had no central home. Files sat in per-project storage buckets, and the metadata about them was spread across Confluence pages and spreadsheets. Nobody could reliably answer basic questions. Which images may this product use? Did this study arrive twice under different names? Which contracts have expired? Exactly which images trained this model?

Some of this was already being worked on. We wanted data to be easier to find and use, and we were improving how train, tune, and validation splits were managed. The EU AI Act made it urgent. Medical AI now had to prove, model by model, exactly which data it was built on and that the data was used within its terms.

## What I decided

**1. Build the system of record that didn't exist.** There was no earlier database to fix or replace. I proposed a central data management system for DICOM metadata, file references, and clinical study data. It covered radiology data and sat alongside the radiology and oncology annotation tools that my team already owned. My team members led a similar effort for oncology, which was still in progress when I left.

**2. Build the pipeline first, and couple it loosely.** I came up with the Data Pipeline Platform and built its proof of concept in Prefect before handing it to the data engineers. It shipped slightly before the data management system. We kept the two loosely coupled. Re-ingesting the same data was safe and never created duplicates. The pipeline could also run without storing anything, for example for research projects that needed processing but not cataloguing.

**3. Make every piece of data traceable to a contract.** We grouped every piece of data into an *acquisition project*, meaning one batch of data received from one source. Each acquisition project was bound to a contract, and each contract was bound to rules for acceptable use. Acquisition projects also tracked ingestion runs, which made pipeline ingestion idempotent. "Can we use this?" became a query instead of a Slack thread. Before this, structured contract tracking didn't exist at all.

**4. Automate data quality at the point of ingestion.** Manufacturer aliasing mapped the many ways scanner makers and model versions appear in DICOM metadata onto one clean value. When a new version of a known manufacturer showed up, we added an alias and everything worked. People no longer had to audit that metadata by hand.

**5. Build reproducibility in from the start.** Versioned train, tune, and validation splits let anyone trace a model back to the exact data it used. That is what the EU AI Act asks for.

**6. Push for speed over scope, and wait for the right moment.** We kept asking to ship a smaller version early so researchers could use it and give us feedback. The research team kept choosing a bigger scope. I believe that was because they couldn't spare people for the project, so a big one-time delivery felt safer than ongoing work with us. I kept making the case. Once the EU AI Act became a company-wide priority, the research team made room for the project. We agreed on speed and worked closely with them from then on.

## The outcome

- **The first single source of truth** for radiology training and validation data, covering petabytes.
- **Terabytes of duplicate data removed.** Centralized ingestion exposed duplicates and expired data that had been invisible when everything lived in separate buckets. It also made clear who was responsible for what.
- **Every piece of data tied to a contract and its usage rules**, which lowered the risk of restricted data leaking into model development.
- **Versioned splits** that make each model's training data reproducible for EU AI Act compliance.
- **300 TPS sustained in production.**
- **One bulk inference job cut from 2 months to under 24 hours.** The pipeline routinely processed hundreds of terabytes on spot instances.

## What I'd do differently

I'd push for this much earlier. When I joined Lunit, I assumed a company working with this much medical data already had something like a metadata database. It had operated for years without one, and I didn't check that assumption soon enough. Now I check the basics early: where the data lives, what describes it, and who owns it.
