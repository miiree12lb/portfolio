// Shared names for page transitions: a project's title on a card and on its case study page
// share a name, so the browser moves one into the other when the page changes.
export const titleTransition = (slug) => ({ viewTransitionName: `cs-title-${slug}` });
