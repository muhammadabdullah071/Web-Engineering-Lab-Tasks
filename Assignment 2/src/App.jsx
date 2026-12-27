import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addUser,
  fetchUsers,
  selectAllUsers,
} from './features/users/userSlice.js';

const initialsFor = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const avatarColors = ['lavender', 'mint', 'peach', 'blue', 'rose', 'yellow'];
const navigationItems = [
  { id: 'overview', label: 'Overview', icon: '▦' },
  { id: 'users', label: 'Users', icon: '♙' },
  { id: 'teams', label: 'Teams', icon: '♧' },
  { id: 'reports', label: 'Reports', icon: '▤' },
  { id: 'settings', label: 'Settings', icon: '⚙' },
];

function WorkspacePage({
  view,
  users,
  teams,
  workspaceName,
  settings,
  onSettingsChange,
  onSaveSettings,
  onOpenUsers,
  onExport,
  saved,
}) {
  if (view === 'overview') {
    return (
      <section className="secondary-page">
        <div className="page-heading">
          <div>
            <div className="eyebrow">WORKSPACE</div>
            <h1>Welcome to {workspaceName}.</h1>
            <p className="page-subtitle">A quick look at your people directory.</p>
          </div>
          <button className="button button-primary" type="button" onClick={onOpenUsers}>View users</button>
        </div>
        <div className="secondary-stats">
          <article className="secondary-card"><span>Total users</span><strong>{users.length}</strong><small>People in your directory</small></article>
          <article className="secondary-card"><span>Teams</span><strong>{teams.length}</strong><small>Companies represented</small></article>
          <article className="secondary-card"><span>Directory status</span><strong className="secondary-status">Up to date</strong><small>Manage your contacts any time</small></article>
        </div>
        <article className="secondary-card overview-callout">
          <div><h2>Keep your team connected</h2><p>Find a teammate, add a new contact, or export your directory from Users.</p></div>
          <button className="button button-secondary" type="button" onClick={onOpenUsers}>Open directory <span aria-hidden="true">→</span></button>
        </article>
      </section>
    );
  }

  if (view === 'teams') {
    return (
      <section className="secondary-page">
        <div className="page-heading">
          <div>
            <div className="eyebrow">WORKSPACE <span>·</span> ORGANIZATION</div>
            <h1>Your teams.</h1>
            <p className="page-subtitle">Companies represented in your user directory.</p>
          </div>
          <span className="result-count">{teams.length} teams</span>
        </div>
        {teams.length ? (
          <div className="team-grid">
            {teams.map((team) => (
              <article className="secondary-card team-card" key={team.name}>
                <span className="team-mark">{initialsFor(team.name)}</span>
                <div className="team-card-copy"><h2>{team.name}</h2><p>{team.users.length} {team.users.length === 1 ? 'member' : 'members'}</p></div>
                <div className="team-members">{team.users.slice(0, 4).map((user, index) => <span className={`avatar avatar-${avatarColors[index % avatarColors.length]}`} key={user.id}>{initialsFor(user.name)}</span>)}</div>
                <button className="button button-secondary" type="button" onClick={onOpenUsers}>View members</button>
              </article>
            ))}
          </div>
        ) : (
          <article className="secondary-card empty-panel"><h2>No teams yet</h2><p>Teams will appear here when users have a company assigned.</p><button className="button button-primary" type="button" onClick={onOpenUsers}>View users</button></article>
        )}
      </section>
    );
  }

  if (view === 'reports') {
    return (
      <section className="secondary-page">
        <div className="page-heading">
          <div>
            <div className="eyebrow">WORKSPACE <span>·</span> INSIGHTS</div>
            <h1>Directory reports.</h1>
            <p className="page-subtitle">A snapshot of your people and teams.</p>
          </div>
          <button className="button button-primary" type="button" onClick={onExport}>↓ Export users</button>
        </div>
        <div className="secondary-stats">
          <article className="secondary-card"><span>Directory size</span><strong>{users.length}</strong><small>Total user records</small></article>
          <article className="secondary-card"><span>Companies</span><strong>{teams.length}</strong><small>Unique company groups</small></article>
          <article className="secondary-card"><span>Largest team</span><strong className="report-team">{teams[0]?.name || '—'}</strong><small>{teams[0] ? `${teams[0].users.length} members` : 'No users yet'}</small></article>
        </div>
        <article className="secondary-card report-note"><h2>Export your directory</h2><p>Download the user list as a CSV file to use it in a spreadsheet or share it with your team.</p><button className="button button-secondary" type="button" onClick={onExport}>Download CSV <span aria-hidden="true">↓</span></button></article>
      </section>
    );
  }

  return (
    <section className="secondary-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">PREFERENCES</div>
          <h1>Workspace settings.</h1>
          <p className="page-subtitle">Update the workspace and profile details shown in your directory.</p>
        </div>
      </div>
      <form className="settings-form secondary-card" onSubmit={onSaveSettings}>
        <div className="settings-section-heading"><h2>Workspace details</h2><p>These details are only stored in this browser session.</p></div>
        <label className="field-label" htmlFor="settings-workspace">Workspace name</label>
        <input id="settings-workspace" value={settings.workspaceName} onChange={(event) => onSettingsChange('workspaceName', event.target.value)} />
        <div className="settings-section-heading"><h2>Your profile</h2><p>Update the name and email shown in the account menu.</p></div>
        <label className="field-label" htmlFor="settings-name">Full name</label>
        <input id="settings-name" value={settings.name} onChange={(event) => onSettingsChange('name', event.target.value)} />
        <label className="field-label" htmlFor="settings-email">Email address</label>
        <input id="settings-email" type="email" value={settings.email} onChange={(event) => onSettingsChange('email', event.target.value)} />
        <div className="settings-actions">
          {saved && <span className="settings-saved" role="status">Settings saved</span>}
          <button className="button button-primary" type="submit">Save changes</button>
        </div>
      </form>
    </section>
  );
}

function AddUserDialog({ onClose, onSave }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '' });
  const [formError, setFormError] = useState('');

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setFormError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();

    if (!name || !email) {
      setFormError('Name and email are required.');
      return;
    }

    onSave({
      id: crypto.randomUUID(),
      name,
      email,
      phone: form.phone.trim() || 'Not provided',
      company: { name: form.company.trim() || 'Independent' },
      username: name.toLowerCase().replace(/\s+/g, '.'),
      website: '',
      address: { city: '—' },
    });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div className="dialog-heading">
          <div>
            <span className="eyebrow">NEW CONTACT</span>
            <h2 id="dialog-title">Add a user</h2>
          </div>
          <button className="icon-button close-button" type="button" onClick={onClose} aria-label="Close dialog">×</button>
        </div>
        <p className="dialog-copy">Add someone new to your team directory.</p>
        <form onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="user-name">Full name <span>*</span></label>
          <input id="user-name" name="name" value={form.name} onChange={updateField} placeholder="e.g. Alex Morgan" autoFocus />
          <label className="field-label" htmlFor="user-email">Email address <span>*</span></label>
          <input id="user-email" name="email" type="email" value={form.email} onChange={updateField} placeholder="alex@company.com" />
          <div className="form-row">
            <div>
              <label className="field-label" htmlFor="user-phone">Phone</label>
              <input id="user-phone" name="phone" value={form.phone} onChange={updateField} placeholder="+1 555 000 0000" />
            </div>
            <div>
              <label className="field-label" htmlFor="user-company">Company</label>
              <input id="user-company" name="company" value={form.company} onChange={updateField} placeholder="Company name" />
            </div>
          </div>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <div className="dialog-actions">
            <button className="button button-secondary" type="button" onClick={onClose}>Cancel</button>
            <button className="button button-primary" type="submit"><span aria-hidden="true">＋</span> Add user</button>
          </div>
        </form>
      </section>
    </div>
  );
}

function UserRow({ user, index }) {
  const companyName = typeof user.company === 'string' ? user.company : user.company?.name;
  const city = user.address?.city || '—';
  const color = avatarColors[index % avatarColors.length];

  return (
    <tr>
      <td>
        <div className="person-cell">
          <span className={`avatar avatar-${color}`}>{initialsFor(user.name)}</span>
          <span className="person-copy">
            <strong>{user.name}</strong>
            <small>@{user.username || user.name.toLowerCase().replace(/\s+/g, '')}</small>
          </span>
        </div>
      </td>
      <td><a className="email-link" href={`mailto:${user.email}`}>{user.email}</a></td>
      <td><span className="company-cell">{companyName || 'Independent'}</span></td>
      <td><span className="location-cell">{city}</span></td>
      <td><span className="status-pill"><i /> Active</span></td>
    </tr>
  );
}

export default function App() {
  const dispatch = useDispatch();
  const users = useSelector(selectAllUsers);
  const { loading, error } = useSelector((state) => state.users);
  const [query, setQuery] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeView, setActiveView] = useState('users');
  const [openMenu, setOpenMenu] = useState(null);
  const [workspaceName, setWorkspaceName] = useState('Studio North');
  const [settings, setSettings] = useState({
    workspaceName: 'Studio North',
    name: 'Jamie Davis',
    email: 'jamie@studionorth.com',
  });
  const [settingsSaved, setSettingsSaved] = useState(false);
  const profileInitials = initialsFor(settings.name);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const filteredUsers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return users.filter((user) =>
      [
        user.name,
        user.email,
        typeof user.company === 'string' ? user.company : user.company?.name,
        user.address?.city,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedQuery)) &&
      (!companyFilter ||
        (typeof user.company === 'string' ? user.company : user.company?.name) === companyFilter),
    );
  }, [companyFilter, query, users]);

  const companies = useMemo(
    () => [...new Set(users.map((user) =>
      typeof user.company === 'string' ? user.company : user.company?.name,
    ).filter(Boolean))].sort(),
    [users],
  );

  const teams = useMemo(() => {
    const groupedUsers = new Map();
    users.forEach((user) => {
      const companyName = typeof user.company === 'string' ? user.company : user.company?.name;
      if (!companyName) return;
      groupedUsers.set(companyName, [...(groupedUsers.get(companyName) || []), user]);
    });
    return [...groupedUsers.entries()]
      .map(([name, members]) => ({ name, users: members }))
      .sort((first, second) => second.users.length - first.users.length || first.name.localeCompare(second.name));
  }, [users]);

  const handleAddUser = (user) => {
    dispatch(addUser(user));
    setIsDialogOpen(false);
  };

  const handleSettingsChange = (field, value) => {
    setSettings((current) => ({ ...current, [field]: value }));
    setSettingsSaved(false);
  };

  const handleSaveSettings = (event) => {
    event.preventDefault();
    const nextSettings = {
      workspaceName: settings.workspaceName.trim() || 'Studio North',
      name: settings.name.trim() || 'Jamie Davis',
      email: settings.email.trim(),
    };
    setSettings(nextSettings);
    setWorkspaceName(nextSettings.workspaceName);
    setSettingsSaved(true);
  };

  const exportUsers = (usersToExport = filteredUsers) => {
    const rows = [['Name', 'Email', 'Company', 'City'], ...usersToExport.map((user) => [
      user.name,
      user.email,
      typeof user.company === 'string' ? user.company : user.company?.name || '',
      user.address?.city || '',
    ])];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    link.download = 'people-users.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 0);
  };

  const selectView = (view) => {
    setActiveView(view);
    setOpenMenu(null);
  };

  return (
    <div className="app-shell" onClick={(event) => {
      if (!event.target.closest('[data-menu-root]')) setOpenMenu(null);
    }}>
      <aside className="sidebar">
        <button className="brand" type="button" onClick={() => selectView('users')} aria-label="People home">
          <span className="brand-mark"><span /><span /><span /></span>
          <span>people<span className="brand-period">.</span></span>
        </button>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-control" data-menu-root>
          <button
            className="workspace-switcher"
            type="button"
            aria-expanded={openMenu === 'workspace'}
            aria-haspopup="menu"
            onClick={() => setOpenMenu(openMenu === 'workspace' ? null : 'workspace')}
          >
            <span className="workspace-avatar">{initialsFor(workspaceName)[0] || 'S'}</span>
            <span className="workspace-copy"><strong>{workspaceName}</strong><small>Free workspace</small></span>
            <span className="chevron">⌄</span>
          </button>
          {openMenu === 'workspace' && (
            <div className="menu-popover workspace-popover" role="menu">
              <span className="popover-label">CURRENT WORKSPACE</span>
              <div className="current-workspace"><span className="workspace-avatar">{initialsFor(workspaceName)[0] || 'S'}</span><strong>{workspaceName}</strong><span className="workspace-check">✓</span></div>
              <button className="popover-action" type="button" role="menuitem" onClick={() => selectView('settings')}>Workspace settings <span>→</span></button>
            </div>
          )}
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          <span className="nav-section-label">MANAGE</span>
          {navigationItems.slice(0, 4).map((item) => (
            <button
              className={`nav-link${activeView === item.id ? ' nav-link-active' : ''}`}
              type="button"
              key={item.id}
              aria-current={activeView === item.id ? 'page' : undefined}
              onClick={() => selectView(item.id)}
            >
              <span className="nav-icon">{item.icon}</span> {item.label}
              {item.id === 'users' && <span className="nav-count">{users.length || '—'}</span>}
            </button>
          ))}
          <span className="nav-section-label nav-section-spaced">PREFERENCES</span>
          <button
            className={`nav-link${activeView === 'settings' ? ' nav-link-active' : ''}`}
            type="button"
            aria-current={activeView === 'settings' ? 'page' : undefined}
            onClick={() => selectView('settings')}
          >
            <span className="nav-icon">⚙</span> Settings
          </button>
        </nav>
        <div className="sidebar-bottom" data-menu-root>
          <div className="help-card">
            <span className="help-sparkle">✳</span>
            <strong>Need a hand?</strong>
            <p>Visit our help center for tips and answers.</p>
            <a href="mailto:support@example.com">Visit help center <span aria-hidden="true">↗</span></a>
          </div>
          <button
            className="profile-button"
            type="button"
            data-menu-root
            aria-expanded={openMenu === 'profile'}
            aria-haspopup="menu"
            onClick={() => setOpenMenu(openMenu === 'profile' ? null : 'profile')}
          >
            <span className="profile-avatar">{profileInitials}</span>
            <span className="profile-copy"><strong>{settings.name}</strong><small>Workspace admin</small></span>
            <span className="profile-menu">•••</span>
          </button>
          {openMenu === 'profile' && (
            <div className="menu-popover profile-popover" role="menu">
              <div className="profile-popover-heading"><span className="profile-avatar">{profileInitials}</span><span><strong>{settings.name}</strong><small>{settings.email}</small></span></div>
              <button className="popover-action" type="button" role="menuitem" onClick={() => selectView('settings')}>Edit profile & settings <span>→</span></button>
            </div>
          )}
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>{workspaceName}</span><span className="breadcrumb-divider">/</span><strong>{navigationItems.find((item) => item.id === activeView)?.label}</strong></div>
          <div className="topbar-actions">
            <span className="sync-label"><i /> All changes saved</span>
            <div className="notification-control" data-menu-root>
              <button
                className="icon-button notification-button"
                type="button"
                aria-label="Notifications"
                aria-expanded={openMenu === 'notifications'}
                aria-haspopup="menu"
                onClick={() => setOpenMenu(openMenu === 'notifications' ? null : 'notifications')}
              >
                ♧<span />
              </button>
              {openMenu === 'notifications' && (
                <div className="menu-popover notification-popover" role="menu">
                  <div className="notification-heading"><strong>Notifications</strong><span className="notification-count">1</span></div>
                  <div className="notification-item"><span className="notification-icon">✓</span><span><strong>Directory is ready</strong><small>{users.length} users are available in your workspace.</small></span></div>
                  <button className="popover-action" type="button" role="menuitem" onClick={() => selectView('users')}>Open user directory <span>→</span></button>
                </div>
              )}
            </div>
            <button className="topbar-avatar" type="button" data-menu-root aria-label="Open profile menu" onClick={() => setOpenMenu(openMenu === 'profile' ? null : 'profile')}>{profileInitials}</button>
          </div>
        </header>

        <div className="content-wrap">
          {activeView === 'users' ? (
            <>
          <section className="page-heading">
            <div>
              <div className="eyebrow">DIRECTORY <span>·</span> PEOPLE</div>
              <h1>Your people, <span>in one place.</span></h1>
              <p className="page-subtitle">Manage your team, keep contact details up to date, and make collaboration simple.</p>
            </div>
            <button className="button button-primary add-user-button" type="button" onClick={() => setIsDialogOpen(true)}>
              <span aria-hidden="true">＋</span> Add user
            </button>
          </section>

          <section className="stats-grid" aria-label="User directory summary">
            <article className="stat-card">
              <div className="stat-top"><span>Total users</span><span className="stat-icon stat-icon-purple">♙</span></div>
              <div className="stat-value">{loading && users.length === 0 ? '—' : users.length}<span className="stat-trend">↗ 12%</span></div>
              <div className="stat-foot">Across your workspace</div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Active users</span><span className="stat-icon stat-icon-green">✓</span></div>
              <div className="stat-value">{loading && users.length === 0 ? '—' : users.length}<span className="stat-unit">users</span></div>
              <div className="stat-foot"><span className="active-dot" /> All members are active</div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>Teams</span><span className="stat-icon stat-icon-orange">♧</span></div>
              <div className="stat-value">{users.length ? new Set(users.map((user) => typeof user.company === 'string' ? user.company : user.company?.name).filter(Boolean)).size : '—'}<span className="stat-unit">groups</span></div>
              <div className="stat-foot">Based on company</div>
            </article>
            <article className="stat-card stat-card-highlight">
              <div className="highlight-decoration">✳</div>
              <div className="stat-top"><span>Workspace health</span><span className="health-label">Looking good</span></div>
              <div className="health-meter"><span /></div>
              <div className="stat-foot">Your directory is up to date</div>
            </article>
          </section>

          <section className="directory-panel">
            <div className="directory-heading">
              <div>
                <h2>All users <span className="result-count">{users.length}</span></h2>
                <p>A list of everyone in your workspace.</p>
              </div>
              <button className="button button-secondary export-button" type="button" onClick={() => exportUsers()}>
                <span aria-hidden="true">↓</span> Export
              </button>
            </div>
            <div className="table-toolbar">
              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <input aria-label="Search users" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, email, company..." />
                {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search">×</button>}
              </label>
              <div className="toolbar-right">
                <span className="filter-summary">Showing <strong>{filteredUsers.length}</strong> of <strong>{users.length}</strong></span>
                <label className="company-filter-label">
                  <span aria-hidden="true">☷</span>
                  <select className="filter-button" aria-label="Filter by company" value={companyFilter} onChange={(event) => setCompanyFilter(event.target.value)}>
                    <option value="">All companies</option>
                    {companies.map((company) => <option key={company} value={company}>{company}</option>)}
                  </select>
                </label>
              </div>
            </div>
            {error && (
              <div className="error-banner" role="alert">
                <span>{error}</span>
                <button type="button" onClick={() => dispatch(fetchUsers())}>Try again</button>
              </div>
            )}
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th scope="col">USER <span>↕</span></th><th scope="col">EMAIL ADDRESS</th><th scope="col">COMPANY <span>↕</span></th><th scope="col">LOCATION</th><th scope="col">STATUS</th></tr>
                </thead>
                <tbody>
                  {loading && users.length === 0 && (
                    <tr><td className="table-message" colSpan="5"><span className="loading-spinner" /> Loading your people...</td></tr>
                  )}
                  {!loading && filteredUsers.length === 0 && (
                    <tr><td className="table-message" colSpan="5">{query ? 'No users match your search.' : 'No users yet. Add your first user to get started.'}</td></tr>
                  )}
                  {filteredUsers.map((user, index) => <UserRow key={user.id} user={user} index={index} />)}
                </tbody>
              </table>
            </div>
            <footer className="table-footer">
              <span>Showing <strong>{filteredUsers.length ? 1 : 0}–{filteredUsers.length}</strong> of <strong>{filteredUsers.length}</strong> users</span>
              <div className="pagination"><button type="button" disabled aria-label="Previous page">←</button><button className="page-number" type="button" aria-current="page">1</button><button type="button" disabled aria-label="Next page">→</button></div>
            </footer>
          </section>
            </>
          ) : (
            <WorkspacePage
              view={activeView}
              users={users}
              teams={teams}
              workspaceName={workspaceName}
              settings={settings}
              onSettingsChange={handleSettingsChange}
              onSaveSettings={handleSaveSettings}
              onOpenUsers={() => selectView('users')}
              onExport={() => exportUsers(users)}
              saved={settingsSaved}
            />
          )}
          <footer className="page-footer"><span>© 2025 People Inc.</span><span><a href="#privacy">Privacy</a><a href="#terms">Terms</a><a href="mailto:support@example.com">Help center</a></span></footer>
        </div>
      </main>
      {isDialogOpen && <AddUserDialog onClose={() => setIsDialogOpen(false)} onSave={handleAddUser} />}
    </div>
  );
}
