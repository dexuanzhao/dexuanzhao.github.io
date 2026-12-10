---
title: Curriculum Vitae
description: "Curriculum vitae of Dexuan Zhao (赵得轩), including education, publications, research projects, and honors."
permalink: /cv/
redirect_from:
  - /resume/
---

[Download CV (PDF)]({{ '/assets/documents/dexuan-zhao-cv.pdf' | relative_url }}){: .btn .btn--primary}

**Dexuan Zhao** · [{{ site.author.email }}](mailto:{{ site.author.email }}) · [ORCID]({{ site.author.orcid }}) · [GitHub](https://github.com/{{ site.author.github }})

## Education

{% capture education %}{% include education-content.md %}{% endcapture %}
{{ education | markdownify }}

## Research Interests

My research interests include multi-view learning, causal learning, and low-level vision. I am also exploring spatial intelligence and world models.

## Publications

{% include research-list.html kind="publication" compact=true %}

## Ongoing Research

{% include research-list.html kind="manuscript" %}

## Selected Honors & Awards

{% include honors-list.html %}
