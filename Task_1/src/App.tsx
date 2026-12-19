import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import { BrowserRouter } from "react-router-dom";
import CusomLayout from "./components/Layout/Layout";

// Динамический импорт страниц
const HomePage = lazy(() => import("./pages/HomePage/HomePage"));
const PostsPage = lazy(() => import("./pages/PostsPage/PostsPage"));
const AlbumsPage = lazy(() => import("./pages/AlbumsPage/AlbumsPage"));
const TodoPage = lazy(() => import("./pages/TodoPage/TodoPage"));

// Компонент-заглушка для Suspense
const PageLoader = () => (
	<div style={{
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		height: '100vh'
	}}>
		Загрузка...
	</div>
);

const App = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<CusomLayout />}>
					<Route
						index
						element={
							<Suspense fallback={<PageLoader />}>
								<HomePage />
							</Suspense>
						}
					/>
					<Route
						path="posts"
						element={
							<Suspense fallback={<PageLoader />}>
								<PostsPage />
							</Suspense>
						}
					/>
					<Route
						path="albums"
						element={
							<Suspense fallback={<PageLoader />}>
								<AlbumsPage />
							</Suspense>
						}
					/>
					<Route
						path="todos"
						element={
							<Suspense fallback={<PageLoader />}>
								<TodoPage />
							</Suspense>
						}
					/>
				</Route>
			</Routes>
		</BrowserRouter>
	);
};

export default App;
