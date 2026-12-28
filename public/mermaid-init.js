import mermaid from '/mermaid.esm.min.mjs';

const getThemeVariables = (mode) => {
  const isDark = mode === 'dark';
  return {
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    fontSize: '15px',
    background: isDark ? '#1d110c' : '#fffaf4',
    primaryColor: isDark ? '#352116' : '#f8e3cb',
    primaryTextColor: isDark ? '#ead9c8' : '#3d281d',
    primaryBorderColor: isDark ? '#a98169' : '#a65320',
    secondaryColor: isDark ? '#4a2a19' : '#fbf5ef',
    tertiaryColor: isDark ? '#2c1b13' : '#f7eee5',
    mainBkg: isDark ? '#352116' : '#f8e3cb',
    nodeBorder: isDark ? '#a98169' : '#a65320',
    lineColor: isDark ? '#c8ae98' : '#8c6b57',
    textColor: isDark ? '#ead9c8' : '#3d281d',
    titleColor: isDark ? '#f6d2ae' : '#5a3d2c',
    clusterBkg: isDark ? '#2c1b13' : '#f7eee5',
    clusterBorder: isDark ? '#8c6b57' : '#dfc5af',
    edgeLabelBackground: isDark ? '#2c1b13' : '#fffaf4',
    actorBkg: isDark ? '#352116' : '#f8e3cb',
    actorBorder: isDark ? '#a98169' : '#a65320',
    actorTextColor: isDark ? '#ead9c8' : '#3d281d',
    actorLineColor: isDark ? '#c8ae98' : '#8c6b57',
    signalColor: isDark ? '#ead9c8' : '#5a3d2c',
    signalTextColor: isDark ? '#ead9c8' : '#5a3d2c',
    labelBoxBkgColor: isDark ? '#352116' : '#f8e3cb',
    labelBoxBorderColor: isDark ? '#a98169' : '#a65320',
    labelTextColor: isDark ? '#ead9c8' : '#3d281d',
    noteBkgColor: isDark ? '#4a2a19' : '#f1e0d0',
    noteBorderColor: isDark ? '#a98169' : '#a65320',
    noteTextColor: isDark ? '#ead9c8' : '#3d281d',
    loopTextColor: isDark ? '#ead9c8' : '#3d281d',
    activationBkgColor: isDark ? '#4a2a19' : '#f1e0d0',
    activationBorderColor: isDark ? '#a98169' : '#a65320',
    sequenceNumberColor: isDark ? '#1d110c' : '#fffaf4',
  };
};

const configureMermaid = (mode) => {
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    themeVariables: getThemeVariables(mode),
    flowchart: {
      htmlLabels: true,
      curve: 'basis',
      nodeSpacing: 22,
      rankSpacing: 36,
      padding: 10,
      useMaxWidth: false,
    },
    sequence: {
      useMaxWidth: false,
      wrap: true,
      diagramMarginX: 4,
      diagramMarginY: 12,
      actorMargin: 14,
      boxMargin: 6,
      messageMargin: 16,
      actorFontSize: '13px',
      messageFontSize: '13px',
      mirrorActors: false,
    },
  });
};

let renderedMode = null;

const renderMermaid = async () => {
  const mode = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

  document.querySelectorAll('pre[data-language="mermaid"]').forEach((block) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'mermaid';
    wrapper.dataset.source = block.textContent ?? '';
    wrapper.textContent = wrapper.dataset.source;
    block.replaceWith(wrapper);
  });

  const pending = [...document.querySelectorAll('.mermaid')].filter(
    (diagram) => diagram.dataset.rendered !== mode,
  );
  if (!pending.length && renderedMode === mode) return;

  configureMermaid(mode);
  for (const diagram of pending) {
    diagram.textContent = diagram.dataset.source ?? '';
    delete diagram.dataset.processed;
  }
  await mermaid.run({ nodes: pending });
  pending.forEach((diagram) => {
    diagram.dataset.rendered = mode;
  });
  renderedMode = mode;
};

const enhanceCodeBlocks = () => {
  document.querySelectorAll('pre[data-language]:not([data-enhanced])').forEach((pre) => {
    if (pre.dataset.language === 'mermaid') return;
    pre.setAttribute('data-enhanced', 'true');
    const frame = document.createElement('div');
    frame.className = 'code-frame';
    const toolbar = document.createElement('div');
    toolbar.className = 'code-toolbar';
    toolbar.innerHTML = '<span class="code-dot"></span><span class="code-dot"></span><span class="code-dot"></span>';
    const copy = document.createElement('button');
    copy.className = 'code-copy';
    copy.type = 'button';
    copy.textContent = 'Salin';
    copy.addEventListener('click', async () => {
      await navigator.clipboard.writeText(pre.innerText);
      copy.textContent = 'Tersalin';
      setTimeout(() => { copy.textContent = 'Salin'; }, 1200);
    });
    toolbar.append(copy);
    pre.parentNode?.insertBefore(frame, pre);
    frame.append(toolbar, pre);
  });
};

const enhancePage = async () => {
  await renderMermaid();
  enhanceCodeBlocks();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', enhancePage, { once: true });
} else {
  enhancePage();
}

document.addEventListener('astro:page-load', enhancePage);

if (!window.__phybatikMermaidThemeObserver) {
  window.__phybatikMermaidThemeObserver = new MutationObserver(() => {
    void renderMermaid();
  });
  window.__phybatikMermaidThemeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
}
