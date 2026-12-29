import { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { ReactNode } from "react";
import NotificationToast from "../components/NotificationToast";
import { v4 as uuid } from "uuid";
import { useLocation } from "react-router-dom";

interface NotificationContextProps {
	children: ReactNode;
}

type allowedTypes = "cart" | "error" | "settings";

interface Alert {
	uuid: string;
	message: string;
	type: allowedTypes;
}

interface NotificationContext {
	alerts: Alert[];
	addAlert: (message: string, type: allowedTypes) => void;
	clearAlert: (id: string) => void;
}

const NotificationContext = createContext<NotificationContext | null>(null);

export const NotificationProvider = ({ children }: NotificationContextProps) => {
	const [alerts, setAlerts] = useState<Alert[]>([]); //array of alerts that trigger toast notifications
	const { pathname } = useLocation();

	const clearAlert = useCallback((alertId: string) => {
		setAlerts((current) => current.filter((alert) => alert.uuid !== alertId));
	}, []);

	//Clears all alerts at once
	const clearAllAlerts = () => {
		setAlerts(() => []);
	};

	const addAlert = useCallback(
		(message: string, type: allowedTypes) => {
			console.log("hitting");

			const newUUID = uuid();
			setAlerts((current) => [...current, { uuid: newUUID, message, type }]);
			setTimeout(() => {
				clearAlert(newUUID);
			}, 5000);
			return;
		},
		[clearAlert, clearAllAlerts],
	);

	useEffect(() => {
		clearAllAlerts();
	}, [pathname]);

	return (
		<NotificationContext.Provider value={{ alerts, addAlert, clearAlert }}>
			<div className='fixed top-24 -translate-x-1/2 left-1/2 flex flex-col gap-y-4 text-sm h-fit z-9999'>
				{alerts.map((alert) => (
					<NotificationToast
						key={alert.uuid}
						uuid={alert.uuid}
						message={alert.message}
						clearAlert={clearAlert}></NotificationToast>
				))}
			</div>
			{children}
		</NotificationContext.Provider>
	);
};

export const useNotification = () => {
	const context = useContext(NotificationContext);
	if (!context) {
		throw new Error("useNotification must be used within a Notification Provider");
	}
	return context;
};
