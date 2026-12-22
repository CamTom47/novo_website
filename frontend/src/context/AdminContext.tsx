import { createContext, useState, useContext, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router";
import type { ReactNode } from "react";
import { useAuth } from "@clerk/react";
import NovoLoader from "../components/NovoLoader";

interface AdminProviderProps {
	children: ReactNode;
}

interface AdminContext {
	isAdminSubdomain: boolean;
	toggleIsAdminPanelOpen: () => void;
}

export const AdminContext = createContext<AdminContext | null>(null);

export function AdminProvider({ children }: AdminProviderProps) {
	const { pathname } = useLocation();
	const isAdminSubdomain = pathname === "/admin" || pathname.startsWith("/admin/");
	const [isAdminPanelOpen, setIsAdminPanelOpen] = useState<boolean>(false);
	const PRODUCT_ENV = import.meta.env.VITE_ENVIRONMENT === "PROD";
	const domain = PRODUCT_ENV ? "https://www.madebynovo.com" : "http://localhost:5173";
	const { isSignedIn, isLoaded } = useAuth();

	const navigate = useNavigate();
	const toggleIsAdminPanelOpen = () => {
		setIsAdminPanelOpen((current) => !current);
	};

	useEffect(() => {
		if (!isAdminSubdomain) return;
		if (!isLoaded) return;
		if (!isSignedIn && pathname !== "/admin/login") {
			navigate(`/admin/sign-in`, { replace: true });
		}
	}, [pathname, isLoaded, isSignedIn, navigate, isAdminSubdomain]);

	const value = useMemo(() => ({ isAdminSubdomain, toggleIsAdminPanelOpen }), [isSignedIn, isAdminSubdomain]);

	return (
		<AdminContext.Provider value={value}>
			{!isLoaded && isAdminSubdomain ? <NovoLoader/>: children}
		</AdminContext.Provider>
	);
}

export function useAdmin() {
	const context = useContext(AdminContext);
	if (!context) {
		throw new Error("Did not register admin subdomain");
	}
	return context;
}
