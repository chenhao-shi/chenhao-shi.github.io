const preview = document.querySelector('.paper video');
if (preview && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      observer.disconnect();
      preview.play().catch(() => {}); // Native controls remain available.
    }
  }, { threshold: 0.3 });
  observer.observe(preview);
}
