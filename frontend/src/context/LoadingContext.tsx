import { useContext, createContext, useState } from "react";
import type { ReactNode } from "react";
import NovoLoader from "../components/NovoLoader";

interface LoadingProviderProps {
	children: ReactNode;
}

interface LoadingContext {
	isLoading: boolean;
	setIsLoading: (arg0: boolean) => void;
}

const LoadingContext = createContext<LoadingContext | null>(null);

export const LoadingProvider = ({ children }: LoadingProviderProps) => {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	return (
		<LoadingContext.Provider value={{ isLoading, setIsLoading }}>
			{isLoading && <NovoLoader />}
			{children}
		</LoadingContext.Provider>
	);
};

export function useLoading() {
	const context = useContext(LoadingContext);
	if (!context) {
		throw new Error("useLoading must be used within a LoadingProvider");
	}
	return context;
}
