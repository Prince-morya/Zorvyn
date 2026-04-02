import { useFinance } from '../../hooks/useFinance'

const roles = [
  { value: 'viewer', label: 'Viewer' },
  { value: 'admin', label: 'Admin' },
]

function PageHeader() {
  const { selectedRole, setSelectedRole, theme, setTheme } = useFinance()

  return (
    <header className="page-header panel">
      <div className="page-header__content">
        <p className="eyebrow">Zorvyn Finance Desk</p>
        <h1>Money management that feels clear, calm, and under control.</h1>
        <p className="page-header__copy">
          Track balances, watch spending trends, and manage day-to-day transactions in one place
          without the noise.
        </p>

        <div className="page-header__meta">
          <span className="status-chip">Local demo data</span>
          <span className="status-note">Changes are saved in your browser automatically.</span>
        </div>
      </div>

      <div className="header-toolbar">
        <section className="toolbar-card">
          <span className="toolbar-card__label">Access level</span>
          <div className="role-toggle" role="tablist" aria-label="Select dashboard role">
            {roles.map((role) => (
              <button
                key={role.value}
                type="button"
                className={`role-toggle__button${
                  selectedRole === role.value ? ' role-toggle__button--active' : ''
                }`}
                onClick={() => setSelectedRole(role.value)}
                aria-pressed={selectedRole === role.value}
              >
                {role.label}
              </button>
            ))}
          </div>
        </section>

        <section className="toolbar-card">
          <span className="toolbar-card__label">Appearance</span>
          <button
            type="button"
            className="ghost-button ghost-button--full"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          </button>
        </section>
      </div>
    </header>
  )
}

export default PageHeader
