import {Layout} from "lucide-react";
import {Head} from "@inertiajs/react";

export default function MyNotes({ user }) {
    return (
        <>
            <Head title="My Notes" />

            <div className="p-6">
                <h1 className="text-2xl font-bold">My Notes</h1>
                <p>Hello {user?.name}, welcome to your personalised notes!</p>

                {/* Example icon */}
                <Layout className="h-5 w-5 text-gray-600" />
            </div>
        </>
    );
}
