import { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

interface AdminProviderProps {
	children: ReactNode;
}

interface AdminContext {
	isAdminSubdomain: boolean;
	isLoggedIn: boolean;
}

export const AdminContext = createContext<AdminContext | null>(null);

export function AdminProvider({ children }: AdminProviderProps) {
	const hostname = window.location.hostname;
	const [isAdminSubdomain, setIsAdminSubdomain] = useState<boolean>(hostname.startsWith("admin") || false);
	const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
	const PRODUCT_ENV = import.meta.env.VITE_ENVIRONMENT === "PROD";
	const domain = PRODUCT_ENV ? "novo" : "localhost:5173";
	const [pathname, setPathName] = useState<string>(window.location.pathname); //TODO make this reactive to useEffect

	const navigate = useNavigate();

	useEffect(() => {
		if (isAdminSubdomain) {
			if (!isLoggedIn) redirectToAdminLogin();
		}
	}, [pathname]);

	const redirectToAdminLogin = () => {
		if (window.location.href !== `http://admin.${domain}/login`) window.location.href = `http://admin.${domain}/login`;
	};

	return <AdminContext.Provider value={{ isAdminSubdomain }}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
	const context = useContext(AdminContext);
	if (!context) {
		throw new Error("Did not register admin subdomain");
	}
	return context;
}
