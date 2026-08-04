import React from "react";
import { NavLink } from "react-router-dom";
import classes from "./navbar.module.scss";

export const Navbar: React.FC = () => {
  return (
    <header className={classes.header}>
      <div className={classes.container}>
        <div className={classes.logo}>
          <span>Rick & Morty</span> Explorer
        </div>
        <nav className={classes.nav}>
          <NavLink
            to="/characters"
            className={({ isActive }) =>
              isActive ? `${classes.link} ${classes.active}` : classes.link
            }
          >
            Personajes
          </NavLink>
          <NavLink
            to="/locations"
            className={({ isActive }) =>
              isActive ? `${classes.link} ${classes.active}` : classes.link
            }
          >
            Lugares
          </NavLink>
          <NavLink
            to="/episodes"
            className={({ isActive }) =>
              isActive ? `${classes.link} ${classes.active}` : classes.link
            }
          >
            Episodios
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
