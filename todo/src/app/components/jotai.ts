
import { atom } from "jotai";





export const userAtom = atom<{ username: string, password: string }>({ username: '', password: '' });
export const isLoggedInAtom = atom<boolean>(false);
export const dataAtom = atom(null);
export const isShowComponentAtom = atom<boolean>(false);
export const isEditAtom = atom<boolean>(false);
export const isSignUpAtom = atom<boolean>(false);
export const taskRenderAtom = atom<React.ReactNode>([])