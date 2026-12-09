/* Public website content overrides.
   Admin edits are stored in Supabase and loaded by every visitor's browser. */
(async function loadPublishedSiteContent(){
  const config = window.HE_SHE_SUPABASE_URL && window.HE_SHE_SUPABASE_PUBLISHABLE_KEY;
  if (!window.supabase || !config) {
    console.warn('Published website edits unavailable: Supabase client/config not loaded.');
    return;
  }

  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  try {
    const client = window.supabase.createClient(
      window.HE_SHE_SUPABASE_URL,
      window.HE_SHE_SUPABASE_PUBLISHABLE_KEY,
      { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }
    );
    const { data, error } = await client
      .from('site_content')
      .select('selector,value')
      .eq('page', page);

    if (error) {
      console.error('Could not load published website edits:', error.message);
      return;
    }

    for (const row of (data || [])) {
      if (!row || typeof row.selector !== 'string' || !row.value) continue;
      let element;
      try { element = document.querySelector(row.selector); } catch (_) { continue; }
      if (!element) continue;
      const value = row.value;

      if (typeof value.text === 'string') element.textContent = value.text;
      if (typeof value.src === 'string' && 'src' in element) element.src = value.src;
      if (typeof value.href === 'string' && 'href' in element) element.href = value.href;
      if (typeof value.alt === 'string' && 'alt' in element) element.alt = value.alt;
      if (typeof value.title === 'string') document.title = value.title;
      if (typeof value.description === 'string') {
        let meta = document.querySelector('meta[name="description"]');
        if (!meta) {
          meta = document.createElement('meta');
          meta.name = 'description';
          document.head.appendChild(meta);
        }
        meta.content = value.description;
      }
      if (typeof value.background === 'string') {
        const safeUrl = value.background.replace(/["\\]/g, '');
        element.style.backgroundImage = safeUrl ? `url("${safeUrl}")` : 'none';
      }
    }
  } catch (error) {
    console.error('Published website content loader failed:', error);
  }
})();
