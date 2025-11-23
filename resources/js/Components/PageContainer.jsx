export default function PageContainer({ children }) {
    return (
        <div className="py-12">
            <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                {children}
            </div>
        </div>
    );
}

