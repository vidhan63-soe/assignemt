import Footer from '../components/Footer';

export default function ArticlesPage() {
    return (
        <div className="bg-gray-100 min-h-screen">
            <div className="max-w-4xl mx-auto py-12 px-4">
                <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Health Articles</h1>
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold mb-2">10 Tips for a Healthy Heart</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold mb-2">Understanding Diabetes</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}