export function parseAppRoute(hash = window.location.hash) {
  const normalized = hash.replace(/^#\/?/, '');
  if (!normalized) {
    return { page: 'online_delivery_order', returnView: 'list' };
  }

  const [pathPart, queryPart = ''] = normalized.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart);

  if (segments[0] === 'return_management') {
    if (segments[1] === 'create') {
      return {
        page: 'return_management',
        returnView: 'create',
        draftId: params.get('draft'),
      };
    }
    if (segments[1] === 'detail' && segments[2]) {
      return {
        page: 'return_management',
        returnView: 'detail',
        returnId: segments[2],
      };
    }
    return { page: 'return_management', returnView: 'list' };
  }

  return { page: segments[0] || 'online_delivery_order', returnView: 'list' };
}

export function buildAppHash({ page, returnView = 'list', draftId, returnId }) {
  if (page === 'return_management') {
    if (returnView === 'create' && draftId) {
      return `#/return_management/create?draft=${draftId}`;
    }
    if (returnView === 'detail' && returnId) {
      return `#/return_management/detail/${returnId}`;
    }
    return '#/return_management';
  }
  return `#/${page}`;
}

export function navigateApp({ page, returnView = 'list', draftId, returnId }) {
  window.location.hash = buildAppHash({ page, returnView, draftId, returnId });
}
