import type { Island, Region } from '../../shared/types.js';

export type IslandWithoutCoords = Omit<Island, 'posX' | 'posY'>;

/**
 * Places a region's islands in a clean 3-column grid centered around (region.centerX, region.centerY)
 * with generous gaps so pill cards (up to 220x34px) never overlap.
 */
export function layoutRegionIslands(
  region: Region,
  items: IslandWithoutCoords[]
): Island[] {
  const cols = 3;
  const colGap = 250;
  const rowGap = 62;
  const totalRows = Math.ceil(items.length / cols);

  return items.map((item, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const itemsInThisRow = row === totalRows - 1 ? items.length - row * cols : cols;
    const rowOffsetX = ((itemsInThisRow - 1) * colGap) / 2;
    const posX = Math.round(region.centerX - rowOffsetX + col * colGap);
    const posY = Math.round(region.centerY - ((totalRows - 1) * rowGap) / 2 + row * rowGap + 24);
    return {
      ...item,
      posX,
      posY,
    };
  });
}
