{
  const map = document.querySelector('#odc-map');
  const points = [...map.querySelectorAll('button')];
  const mobile = matchMedia('(max-width:800px)');
  function show(selected) {
    for (const point of points) {
      const active = point === selected;
      point.setAttribute('aria-expanded', String(active));
      document.getElementById(point.getAttribute('aria-controls')).hidden = !active;
    }
  }
  for (const point of points) {
    point.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') show(point);
    });
    point.addEventListener('focus', () => show(point));
    point.addEventListener('click', () => show(point));
  }
  map.addEventListener('pointerleave', event => {
    if (!mobile.matches && event.pointerType === 'mouse') show(null);
  });
  document.addEventListener('pointerdown', event => {
    if (!mobile.matches && !event.target.closest('#odc-map button,.odc-tip')) show(null);
  });
  map.addEventListener('focusout', () => { if (!mobile.matches) show(null); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') show(null);
  });
  if (mobile.matches) show(points[0]);
}
