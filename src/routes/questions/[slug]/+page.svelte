<script>
  import { base } from '$app/paths';
  import { locale } from '$lib/i18n';
  import { getQuestion, getQuestions, getSource, frameworks, externalSources, languageFor, revisionDate, ui } from '$lib/content/questions/catalog.js';
  import '../questions.css';

  export let data;

  $: lang = languageFor($locale);
  $: copy = ui[lang];
  $: question = getQuestion(data.slug, lang);
  $: others = getQuestions(lang).filter(q => q.id !== data.slug);
  $: linkLang = $locale || lang;
  $: feedbackUrl = base + '/contact?lang=' + linkLang + '&subject=' + encodeURIComponent(copy.feedbackSubject + ': ' + question.title);
  $: sections = [
    { heading: copy.problem, text: question.problem },
    { heading: copy.difference, paragraphs: question.difference },
    { heading: copy.resistance, text: question.resistance },
    { heading: copy.failure, text: question.failure },
    { heading: copy.today, text: question.today },
    { heading: copy.test, text: question.test }
  ];
</script>

<svelte:head>
  <title>{question.title} — Global Governance Frameworks</title>
  <meta name="description" content={question.summary} />
</svelte:head>

<div class="questions-page" lang={lang}>
  <header class="questions-hero q-article-hero">
    <div class="q-container q-hero-inner">
      <a class="q-back" href={base + '/questions?lang=' + linkLang}>← {copy.back}</a>
      <p class="q-category">{question.category}</p>
      <h1>{question.title}</h1>
      <p class="q-pilot">{question.summary}</p>
    </div>
  </header>

  <div class="q-container q-detail">
    {#if $locale === 'ja'}
      <p class="q-language" lang="en">{copy.jaFallback}</p>
    {/if}
    <div class="q-detail-grid">
      <article class="q-article-body">
        <section class="q-response" class:q-response-open={question.status === 'open'}>
          <span class="q-status" class:q-status-open={question.status === 'open'}>{copy[question.status]}</span>
          <h2>{question.status === 'open' ? copy.openResponse : copy.response}</h2>
          <p>{question.response}</p>
        </section>

        <section class="q-vision">
          <h2>{question.status === 'open' ? copy.openVision : copy.vision}</h2>
          <p>{question.vision}</p>
          <p class="q-muted">{copy.visionNote}</p>
        </section>

        <section class="q-evidence">
          <h2>{copy.evidence}</h2>
          <p class="q-muted">{copy.evidenceNote}</p>
          <ul class="q-evidence-list">
            {#each question.evidence as item}
              <li>
                <span class={'q-evidence-label q-evidence-' + item.kind}>{copy[item.kind]}</span>
                <p>{item.claim}</p>
                <a class="q-source" href={getSource(item.source, lang).url}>{getSource(item.source, lang).title}</a>
              </li>
            {/each}
          </ul>
        </section>

        {#each sections.slice(0, 4) as section}
          <section class="q-section">
            <h2>{section.heading}</h2>
            {#if section.paragraphs}
              {#each section.paragraphs as paragraph}
                <p>{paragraph}</p>
              {/each}
            {:else}
              <p>{section.text}</p>
            {/if}
          </section>
        {/each}

        <section class="q-section">
          <h2>{copy.existing}</h2>
          <p>{question.existing}</p>
          <ul class="q-links">
            {#each question.external as id}
              <li><a href={externalSources[id].url}>{externalSources[id].title}</a></li>
            {/each}
          </ul>
        </section>

        {#each sections.slice(4) as section}
          <section class="q-section" class:q-test={section.heading === copy.test}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        {/each}

        <section class="q-feedback q-question-feedback">
          <div>
            <h2>{copy.feedback}</h2>
            <p class="q-prompt">{question.prompt}</p>
            <p>{copy.feedbackText}</p>
          </div>
          <a class="q-button" href={feedbackUrl}>{copy.feedbackLink} <span aria-hidden="true">→</span></a>
        </section>
      </article>

      <aside class="q-aside">
        <section class="q-related">
          <h2>{copy.related}</h2>
          <ul class="q-frameworks">
            {#each question.frameworks as id}
              <li>
                <a href={base + '/frameworks/' + frameworks[id].slug + '?lang=' + linkLang}>{lang === 'sv' ? frameworks[id].titleSv : frameworks[id].title} <span aria-hidden="true">→</span></a>
                <a class="q-edition" href={frameworks[id].url}>{copy.source}: v{frameworks[id].version}</a>
              </li>
            {/each}
          </ul>
          <p class="q-muted">{copy.editionNote}</p>
          <p class="q-date">{copy.date}: <time datetime={revisionDate}>{revisionDate}</time></p>
        </section>
        <nav class="q-related" aria-label={copy.other}>
          <h2>{copy.other}</h2>
          <ul class="q-frameworks">
            {#each others as other}
              <li><a href={base + '/questions/' + other.id + '?lang=' + linkLang}>{other.title}</a></li>
            {/each}
          </ul>
        </nav>
      </aside>
    </div>
  </div>
</div>
