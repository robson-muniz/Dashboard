// ─────────────────────────────────────────────────────────────────────────────
// Mock Users Data
// ─────────────────────────────────────────────────────────────────────────────

import type { User } from "@/types";

const DEPARTMENTS = [
  "Engineering",
  "Product",
  "Design",
  "Marketing",
  "Sales",
  "Finance",
  "HR",
  "Operations",
  "Legal",
  "Customer Success",
];

const LOCATIONS = [
  "New York, NY",
  "San Francisco, CA",
  "Austin, TX",
  "London, UK",
  "Berlin, DE",
  "Toronto, CA",
  "Remote",
  "Seattle, WA",
  "Chicago, IL",
  "Boston, MA",
];

const ROLES: User["role"][] = ["admin", "editor", "viewer"];
const STATUSES: User["status"][] = [
  "active",
  "active",
  "active",
  "inactive",
  "pending",
  "suspended",
];

const NAMES = [
  "Alice Johnson",
  "Bob Martinez",
  "Carol White",
  "David Kim",
  "Emma Davis",
  "Frank Thompson",
  "Grace Lee",
  "Henry Brown",
  "Isla Wilson",
  "James Taylor",
  "Karen Anderson",
  "Liam Jackson",
  "Mia Harris",
  "Noah Martin",
  "Olivia Garcia",
  "Peter Rodriguez",
  "Quinn Lewis",
  "Rachel Walker",
  "Sam Hall",
  "Tina Allen",
  "Uma Scott",
  "Victor Young",
  "Wendy King",
  "Xavier Wright",
  "Yara Lopez",
  "Zane Hill",
  "Aiden Adams",
  "Bella Nelson",
  "Carlos Carter",
  "Diana Mitchell",
  "Ethan Perez",
  "Fiona Roberts",
  "George Turner",
  "Hannah Phillips",
  "Ian Campbell",
  "Julia Parker",
  "Kevin Evans",
  "Laura Edwards",
  "Mark Collins",
  "Nora Stewart",
];

function deterministicRandom(seed: number, max: number): number {
  return Math.floor((Math.sin(seed * 9301 + 49297) * 0.5 + 0.5) * max);
}

function generateUser(index: number): User {
  const name = NAMES[index % NAMES.length];
  const email = name.toLowerCase().replace(/\s+/g, ".") + "@acmecorp.dev";
  const seed = index + 1;

  const createdDaysAgo = deterministicRandom(seed * 3, 730);
  const createdDate = new Date();
  createdDate.setDate(createdDate.getDate() - createdDaysAgo);

  const lastActiveDaysAgo = deterministicRandom(seed * 7, createdDaysAgo);
  const lastActiveDate = new Date();
  lastActiveDate.setDate(lastActiveDate.getDate() - lastActiveDaysAgo);

  return {
    id: `usr_${String(index + 1).padStart(4, "0")}`,
    name,
    email,
    role: ROLES[deterministicRandom(seed * 2, ROLES.length)],
    status: STATUSES[deterministicRandom(seed * 5, STATUSES.length)],
    department: DEPARTMENTS[deterministicRandom(seed * 4, DEPARTMENTS.length)],
    location: LOCATIONS[deterministicRandom(seed * 6, LOCATIONS.length)],
    createdAt: createdDate.toISOString(),
    lastActiveAt: lastActiveDate.toISOString(),
  };
}

export const MOCK_USERS: User[] = Array.from({ length: 40 }, (_, i) =>
  generateUser(i),
);
