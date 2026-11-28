// Games in development that don't have a project page yet. They are listed under
// the released games on the home page. Add a `summary` once there is a line worth
// sharing. When a game has artwork and an overview, give it a Markdown file in
// src/content/projects/ and remove it from this list.
export interface InProgressGame {
  title: string;
  /** One line about the game. Only what has been said publicly. */
  summary?: string;
}

export const inProgressGames: InProgressGame[] = [
  { title: 'Slot & Delve' },
  { title: 'Threshold' },
];
