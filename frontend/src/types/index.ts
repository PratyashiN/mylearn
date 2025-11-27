export interface User {
  _id: string;
  name: string;
  email: string;
  token: string;
}

export interface Note {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  isPublic: boolean;
  user: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}