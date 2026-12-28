---
layout: page
title: "Apps & Games"
description: "Independent mobile games and Android applications published on Google Play by reforgeIT Miłosz Czajkowski (D-U-N-S: 674367423)."
permalink: /apps/
---

Alongside my primary work in DevOps and platform engineering, I build and publish independent mobile games and Android apps in my free time under **{{ site.company.legal_name }}**.

## Published Titles

{% if site.apps and site.apps.size > 0 %}
<div class="card-grid">
  {% for app in site.apps %}
    <a href="{{ app.url | relative_url }}" class="card card--accent card--interactive">
      <h3 class="card-title">{{ app.title }}</h3>
      <div class="card-content">
        <p>{{ app.tagline | default: app.excerpt | strip_html | truncate: 160 }}</p>
      </div>
      {% if app.platform or app.status %}
        <div class="card-meta">{{ app.platform | default: "Android · Google Play" }}{% if app.status %} &middot; {{ app.status }}{% endif %}</div>
      {% endif %}
      <span class="card-cta">View app details &rarr;</span>
    </a>
  {% endfor %}
</div>
{% else %}
<div class="callout callout--primary" markdown="1">
**First Android releases in development.** Independent mobile games published on Google Play by **{{ site.company.legal_name }}** will appear here with store links, patch notes, and dedicated support information.
</div>
{% endif %}

## Player Support

Need help with a bug, crash, purchase issue, or feedback for any mobile game or app published by **{{ site.company.legal_name }}**?

- **Support Email:** [{{ site.company.support_email }}](mailto:{{ site.company.support_email }})
- **Response Time:** Typically within 2–3 business days
- When reporting an issue, please include the **app name**, your **Android version / device model**, and a short description of what happened.

## Developer &amp; Policies

- **Publisher:** {{ site.company.legal_name }} &middot; D-U-N-S: `{{ site.company.duns }}`
- **Privacy Policy:** [https://reforgeit.dev/privacy/](/privacy/)
- **Account &amp; Data Deletion:** [https://reforgeit.dev/data-deletion/](/data-deletion/)
- **Terms of Service:** [https://reforgeit.dev/terms/](/terms/)
- **Company Information:** [https://reforgeit.dev/legal/](/legal/)
