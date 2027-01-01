<script>
  import { base } from '$app/paths';
  import { locale } from '$lib/i18n';
  import { getQuestions, languageFor, ui } from '$lib/content/questions/catalog.js';
  import './questions.css';

  $: lang = languageFor($locale);
  $: copy = ui[lang];
  $: questions = getQuestions(lang);
  $: feedbackUrl = base + '/contact?lang=' + ($locale || lang) + '&subject=' + encodeURIComponent(copy.feedbackSubject);

  const questionURL = (id, selected) => base + '/questions/' + id + '?lang=' + selected;
</script>

<svelte:head>
  <title>{copy.title} — Global Governance Frameworks</title>
  <meta name="description" content={copy.lead} />
</svelte:head>

<div class="questions-page" lang={lang}>
  <header class="questions-hero">
    <div class="q-container q-hero-inner">
      <div class="q-hero-text">
        <h1>{copy.title}</h1>
        <p>{copy.lead}</p>
        <p class="q-pilot">{copy.pilot}</p>
      </div>
    </div>
  </header>

  <div class="q-container q-index">
    {#if $locale === 'ja'}
      <p class="q-language" lang="en">{copy.jaFallback}</p>
    {/if}
    <h2>{copy.questionList}</h2>
    <div class="q-grid">
      {#each questions as question (question.id)}
        <article class="q-card" class:q-open={question.status === 'open'} class:q-orientation={question.id === 'world-government'}>
          <a class="q-card-link" href={questionURL(question.id, $locale || lang)}>
            <p class="q-category">{question.category}</p>
            <h3>{question.title}</h3>
            <p class="q-card-summary">{question.summary}</p>
            <div class="q-card-bottom">
              <span class="q-status" class:q-status-open={question.status === 'open'}>{copy[question.status]}</span>
              <span class="q-read">{copy.read} <span aria-hidden="true">→</span></span>
            </div>
          </a>
        </article>
      {/each}
    </div>
    <section class="q-feedback">
      <div>
        <h2>{copy.feedback}</h2>
        <p>{copy.feedbackText}</p>
      </div>
      <a class="q-button" href={feedbackUrl}>{copy.feedbackLink} <span aria-hidden="true">→</span></a>
    </section>
  </div>
</div>
