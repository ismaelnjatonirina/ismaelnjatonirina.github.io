---
title: Sub-manager — Personal Finance App
publishDate: 2026-07-07 00:00:00
img: /assets/sub-manager/sub-manager-ui-concept-mur.png
img_alt: Generated Sub-manager mobile finance dashboard concept
description: |
  A personal finance app in development that collects transaction details from messages, emails, and receipts.
liveUrl: ""
tags:
  - React Native
  - Node.js
  - Python
  - OCR & NLP
  - FinTech
---

> **A clearer view of your money.** Sub-manager brings transaction data from everyday messages and receipts into one place, making personal and shared budgeting easier to understand.

<p class="project-status"><span aria-hidden="true"></span> In active development</p>

<nav class="project-actions" aria-label="Sub-manager project links">
  <a
    class="project-button project-button--primary"
    href="https://github.com/ismaelnjatonirina/sub-manager"
    target="_blank"
    rel="noopener noreferrer"
  >
    Explore the GitHub repository <span aria-hidden="true">↗</span>
  </a>
  <span class="project-button project-button--disabled" aria-disabled="true">
    Live demo coming soon
  </span>
</nav>

The new interface concept takes cues from the supplied screens: a clean white dashboard, soft violet and blue chart accents, clear spending summaries, and recognizable subscription cards. The concept image was generated from those references; the four original designs follow in a responsive gallery.

<figure class="design-concept">
  <img
    src="/assets/sub-manager/sub-manager-ui-concept-mur.png"
    alt="Sub-manager mobile dashboard concept showing a due payment, spending chart, and active subscriptions with USD and MUR amounts"
    loading="lazy"
    decoding="async"
  />
  <figcaption>Generated UI concept — mobile finance dashboard</figcaption>
</figure>

<aside class="currency-legend" aria-label="Illustrative USD to Mauritian rupee conversions">
  <strong>Currency reference</strong>
  <span>$158.78 ≈ MUR 7,542.05</span>
  <span>$490 ≈ MUR 23,275</span>
  <span>$260 ≈ MUR 12,350</span>
  <span>$17/month ≈ MUR 807.50/month</span>
  <!--<small>Illustrative conversion at 1 USD ≈ MUR 47.50 on 25 September 2026. <a href="https://www.investing.com/currencies/usd-mur" target="_blank" rel="noopener noreferrer">Rate reference</a>.</small> -->
</aside>

<div class="screen-gallery" aria-label="Original Sub-manager design references">
  <figure>
    <img src="/assets/sub-manager/pay-sub-1.jpg" alt="Angled phone mockup of the Sub-manager finance dashboard" loading="lazy" decoding="async" />
    <figcaption>Dashboard presentation</figcaption>
  </figure>
  <figure>
    <img src="/assets/sub-manager/pay-sub-2.jpg" alt="Sub-manager welcome screen beside the payments dashboard" loading="lazy" decoding="async" />
    <figcaption>Welcome and overview screens</figcaption>
  </figure>
  <figure>
    <img src="/assets/sub-manager/pay-sub-3.jpg" alt="Sub-manager payments dashboard beside a subscription detail screen" loading="lazy" decoding="async" />
    <figcaption>Dashboard and subscription details</figcaption>
  </figure>
  <figure>
    <img src="/assets/sub-manager/pay-sub-4.jpg" alt="Sub-manager spending overview and active subscription list" loading="lazy" decoding="async" />
    <figcaption>Spending and active subscriptions</figcaption>
  </figure>
</div>

Sub-manager is a personal finance project that aims to reduce manual expense tracking. It collects financial information from bank SMS messages, transaction emails, and receipts, then organizes it in a central dashboard. A shared family view is also planned to help people follow household spending, income, and budgets together.

<div class="feature-grid">
  <article class="feature-card">
    <h3>Automatic transaction capture</h3>
    <p>Extract transaction details from bank messages, emails, and digital or printed receipts.</p>
  </article>
  <article class="feature-card">
    <h3>Smarter categorization</h3>
    <p>Identify merchants, categorize spending, and distinguish credits from debits.</p>
  </article>
  <article class="feature-card">
    <h3>Shared family budgeting</h3>
    <p>Bring household accounts together in a shared view of expenses, income, and budgets.</p>
  </article>
  <article class="feature-card">
    <h3>Recurring payment insights</h3>
    <p>Spot subscriptions and recurring charges, with reminders and budget alerts planned.</p>
  </article>
</div>

The processing pipeline is designed to structure the information people need to understand each transaction:

- **Amount and date** for an accurate activity timeline.
- **Merchant and category** to make spending patterns easier to scan.
- **Transaction type** to separate credits from debits.
- **Account or payment reference** to identify the source.

The dashboard is planned to include monthly and yearly summaries, spending visualizations, and comparisons between income and expenses.

The README describes a mobile app connected to a backend and a dedicated analysis engine. OCR and natural language processing (NLP) are intended to extract transaction details, while classification models and language model APIs can help interpret less structured messages.

### Technologies outlined in the README

| Area                  | Technologies                                |
| --------------------- | ------------------------------------------- |
| Mobile app            | React Native or Flutter                     |
| Backend               | Node.js and Express                         |
| AI and classification | Python, PyTorch or TensorFlow, and LLM APIs |
| OCR and NLP           | Tesseract, spaCy, and NLTK                  |
| Data storage          | MongoDB or PostgreSQL                       |
| Notifications         | Firebase or push APIs                       |

Some technologies are listed as alternatives in the project README, so this overview does not imply that every option is already implemented.

## Privacy by design

Financial data needs careful handling. The project prioritizes privacy and describes local or hybrid processing, with protected communication when external services are used.

<style>
  .project-status {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    margin: 0.5rem 0 0;
    padding: 0.45rem 0.75rem;
    border: 1px solid var(--gray-800);
    border-radius: 999rem;
    color: var(--gray-300);
    font-size: var(--text-sm);
  }
  
  .project-status span {
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: var(--accent-regular);
    box-shadow: 0 0 0.8rem var(--accent-regular);
  }

  .project-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-block: 1.5rem 2.5rem;
  }

  .project-button {
    display: inline-flex;
    min-height: 2.9rem;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    padding: 0.7rem 1.1rem;
    border: 1px solid var(--gray-700);
    border-radius: 999rem;
    color: var(--gray-0);
    font: inherit;
    font-weight: 700;
    line-height: 1.3;
    text-align: center;
    text-decoration: none;
    transition: transform 180ms ease, border-color 180ms ease, background-color 180ms ease;
  }

  a.project-button:hover {
    transform: translateY(-2px);
    border-color: var(--accent-regular);
  }

  a.project-button:focus-visible {
    outline: 2px solid var(--accent-regular);
    outline-offset: 3px;
  }

  .project-button--primary {
    border-color: var(--accent-regular);
    background: var(--accent-subtle-overlay);
  }

  .project-button--disabled {
    color: var(--gray-300);
    cursor: not-allowed;
    opacity: 0.62;
  }

  .design-concept {
    max-width: 42rem;
    margin: 1.5rem auto 2rem;
    overflow: hidden;
    border: 1px solid var(--gray-800);
    border-radius: 1.5rem;
    background: var(--gray-999);
    box-shadow: var(--shadow-md);
  }

  .design-concept img,
  .screen-gallery img {
    display: block;
    width: 100%;
    height: auto;
  }

  .design-concept figcaption,
  .screen-gallery figcaption {
    padding: 0.8rem 1rem;
    color: var(--gray-300);
    font-size: var(--text-sm);
    line-height: 1.5;
  }

  .currency-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem 1rem;
    margin-block: 1.5rem;
    padding: 1rem 1.1rem;
    border: 1px solid var(--gray-800);
    border-radius: 1rem;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.015));
    color: var(--gray-100);
    font-variant-numeric: tabular-nums;
  }

  .currency-legend strong,
  .currency-legend small {
    flex: 1 0 100%;
  }

  .currency-legend span {
    color: var(--gray-300);
    font-size: var(--text-sm);
  }

  .currency-legend small {
    color: var(--gray-400);
    line-height: 1.6;
  }

  .currency-legend a {
    color: var(--accent-regular);
    text-underline-offset: 0.2em;
  }

  .screen-gallery,
  .feature-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0.85rem;
    margin-block: 1.25rem 2rem;
  }

  .screen-gallery figure,
  .feature-card {
    min-width: 0;
    overflow: hidden;
    margin: 0;
    padding: 1.1rem 1.2rem;
    border: 1px solid var(--gray-800);
    border-radius: 1rem;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.015));
    transition: transform 180ms ease, border-color 180ms ease;
  }

  .screen-gallery figure {
    padding: 0;
  }

  .feature-card h3 {
    margin: 0 0 0.5rem;
    color: var(--gray-0);
    font-size: var(--text-lg);
  }

  .feature-card p {
    margin: 0;
    color: var(--gray-300);
    line-height: 1.65;
  }

  @media (min-width: 40em) {
    .screen-gallery,
    .feature-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1rem;
    }

    .feature-card {
      padding: 1.35rem;
    }
  }

  @media (hover: hover) and (pointer: fine) {
    .feature-card:hover,
    .screen-gallery figure:hover {
      transform: translateY(-3px);
      border-color: var(--gray-700);
    }
  }

  @media (max-width: 30em) {
    .project-actions {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
    }

    .project-button {
      width: 100%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .project-button,
    .feature-card,
    .screen-gallery figure {
      transition: none;
    }
  }
</style>
