import { createContext, useState, useContext, useCallback, type ReactNode } from "react";
import Drop from "../api/endpoints/drop";
import { useLoading } from "./LoadingContext";

interface DropContextProps {
	children: ReactNode;
}

interface DropSettings {
	isAvailable: boolean;
}

interface DropContext {
	dropSettings: DropSettings;
	setDropSettings: React.Dispatch<React.SetStateAction<DropSettings>>;
	getDropSettings: () => Promise<void>;
}

const DropContext = createContext<DropContext | null>(null);

export const DropProvider = ({ children }: DropContextProps) => {
	const [dropSettings, setDropSettings] = useState<DropSettings>({ isAvailable: false });

	const { setIsLoading } = useLoading();

	const getDropSettings = useCallback(async () => {
		try {
			const response = await Drop.getDropStatus();
			setDropSettings(response);
            console.log('fhiod;saf')
			setIsLoading(false);
			return;
		} catch (err) {
			console.error(err);
			return;
		}
	}, [dropSettings]);
	return (
		<DropContext.Provider value={{ dropSettings, setDropSettings, getDropSettings }}>{children}</DropContext.Provider>
	);
};

export function useDrop() {
	const context = useContext(DropContext);
	if (!context) {
		throw new Error("useDrop must be used within a DropProvider");
	}
	return context;
}
