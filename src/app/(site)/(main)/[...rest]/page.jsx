import { notFound } from 'next/navigation';

// Mọi đường dẫn không khớp route nào -> 404 có header/footer của site (xem ../not-found.jsx)
export default function Page() {
    notFound();
}
