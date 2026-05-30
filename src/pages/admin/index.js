import { useState, useEffect } from 'react';
import Head from 'next/head';
import { signOut } from 'next-auth/react';
import styles from './admin.module.css';

const statusColor = { new: '#5B2EFF', 'call-pending': '#F59E0B', contacted: '#00E5CC', closed: '#888', finished: '#22c55e' };
const statusLabel = { new: 'New', 'call-pending': 'Call Pending', contacted: 'Contacted', closed: 'Closed', finished: 'Finished' };

export default function AdminPage() {
  const [authed, setAuthed]       = useState(false);
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab, setTab]             = useState('enquiries'); // enquiries | archive | clients
  const [contacts, setContacts]   = useState([]);
  const [archive, setArchive]     = useState([]);
  const [clients, setClients]     = useState([]);
  const [loading, setLoading]     = useState(false);
  const [filter, setFilter]       = useState('all');
  const [selected, setSelected]   = useState(null);
  const [onlineCount, setOnlineCount] = useState(0);

  const login = async e => {
    e.preventDefault();
    const res = await fetch('/api/admin-login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    if (res.ok) { setAuthed(true); sessionStorage.setItem('qx_admin', password); loadAll(password); }
    else setLoginError('Incorrect email or password. Try again.');
  };

  const getPass = () => sessionStorage.getItem('qx_admin');

  const loadAll = async pass => {
    setLoading(true);
    const p = pass || getPass();
    const headers = { Authorization: `Bearer ${p}` };
    const [c, a, cl] = await Promise.all([
      fetch('/api/contacts', { headers }).then(r => r.json()),
      fetch('/api/contacts?archive=true', { headers }).then(r => r.json()),
      fetch('/api/clients', { headers }).then(r => r.json()),
    ]);
    setContacts(Array.isArray(c) ? c : []);
    setArchive(Array.isArray(a) ? a : []);
    setClients(Array.isArray(cl) ? cl : []);
    // simulate online count (in production use a real presence system)
    setOnlineCount(Math.floor(Math.random() * 3));
    setLoading(false);
  };

  const updateStatus = async (id, status) => {
    await fetch('/api/contacts', { method: 'PATCH', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getPass()}` }, body: JSON.stringify({ id, status }) });
    if (status === 'finished') {
      const moved = contacts.find(c => c.id === id);
      setContacts(prev => prev.filter(c => c.id !== id));
      if (moved) setArchive(prev => [{ ...moved, status: 'finished' }, ...prev]);
      if (selected?.id === id) setSelected(null);
    } else {
      setContacts(prev => prev.map(c => c.id === id ? { ...c, status } : c));
      if (selected?.id === id) setSelected(s => ({ ...s, status }));
    }
  };

  const deleteContact = async id => {
    if (!confirm('Permanently delete this record?')) return;
    await fetch('/api/contacts', { method: 'DELETE', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getPass()}` }, body: JSON.stringify({ id }) });
    setArchive(prev => prev.filter(c => c.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const handleLogout = async () => {
    sessionStorage.removeItem('qx_admin');
    setAuthed(false);
    try {
      signOut({ redirect: false });
    } catch (e) {
      console.error('Sign out error:', e);
    }
    window.location.href = '/';
  };

  useEffect(() => {
    const saved = sessionStorage.getItem('qx_admin');
    if (saved) { setAuthed(true); loadAll(saved); }
  }, []);

  const filtered = filter === 'all' ? contacts : contacts.filter(c => c.status === filter);
  const counts = {
    all: contacts.length,
    new: contacts.filter(c => c.status === 'new').length,
    'call-pending': contacts.filter(c => c.status === 'call-pending').length,
    contacted: contacts.filter(c => c.status === 'contacted').length,
    closed: contacts.filter(c => c.status === 'closed').length,
  };

  /* ── LOGIN SCREEN ── */
  if (!authed) return (
    <div className={styles.loginPage}>
      <Head><title>Admin — Quintexx</title></Head>
      <div className={styles.loginBox}>
        <div className={styles.loginLogo}>
          <div className={styles.loginLogoIconContainer}>
            <img src="/logo.png" alt="Quintexx Solutions" className={styles.loginLogoIcon} />
          </div>
          <span>Quintexx Solutions Admin</span>
        </div>
        <h2 className={styles.loginTitle}>Admin sign in</h2>
        <p className={styles.loginSub}>Enter your admin password to continue</p>
        <form onSubmit={login} className={styles.loginForm}>
          <input type="email" placeholder="Admin email" value={email} onChange={e => setEmail(e.target.value)} className={styles.loginInput} style={{ marginBottom: '1rem' }} required />
          <input type="password" placeholder="Admin password" value={password} onChange={e => setPassword(e.target.value)} className={styles.loginInput} required />
          {loginError && <p className={styles.loginError}>{loginError}</p>}
          <button type="submit" className={styles.loginBtn}>Sign in →</button>
        </form>
      </div>
    </div>
  );

  /* ── DASHBOARD ── */
  return (
    <div className={styles.dashboard}>
      <Head><title>Admin Dashboard — Quintexx</title></Head>

      {/* SIDEBAR */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <div className={styles.adminLogoIconContainer}>
            <img src="/logo.png" alt="Quintexx Solutions" className={styles.adminLogoIcon} />
          </div>
          <span>Quintexx Solutions</span>
        </div>

        {/* ONLINE INDICATOR */}
        <div className={styles.onlineBox}>
          <div className={styles.onlineDot}/>
          <span>{onlineCount} user{onlineCount !== 1 ? 's' : ''} online now</span>
        </div>

        <nav className={styles.sidebarNav}>
          <p className={styles.navLabel}>Navigation</p>
          <button onClick={() => { setTab('enquiries'); setFilter('all'); }} className={`${styles.navItem} ${tab === 'enquiries' ? styles.navActive : ''}`}>
            <span>📋 Enquiries</span><span className={styles.navCount}>{counts.all}</span>
          </button>
          <button onClick={() => setTab('archive')} className={`${styles.navItem} ${tab === 'archive' ? styles.navActive : ''}`}>
            <span>✅ Completed</span><span className={styles.navCount}>{archive.length}</span>
          </button>
          <button onClick={() => setTab('clients')} className={`${styles.navItem} ${tab === 'clients' ? styles.navActive : ''}`}>
            <span>👥 Clients</span><span className={styles.navCount}>{clients.length}</span>
          </button>
        </nav>

        {tab === 'enquiries' && (
          <nav className={styles.sidebarNav}>
            <p className={styles.navLabel}>Filter by status</p>
            {['all', 'new', 'call-pending', 'contacted', 'closed'].map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`${styles.navItem} ${filter === f ? styles.navActive : ''}`}>
                <span>{f === 'all' ? '📋 All' : f === 'new' ? '🔵 New' : f === 'call-pending' ? '🟡 Call Pending' : f === 'contacted' ? '🟢 Contacted' : '⚫ Closed'}</span>
                <span className={styles.navCount}>{counts[f]}</span>
              </button>
            ))}
          </nav>
        )}

        <div className={styles.sidebarStats}>
          <p className={styles.navLabel}>Quick stats</p>
          <div className={styles.statRow}><span>Total registrations</span><strong>{counts.all + archive.length}</strong></div>
          <div className={styles.statRow}><span>Calls to make</span><strong style={{ color: '#F59E0B' }}>{counts['call-pending']}</strong></div>
          <div className={styles.statRow}><span>Total clients</span><strong style={{ color: '#00E5CC' }}>{clients.length}</strong></div>
          <div className={styles.statRow}><span>Completed</span><strong style={{ color: '#22c55e' }}>{archive.length}</strong></div>
        </div>

        <button className={styles.logoutBtn} onClick={handleLogout}>Sign out</button>
      </aside>

      {/* MAIN */}
      <main className={styles.main}>

        {/* ── ENQUIRIES TAB ── */}
        {tab === 'enquiries' && (
          <>
            <div className={styles.topBar}>
              <div>
                <h1 className={styles.pageTitle}>{filter === 'all' ? 'All Enquiries' : statusLabel[filter]}</h1>
                <p className={styles.pageSub}>{filtered.length} record{filtered.length !== 1 ? 's' : ''}</p>
              </div>
              <button onClick={() => loadAll()} className={styles.refreshBtn}>↻ Refresh</button>
            </div>
            {loading ? <div className={styles.loading}>Loading...</div> : filtered.length === 0 ? (
              <div className={styles.empty}><p style={{ fontSize: '2rem' }}>📭</p><p>No enquiries found</p></div>
            ) : (
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Service</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {filtered.map(c => (
                      <tr key={c.id} className={styles.row} onClick={() => setSelected(c)}>
                        <td><strong>{c.name}</strong>{c.business && <span className={styles.biz}>{c.business}</span>}</td>
                        <td><a href={`mailto:${c.email}`} onClick={e => e.stopPropagation()}>{c.email}</a></td>
                        <td>{c.phone ? <a href={`tel:${c.phone}`} onClick={e => e.stopPropagation()}>{c.phone}</a> : '—'}</td>
                        <td>{c.service || '—'}</td>
                        <td>{new Date(c.created_at).toLocaleDateString('en-IN')}</td>
                        <td><span className={styles.badge} style={{ background: statusColor[c.status] + '20', color: statusColor[c.status] }}>{statusLabel[c.status]}</span></td>
                        <td onClick={e => e.stopPropagation()}>
                          <select value={c.status} onChange={e => updateStatus(c.id, e.target.value)} className={styles.statusSelect}>
                            <option value="new">New</option>
                            <option value="call-pending">Call Pending</option>
                            <option value="contacted">Contacted</option>
                            <option value="closed">Closed</option>
                            <option value="finished">✅ Finished</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ── ARCHIVE TAB ── */}
        {tab === 'archive' && (
          <>
            <div className={styles.topBar}>
              <div>
                <h1 className={styles.pageTitle}>Completed Projects</h1>
                <p className={styles.pageSub}>{archive.length} completed record{archive.length !== 1 ? 's' : ''}</p>
              </div>
              <button onClick={() => loadAll()} className={styles.refreshBtn}>↻ Refresh</button>
            </div>
            {archive.length === 0 ? (
              <div className={styles.empty}><p style={{ fontSize: '2rem' }}>🎉</p><p>No completed projects yet</p></div>
            ) : (
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead><tr><th>Name</th><th>Email</th><th>Service</th><th>Completed</th><th>Action</th></tr></thead>
                  <tbody>
                    {archive.map(c => (
                      <tr key={c.id} className={styles.row} onClick={() => setSelected(c)}>
                        <td><strong>{c.name}</strong>{c.business && <span className={styles.biz}>{c.business}</span>}</td>
                        <td><a href={`mailto:${c.email}`} onClick={e => e.stopPropagation()}>{c.email}</a></td>
                        <td>{c.service || '—'}</td>
                        <td>{new Date(c.created_at).toLocaleDateString('en-IN')}</td>
                        <td onClick={e => e.stopPropagation()}>
                          <button onClick={() => deleteContact(c.id)} className={styles.deleteBtn}>🗑 Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ── CLIENTS TAB ── */}
        {tab === 'clients' && (
          <>
            <div className={styles.topBar}>
              <div>
                <h1 className={styles.pageTitle}>Registered Clients</h1>
                <p className={styles.pageSub}>{clients.length} registered user{clients.length !== 1 ? 's' : ''}</p>
              </div>
              <div className={styles.onlinePill}>
                <div className={styles.onlineDot}/>
                {onlineCount} online now
              </div>
            </div>
            {clients.length === 0 ? (
              <div className={styles.empty}><p style={{ fontSize: '2rem' }}>👥</p><p>No registered clients yet</p></div>
            ) : (
              <div className={styles.clientGrid}>
                {clients.map((cl, i) => (
                  <div key={cl.id} className={styles.clientCard} style={{ animationDelay: `${i * 0.05}s` }}>
                    <div className={styles.clientAvatar}>
                      {(cl.name || cl.email).slice(0, 2).toUpperCase()}
                    </div>
                    <div className={styles.clientInfo}>
                      <p className={styles.clientName}>{cl.name || '—'}</p>
                      <p className={styles.clientEmail}>{cl.email}</p>
                      <p className={styles.clientDate}>Joined {new Date(cl.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <a href={`mailto:${cl.email}`} className={styles.clientMailBtn}>📧</a>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* DETAIL PANEL */}
      {selected && (
        <div className={styles.detailOverlay} onClick={() => setSelected(null)}>
          <div className={styles.detailPanel} onClick={e => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setSelected(null)}>✕</button>
            <h2 className={styles.detailName}>{selected.name}</h2>
            {selected.business && <p className={styles.detailBiz}>{selected.business}</p>}
            <span className={styles.badge} style={{ background: statusColor[selected.status] + '20', color: statusColor[selected.status] }}>{statusLabel[selected.status]}</span>

            <div className={styles.detailGrid}>
              <div className={styles.detailItem}><span>Email</span><a href={`mailto:${selected.email}`}>{selected.email}</a></div>
              <div className={styles.detailItem}><span>Phone</span><p>{selected.phone || '—'}</p></div>
              <div className={styles.detailItem}><span>Service</span><p>{selected.service || '—'}</p></div>
              <div className={styles.detailItem}><span>Date</span><p>{new Date(selected.created_at).toLocaleString('en-IN')}</p></div>
            </div>

            <div className={styles.detailMsg}><span>Message</span><p>{selected.message}</p></div>

            {selected.status !== 'finished' && (
              <div className={styles.detailActions}>
                <p style={{ fontSize: '13px', color: '#888', marginBottom: '8px' }}>Update status</p>
                <div className={styles.actionBtns}>
                  {['new', 'call-pending', 'contacted', 'closed'].map(s => (
                    <button key={s} onClick={() => updateStatus(selected.id, s)}
                      className={`${styles.actionBtn} ${selected.status === s ? styles.actionBtnActive : ''}`}
                      style={selected.status === s ? { background: statusColor[s], color: 'white' } : {}}>
                      {statusLabel[s]}
                    </button>
                  ))}
                  <button onClick={() => updateStatus(selected.id, 'finished')} className={styles.finishedBtn}>
                    ✅ Mark as Finished
                  </button>
                </div>
              </div>
            )}

            <div className={styles.quickActions}>
              <a href={`mailto:${selected.email}`} className="btn-primary" style={{ fontSize: '14px' }}>📧 Send email</a>
              {selected.phone && <a href={`tel:${selected.phone}`} className="btn-outline" style={{ fontSize: '14px' }}>📞 Call now</a>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
