<script>
  import { base } from '$app/paths';
  import { locale } from '$lib/i18n';
  import { getQuestion, languageFor, ui } from '$lib/content/questions/catalog.js';
  $: copy = ui[languageFor($locale)];
  $: orientation = getQuestion('world-government', $locale);
</script>

<section class="invitation" lang={languageFor($locale)}>
  <div class="inner">
    <div>
      <p class="eyebrow">{copy.homeLabel}</p>
      <h2>{copy.homeTitle}</h2>
      <p class="lead">{copy.homeText}</p>
      <a class="orientation-link" href={base + '/questions/world-government?lang=' + ($locale || 'en')}>{orientation.title} <span aria-hidden="true">→</span></a>
    </div>
    <a href={base + '/questions?lang=' + ($locale || 'en')}>{copy.homeLink} <span aria-hidden="true">→</span></a>
  </div>
</section>

<style>
  .invitation { background: #edf4ef; border-bottom: 1px solid #d7e5dc; padding: 2.5rem 1.2rem; }
  .inner { max-width: 1060px; margin: auto; display: flex; align-items: center; justify-content: space-between; gap: 1.5rem 2rem; flex-wrap: wrap; }
  .inner > div { max-width: 730px; }
  .eyebrow { color: #2d5f48; font-size: .9rem; font-weight: 650; margin: 0 0 .5rem; }
  h2 { color: #223b59; font-size: clamp(1.5rem, 3vw, 2rem); line-height: 1.25; margin: 0 0 .6rem; }
  .lead { font-size: 1.05rem; color: #405753; line-height: 1.6; margin: 0; }
  a { display: inline-block; background: #2d5f48; color: #fff; border-radius: .4rem; padding: .8rem 1.2rem; font-weight: 650; text-decoration: none; }
  a:hover { background: #214b36; }
  .orientation-link { display: inline-block; background: transparent; padding: 0; margin-top: .65rem; color: #295781; text-decoration: underline; text-underline-offset: .2em; }
  .orientation-link:hover { background: transparent; color: #223b59; }
  a:focus-visible { outline: 3px solid #bc821d; outline-offset: 4px; }
</style>
