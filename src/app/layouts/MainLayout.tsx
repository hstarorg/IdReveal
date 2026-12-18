import { Outlet } from 'react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faBug } from '@fortawesome/free-solid-svg-icons';
import { NavbarIconItem } from './components/NavbarIconItem';

export function MainLayout() {
  return (
    <>
      <header className="shadow-sm py-2 px-6 flex">
        <div className="flex-1 flex items-center">
          <img src="/logo.svg" alt="Logo" className="h-11 w-11 mr-2" />
          <h1 className="text-xl font-bold text-gray-900">ID Reveal</h1>
        </div>
        <div className="flex justify-center items-center">
          <NavbarIconItem
            tooltip={<span>Submit a bug</span>}
            href="https://github.com/hstarorg/IdReveal/issues"
            ariaLabel="Submit a bug"
          >
            <FontAwesomeIcon icon={faBug} />
          </NavbarIconItem>
          <NavbarIconItem
            tooltip="Source on Github"
            href="https://github.com/hstarorg/IdReveal"
            ariaLabel="Source on GitHub"
          >
            <FontAwesomeIcon icon={faGithub} />
          </NavbarIconItem>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
