import AlbumsList from "@/components/AlbumsList/AlbumsList";

export const metadata = {
	title: "Albums | Skillbox M9",
	description: "Список альбомов",
};

export default function AlbumsPage() {
	return (
		<div className="page-wrapper">
			<h1>Albums</h1>
			<AlbumsList />
		</div>
	);
}