const trees = [
	{ id: 1, name: "Oriental Flowering Cherry", latin: "Prunus serrulata", note: "Fragrant pale blossoms frame the Dining Commons entrance in spring.", locations: [{ label: "Dining Commons entrance (user-provided coordinates)", lat: 37.87005, lng: -122.2598 }] },
	{ id: 2, name: "Box Elder", latin: "Acer negundo var. californicum", note: "A California native maple with opposite leaves made up of several leaflets.", locations: [{ label: "User-provided coordinates", lat: 37.870161, lng: -122.260164 }] },
	{ id: 3, name: "Monterey Cypress", latin: "Cupressus macrocarpa", note: "A coastal cypress that is widely planted as an ornamental and windbreak.", locations: [{ label: "User-provided coordinates", lat: 37.870435, lng: -122.260923 }] },
	{ id: 4, name: "Bald Cypress", latin: "Taxodium distichum", note: "A southeastern swamp tree known for the woody knees that may rise above water.", locations: [{ label: "User-provided coordinates", lat: 37.870698, lng: -122.261952 }] },
	{ id: 5, name: "Copper Beech", latin: "Fagus sylvatica f. purpurea", note: "A European beech cultivar selected for its deep reddish-purple foliage.", locations: [{ label: "User-provided coordinates", lat: 37.870648, lng: -122.262818 }] },
	{ id: 6, name: "California Bay", latin: "Umbellularia californica", note: "A Bay Area native with aromatic foliage; its wood is also called myrtlewood.", locations: [{ label: "User-provided coordinates", lat: 37.87114, lng: -122.263433 }] },
	{ id: 7, name: "Blue Gum", latin: "Eucalyptus globulus", note: "The guide describes the campus grove as its tallest tree and a very tall hardwood stand.", locations: [{ label: "Eucalyptus Grove (user-provided coordinates)", lat: 37.871498, lng: -122.26362 }] },
	{ id: 8, name: "Pygmy Cypress", latin: "Cupressus pygmaea", note: "Named for its small stature in the pygmy forests of Mendocino and Sonoma counties.", locations: [{ label: "User-provided coordinates", lat: 37.872265, lng: -122.2639 }] },
	{ id: 9, name: "Ponderosa Pine", latin: "Pinus ponderosa", note: "The trail guide places this Sierra Nevada group on the east lawn of Mulford Hall.", locations: [{ label: "East lawn, Mulford Hall (user-provided coordinates)", lat: 37.872756, lng: -122.263907 }] },
	{ id: 10, name: "Italian Stone Pine", latin: "Pinus pinea", note: "A Mediterranean pine with an umbrella-shaped crown and edible pine nuts.", locations: [{ label: "User-provided coordinates", lat: 37.87435, lng: -122.26271 }] },
	{ id: 11, name: "Maidenhair Tree", latin: "Ginkgo biloba", note: "A living ginkgo; the guide notes that female trees bear fruit in fall.", locations: [{ label: "User-provided coordinates", lat: 37.873441, lng: -122.261747 }] },
	{ id: 12, name: "Port Orford Cedar", latin: "Chamaecyparis lawsoniana", note: "The trail guide describes this cedar beside Strawberry Creek; its sprays are aromatic.", locations: [{ label: "Beside Strawberry Creek (user-provided coordinates)", lat: 37.872731, lng: -122.26203 }] },
	{ id: 13, name: "Southern Magnolia", latin: "Magnolia grandiflora", note: "An evergreen ornamental with large creamy-white flowers.", locations: [{ label: "User-provided coordinates", lat: 37.87337, lng: -122.261305 }] },
	{ id: 14, name: "Douglas-fir", latin: "Pseudotsuga menziesii", note: "A graceful western conifer and an important source of structural timber.", locations: [{ label: "User-provided coordinates", lat: 37.872999, lng: -122.260984 }] },
	{ id: 15, name: "Dawn Redwood", latin: "Metasequoia glyptostroboides", note: "A deciduous conifer once known only from fossils, until living trees were found in China.", locations: [{ label: "User-provided coordinates", lat: 37.873952, lng: -122.259856 }] },
	{ id: 16, name: "Yellow Poplar", latin: "Liriodendron tulipifera", note: "A magnolia relative with tulip-like flowers and distinctively notched leaves.", locations: [{ label: "User-provided coordinates", lat: 37.873658, lng: -122.259602 }] },
	{ id: 17, name: "White Alder", latin: "Alnus rhombifolia", note: "A California streamside tree whose root nodules add nitrogen to soil.", locations: [{ label: "User-provided coordinates", lat: 37.87373, lng: -122.258663 }] },
	{ id: 18, name: "London Plane", latin: "Platanus × acerifolia", note: "The guide identifies campus trees by both the Campanile and Sproul Plaza; it notes their yearly pruning.", locations: [{ label: "By the Campanile (user-provided coordinates)", lat: 37.872527, lng: -122.257986 }, { label: "Sproul Plaza (approximate)", lat: 37.86952, lng: -122.2594 }] },
	{ id: 19, name: "Canary Island Pine", latin: "Pinus canariensis", note: "A graceful pine commonly seen on campus, native to the Canary Islands.", locations: [{ label: "User-provided coordinates", lat: 37.871888, lng: -122.257587 }] },
	{ id: 20, name: "Giant Sequoia", latin: "Sequoiadendron giganteum", note: "A massive conifer native to a few locations on the western slopes of the Sierra Nevada.", locations: [{ label: "User-provided coordinates", lat: 37.871378, lng: -122.257081 }] },
	{ id: 21, name: "California Buckeye", latin: "Aesculus californica", note: "A California native tree with showy spring flowers and large seeds.", locations: [{ label: "User-provided coordinates", lat: 37.871754, lng: -122.25662 }] },
	{ id: 22, name: "Coast Live Oak", latin: "Quercus agrifolia", note: "The guide places this shady oak at the top of Faculty Glade.", locations: [{ label: "Top of Faculty Glade (user-provided coordinates)", lat: 37.871311, lng: -122.256306 }] },
	{ id: 23, name: "Coast Redwood", latin: "Sequoia sempervirens", note: "A small campus grove lies south of Stephens Hall, according to the guide.", locations: [{ label: "Grove south of Stephens Hall (user-provided coordinates)", lat: 37.871037, lng: -122.256956 }] },
	{ id: 24, name: "American Sweetgum", latin: "Liquidambar styraciflua", note: "A North American tree recognized by its star-shaped leaves and spiky fruit.", locations: [{ label: "User-provided coordinates", lat: 37.870666, lng: -122.257927 }] },
	{ id: 25, name: "Chinese Pistache", latin: "Pistacia chinensis", note: "The guide locates this tree northwest of Barrows Hall.", locations: [{ label: "Northwest of Barrows Hall (user-provided coordinates)", lat: 37.870233, lng: -122.258461 }] },
];

const searchInput = document.querySelector("#search");
const locationFilter = document.querySelector("#location-filter");
const list = document.querySelector("#tree-list");
const detail = document.querySelector("#tree-detail");
const resultCount = document.querySelector("#result-count");
const mapCount = document.querySelector("#map-count");
const unplacedStops = document.querySelector("#unplaced-stops");
const unplacedCount = document.querySelector("#unplaced-count");
const emptyState = document.querySelector("#empty-state");
const mapStatus = document.querySelector("#map-status");
const mapProviderStatus = document.querySelector("#map-provider-status");
const mapElement = document.querySelector("#map");
let selectedId = 1;
const campusMap = L.map(mapElement, { center: [37.8713, -122.259], zoom: 16, minZoom: 13, maxZoom: 19 });
const treeMarkers = [];
const imageryLayer = L.tileLayer(
	"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
	{
		maxZoom: 19,
		attribution: "Tiles &copy; Esri — Sources: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
	},
).addTo(campusMap);

campusMap.on("zoomend", () => {
	mapElement.dataset.zoom = String(campusMap.getZoom());
});
campusMap.whenReady(() => {
	mapElement.dataset.zoom = String(campusMap.getZoom());
});
imageryLayer.once("load", () => {
	mapStatus.hidden = true;
	mapProviderStatus.textContent = "Satellite imagery ready";
});
imageryLayer.on("tileerror", () => {
	mapStatus.hidden = false;
	mapStatus.textContent = "Satellite tiles could not be loaded. Check your connection or try another zoom level.";
	mapProviderStatus.textContent = "Imagery unavailable";
});
L.control.scale({ imperial: false }).addTo(campusMap);

function markerIcon(isSelected, treeId) {
	return L.divIcon({
		className: `tree-map-icon ${isSelected ? "is-selected" : ""}`,
		html: `<span><b>${String(treeId).padStart(2, "0")}</b></span>`,
		iconSize: [34, 34],
		iconAnchor: [17, 17],
	});
}

function renderDetail(tree) {
	const placeText = tree.locations?.map((place) => place.label).join(" and ");
	detail.innerHTML = `
		<p class="detail-kicker">TRAIL STOP ${String(tree.id).padStart(2, "0")}</p>
		<h3 class="detail-title">${tree.name}</h3>
		<p class="detail-latin">${tree.latin}</p>
		<p class="detail-note">${tree.note}</p>
		<span class="detail-location ${placeText ? "" : "unmapped"}">${placeText ? `Guide location: ${placeText}` : "No specific campus location in guide"}</span>`;
}

function selectTree(tree) {
	selectedId = tree.id;
	renderDetail(tree);
	document.querySelectorAll("[data-tree-id]").forEach((element) => {
		element.setAttribute("aria-pressed", String(Number(element.dataset.treeId) === tree.id));
	});
	treeMarkers.forEach(({ marker, treeId }) => {
		marker.setIcon(markerIcon(treeId === tree.id, treeId));
	});
}

function render() {
	const query = searchInput.value.trim().toLocaleLowerCase();
	const locatedOnly = locationFilter.value === "located";
	const visibleTrees = trees.filter((tree) => {
		const matchesText = `${tree.name} ${tree.latin} ${tree.note} ${tree.locations?.map((place) => place.label).join(" ") ?? ""}`.toLocaleLowerCase().includes(query);
		return matchesText && (!locatedOnly || tree.locations);
	});

	if (!visibleTrees.some((tree) => tree.id === selectedId)) selectedId = visibleTrees[0]?.id;
	list.replaceChildren(...visibleTrees.map((tree) => {
		const item = document.createElement("div");
		item.setAttribute("role", "listitem");
		const button = document.createElement("button");
		button.className = "tree-row";
		button.type = "button";
		button.dataset.treeId = String(tree.id);
		button.setAttribute("aria-pressed", String(tree.id === selectedId));
		button.innerHTML = `<span class="stop-number">${String(tree.id).padStart(2, "0")}</span><span><span class="tree-name">${tree.name}</span><span class="tree-latin">${tree.latin}</span></span>${tree.locations ? '<span class="located-tag" aria-label="Guide names a location">MAP</span>' : ""}`;
		button.addEventListener("click", () => {
			selectedId = tree.id;
			render();
		});
		item.append(button);
		return item;
	}));

	const visibleLocations = visibleTrees.flatMap((tree) => (tree.locations ?? []).map((place) => ({ ...place, tree })));
	const visibleUnplaced = visibleTrees.filter((tree) => !tree.locations);
	treeMarkers.forEach(({ marker }) => marker.remove());
	treeMarkers.length = 0;
	visibleLocations.forEach(({ tree, label, lat, lng }) => {
		const marker = L.marker([lat, lng], {
			icon: markerIcon(tree.id === selectedId, tree.id),
			title: `Stop ${tree.id}: ${tree.name} at ${label}`,
		}).addTo(campusMap);
		const popup = document.createElement("div");
		popup.innerHTML = `<strong>Stop ${tree.id}: ${tree.name}</strong><br><em>${tree.latin}</em><br>${label}`;
		marker.bindPopup(popup);
		marker.on("click", () => selectTree(tree));
		treeMarkers.push({ marker, treeId: tree.id });
	});
	unplacedStops.replaceChildren(...visibleUnplaced.map((tree) => {
		const button = document.createElement("button");
		button.className = "unplaced-stop";
		button.type = "button";
		button.dataset.treeId = String(tree.id);
		button.textContent = String(tree.id).padStart(2, "0");
		button.title = `${tree.name}: no campus landmark named in the guide`;
		button.setAttribute("aria-label", `Stop ${tree.id}, ${tree.name}: no campus landmark named in the guide`);
		button.setAttribute("aria-pressed", String(tree.id === selectedId));
		button.addEventListener("click", () => {
			selectedId = tree.id;
			render();
		});
		return button;
	}));

	const selectedTree = trees.find((tree) => tree.id === selectedId);
	if (selectedTree) renderDetail(selectedTree);
	resultCount.textContent = `${visibleTrees.length} ${visibleTrees.length === 1 ? "stop" : "stops"}`;
	const locatedStopCount = new Set(visibleLocations.map((place) => place.tree.id)).size;
	mapCount.textContent = `${visibleLocations.length} pins · ${locatedStopCount} located stops`;
	unplacedCount.textContent = `${visibleUnplaced.length} not placed`;
	unplacedStops.hidden = visibleUnplaced.length === 0;
	emptyState.hidden = visibleTrees.length > 0;
	list.hidden = visibleTrees.length === 0;
}

searchInput.addEventListener("input", render);
locationFilter.addEventListener("change", render);
document.querySelector("#clear-search").addEventListener("click", () => {
	searchInput.value = "";
	searchInput.focus();
	render();
});

render();

