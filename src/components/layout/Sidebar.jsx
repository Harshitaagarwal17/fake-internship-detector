import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { HiShieldCheck, HiChartPie, HiMagnifyingGlass, HiClock, HiCog6Tooth, HiArrowLeftOnRectangle, HiBars3, HiXMark } from 'react-icons/hi2';

const navItems = [
  { path: '/dashboard', icon: HiChartPie, label: 'Overview' },
  { path: '/scan', icon: HiMagnifyingGlass, label: 'New Scan' },
  { path: '/history', icon: HiClock, label: 'History' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const sidebarContent = (
    <>
      {/* Header */}
      <div style={{ padding: collapsed ? '20px 12px' : '24px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: collapsed ? 'center' : 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <HiShieldCheck style={{ color: 'var(--accent-teal)', fontSize: '1.5rem', flexShrink: 0 }} />
            {!collapsed && <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem' }}>InternShield</span>}
          </div>
          <button
            className="hide-mobile"
            onClick={() => setCollapsed(!collapsed)}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}
          >
            <HiBars3 />
          </button>
        </div>
      </div>

      {/* User Info */}
      {!collapsed && (
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: 'var(--accent-teal-dim)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, color: 'var(--accent-teal)', marginBottom: '10px',
            fontSize: '1rem', fontFamily: 'var(--font-heading)'
          }}>
            {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{user?.displayName || 'User'}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email}</div>
        </div>
      )}

      {/* Nav */}
      <nav style={{ padding: '12px 8px', flex: 1 }}>
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setMobileOpen(false)}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: collapsed ? '12px' : '12px 16px',
              borderRadius: '10px', marginBottom: '4px',
              color: isActive ? 'var(--accent-teal)' : 'var(--text-muted)',
              background: isActive ? 'var(--accent-teal-dim)' : 'transparent',
              textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500,
              transition: 'all 0.2s',
              justifyContent: collapsed ? 'center' : 'flex-start',
              boxShadow: isActive ? '0 0 20px rgba(0,229,204,0.08)' : 'none',
            })}
          >
            <item.icon style={{ fontSize: '1.2rem', flexShrink: 0 }} />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border)' }}>
        <button
          onClick={handleLogout}
          style={{
            display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
            padding: collapsed ? '12px' : '12px 16px',
            borderRadius: '10px', background: 'none', border: 'none',
            color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem',
            justifyContent: collapsed ? 'center' : 'flex-start',
            transition: 'color 0.2s',
          }}
          onMouseOver={e => e.currentTarget.style.color = 'var(--accent-danger)'}
          onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <HiArrowLeftOnRectangle style={{ fontSize: '1.2rem' }} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        style={{
          display: 'none', position: 'fixed', top: '16px', left: '16px', zIndex: 1001,
          background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: '10px',
          padding: '10px', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '1.3rem',
        }}
        className="show-mobile-block"
      >
        <HiBars3 />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div onClick={() => setMobileOpen(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(10,15,30,0.8)',
          zIndex: 1001, display: 'none',
        }} className="show-mobile-block" />
      )}

      {/* Sidebar */}
      <aside style={{
        width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
        height: '100vh', position: 'sticky', top: 0,
        background: 'var(--bg-surface)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        zIndex: 1002, overflow: 'hidden',
      }}>
        {sidebarContent}
      </aside>
    </>
  );
}
