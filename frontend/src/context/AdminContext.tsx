import { createContext, useState, useContext, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router";
import type { ReactNode } from "react";
import { useAuth, useUser } from "@clerk/react";
import AdminPanel from "../components/AdminPanel";

interface AdminProviderProps {
	children: ReactNode;
}

interface AdminContext {
	isAdminSubdomain: boolean;
	toggleIsAdminPanelOpen: () => void;
}

export const AdminContext = createContext<AdminContext | null>(null);

export function AdminProvider({ children }: AdminProviderProps) {
	const hostname = window.location.hostname;
	const [isAdminSubdomain, setIsAdminSubdomain] = useState<boolean>(window.location.pathname.includes("admin") || false);
	const [isAdminPanelOpen, setIsAdminPanelOpen] = useState<boolean>(false);
	const PRODUCT_ENV = import.meta.env.VITE_ENVIRONMENT === "PROD";
	const domain = PRODUCT_ENV ? "novo" : "localhost:5173";

	const { isSignedIn, isLoaded } = useAuth();

	const navigate = useNavigate();
	const { pathname } = useLocation();

	const toggleIsAdminPanelOpen = () => {
		setIsAdminPanelOpen((current) => !current);
	};

	useEffect(() => {
		if (!isAdminSubdomain) return;
		if (!isLoaded) return;

		if (!isSignedIn && pathname !== "/admin/login") {
			navigate("/admin/login", { replace: true });
		}
	}, [pathname, isLoaded, isSignedIn, navigate]);

	const value = useMemo(() => ({ isAdminSubdomain, toggleIsAdminPanelOpen }), [isSignedIn]);

	return (
		<AdminContext.Provider value={value}>
			{!isLoaded && isAdminSubdomain ? <div>Loading</div> : children}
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
