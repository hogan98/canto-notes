import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PageContainer from "@/Components/PageContainer.jsx";

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({

    title: (title) => `${title} - ${appName}`,
    resolve: async (name) => {
        const pages = import.meta.glob('./Pages/**/*.jsx');
        const page = await resolvePageComponent(
            `./Pages/${name}.jsx`,
            pages
        );

        if (!page.default.layout) {
            page.default.layout = (pageComponent) => {
                const noPadding = pageComponent.props?.noPadding === true;

                return (
                    <AuthenticatedLayout>
                        {noPadding ? (
                            pageComponent
                        ) : (
                            <PageContainer>{pageComponent}</PageContainer>
                        )}
                    </AuthenticatedLayout>
                );
            };
        }


        return page;
    },
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(<App {...props} />);
    },
    progress: {
        color: '#4B5563',
    },
});
