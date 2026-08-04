import React from "react";
import type { LocationVm } from "../location-list.vm";
import classes from "./location-card.module.scss";

interface Props {
  location: LocationVm;
}

export const LocationCard: React.FC<Props> = ({ location }) => {
  return (
    <div className={classes.locationCard}>
      <h3>{location.name}</h3>
      <p>
        <strong>Tipo:</strong> {location.type}
      </p>
      <p>
        <strong>Dimensión:</strong> {location.dimension}
      </p>
    </div>
  );
};
