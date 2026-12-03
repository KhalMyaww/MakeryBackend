
declare global {
  namespace Express {
    interface User {
      id: number;
      email: string;
      role: "customer" | "owner" | "admin";
    }

    interface Request {
      user?: User;
    }
  }
}

export {};
