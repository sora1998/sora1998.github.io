---
layout: academic
title: "AI Research"
description: "Enze Ma is a Computer Science Ph.D. student at UIC studying AI agents, large language models, and multimodal learning to build more capable and adaptable AI systems."
permalink: /
---
<section class="hero" id="about" aria-labelledby="intro-title">
  <div class="hero-copy">
    <p class="eyebrow"><span class="status-dot" aria-hidden="true"></span> Ph.D. student · Computer&nbsp;Science</p>
    <h1 id="intro-title">Enze Ma</h1>
    <p class="hero-affiliation">University of Illinois Chicago</p>
    <div class="intro-text">
      <p>I'm a Ph.D. student at <a href="https://cs.uic.edu/">UIC</a>, advised by <a href="https://cs.uic.edu/profiles/philip-yu/">Prof. Philip S. Yu</a> in the <a href="https://bdsc-uic.github.io/people.html">Big Data and Social Computing Lab</a>. Previously, I earned my B.S. and M.S. in Computer Science at <strong>UC San Diego</strong>, where I worked with <a href="https://zhiting.ucsd.edu/">Prof. Zhiting Hu</a>. I also work closely with <a href="https://zhenwang9102.github.io/">Prof. Zhen Wang</a>.</p>
      <p class="personal-interests">Outside research, I have a wide range of interests, including video games, anime, and watching VTubers. I also enjoy watching sports, especially soccer, basketball, and Formula 1. When I have time, I like going to anime conventions and concerts.</p>
    </div>
    <p class="current-focus"><span aria-hidden="true">↳</span> Exploring how AI systems learn, reason, and interact with people and the world.</p>
    <div class="social-links" aria-label="Contact and academic profiles">
      <a class="button button-primary" href="mailto:{{ site.author.email }}">Say hello <span aria-hidden="true">↗</span></a>
      <a href="{{ site.author.googlescholar }}">Scholar <span aria-hidden="true">↗</span></a>
      <a href="https://github.com/{{ site.author.github }}">GitHub <span aria-hidden="true">↗</span></a>
      <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}/">LinkedIn <span aria-hidden="true">↗</span></a>
      <a href="{{ site.author.orcid }}">ORCID <span aria-hidden="true">↗</span></a>
    </div>
  </div>
  <figure class="portrait">
    <div class="portrait-frame"><a class="portrait-link" href="{{ '/my_pho_v2.jpg' | relative_url }}" aria-label="View full-size photo of Enze Ma"><img src="{{ '/my_pho_v2.jpg' | relative_url }}" alt="Enze Ma with a city skyline at sunset" width="864" height="1184" fetchpriority="high"></a></div>
    <figcaption><span class="portrait-caption-line" aria-hidden="true"></span> Based in Chicago, Illinois <span aria-hidden="true">↗</span></figcaption>
  </figure>
</section>

<section class="section news-section" id="news" aria-labelledby="news-title">
  <div class="section-topline"><div><p class="eyebrow">01 / Latest updates</p><h2 id="news-title">News</h2></div><a class="text-link" href="{{ '/news/' | relative_url }}">All updates <span aria-hidden="true">↗</span></a></div>
  <div class="news-scroll" role="region" aria-labelledby="news-title" tabindex="0">
    {% include news-list.html %}
  </div>
</section>

<section class="section research-section" id="research" aria-labelledby="research-title">
  <div class="section-heading"><p class="eyebrow">02 / Research</p><h2 id="research-title">Research Interests</h2></div>
  <div class="research-content">
    <p class="section-intro">My research spans AI agents, large language models, and multimodal learning, with the goal of building more capable and adaptable AI systems. I'm interested in how AI systems can better understand the world and apply what they learn to perform tasks more effectively.</p>
    <div class="research-grid">
      <div class="research-topic"><span class="topic-number">01</span><h3>AI Agents</h3><p>Memory, reusable skills, and learning from experience to help agents generalize across tasks and environments.</p></div>
      <div class="research-topic"><span class="topic-number">02</span><h3>Large Language Models</h3><p>Understanding and improving how language models reason, explore solutions, and respond to new evidence.</p></div>
      <div class="research-topic"><span class="topic-number">03</span><h3>Multimodal Learning</h3><p>Connecting language, vision, and other modalities for richer understanding of the world, with an interest in world models.</p></div>
    </div>
  </div>
</section>

<section class="section publications-section" id="publications" aria-labelledby="papers-title">
  <div class="section-topline"><div><p class="eyebrow">03 / Selected work</p><h2 id="papers-title">Recent publications</h2></div><a class="text-link" href="{{ '/publications/' | relative_url }}">All publications <span aria-hidden="true">↗</span></a></div>
  <div class="paper-list">
    {% include paper-list.html mode="home" %}
  </div>
</section>

<section class="section experience-section" id="experience" aria-labelledby="experience-title">
  <div class="section-heading"><p class="eyebrow">04 / The journey</p><h2 id="experience-title">Education <br>& experience</h2></div>
  <ol class="experience-list">
    <li><span class="experience-date">2025 — Present</span><div><h3>University of Illinois Chicago</h3><p>Ph.D. in Computer Science</p><span class="experience-note">Advisor: Prof. Philip S. Yu · BDSC Lab</span></div><span class="experience-tag">Research</span></li>
    <li><span class="experience-date">2024 — 2025</span><div><h3>University of California San Diego</h3><p>Research Intern</p><span class="experience-note">Advisor: Prof. Zhiting Hu</span></div></li>
    <li><span class="experience-date">2022 — 2024</span><div><h3>University of California San Diego</h3><p>M.S. in Computer Science</p></div></li>
    <li><span class="experience-date">2020 — 2022</span><div><h3>University of California San Diego</h3><p>B.S. in Computer Science</p></div></li>
  </ol>
</section>

<section class="contact-section" aria-labelledby="contact-title"><div><p class="eyebrow">Let's connect</p><h2 id="contact-title">Good research starts <br>with a conversation.</h2><p>Always happy to talk about research, collaborations, or an interesting idea.</p></div><a class="contact-link" href="mailto:{{ site.author.email }}">{{ site.author.email }} <span aria-hidden="true">↗</span></a></section>

<section id="visitors" aria-label="Visit map">
  <div id="visitor-slot" data-src="{{ '/assets/visitors.html' | relative_url }}?v={{ site.time | date: '%s' }}"></div>
  <div class="visitor-fallback">
    <img src="{{ '/assets/world.svg' | relative_url }}" alt="" width="720" height="320">
    <div>
      <h2>Visit map</h2>
      <p role="status">Enable JavaScript for live visitor statistics.</p>
      <button type="button" hidden>Retry</button>
    </div>
  </div>
</section>
<script src="{{ '/assets/js/visitors.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
