import * as migration_20261209_230622_initial from './20261209_230622_initial';

export const migrations = [
  {
    up: migration_20261209_230622_initial.up,
    down: migration_20261209_230622_initial.down,
    name: '20261209_230622_initial'
  },
];
