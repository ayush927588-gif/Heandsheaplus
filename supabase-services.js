/* He & She A+ Salon — shared service catalogue.
   Requires supabase-integration.js and the page's global `services` array. */
(async function () {
  const db = window.HE_SHE_DB;
  if (!db || typeof services === 'undefined') return;

  const toast = msg => {
    const node = document.getElementById('toast');
    if (node) { node.textContent = msg; node.classList.add('show'); setTimeout(() => node.classList.remove('show'), 3500); }
    else alert(msg);
  };
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fromRow = r => ({ id:r.id, name:r.name, category:r.category, price:Number(r.price || 0), desc:r.description || '', img:r.image_url || '', is_active:r.is_active !== false, sort_order:Number(r.sort_order || 0) });
  const toRow = s => ({
    name:String(s.name || '').trim(), category:String(s.category || 'Women'),
    price:Number(s.price || 0), description:String(s.desc || ''),
    image_url:String(s.img || '').trim() || null,
    is_active:s.is_active !== false, sort_order:Number(s.sort_order || 0)
  });

  async function isAdmin() {
    const { data:{session}, error:sessionError } = await db.auth.getSession();
    if (sessionError || !session) return false;
    const { data, error } = await db.rpc('is_salon_admin');
    return !error && data === true;
  }

  function renderCurrent() {
    if (typeof renderServices === 'function' && document.getElementById('serviceGrid')) renderServices();
    if (typeof renderAdminServices === 'function' && document.getElementById('adminServices')) renderAdminServices();
  }

  async function refreshPublic() {
    const { data, error } = await db.from('services').select('*').eq('is_active', true).order('sort_order').order('name');
    if (error) { console.warn('Could not load shared services:', error.message); return false; }
    // An empty online catalogue is meaningful: do not silently show stale local data.
    services.splice(0, services.length, ...(data || []).map(fromRow));
    renderCurrent();
    return true;
  }

  async function seedIfEmpty() {
    if (!(await isAdmin())) return;
    const { count, error } = await db.from('services').select('id', { count:'exact', head:true });
    if (error || Number(count || 0) > 0) return;
    const rows = services.map((s,i) => ({ ...toRow(s), sort_order:i }));
    if (!rows.length) return;
    const { error:insertError } = await db.from('services').insert(rows);
    if (insertError) { console.error(insertError); toast('Could not initialise services. Check that the Phase 2 SQL migration ran successfully.'); return; }
    await refreshPublic();
  }

  async function saveOne(s) {
    if (!(await isAdmin())) throw new Error('Please sign in as the salon administrator again.');
    const payload = toRow(s);
    if (!payload.name) throw new Error('Enter a service name.');
    if (!['Women','Men','Kids','Bridal'].includes(payload.category)) throw new Error('Choose a valid service category.');
    if (!Number.isFinite(payload.price) || payload.price < 0) throw new Error('Enter a valid non-negative price.');
    const result = s.id
      ? await db.from('services').update(payload).eq('id', s.id).select().single()
      : await db.from('services').insert(payload).select().single();
    if (result.error) throw result.error;
    return fromRow(result.data);
  }

  window.editService = async (i,k,v) => {
    const s = services[i]; if (!s) return;
    const previous = { ...s };
    s[k] = k === 'price' ? Number(v) : v;
    try {
      Object.assign(s, await saveOne(s));
      await refreshPublic();
      toast('Service updated and saved online.');
    } catch(e) {
      Object.assign(s, previous); renderCurrent(); console.error(e);
      toast(e.message || 'Could not save service.');
    }
  };

  window.deleteService = async i => {
    const s = services[i]; if (!s || !confirm('Delete this service from the online catalogue?')) return;
    try {
      if (!(await isAdmin())) throw new Error('Please sign in as the salon administrator again.');
      if (s.id) {
        const { error } = await db.from('services').delete().eq('id', s.id);
        if (error) throw error;
      }
      services.splice(i,1); renderCurrent(); toast('Service deleted online.');
    } catch(e) { console.error(e); toast(e.message || 'Could not delete service.'); }
  };

  const addButton = document.getElementById('addService');
  if (addButton) addButton.onclick = async () => {
    const name = document.getElementById('newName')?.value.trim() || '';
    const priceText = document.getElementById('newPrice')?.value;
    const price = Number(priceText);
    if (!name || priceText === '' || !Number.isFinite(price) || price < 0) { toast('Enter a service name and valid price.'); return; }
    const item = {
      name, category:document.getElementById('newCategory')?.value || 'Women', price,
      desc:document.getElementById('newDesc')?.value.trim() || 'Professional salon service.',
      img:document.getElementById('newImg')?.value.trim() || '', is_active:true,
      sort_order:services.length
    };
    addButton.disabled = true;
    try {
      const saved = await saveOne(item);
      services.push(saved); renderCurrent();
      ['newName','newPrice','newDesc','newImg'].forEach(id => { const n=document.getElementById(id); if(n)n.value=''; });
      toast('New service saved online and published.');
    } catch(e) { console.error(e); toast(e.message || 'Could not add service.'); }
    finally { addButton.disabled = false; }
  };

  await refreshPublic();
  await seedIfEmpty();
  db.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN' && session) setTimeout(async () => {
      await seedIfEmpty(); await refreshPublic();
    }, 300);
  });
})();
