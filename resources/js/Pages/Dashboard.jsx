import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {Head, Link} from '@inertiajs/react';
import { Button } from "@/components/ui/button"

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />

            <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                <div className="p-6 text-gray-900">
                    You're logged in!
                </div>
                <Link href="/basic-form">
                    <Button>Basic Form</Button>
                </Link>
            </div>
        </>
    );
}
