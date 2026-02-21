import { attorney } from "./attorney";
import { physician } from "./physician";
import { economist } from "./economist";
import { federal } from "./federal";
import { consultant } from "./consultant";
import { RoleData } from "./types";

export const roles: Record<string, RoleData> = {
  attorney,
  physician,
  economist,
  federal,
  consultant,
};

export const roleList = [attorney, physician, economist, federal, consultant];

export type { RoleData };
