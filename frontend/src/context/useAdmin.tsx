// import { createContext, useContext } from "react";

// export interface AdminContextValue {
// 	isAdminSubdomain: boolean;
// 	toggleIsAdminPanelOpen: () => void;
//     isAdminPanelOpen: boolean;
// }

// export const AdminContext = createContext<AdminContextValue | null>(null);

// export function useAdmin() {
// 	const context = useContext(AdminContext);
// 	if (!context) {
// 		throw new Error("useAdmin must be used inside AdminProvider");
// 	}
// 	return context;
// }