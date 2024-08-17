import { SideBar } from '../ui/sidebar/SideBar';
import Dashboard from './Dashboard';

export default function Layout() {
    return (
        <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
            <div>
                <SideBar />
            </div>
            <div>
                <Dashboard />
            </div>
        </div>
    );
}
