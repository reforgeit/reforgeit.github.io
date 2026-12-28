---
layout: page
title: "Blog"
description: "Technical notes on DevOps, AWS, Kubernetes, and platform engineering by Milosz Czajkowski."
permalink: /blog/
---

Notes on DevOps, cloud infrastructure, and platform engineering.

{% if site.posts.size > 0 %}
<ul class="post-list">
  {% for post in site.posts %}
    <li>
      <span class="post-date">{{ post.date | date: "%b %-d, %Y" }}</span>
      <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
      {% if post.excerpt %}
        <p>{{ post.excerpt | strip_html | truncate: 150 }}</p>
      {% endif %}
    </li>
  {% endfor %}
</ul>
{% else %}
<div class="callout" markdown="1">
**Posts are in the works.** In the meantime, check out detailed write-ups of past engineering work in [Selected Work](/work/).
</div>
{% endif %}
