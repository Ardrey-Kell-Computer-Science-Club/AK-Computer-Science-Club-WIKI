"use client";
// this page needs to be updated and fixed to what the actual Data and projects are inside the gh repo

import {
  Navbar,
  NavBody,
  NavItems,
  NavDropdown,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/motion-navbar";

const navProjects = ([] = [
  { label: "Clubsite ", href: "/" },
  { label: "Discord", href: "/" },
  { label: "TutorWeb3", href: "/" },
  { label: "Docs", href: "/" },
]);
const dropdownItems = [{ label: "Add Your Own Project Wiki", href: "/" }]; // figure out a use case for this
export default function NavBarProjects() {
  return (
    <Navbar className="bg-black text-white dark:text-black">
      <NavbarLogo />
      <NavBody>
        <NavItems items={navProjects} />
        <NavDropdown label="resources" items={dropdownItems} />
        <NavbarButton href="/admin" variant="primary">
          Admin
        </NavbarButton>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <MobileNavToggle isOpen={false} onClick={() => {}} />
        </MobileNavHeader>
        <MobileNavMenu>
          <NavItems items={navProjects} />
          <NavDropdown label="resources" items={dropdownItems} />
          <NavbarButton href="/admin" variant="primary">
            Admin
          </NavbarButton>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
