import PhotoGallery from "../../../components/gallery/photogallery";

export default function GalleryPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ page?: string }> 
}) {
  return <PhotoGallery searchParams={searchParams} />;
}