import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePageLayout from "./components/Shared/HomePageLayout";
import HomePage from "./components/HomePage";

function App() {
	const routes = createBrowserRouter([
		{
			path: "/",
			element: <HomePageLayout />,
			children: [
				{
					index: true,
					element: <HomePage />,
				},
				// { path: "privacy-policy", element: <Privacy /> },
			],
		},
	]);
	return (
		<>
			<RouterProvider router={routes} />
		</>
	);
}

export default App;
