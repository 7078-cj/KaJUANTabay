import usersData from "@/data/user.json";

export type UserRole = "commuter" | "superjuan" | "operator";

export type User = {
  id: string;
  role: UserRole;
  name: string;
  email?: string;
  mobile?: string;
  password?: string;
  pin?: string;
  driverId?: string;
  company?: string;
  plate?: string;
  twoFactorCode?: string;
  membership?: string;
  verified?: boolean;
  location?: {
    name: string;
    address?: string;
    lat: number;
    lng: number;
  };
};

export type RegisterCommuterInput = {
  name: string;
  email: string;
  mobile: string;
  password: string;
};

export type RegisterSuperJuanInput = {
  name: string;
  company: string;
  plate: string;
  pin: string;
};

export type RegisterOperatorInput = {
  name: string;
  company: string;
  email: string;
  password: string;
};

const users: User[] = [...(usersData.users as User[])];
let currentUser: User | null = null;

function generateId() {
  return `usr-${Date.now()}`;
}

function generateDriverId() {
  const num = String(users.filter((u) => u.role === "superjuan").length + 1).padStart(5, "0");
  return `SJ-2026-${num}`;
}

export function getUsers() {
  return users;
}

export function getCurrentUser() {
  return currentUser;
}

export function setCurrentUser(user: User | null) {
  currentUser = user;
}

export function logout() {
  currentUser = null;
}

export function findCommuter(emailOrMobile: string) {
  const value = emailOrMobile.trim().toLowerCase();
  return users.find(
    (u) =>
      u.role === "commuter" &&
      (u.email?.toLowerCase() === value || u.mobile === emailOrMobile.trim()),
  );
}

export function authenticateCommuter(emailOrMobile: string, password: string) {
  const user = findCommuter(emailOrMobile);
  if (!user || user.password !== password) return null;
  currentUser = user;
  return user;
}

export function authenticateSuperJuan(driverId: string, pin: string) {
  const user = users.find(
    (u) => u.role === "superjuan" && u.driverId === driverId.trim().toUpperCase(),
  );
  if (!user || user.pin !== pin) return null;
  currentUser = user;
  return user;
}

export function authenticateOperator(email: string, password: string, code: string) {
  const user = users.find(
    (u) => u.role === "operator" && u.email?.toLowerCase() === email.trim().toLowerCase(),
  );
  if (!user || user.password !== password || user.twoFactorCode !== code) return null;
  currentUser = user;
  return user;
}

export function registerCommuter(input: RegisterCommuterInput) {
  if (findCommuter(input.email) || findCommuter(input.mobile)) {
    throw new Error("An account with this email or mobile already exists.");
  }

  const user: User = {
    id: generateId(),
    role: "commuter",
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    mobile: input.mobile.trim(),
    password: input.password,
    membership: "KaJuander",
  };

  users.push(user);
  currentUser = user;
  return user;
}

export function registerSuperJuan(input: RegisterSuperJuanInput) {
  const plate = input.plate.trim().toUpperCase();
  if (users.some((u) => u.role === "superjuan" && u.plate === plate)) {
    throw new Error("A SuperJuan account with this plate already exists.");
  }

  const user: User = {
    id: generateId(),
    role: "superjuan",
    name: input.name.trim(),
    driverId: generateDriverId(),
    pin: input.pin,
    company: input.company.trim(),
    plate,
    verified: false,
  };

  users.push(user);
  currentUser = user;
  return user;
}

export function registerOperator(input: RegisterOperatorInput) {
  const email = input.email.trim().toLowerCase();
  if (users.some((u) => u.role === "operator" && u.email === email)) {
    throw new Error("A partner account with this email already exists.");
  }

  const user: User = {
    id: generateId(),
    role: "operator",
    name: input.name.trim(),
    company: input.company.trim(),
    email,
    password: input.password,
    twoFactorCode: "123456",
  };

  users.push(user);
  currentUser = user;
  return user;
}
