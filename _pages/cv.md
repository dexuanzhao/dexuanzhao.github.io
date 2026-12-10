---
title: Curriculum Vitae
description: "Curriculum vitae of Dexuan Zhao (赵得轩), including education, publications, research projects, and honors."
permalink: /cv/
redirect_from:
  - /resume/
---

[Download CV (PDF)]({{ '/assets/documents/dexuan-zhao-cv.pdf' | relative_url }}){: .btn .btn--primary}

**Dexuan Zhao** · [xaviersivan@stu.zzu.edu.cn](mailto:xaviersivan@stu.zzu.edu.cn) · [GitHub](https://github.com/gojosatolu)

## Education

{% capture education %}{% include education-content.md %}{% endcapture %}
{{ education | markdownify }}

## Research Interests

Causal learning, spatial vision, model compression, and low-level vision.

## Publications

{% include research-list.html kind="publication" compact=true %}

## Ongoing Research

{% include research-list.html kind="manuscript" %}

## Selected Honors & Awards

{% include honors-list.html %}
