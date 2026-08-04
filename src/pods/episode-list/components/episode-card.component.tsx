import React from "react";
import type { EpisodeVm } from "../episode-list.vm";
import classes from "./episode-card.module.scss";

interface Props {
  episode: EpisodeVm;
}

export const EpisodeCard: React.FC<Props> = ({ episode }) => {
  return (
    <div className={classes.episodeCard}>
      <span className={classes.codeBadge}>{episode.code}</span>
      <h3>{episode.name}</h3>
      <p>
        <strong>Emisión:</strong> {episode.airDate}
      </p>
    </div>
  );
};
