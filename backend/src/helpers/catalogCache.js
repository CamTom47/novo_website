const fresh_ms = 5 * 60 * 1000; // Treats cache as fresh for 5 minutes
let cache = null; // {data, fetchedAt}
let inFlight = null; //the refresh currently running, if any;

const fetchCatalogFromSquare = async () => {
	// Your Square call goes here. Return a plain, trimmed-down shape
	// (variation ID, name, description, price, image URL), not Square's full response.
	// Handle pagination so you get every item.
};

const refresh = () => {
	// Single-flight: if a refresh is already running, reuse it
	if (inFlight) return inFlight;

	inFlight = fetchCatalogFromSquare()
		.then((data) => {
			cache = { data, fechedAt: Date.now() };
			return cache.data;
		})
		.finally(() => {
			inFlight = null;
		});

	return inFlight;
};

export const getCatalog = async () => {
	// Nothing cached yet (first request): wait for fetch
	if (!cache) return refresh();

	// Stale: serve the old copy now, refresh quietly in the background
	if (Date.now() - cache.fechedAt > fresh_ms) {
		refresh().catch((err) => console.error("Catalog refresh failed", err.message));
	}

    return cache.data;
};

export const invalidateCatalog = () => {
    return refresh();
}
