
export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex items-center justify-center h-screen">
            <div className="w-96">
                {children}
            </div>
        </div>
    )
}