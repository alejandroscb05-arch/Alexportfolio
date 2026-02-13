export default function Footer() {
    return (
        <footer className="w-full py-8 text-center text-sm text-gray-400 border-t border-secondary/30 mt-20">
            <p>
                &copy; {new Date().getFullYear()} Arquitectura de Resonancia. All rights reserved.
            </p>
            <div className="mt-2 space-x-4">
                <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            </div>
        </footer>
    );
}
