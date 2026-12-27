export default function Cover({ thumbnails }) {
    const image = thumbnails?.find(t => t.width >= 120) ?? thumbnails?.at(-1);
    return <img className="cover" src={image?.url} loading="lazy" alt="" draggable={false} />;
}
