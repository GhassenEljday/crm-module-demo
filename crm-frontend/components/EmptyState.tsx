import Link from 'next/link';

 const EmptyState = () => {
  return (
    <div className="text-center py-16">
      <p className="text-gray-400 text-sm mb-4">No opportunities found</p>
      <Link
        href="/opportunities/new"
        className="text-sm bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
      >
        Create your first opportunity
      </Link>
    </div>
  );
}

export default EmptyState