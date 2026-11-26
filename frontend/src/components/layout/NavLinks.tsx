import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Properties', to: '/properties' },
  { label: 'Compare', to: '/compare' },
  { label: 'Chat', to: '/chat' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function NavLinks() {
  return (
    <>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `text-sm font-medium transition ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </>
  );
}
